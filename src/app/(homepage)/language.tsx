'use client';
import { useEffect, useState } from 'react';
const labels: Record<string, [string, string]> = {
  Home: ['होम', 'صفحہ اول'],
  Blockchain: ['ब्लॉकचेन', 'بلاک چین'],
  Community: ['समुदाय', 'کمیونٹی'],
  Technology: ['तकनीक', 'ٹیکنالوجی'],
  Roadmap: ['रोडमैप', 'روڈ میپ'],
  'Layer 2 Explorer': ['लेयर 2 एक्सप्लोरर', 'لیئر 2 ایکسپلورر'],
  'Pre-migration': ['माइग्रेशन से पहले', 'منتقلی سے پہلے'],
  'The Metanews migration': ['Metanews का बदलाव', 'Metanews کی منتقلی'],
  'View roadmap': ['रोडमैप देखें', 'روڈ میپ دیکھیں'],
  'What is post-quantum?': ['पोस्ट-क्वांटम क्या है?', 'پوسٹ کوانٹم کیا ہے؟'],
  'News & Posts': ['समाचार और पोस्ट', 'خبریں اور پوسٹس'],
  'Community Voices': ['समुदाय की राय', 'کمیونٹی کی رائے'],
  Collaborations: ['सहयोग', 'تعاون'],
  'Join as a Creator': ['क्रिएटर बनें', 'تخلیق کار بنیں'],
  'Blockchain Architecture': ['ब्लॉकचेन संरचना', 'بلاک چین کی ساخت'],
  'Potential Applications': ['संभावित उपयोग', 'ممکنہ استعمال'],
  'Research Hub': ['शोध केंद्र', 'تحقیقی مرکز'],
  'Layer 2 architecture': ['लेयर 2 संरचना', 'لیئر 2 کی ساخت'],
  'Post-quantum design': ['पोस्ट-क्वांटम डिज़ाइन', 'پوسٹ کوانٹم ڈیزائن'],
  'Preparing for a Post-Quantum World': [
    'पोस्ट-क्वांटम युग की तैयारी',
    'پوسٹ کوانٹم دور کی تیاری'
  ],
  'Building Beyond Today.': ['आज से आगे', 'آج سے آگے'],
  'Research • News • Innovation': [
    'शोध • समाचार • नवाचार',
    'تحقیق • خبریں • جدت'
  ],
  'Research • Innovation': ['शोध • नवाचार', 'تحقیق • جدت'],
  'Technology description': [
    'डिजिटल हस्ताक्षर और कुंजी विनिमय के मानक पढ़ें।',
    'ڈیجیٹل دستخط اور کلید کے تبادلے کے معیار پڑھیں۔'
  ],
  'Community description': [
    'समीक्षाएँ पढ़ें या नया प्रोजेक्ट सुझाएँ।',
    'جائزے پڑھیں یا نیا منصوبہ تجویز کریں۔'
  ],
  'Blockchain description': [
    'वर्तमान लेयर 2 से प्रस्तावित पोस्ट-क्वांटम लेयर 1 तक।',
    'موجودہ لیئر 2 سے مجوزہ پوسٹ کوانٹم لیئر 1 تک۔'
  ],
  Transactions: ['लेनदेन', 'لین دین'],
  Blocks: ['ब्लॉक', 'بلاکس'],
  Bridge: ['ब्रिज', 'برج'],
  'User Operations': ['उपयोगकर्ता गतिविधि', 'صارف کی سرگرمی'],
  'Top Accounts': ['शीर्ष खाते', 'نمایاں اکاؤنٹس'],
  Withdrawals: ['निकासी', 'رقم نکالنا'],
  'Verified Contracts': ['सत्यापित कॉन्ट्रैक्ट', 'تصدیق شدہ معاہدے'],
  Tokens: ['टोकन', 'ٹوکن'],
  'Token Transfers': ['टोकन ट्रांसफर', 'ٹوکن کی منتقلی'],
  'Gas Tracker': ['गैस ट्रैकर', 'گیس ٹریکر'],
  'Contract Verifier': ['कॉन्ट्रैक्ट सत्यापन', 'معاہدے کی تصدیق'],
  Faucet: ['फ़ॉसेट', 'فاسٹ'],
  SWAP: ['स्वैप', 'سویپ']
};
export function useLanguage() {
  const [lang, set] = useState('en');
  useEffect(() => {
    try {
      const saved = localStorage.getItem('mn-nav');
      if (saved === 'hi' || saved === 'ur') set(saved);
    } catch {}
  }, []);
  const t = (key: string) =>
    lang === 'en' ? key : labels[key]?.[lang === 'hi' ? 0 : 1] ?? key;
  return {
    lang,
    t,
    selector: (
      <select
        aria-label="Navigation language"
        value={lang}
        onChange={e => {
          set(e.target.value);
          try {
            localStorage.setItem('mn-nav', e.target.value);
          } catch {}
        }}
      >
        <option value="en">EN</option>
        <option value="hi">हिन्दी</option>
        <option value="ur">اردو</option>
      </select>
    )
  };
}
