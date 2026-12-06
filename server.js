require("dotenv").config();
const express = require("express");
const session = require("express-session");
const PgStore = require("connect-pg-simple")(session);
const { Pool } = require("pg");
const bcrypt = require("bcryptjs");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const crypto = require("crypto");
const { parsePhoneNumberFromString } = require("libphonenumber-js");

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false });
const PORT = process.env.PORT || 3000;
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "aheadhakr27@gmail.com").toLowerCase();
const ADMIN_SETUP_TOKEN = process.env.ADMIN_SETUP_TOKEN || "";

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "30kb" }));
app.use(express.static("public"));
app.use(session({
  store: new PgStore({ pool, createTableIfMissing: true }),
  secret: process.env.SESSION_SECRET || "CHANGE_THIS_SESSION_SECRET_BEFORE_DEPLOYMENT",
  resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 1000*60*60*12 }
}));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 50, standardHeaders: "draft-7", legacyHeaders: false }));

async function initDb() {
  const fs = require("fs");
  await pool.query(fs.readFileSync("schema.sql", "utf8"));
}
const requireAuth = (req,res,next) => req.session.user ? next() : res.status(401).json({error:"سجل الدخول أولاً"});
const requireAdmin = (req,res,next) => req.session.user?.role === "admin" ? next() : res.status(403).json({error:"غير مصرح"});
const hashPhone = p => crypto.createHash("sha256").update(p).digest("hex");
const maskPhone = p => p.slice(0,5) + "••••" + p.slice(-2);

app.get("/api/status", async (req,res) => {
  const r = await pool.query("SELECT COUNT(*)::int AS users FROM users");
  res.json({ok:true, service:"EL GOKR PHONE INTELLIGENCE", users:r.rows[0].users});
});
app.get("/api/setup/status", async (req,res) => {
  const r = await pool.query("SELECT id FROM users WHERE email=$1", [ADMIN_EMAIL]);
  res.json({needsSetup: r.rowCount===0, adminEmail: ADMIN_EMAIL});
});
app.post("/api/setup/admin", async (req,res) => {
  const {email,password,setupToken} = req.body || {};
  if (!ADMIN_SETUP_TOKEN || typeof setupToken !== "string" ||
    Buffer.byteLength(setupToken) !== Buffer.byteLength(ADMIN_SETUP_TOKEN) ||
    !crypto.timingSafeEqual(Buffer.from(setupToken), Buffer.from(ADMIN_SETUP_TOKEN))) return res.status(403).json({error:"رمز التهيئة غير صحيح. اضبط ADMIN_SETUP_TOKEN في إعدادات الاستضافة"});
  if ((email||"").toLowerCase() !== ADMIN_EMAIL) return res.status(400).json({error:"بريد الأدمن غير مطابق للإعداد"});
  if (typeof password !== "string" || password.length < 12) return res.status(400).json({error:"كلمة المرور يجب أن تكون 12 حرفًا على الأقل"});
  const exists = await pool.query("SELECT id FROM users WHERE email=$1", [ADMIN_EMAIL]);
  if (exists.rowCount) return res.status(409).json({error:"تم إعداد حساب الأدمن بالفعل"});
  const hash = await bcrypt.hash(password, 12);
  const u = await pool.query("INSERT INTO users(email,password_hash,role,daily_limit,plan_name) VALUES($1,$2,'admin',999,'Administrator') RETURNING id,email,role", [ADMIN_EMAIL,hash]);
  req.session.user = u.rows[0];
  res.json({ok:true,user:u.rows[0]});
});
app.post("/api/register", async (req,res) => {
  const email = String(req.body.email||"").trim().toLowerCase(), password = req.body.password;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({error:"بريد إلكتروني غير صالح"});
  if (typeof password!=="string" || password.length<10) return res.status(400).json({error:"كلمة المرور يجب أن تكون 10 أحرف على الأقل"});
  if (email===ADMIN_EMAIL) return res.status(403).json({error:"هذا البريد مخصص للأدمن"});
  const hash=await bcrypt.hash(password,12);
  try {
    const r=await pool.query("INSERT INTO users(email,password_hash) VALUES($1,$2) RETURNING id,email,role,daily_limit,bonus_searches,plan_name",[email,hash]);
    req.session.user=r.rows[0]; res.json({ok:true,user:r.rows[0]});
  } catch(e) { if(e.code==="23505") return res.status(409).json({error:"البريد مسجل بالفعل"}); throw e; }
});
app.post("/api/login", async (req,res) => {
  const email=String(req.body.email||"").trim().toLowerCase(), password=String(req.body.password||"");
  const r=await pool.query("SELECT * FROM users WHERE email=$1",[email]);
  if(!r.rowCount || !(await bcrypt.compare(password,r.rows[0].password_hash))) return res.status(401).json({error:"بيانات الدخول غير صحيحة"});
  const u=r.rows[0]; req.session.user={id:u.id,email:u.email,role:u.role};
  res.json({ok:true,user:req.session.user});
});
app.post("/api/logout",(req,res)=>req.session.destroy(()=>res.json({ok:true})));
app.get("/api/me",requireAuth,async(req,res)=>{
  const u=await pool.query("SELECT id,email,role,daily_limit,bonus_searches,plan_name,created_at FROM users WHERE id=$1",[req.session.user.id]);
  const used=await pool.query("SELECT COUNT(*)::int AS n FROM searches WHERE user_id=$1 AND created_at >= date_trunc('day',NOW())",[req.session.user.id]);
  const x=u.rows[0]; res.json({user:x,used:used.rows[0].n,remaining:Math.max(0,x.daily_limit-used.rows[0].n)+x.bonus_searches});
});
function prefixHint(e164) {
  // Public numbering-prefix allocation is only a historical/original-range hint.
  const national=e164.replace("+20","");
  const p=national.slice(0,2);
  const map={"10":"Vodafone","11":"e& Egypt","12":"Orange","15":"WE"};
  return map[p] || "غير محدد";
}
async function providerLookup(url,key,phone) {
  if(!url || !key) return null;
  const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),8000);
  try {
    const r=await fetch(url,{method:"POST",headers:{"content-type":"application/json","authorization":`Bearer ${key}`},body:JSON.stringify({phone}),signal:controller.signal});
    if(!r.ok) return {providerStatus:"unavailable"};
    return await r.json();
  } catch { return {providerStatus:"unavailable"}; }
  finally { clearTimeout(timer); }
}
app.post("/api/search",requireAuth,async(req,res)=>{
  const raw=String(req.body.phone||"").replace(/[^\d+]/g,"");
  const selected=String(req.body.operator||"").toLowerCase();
  const operators=["vodafone","etisalat","orange","we"];
  if(!operators.includes(selected)) return res.status(400).json({error:"اختر شركة اتصالات صحيحة"});
  const pn=parsePhoneNumberFromString(raw,"EG");
  if(!pn || !pn.isValid() || pn.country!=="EG") return res.status(400).json({error:"رقم مصري غير صالح. أدخل رقمًا صحيحًا يبدأ بـ 01"});
  const user=await pool.query("SELECT * FROM users WHERE id=$1",[req.session.user.id]);
  const u=user.rows[0];
  const used=await pool.query("SELECT COUNT(*)::int AS n FROM searches WHERE user_id=$1 AND created_at >= date_trunc('day',NOW())",[u.id]);
  if(used.rows[0].n>=u.daily_limit && u.bonus_searches<=0) return res.status(429).json({error:"انتهت محاولات اليوم. تواصل مع الإدارة لطلب ترقية."});
  if(used.rows[0].n>=u.daily_limit) {
    await pool.query("UPDATE users SET bonus_searches=bonus_searches-1 WHERE id=$1",[u.id]);
  }
  const e164=pn.number, carrier=await providerLookup(process.env.CARRIER_LOOKUP_URL,process.env.CARRIER_LOOKUP_API_KEY,e164);
  const spam=await providerLookup(process.env.SPAM_LOOKUP_URL,process.env.SPAM_LOOKUP_API_KEY,e164);
  const result={
    valid:true, country:"Egypt", countryCode:"+20",
    selectedOperator:selected, originalPrefixHint:prefixHint(e164),
    currentCarrier:carrier?.carrier || null, ported:carrier?.ported ?? null,
    carrierSource:carrier ? "licensed_api" : "not_connected",
    spamRisk:spam?.risk || "unknown", spamReports:Number.isFinite(spam?.reports)?spam.reports:null,
    spamSource:spam ? "licensed_api" : "not_connected",
    notice:"بادئة الرقم لا تثبت المشغل الحالي. بيانات المشغل الحالي ومؤشرات الإزعاج لا تظهر إلا عند ربط مزود مرخص."
  };
  await pool.query("INSERT INTO searches(user_id,selected_operator,phone_masked,phone_hash,status,result) VALUES($1,$2,$3,$4,$5,$6)",
    [u.id,selected,maskPhone(e164),hashPhone(e164),"completed",JSON.stringify(result)]);
  res.json({ok:true,result});
});
app.get("/api/history",requireAuth,async(req,res)=>{
  const r=await pool.query("SELECT id,selected_operator,phone_masked,status,result,created_at FROM searches WHERE user_id=$1 ORDER BY created_at DESC LIMIT 50",[req.session.user.id]);
  res.json({items:r.rows});
});
app.get("/api/admin/users",requireAuth,requireAdmin,async(req,res)=>{
  const r=await pool.query(`SELECT u.id,u.email,u.role,u.daily_limit,u.bonus_searches,u.plan_name,u.created_at,
    (SELECT COUNT(*)::int FROM searches s WHERE s.user_id=u.id AND s.created_at>=date_trunc('day',NOW())) AS used_today
    FROM users u ORDER BY u.created_at DESC LIMIT 300`);
  res.json({items:r.rows});
});
app.post("/api/admin/adjust",requireAuth,requireAdmin,async(req,res)=>{
  const id=Number(req.body.userId), bonus=Number(req.body.bonus||0), daily= req.body.dailyLimit===undefined ? null : Number(req.body.dailyLimit), plan=String(req.body.planName||"").slice(0,40);
  if(!Number.isInteger(id)||!Number.isInteger(bonus)||bonus<0||bonus>10000|| (daily!==null&&(!Number.isInteger(daily)||daily<0||daily>10000))) return res.status(400).json({error:"قيم غير صحيحة"});
  const client=await pool.connect();
  try {
    await client.query("BEGIN");
    const exists=await client.query("SELECT id FROM users WHERE id=$1 FOR UPDATE",[id]);
    if(!exists.rowCount) throw new Error("المستخدم غير موجود");
    if(bonus) await client.query("UPDATE users SET bonus_searches=bonus_searches+$1 WHERE id=$2",[bonus,id]);
    if(daily!==null) await client.query("UPDATE users SET daily_limit=$1 WHERE id=$2",[daily,id]);
    if(plan) await client.query("UPDATE users SET plan_name=$1 WHERE id=$2",[plan,id]);
    if(bonus) await client.query("INSERT INTO credit_events(admin_id,user_id,amount,note) VALUES($1,$2,$3,$4)",[req.session.user.id,id,bonus,"Admin credit"]);
    await client.query("COMMIT"); res.json({ok:true});
  } catch(e){await client.query("ROLLBACK");res.status(400).json({error:e.message});}
  finally{client.release();}
});
app.get("/api/admin/stats",requireAuth,requireAdmin,async(req,res)=>{
  const r=await pool.query(`SELECT (SELECT COUNT(*)::int FROM users) users,
    (SELECT COUNT(*)::int FROM searches WHERE created_at>=date_trunc('day',NOW())) searches_today,
    (SELECT COUNT(*)::int FROM searches) searches_total`);
  res.json(r.rows[0]);
});
app.get("*",(req,res)=>res.sendFile(require("path").join(__dirname,"public","index.html")));
initDb().then(()=>app.listen(PORT,()=>console.log(`EL GOKR running on ${PORT}`))).catch(e=>{console.error("Database initialization failed:",e);process.exit(1);});
