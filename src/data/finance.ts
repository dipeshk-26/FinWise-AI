import {
  Landmark,
  CreditCard,
  Receipt,
  ShieldCheck,
  TrendingUp,
  Coins,
  PiggyBank,
  Bitcoin,
  GraduationCap,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

export interface FinanceCategory {
  id: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  icon: LucideIcon;
  prompt: string;
  promptHi: string;
}

export const categories: FinanceCategory[] = [
  {
    id: "banking",
    title: "Banking & Financial Systems",
    titleHi: "बैंकिंग एवं वित्तीय प्रणाली",
    description: "How banks, accounts, and the financial system work.",
    descriptionHi: "बैंक, खाते और वित्तीय प्रणाली कैसे काम करती है।",
    icon: Landmark,
    prompt: "Explain how the banking system works and the main types of bank accounts.",
    promptHi: "बताइए कि बैंकिंग प्रणाली कैसे काम करती है और बैंक खातों के मुख्य प्रकार क्या हैं।",
  },
  {
    id: "loans",
    title: "Loans, EMI & Interest",
    titleHi: "ऋण, EMI और ब्याज",
    description: "Understand loans, EMIs, and how interest is calculated.",
    descriptionHi: "ऋण, EMI और ब्याज की गणना समझें।",
    icon: CreditCard,
    prompt: "Explain what EMI is and how it is calculated, with a simple example.",
    promptHi: "बताइए कि EMI क्या है और इसकी गणना कैसे होती है, एक आसान उदाहरण के साथ।",
  },
  {
    id: "tax",
    title: "Income Tax & GST",
    titleHi: "आयकर एवं GST",
    description: "Basics of income tax slabs and GST structure.",
    descriptionHi: "आयकर स्लैब और GST संरचना की मूल बातें।",
    icon: Receipt,
    prompt: "Explain the difference between Income Tax and GST in simple terms.",
    promptHi: "आयकर और GST के बीच का अंतर आसान शब्दों में बताइए।",
  },
  {
    id: "insurance",
    title: "Insurance Basics",
    titleHi: "बीमा की मूल बातें",
    description: "Types of insurance and how they protect you.",
    descriptionHi: "बीमा के प्रकार और वे आपकी रक्षा कैसे करते हैं।",
    icon: ShieldCheck,
    prompt: "Explain the main types of insurance and why they matter.",
    promptHi: "बीमा के मुख्य प्रकार बताइए और उनका महत्व समझाइए।",
  },
  {
    id: "stocks",
    title: "Stock Market (NSE & BSE)",
    titleHi: "शेयर बाजार (NSE एवं BSE)",
    description: "How stock exchanges and share trading work.",
    descriptionHi: "शेयर बाजार और शेयर ट्रेडिंग कैसे काम करती है।",
    icon: TrendingUp,
    prompt: "Explain how the stock market works and what NSE and BSE are.",
    promptHi: "बताइए कि शेयर बाजार कैसे काम करता है और NSE तथा BSE क्या हैं।",
  },
  {
    id: "ipo",
    title: "IPO & Shares",
    titleHi: "IPO एवं शेयर",
    description: "What an IPO is and how new shares reach investors.",
    descriptionHi: "IPO क्या है और नए शेयर निवेशकों तक कैसे पहुँचते हैं।",
    icon: Coins,
    prompt: "Explain what an IPO is and how a company goes public.",
    promptHi: "बताइए कि IPO क्या है और कंपनी पब्लिक कैसे होती है।",
  },
  {
    id: "mutualfunds",
    title: "Mutual Funds & SIP",
    titleHi: "म्यूचुअल फंड एवं SIP",
    description: "How mutual funds and SIPs help you invest steadily.",
    descriptionHi: "म्यूचुअल फंड और SIP निवेश में कैसे मदद करते हैं।",
    icon: PiggyBank,
    prompt: "Explain what a mutual fund is and how a SIP works.",
    promptHi: "बताइए कि म्यूचुअल फंड क्या है और SIP कैसे काम करता है।",
  },
  {
    id: "crypto",
    title: "Cryptocurrency & Blockchain",
    titleHi: "क्रिप्टोकरेंसी एवं ब्लॉकचेन",
    description: "What crypto is and the blockchain behind it.",
    descriptionHi: "क्रिप्टो क्या है और इसके पीछे ब्लॉकचेन क्या है।",
    icon: Bitcoin,
    prompt: "Explain cryptocurrency and blockchain in simple terms.",
    promptHi: "क्रिप्टोकरेंसी और ब्लॉकचेन को आसान शब्दों में समझाइए।",
  },
  {
    id: "literacy",
    title: "Financial Literacy",
    titleHi: "वित्तीय साक्षरता",
    description: "Core money habits everyone should know.",
    descriptionHi: "हर किसी को पता होने वाली मुख्य मनी आदतें।",
    icon: GraduationCap,
    prompt: "What are the most important basics of financial literacy for beginners?",
    promptHi: "शुरुआती लोगों के लिए वित्तीय साक्षरता की सबसे ज़रूरी बातें क्या हैं?",
  },
  {
    id: "accounting",
    title: "Accounting Terms",
    titleHi: "अकाउंटिंग शब्दावली",
    description: "Key accounting and finance terminology explained.",
    descriptionHi: "प्रमुख अकाउंटिंग और वित्त शब्दावली की व्याख्या।",
    icon: BookOpen,
    prompt: "Explain the most common accounting terms a beginner should know.",
    promptHi: "शुरुआती लोगों के लिए सबसे आम अकाउंटिंग शब्द बताइए।",
  },
];

export interface SuggestedQuestion {
  en: string;
  hi: string;
}

export const suggestedQuestions: SuggestedQuestion[] = [
  {
    en: "What is the difference between a savings account and a current account?",
    hi: "बचत खाते और चालू खाते में क्या अंतर है?",
  },
  {
    en: "How is EMI calculated for a home loan?",
    hi: "होम लोन की EMI की गणना कैसे होती है?",
  },
  {
    en: "What is a mutual fund and how does SIP work?",
    hi: "म्यूचुअल फंड क्या है और SIP कैसे काम करता है?",
  },
  {
    en: "Explain income tax slabs in simple terms.",
    hi: "आयकर स्लैब को आसान शब्दों में समझाइए।",
  },
  {
    en: "What is the difference between NSE and BSE?",
    hi: "NSE और BSE में क्या अंतर है?",
  },
  {
    en: "How does blockchain technology work?",
    hi: "ब्लॉकचेन तकनीक कैसे काम करती है?",
  },
];

export interface FAQItem {
  q: string;
  a: string;
}

export const faqs: FAQItem[] = [
  {
    q: "Is FinWise AI a personal finance advisor?",
    a: "No. FinWise AI is a financial education chatbot. It explains concepts to help you understand finance better, but it does not give personalized financial advice or tell you what to buy, sell, or invest in.",
  },
  {
    q: "Does FinWise AI know current market prices or tax rates?",
    a: "No. FinWise AI avoids inventing current prices, interest rates, tax slabs, or regulations, since these change frequently. Always verify current rules and rates with official sources like RBI, SEBI, or the Income Tax Department.",
  },
  {
    q: "What languages does FinWise AI support?",
    a: "FinWise AI responds in English and Hindi. Use the language toggle in the chat header to switch, and the assistant will reply in the selected language.",
  },
  {
    q: "Is my chat history private?",
    a: "Yes. Your chat history is tied to your account and protected by row-level security. Only you can see your own conversations.",
  },
  {
    q: "Will FinWise AI ask for my banking details?",
    a: "Never. FinWise AI will never ask for passwords, OTPs, card numbers, CVV, or any banking credentials. Please do not share sensitive information with the chatbot.",
  },
  {
    q: "Which AI powers FinWise AI?",
    a: "FinWise AI uses Google's Gemini model through a secure backend. Your messages are sent to Gemini only through our server, where the API key is kept safely.",
  },
];
