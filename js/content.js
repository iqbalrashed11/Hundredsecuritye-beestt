// =========================================================================
// HUNDRED SECURITY — বাংলা কন্টেন্ট, দাম ও সেটিংস
// =========================================================================
const SITE_CONTENT = {
  admin: {
    password: "HundredAdmin#2026!SecureKey",
    // Google Apps Script Web App URL বসান: https://script.google.com/macros/s/.../exec
    googleSheetWebAppUrl: "",
    pixelCode: ""
  },
  contact: {
    phone: "01998972774",
    whatsapp: "8801998972774",
    messenger: "hundredsecurity",
    imo: "01998972774",
    address: "ঢাকা, বাংলাদেশ",
    workingHours: "২৪/৭ পেশাদার নিরাপত্তা সেবা"
  },
  topbar: {
    text: "🛡️ ২৪/৭ পেশাদার নিরাপত্তা সেবা — Hundred Security",
    btnText: "জরুরি যোগাযোগ →"
  },
  brandName: "Hundred Security",
  navMenu: [
    { id: "sec-banner", name: "হোম" },
    { id: "sec-services", name: "সেবাসমূহ" },
    { id: "sec-about", name: "আমাদের সম্পর্কে" },
    { id: "sec-reviews", name: "রিভিউ" },
    { id: "sec-map", name: "লোকেশন" },
    { id: "sec-appointment", name: "যোগাযোগ" }
  ],
  categories: [
    { id: "all", name: "সকল সেবা" },
    { id: "guard", name: "সিকিউরিটি গার্ড" },
    { id: "supervisor", name: "সুপারভাইজার" },
    { id: "lady", name: "লেডি গার্ড" },
    { id: "support", name: "অফিস সাপোর্ট" },
    { id: "armed", name: "আর্মড গার্ড" }
  ],
  services: [
    { id: 1, cat: "guard", name: "1. Security Guard (A) — সিকিউরিটি গার্ড (ক)", desc: "All Defence person (Rtd) — অবসরপ্রাপ্ত প্রতিরক্ষা বাহিনীর সদস্য | উচ্চতা: ন্যূনতম ৫.৬\" | শিক্ষাগত যোগ্যতা: SSC", price8h: "৳১৬,০০০", price12h: "৳২০,০০০" },
    { id: 2, cat: "guard", name: "2. Security Guard (B) — সিকিউরিটি গার্ড (খ)", desc: "Experienced Security Guard — অভিজ্ঞ সিকিউরিটি গার্ড | উচ্চতা: ন্যূনতম ৫.৬\" | শিক্ষাগত যোগ্যতা: SSC", price8h: "৳১৪,০০০", price12h: "৳১৮,০০০" },
    { id: 3, cat: "guard", name: "3. Security Guard (C) — সিকিউরিটি গার্ড (গ)", desc: "Security Guard — সাধারণ সিকিউরিটি গার্ড | উচ্চতা: ন্যূনতম ৫.৬\" | শিক্ষাগত যোগ্যতা: GSC/SSC", price8h: "৳১২,০০০", price12h: "৳১৬,০০০" },
    { id: 4, cat: "supervisor", name: "4. Security Supervisor — সিকিউরিটি সুপারভাইজার", desc: "Prefer all defence persons — প্রতিরক্ষা বাহিনীর সদস্যদের অগ্রাধিকার | উচ্চতা: ৫.৬\" | শিক্ষাগত যোগ্যতা: SSC", price8h: "৳১৬,০০০", price12h: "৳২০,০০০" },
    { id: 5, cat: "supervisor", name: "5. Security In charge — সিকিউরিটি ইনচার্জ", desc: "Defence Background — প্রতিরক্ষা বাহিনীতে দীর্ঘ অভিজ্ঞতা সম্পন্ন চৌকস ইনচার্জ", price8h: "৳২০,০০০", price12h: "৳২৫,০০০" },
    { id: 6, cat: "lady", name: "6. Lady Guard — লেডি গার্ড (মহিলা গার্ড)", desc: "উচ্চতা: ন্যূনতম ৫.২\" | শিক্ষাগত যোগ্যতা: GSC/SSC | মহিলা কর্মী ও দর্শনার্থীদের চেকিং ও নিরাপত্তা", price8h: "৳১২,০০০", price12h: "৳১৫,৫০০" },
    { id: 7, cat: "support", name: "7. Office Peon — অফিস পিয়ন", desc: "উচ্চতা: ন্যূনতম ৫.৫\" | শিক্ষাগত যোগ্যতা: GSC/SSC | অফিসের ফাইল ও দৈনন্দিন কাজে সহায়তাকারী", price8h: "৳১১,০০০", price12h: "৳১৪,০০০" },
    { id: 8, cat: "support", name: "8. Cleaner — ক্লিনার স্টাফ", desc: "উচ্চতা: ন্যূনতম ৫.৫\" | কারখানা, অফিস ও শোরুমের পরিচ্ছন্নতা নিশ্চিতকরণ", price8h: "আলোচনা সাপেক্ষে", price12h: "আলোচনা সাপেক্ষে" },
    { id: 9, cat: "armed", name: "9. Armed Guard (with short gun) — শর্ট গানসহ আর্মড গার্ড", desc: "উচ্চতা: ৫.৫\" | শিক্ষাগত যোগ্যতা: SSC | বৈধ শর্ট গানসহ প্রশিক্ষিত ও লাইসেন্সধারী সশস্ত্র গার্ড", price8h: "৳৬০,০০০", price12h: "৳৭০,০০০" },
    { id: 10, cat: "armed", name: "10. Armed Guard (with long gun) — লং গানসহ আর্মড গার্ড", desc: "উচ্চতা: ৫.৫\" | শিক্ষাগত যোগ্যতা: SSC | ব্যাংক, ক্যাশভ্যান ও ভিআইপি নিরাপত্তায় লং গানসহ আর্মড গার্ড", price8h: "৳৩৫,০০০", price12h: "৳৪৫,০০০" }
  ],
  about: {
    tag: "🛡️ আমাদের সম্পর্কে",
    title: "Hundred Security — বিশ্বস্ত নিরাপত্তা সেবা",
    desc: "মিল, কারখানা, বাসা-বাড়ি, হাউজিং সোসাইটি, ব্যাংক, শোরুম, অফিস ও ইভেন্টের জন্য প্রশিক্ষিত ও অভিজ্ঞ নিরাপত্তা কর্মী সরবরাহ করি।",
    features: [
      { icon: "🛡️", title: "বিশ্বস্ত সিকিউরিটি টিম", desc: "প্রশিক্ষিত ও চৌকস গার্ড, সুপারভাইজার ও ইনচার্জ।" },
      { icon: "🏭", title: "সব ধরনের প্রতিষ্ঠানে নিরাপত্তা", desc: "মিল, কারখানা, অফিস, শোরুম, ব্যাংক ও হাউজিং সোসাইটির জন্য সেবা।" },
      { icon: "⏰", title: "পেশাদার ডিউটি কভারেজ", desc: "৮ ঘণ্টা, ১২ ঘণ্টা এবং ২৪ ঘণ্টা কভারেজের সুবিধা।" }
    ]
  },
  reviews: [
    { text: "আমাদের কারখানায় Hundred Security-এর গার্ডরা অত্যন্ত সুশৃঙ্খলভাবে দায়িত্ব পালন করছেন।", name: "রফিকুল ইসলাম", location: "ঢাকা" },
    { text: "হাউজিং সোসাইটির নিরাপত্তায় লেডি গার্ডসহ বিশ্বস্ত ও দ্রুত সেবা পেয়েছি।", name: "করিম উদ্দিন", location: "চট্টগ্রাম" },
    { text: "ব্যাংক ও কর্পোরেট ইভেন্টের জন্য পেশাদার নিরাপত্তা ব্যবস্থাপনা ছিল প্রশংসনীয়।", name: "নাফিসা আক্তার", location: "সিলেট" }
  ]
};
