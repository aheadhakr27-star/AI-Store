export interface ToolItem {
  id: string;
  name: string;
  nameAr: string;
  tagline: string;
  taglineAr: string;
  description: string;
  descriptionAr: string;
  category: 'ai-agents' | 'automation' | 'marketing' | 'developer-tools' | 'ecommerce' | 'multimedia';
  priceEGP: number;
  originalPriceEGP: number;
  rating: number;
  reviewsCount: number;
  downloadsCount: number;
  image: string;
  features: string[];
  techStack: string[];
  licenseType: 'ترخيص شخصي' | 'ترخيص تجاري' | 'كود المصدر بالكامل';
  version: string;
  verifiedDeveloper: string;
  badge?: string;
  demoPromptPlaceholder: string;
  sampleOutput: string;
  reviews: { author: string; rating: number; comment: string; date: string }[];
}

export interface CartItem {
  tool: ToolItem;
  quantity: number;
  selectedLicense: 'standard' | 'commercial' | 'source_code';
}

export type PaymentGatewayId = 'vodafone_cash' | 'etisalat_cash' | 'orange_cash' | 'we_pay' | 'fawry' | 'instapay';

export interface PaymentGateway {
  id: PaymentGatewayId;
  nameAr: string;
  nameEn: string;
  prefixColor: string;
  accentColor: string;
  logoText: string;
  instructionsAr: string;
  placeholder: string;
  inputLabel: string;
  inputType: 'phone' | 'reference' | 'ipa';
}

export interface OrderSuccessData {
  orderId: string;
  items: CartItem[];
  totalEGP: number;
  paymentMethod: PaymentGatewayId;
  customerPhone: string;
  customerName: string;
  customerEmail: string;
  fawryRefNumber?: string;
  date: string;
  licenseKeys: { toolId: string; toolName: string; key: string; downloadUrl: string }[];
}
