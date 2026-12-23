
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const root = document.querySelector("#catalog");

const translations = {
  en: {
    tagline:"Premium Printing for Your Clothes",
    language:"Choose Language",
    choose:"Choose Your Design",
    heroText:"Shirt, T-Shirt and Kids Wear Printing",
    whatsapp:"Message Us on WhatsApp",
    all:"All",
    shirts:"Shirt Designs",
    tshirts:"T-Shirt Designs",
    kidsT:"Kids T-Shirt",
    kidsS:"Kids Shorts",
    how:"How It Works",
    how1:"Customers provide their own clothes or materials. We print the selected designs on them and return the printed items to the customers.",
    how2:"Clothing and stitching are not included. Design customization charges are separate from printing charges.",
    how3:"Printing prices depend on the design, size, colours and quantity. Please confirm the charges before placing your order.",
    address:"Our Address",
    contact:"Contact Us",
    loading:"Loading Designs...",
    ask:"Ask About This Design",
    empty:"No designs available yet.",
    error:"Could not load the catalogue."
  },
  hi: {
    tagline:"आपके कपड़ों पर बेहतरीन प्रिंटिंग",
    language:"अपनी भाषा चुनें",
    choose:"अपना डिजाइन चुनें",
    heroText:"शर्ट, टी-शर्ट और बच्चों के कपड़ों की प्रिंटिंग",
    whatsapp:"WhatsApp पर संदेश भेजें",
    all:"सभी",
    shirts:"शर्ट डिजाइन",
    tshirts:"टी-शर्ट डिजाइन",
    kidsT:"बच्चों की टी-शर्ट",
    kidsS:"बच्चों के निक्कर / शॉर्ट्स",
    how:"काम कैसे होता है",
    how1:"ग्राहक अपने कपड़े या सामग्री देते हैं। हम उन पर चुने हुए डिजाइन प्रिंट करके वापस देते हैं।",
    how2:"कपड़े और सिलाई शामिल नहीं हैं। डिजाइन बदलने का शुल्क प्रिंटिंग शुल्क से अलग है।",
    how3:"प्रिंटिंग की कीमत डिजाइन, साइज, रंग और मात्रा पर निर्भर करती है। ऑर्डर से पहले कीमत की पुष्टि करें।",
    address:"हमारा पता",
    contact:"संपर्क करें",
    loading:"डिजाइन लोड हो रहे हैं...",
    ask:"इस डिजाइन के बारे में पूछें",
    empty:"अभी कोई डिजाइन उपलब्ध नहीं है।",
    error:"कैटलॉग लोड नहीं हो पाया।"
  },
  pa: {
    tagline:"ਤੁਹਾਡੇ ਕੱਪੜਿਆਂ ਉੱਤੇ ਵਧੀਆ ਪ੍ਰਿੰਟਿੰਗ",
    language:"ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ",
    choose:"ਆਪਣਾ ਡਿਜ਼ਾਈਨ ਚੁਣੋ",
    heroText:"ਸ਼ਰਟ, ਟੀ-ਸ਼ਰਟ ਅਤੇ ਬੱਚਿਆਂ ਦੇ ਕੱਪੜਿਆਂ ਦੀ ਪ੍ਰਿੰਟਿੰਗ",
    whatsapp:"WhatsApp ਤੇ ਸੁਨੇਹਾ ਭੇਜੋ",
    all:"ਸਾਰੇ",
    shirts:"ਸ਼ਰਟ ਡਿਜ਼ਾਈਨ",
    tshirts:"ਟੀ-ਸ਼ਰਟ ਡਿਜ਼ਾਈਨ",
    kidsT:"ਬੱਚਿਆਂ ਦੀ ਟੀ-ਸ਼ਰਟ",
    kidsS:"ਬੱਚਿਆਂ ਦੇ ਸ਼ਾਰਟਸ",
    how:"ਕੰਮ ਕਿਵੇਂ ਹੁੰਦਾ ਹੈ",
    how1:"ਗਾਹਕ ਆਪਣੇ ਕੱਪੜੇ ਜਾਂ ਸਮੱਗਰੀ ਦਿੰਦੇ ਹਨ। ਅਸੀਂ ਉਨ੍ਹਾਂ ਉੱਤੇ ਚੁਣੇ ਹੋਏ ਡਿਜ਼ਾਈਨ ਪ੍ਰਿੰਟ ਕਰਕੇ ਵਾਪਸ ਕਰਦੇ ਹਾਂ।",
    how2:"ਕੱਪੜੇ ਅਤੇ ਸਿਲਾਈ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ। ਡਿਜ਼ਾਈਨ ਬਦਲਣ ਦਾ ਖਰਚਾ ਪ੍ਰਿੰਟਿੰਗ ਤੋਂ ਵੱਖਰਾ ਹੈ।",
    how3:"ਪ੍ਰਿੰਟਿੰਗ ਦੀ ਕੀਮਤ ਡਿਜ਼ਾਈਨ, ਆਕਾਰ, ਰੰਗ ਅਤੇ ਮਾਤਰਾ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ।",
    address:"ਸਾਡਾ ਪਤਾ",
    contact:"ਸੰਪਰਕ ਕਰੋ",
    loading:"ਡਿਜ਼ਾਈਨ ਲੋਡ ਹੋ ਰਹੇ ਹਨ...",
    ask:"ਇਸ ਡਿਜ਼ਾਈਨ ਬਾਰੇ ਪੁੱਛੋ",
    empty:"ਹਾਲੇ ਕੋਈ ਡਿਜ਼ਾਈਨ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।",
    error:"ਕੈਟਾਲਾਗ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕਿਆ।"
  },
  bho: {
    tagline:"रउरा कपड़ा पर बढ़िया प्रिंटिंग",
    language:"अपन भाषा चुनीं",
    choose:"अपन डिजाइन चुनीं",
    heroText:"शर्ट, टी-शर्ट आ बच्चा लोग के कपड़ा प्रिंटिंग",
    whatsapp:"WhatsApp पर संदेश भेजीं",
    all:"सब",
    shirts:"शर्ट डिजाइन",
    tshirts:"टी-शर्ट डिजाइन",
    kidsT:"बच्चा लोग के टी-शर्ट",
    kidsS:"बच्चा लोग के शॉर्ट्स",
    how:"काम कइसे होला",
    how1:"ग्राहक आपन कपड़ा देलें। हम ओह पर चुनल डिजाइन छाप के वापस दे देत बानी।",
    how2:"कपड़ा आ सिलाई शामिल नइखे। डिजाइन बदले के दाम प्रिंटिंग से अलग बा।",
    how3:"प्रिंटिंग के दाम डिजाइन, साइज, रंग आ मात्रा पर निर्भर करेला।",
    address:"हमार पता",
    contact:"संपर्क करीं",
    loading:"डिजाइन लोड हो रहल बा...",
    ask:"एह डिजाइन के बारे में पूछीं",
    empty:"अभी कवनो डिजाइन नइखे।",
    error:"कैटलॉग लोड ना हो पावल।"
  },
  ta: {
    tagline:"உங்கள் ஆடைகளுக்கான சிறந்த அச்சிடுதல்",
    language:"மொழியைத் தேர்ந்தெடுக்கவும்",
    choose:"உங்கள் வடிவமைப்பைத் தேர்ந்தெடுக்கவும்",
    heroText:"சட்டை, டி-ஷர்ட் மற்றும் குழந்தைகள் ஆடை அச்சிடுதல்",
    whatsapp:"WhatsApp-ல் செய்தி அனுப்பவும்",
    all:"அனைத்தும்",
    shirts:"சட்டை வடிவங்கள்",
    tshirts:"டி-ஷர்ட் வடிவங்கள்",
    kidsT:"குழந்தைகள் டி-ஷர்ட்",
    kidsS:"குழந்தைகள் ஷார்ட்ஸ்",
    how:"செயல்முறை",
    how1:"வாடிக்கையாளர்கள் தங்கள் ஆடைகளை வழங்குகிறார்கள். தேர்ந்தெடுத்த வடிவத்தை அச்சிட்டு திருப்பி வழங்குகிறோம்.",
    how2:"ஆடை மற்றும் தையல் சேர்க்கப்படவில்லை. வடிவமைப்பு மாற்றக் கட்டணம் தனியாகும்.",
    how3:"அச்சிடும் விலை வடிவமைப்பு, அளவு, நிறம் மற்றும் எண்ணிக்கையைப் பொறுத்தது.",
    address:"எங்கள் முகவரி",
    contact:"தொடர்பு கொள்ள",
    loading:"வடிவங்கள் ஏற்றப்படுகின்றன...",
    ask:"இந்த வடிவத்தைப் பற்றி கேளுங்கள்",
    empty:"வடிவங்கள் இன்னும் இல்லை.",
    error:"பட்டியலை ஏற்ற முடியவில்லை."
  },
  te: {
    tagline:"మీ దుస్తులపై నాణ్యమైన ప్రింటింగ్",
    language:"భాషను ఎంచుకోండి",
    choose:"మీ డిజైన్ ఎంచుకోండి",
    heroText:"షర్ట్, టీ-షర్ట్ మరియు పిల్లల దుస్తుల ప్రింటింగ్",
    whatsapp:"WhatsApp లో సందేశం పంపండి",
    all:"అన్నీ",
    shirts:"షర్ట్ డిజైన్లు",
    tshirts:"టీ-షర్ట్ డిజైన్లు",
    kidsT:"పిల్లల టీ-షర్ట్",
    kidsS:"పిల్లల షార్ట్స్",
    how:"పని విధానం",
    how1:"కస్టమర్లు తమ దుస్తులను అందిస్తారు. ఎంచుకున్న డిజైన్‌ను ముద్రించి తిరిగి అందిస్తాము.",
    how2:"దుస్తులు మరియు కుట్టు ఇందులో లేవు. డిజైన్ మార్పు ఛార్జీలు వేరు.",
    how3:"ప్రింటింగ్ ధర డిజైన్, పరిమాణం, రంగులు మరియు సంఖ్యపై ఆధారపడి ఉంటుంది.",
    address:"మా చిరునామా",
    contact:"మమ్మల్ని సంప్రదించండి",
    loading:"డిజైన్లు లోడ్ అవుతున్నాయి...",
    ask:"ఈ డిజైన్ గురించి అడగండి",
    empty:"ఇంకా డిజైన్లు అందుబాటులో లేవు.",
    error:"కేటలాగ్ లోడ్ కాలేదు."
  },
  kn: {
    tagline:"ನಿಮ್ಮ ಬಟ್ಟೆಗಳಿಗೆ ಉತ್ತಮ ಮುದ್ರಣ",
    language:"ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    choose:"ನಿಮ್ಮ ವಿನ್ಯಾಸವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    heroText:"ಶರ್ಟ್, ಟಿ-ಶರ್ಟ್ ಮತ್ತು ಮಕ್ಕಳ ಬಟ್ಟೆಗಳ ಮುದ್ರಣ",
    whatsapp:"WhatsApp ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಿ",
    all:"ಎಲ್ಲಾ",
    shirts:"ಶರ್ಟ್ ವಿನ್ಯಾಸಗಳು",
    tshirts:"ಟಿ-ಶರ್ಟ್ ವಿನ್ಯಾಸಗಳು",
    kidsT:"ಮಕ್ಕಳ ಟಿ-ಶರ್ಟ್",
    kidsS:"ಮಕ್ಕಳ ಶಾರ್ಟ್ಸ್",
    how:"ಕೆಲಸ ಮಾಡುವ ವಿಧಾನ",
    how1:"ಗ್ರಾಹಕರು ತಮ್ಮ ಬಟ್ಟೆಗಳನ್ನು ನೀಡುತ್ತಾರೆ. ಆಯ್ದ ವಿನ್ಯಾಸವನ್ನು ಮುದ್ರಿಸಿ ಹಿಂತಿರುಗಿಸುತ್ತೇವೆ.",
    how2:"ಬಟ್ಟೆ ಮತ್ತು ಹೊಲಿಗೆ ಸೇರಿಲ್ಲ. ವಿನ್ಯಾಸ ಬದಲಾವಣೆ ಶುಲ್ಕ ಪ್ರತ್ಯೇಕ.",
    how3:"ಮುದ್ರಣದ ಬೆಲೆ ವಿನ್ಯಾಸ, ಗಾತ್ರ, ಬಣ್ಣ ಮತ್ತು ಪ್ರಮಾಣವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    address:"ನಮ್ಮ ವಿಳಾಸ",
    contact:"ಸಂಪರ್ಕಿಸಿ",
    loading:"ವಿನ್ಯಾಸಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    ask:"ಈ ವಿನ್ಯಾಸದ ಬಗ್ಗೆ ಕೇಳಿ",
    empty:"ಇನ್ನೂ ಯಾವುದೇ ವಿನ್ಯಾಸ ಲಭ್ಯವಿಲ್ಲ.",
    error:"ಕ್ಯಾಟಲಾಗ್ ಲೋಡ್ ಆಗಲಿಲ್ಲ."
  },
  ur: {
    tagline:"آپ کے کپڑوں کے لیے بہترین پرنٹنگ",
    language:"اپنی زبان منتخب کریں",
    choose:"اپنا ڈیزائن منتخب کریں",
    heroText:"شرٹ، ٹی شرٹ اور بچوں کے کپڑوں کی پرنٹنگ",
    whatsapp:"WhatsApp پر پیغام بھیجیں",
    all:"تمام",
    shirts:"شرٹ ڈیزائن",
    tshirts:"ٹی شرٹ ڈیزائن",
    kidsT:"بچوں کی ٹی شرٹ",
    kidsS:"بچوں کے شارٹس",
    how:"کام کرنے کا طریقہ",
    how1:"گاہک اپنے کپڑے فراہم کرتے ہیں۔ ہم منتخب ڈیزائن پرنٹ کرکے واپس کرتے ہیں۔",
    how2:"کپڑے اور سلائی شامل نہیں ہیں۔ ڈیزائن کی تبدیلی کے چارجز الگ ہیں۔",
    how3:"پرنٹنگ کی قیمت ڈیزائن، سائز، رنگ اور مقدار پر منحصر ہے۔",
    address:"ہمارا پتہ",
    contact:"رابطہ کریں",
    loading:"ڈیزائن لوڈ ہو رہے ہیں...",
    ask:"اس ڈیزائن کے بارے میں پوچھیں",
    empty:"ابھی کوئی ڈیزائن دستیاب نہیں۔",
    error:"کیٹلاگ لوڈ نہیں ہو سکا۔"
  },
  mr: {
    tagline:"तुमच्या कपड्यांसाठी उत्तम प्रिंटिंग",
    language:"भाषा निवडा",
    choose:"तुमची डिझाइन निवडा",
    heroText:"शर्ट, टी-शर्ट आणि मुलांच्या कपड्यांचे प्रिंटिंग",
    whatsapp:"WhatsApp वर संदेश पाठवा",
    all:"सर्व",
    shirts:"शर्ट डिझाइन",
    tshirts:"टी-शर्ट डिझाइन",
    kidsT:"मुलांचे टी-शर्ट",
    kidsS:"मुलांचे शॉर्ट्स",
    how:"काम कसे होते",
    how1:"ग्राहक स्वतःचे कपडे देतात. आम्ही निवडलेली डिझाइन छापून परत देतो.",
    how2:"कपडे आणि शिवणकाम समाविष्ट नाही. डिझाइन बदलण्याचे शुल्क वेगळे आहे.",
    how3:"प्रिंटिंगची किंमत डिझाइन, आकार, रंग आणि प्रमाणावर अवलंबून असते.",
    address:"आमचा पत्ता",
    contact:"संपर्क करा",
    loading:"डिझाइन लोड होत आहेत...",
    ask:"या डिझाइनबद्दल विचारा",
    empty:"अजून डिझाइन उपलब्ध नाहीत.",
    error:"कॅटलॉग लोड होऊ शकला नाही."
  },
  bn: {
    tagline:"আপনার পোশাকের জন্য উন্নত প্রিন্টিং",
    language:"ভাষা নির্বাচন করুন",
    choose:"আপনার ডিজাইন বেছে নিন",
    heroText:"শার্ট, টি-শার্ট এবং শিশুদের পোশাক প্রিন্টিং",
    whatsapp:"WhatsApp-এ বার্তা পাঠান",
    all:"সব",
    shirts:"শার্ট ডিজাইন",
    tshirts:"টি-শার্ট ডিজাইন",
    kidsT:"শিশুদের টি-শার্ট",
    kidsS:"শিশুদের শর্টস",
    how:"কাজের পদ্ধতি",
    how1:"গ্রাহক নিজের পোশাক দেন। আমরা নির্বাচিত ডিজাইন প্রিন্ট করে ফেরত দিই।",
    how2:"পোশাক ও সেলাই অন্তর্ভুক্ত নয়। ডিজাইন পরিবর্তনের খরচ আলাদা।",
    how3:"প্রিন্টিংয়ের দাম ডিজাইন, মাপ, রং এবং পরিমাণের উপর নির্ভর করে।",
    address:"আমাদের ঠিকানা",
    contact:"যোগাযোগ করুন",
    loading:"ডিজাইন লোড হচ্ছে...",
    ask:"এই ডিজাইন সম্পর্কে জিজ্ঞাসা করুন",
    empty:"এখনও কোনো ডিজাইন নেই।",
    error:"ক্যাটালগ লোড করা যায়নি।"
  },
  zh: {
    tagline:"为您的衣服提供优质印花",
    language:"选择语言",
    choose:"选择您的设计",
    heroText:"衬衫、T恤和儿童服装印花",
    whatsapp:"通过 WhatsApp 联系我们",
    all:"全部",
    shirts:"衬衫设计",
    tshirts:"T恤设计",
    kidsT:"儿童T恤",
    kidsS:"儿童短裤",
    how:"服务流程",
    how1:"顾客提供自己的衣物或材料。我们印制所选设计后归还给顾客。",
    how2:"不包含服装和缝纫。设计定制费用与印花费用分开计算。",
    how3:"印花价格取决于设计、尺寸、颜色和数量。下单前请确认费用。",
    address:"我们的地址",
    contact:"联系我们",
    loading:"正在加载设计...",
    ask:"咨询此设计",
    empty:"暂时没有可用设计。",
    error:"无法加载目录。"
  }
};

const languageSelect = document.querySelector("#language");

function getPhoneLanguage() {
  const phoneLang = (navigator.languages?.[0] || navigator.language || "en")
    .toLowerCase();

  if (phoneLang.startsWith("zh")) return "zh";
  if (phoneLang.startsWith("pa")) return "pa";
  if (phoneLang.startsWith("ta")) return "ta";
  if (phoneLang.startsWith("te")) return "te";
  if (phoneLang.startsWith("kn")) return "kn";
  if (phoneLang.startsWith("ur")) return "ur";
  if (phoneLang.startsWith("mr")) return "mr";
  if (phoneLang.startsWith("bn")) return "bn";
  if (phoneLang.startsWith("bho")) return "bho";
  if (phoneLang.startsWith("hi")) return "hi";
  return "en";
}

function translatePage(lang) {
  const dict = translations[lang] || translations.en;

  document.documentElement.lang = lang === "bho" ? "hi" : lang;
  document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dict[key]) element.textContent = dict[key];
  });

  document.querySelector("#copyright").textContent =
    lang === "hi"
      ? "© 2026 SNS Fashion Prints. सर्वाधिकार सुरक्षित।"
      : translations.en.copyright || "© 2026 SNS Fashion Prints. All Rights Reserved.";

  localStorage.setItem("sns_language", lang);
  window.dispatchEvent(new CustomEvent("sns-language-changed", {
    detail: { language: lang }
  }));
}

function applyLanguage() {
  const selected = languageSelect.value;
  const lang = selected === "auto" ? getPhoneLanguage() : selected;
  translatePage(lang);
}

const savedLanguage = localStorage.getItem("sns_language");
if (savedLanguage && translations[savedLanguage]) {
  languageSelect.value = savedLanguage;
} else {
  languageSelect.value = "auto";
}
applyLanguage();

languageSelect.addEventListener("change", () => {
  applyLanguage();
});

window.addEventListener("languagechange", () => {
  if (languageSelect.value === "auto") applyLanguage();
});

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[char]);
}

document.querySelectorAll("[data-cat]").forEach(button => {
  button.addEventListener("click", () => load(button.dataset.cat));
});

let currentCategory = "All";

async function load(category = "All") {
  currentCategory = category;
  const lang = languageSelect.value === "auto"
    ? getPhoneLanguage()
    : languageSelect.value;
  const dict = translations[lang] || translations.en;

  if (SUPABASE_URL.startsWith("PASTE_")) {
    root.textContent = dict.empty;
    return;
  }

  const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  let query = db.from("products")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (category !== "All") query = query.eq("category", category);

  const { data, error } = await query;

  if (error) {
    root.textContent = dict.error;
    return;
  }

  root.innerHTML = data?.length ? data.map(item => `
    <article class="card">
      ${/\.(mp4|webm)$/i.test(item.media_url || "")
        ? `<video controls src="${escapeHTML(item.media_url)}"></video>`
        : `<img src="${escapeHTML(item.media_url || "")}" alt="${escapeHTML(item.name)}">`}
      <h3>${escapeHTML(item.name)}</h3>
      <p>${escapeHTML(item.description || "")}</p>
      <a target="_blank" rel="noopener"
        href="https://wa.me/917065702189?text=${encodeURIComponent("Hello, I want information about " + item.name + " design.")}">
        ${escapeHTML(dict.ask)}
      </a>
    </article>
  `).join("") : `<p>${escapeHTML(dict.empty)}</p>`;
}

window.addEventListener("sns-language-changed", () => load(currentCategory));

load();





