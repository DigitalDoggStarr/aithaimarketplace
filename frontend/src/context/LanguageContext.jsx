import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'th' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

const translations = {
  en: {
    // Navbar
    'nav.aitools': 'AI Tools',
    'nav.tutorials': 'Tutorials',
    'nav.resources': 'Resources',
    'nav.makemoney': 'Make Money',
    'nav.login': 'Login',
    'nav.joinfree': 'Join Free',
    
    // Hero Section
    'hero.badge': 'Join 50,000+ AI Enthusiasts in Thailand',
    'hero.title': 'Everything You Need to',
    'hero.titleHighlight': 'Master AI in Thailand',
    'hero.subtitle': 'Discover the best AI tools, learn through expert tutorials, and connect with Thailand\'s thriving AI community. Your complete resource for AI integration and digital success.',
    'hero.search': 'Search AI tools, tutorials, or topics...',
    'hero.explore': 'Explore AI Tools',
    'hero.watch': 'Watch Tutorials',
    'hero.trusted': 'TRUSTED BY LEADING ORGANIZATIONS',
    
    // AI Tools Directory
    'tools.badge': 'AI Tools Directory',
    'tools.title': 'Discover the Best AI Tools',
    'tools.subtitle': 'Explore our curated collection of 500+ AI tools, carefully selected and categorized for the Thai market',
    'tools.popular': 'Popular Tools',
    'tools.recent': 'Recently Added',
    'tools.categories': 'Most Popular Categories',
    'tools.visit': 'Visit Tool',
    'tools.loadmore': 'Load More Tools',
    'tools.verified': 'Verified',
    
    // Tutorials
    'tutorials.badge': 'Video Tutorials',
    'tutorials.title': 'Learn AI from Expert Tutorials',
    'tutorials.subtitle': 'Watch comprehensive video guides on our YouTube channel @AIThaiCoFounder and master AI tools step-by-step',
    'tutorials.free': 'FREE',
    'tutorials.member': 'MEMBER',
    'tutorials.views': 'views',
    'tutorials.watch': 'Watch Now',
    'tutorials.subscribe': 'Subscribe to @AIThaiCoFounder',
    'tutorials.subscribedesc': 'Get weekly AI tutorials, tips, and insights delivered directly to your feed. Join our growing community of AI learners in Thailand!',
    'tutorials.subscribebtn': 'Subscribe on YouTube',
    
    // Educational Centers
    'education.badge': 'Partner Education Centers',
    'education.title': 'Learn from Thailand\'s Top AI Training Centers',
    'education.subtitle': 'Connect with established education centers offering comprehensive AI courses, certifications, and hands-on training programs',
    'education.courses': 'Courses',
    'education.students': 'Students',
    'education.visit': 'Visit Center',
    'education.partner': 'Are you an AI Education Center?',
    'education.partnerdesc': 'Partner with AiThaiMarketPlace.xyz to reach thousands of AI learners across Thailand. Let\'s grow the AI community together!',
    'education.partnerbtn': 'Become a Partner',
    
    // Digital Marketing
    'marketing.badge': 'Make Money Online',
    'marketing.title': 'Digital Marketing & Making Money with AI',
    'marketing.subtitle': 'Learn how to leverage AI tools for digital marketing success. From affiliate marketing to creating digital products, discover proven strategies to earn income online.',
    'marketing.articles': 'articles',
    'marketing.learnmore': 'Learn More',
    'marketing.ctatitle': 'Complete the Loop: Learn. Apply. Earn.',
    'marketing.ctadesc': 'Understanding AI tools is just the beginning. Learn HOW to use them for your chosen digital marketing method and start earning an income. We provide the complete picture - from learning about products to implementing them for profit.',
    'marketing.start': 'Start Learning',
    'marketing.viewall': 'View All Topics',
    
    // Digital Products
    'products.badge': 'Digital Products',
    'products.title': 'Premium AI Resources & Templates',
    'products.subtitle': 'Access our exclusive collection of AI prompts, guides, and toolkits to accelerate your AI journey',
    'products.downloads': 'downloads',
    'products.purchase': 'Purchase Now',
    'products.info': 'All digital products come with lifetime access and regular updates.',
    'products.memberdisc': 'Members get exclusive discounts on all products!',
    
    // Community
    'community.title': 'Join Our Thriving AI Community',
    'community.subtitle': 'Connect with thousands of AI enthusiasts, get exclusive updates, and be part of Thailand\'s fastest-growing AI community',
    'community.newsletter': 'Email Newsletter',
    'community.newsletterdesc': 'Get the latest AI tools, tutorials, and news delivered directly to your inbox every week.',
    'community.newslettersub': 'Weekly AI insights & updates',
    'community.emailplaceholder': 'Enter your email',
    'community.skool': 'Skool Community',
    'community.skooldesc': 'Join our private Skool community for in-depth discussions, networking, and exclusive content.',
    'community.skoolsub': 'Exclusive member discussions',
    'community.joinskool': 'Join on Skool',
    'community.social': 'Follow Us on Social Media',
    'community.consultancy': 'Looking for professional AI integration services for your business?',
    'community.consultancylink': 'Explore Our AI Consultancy Services',
    
    // Footer
    'footer.description': 'Thailand\'s premier AI tools directory and learning platform. Empowering individuals and businesses to thrive in the AI era.',
    'footer.quicklinks': 'Quick Links',
    'footer.resources': 'Resources',
    'footer.contact': 'Get in Touch',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.contactus': 'Contact'
  },
  th: {
    // Navbar
    'nav.aitools': 'เครื่องมือ AI',
    'nav.tutorials': 'บทเรียน',
    'nav.resources': 'ทรัพยากร',
    'nav.makemoney': 'สร้างรายได้',
    'nav.login': 'เข้าสู่ระบบ',
    'nav.joinfree': 'เข้าร่วมฟรี',
    
    // Hero Section
    'hero.badge': 'เข้าร่วมกับผู้ที่ชื่นชอบ AI 50,000+ คนในประเทศไทย',
    'hero.title': 'ทุกสิ่งที่คุณต้องการเพื่อ',
    'hero.titleHighlight': 'เชี่ยวชาญ AI ในประเทศไทย',
    'hero.subtitle': 'ค้นพบเครื่องมือ AI ที่ดีที่สุด เรียนรู้จากบทเรียนของผู้เชี่ยวชาญ และเชื่อมต่อกับชุมชน AI ที่เติบโตในประเทศไทย แหล่งข้อมูลครบครันสำหรับการบูรณาการ AI และความสำเร็จทางดิจิทัล',
    'hero.search': 'ค้นหาเครื่องมือ AI, บทเรียน หรือหัวข้อ...',
    'hero.explore': 'สำรวจเครื่องมือ AI',
    'hero.watch': 'ดูบทเรียน',
    'hero.trusted': 'ได้รับความไว้วางใจจากองค์กรชั้นนำ',
    
    // AI Tools Directory
    'tools.badge': 'ไดเรกทอรีเครื่องมือ AI',
    'tools.title': 'ค้นพบเครื่องมือ AI ที่ดีที่สุด',
    'tools.subtitle': 'สำรวจคอลเลกชันที่คัดสรรมาอย่างดีของเครื่องมือ AI 500+ รายการสำหรับตลาดไทย',
    'tools.popular': 'เครื่องมือยอดนิยม',
    'tools.recent': 'เพิ่มเมื่อเร็วๆ นี้',
    'tools.categories': 'หมวดหมู่ยอดนิยม',
    'tools.visit': 'เยี่ยมชมเครื่องมือ',
    'tools.loadmore': 'โหลดเพิ่มเติม',
    'tools.verified': 'ยืนยันแล้ว',
    
    // Tutorials
    'tutorials.badge': 'บทเรียนวิดีโอ',
    'tutorials.title': 'เรียนรู้ AI จากบทเรียนของผู้เชี่ยวชาญ',
    'tutorials.subtitle': 'ดูคู่มือวิดีโอที่ครอบคลุมบนช่อง YouTube @AIThaiCoFounder และเชี่ยวชาญเครื่องมือ AI ทีละขั้นตอน',
    'tutorials.free': 'ฟรี',
    'tutorials.member': 'สมาชิก',
    'tutorials.views': 'ครั้ง',
    'tutorials.watch': 'ดูเลย',
    'tutorials.subscribe': 'สมัครสมาชิก @AIThaiCoFounder',
    'tutorials.subscribedesc': 'รับบทเรียน AI เคล็ดลับและข้อมูลเชิงลึกส่งตรงถึงฟีดของคุณทุกสัปดาห์ เข้าร่วมชุมชนผู้เรียนรู้ AI ที่กำลังเติบโตในประเทศไทย!',
    'tutorials.subscribebtn': 'สมัครสมาชิกบน YouTube',
    
    // Educational Centers
    'education.badge': 'ศูนย์การศึกษาพันธมิตร',
    'education.title': 'เรียนรู้จากศูนย์ฝึกอบรม AI ชั้นนำของประเทศไทย',
    'education.subtitle': 'เชื่อมต่อกับศูนย์การศึกษาที่มีชื่อเสียงซึ่งนำเสนอหลักสูตร AI ที่ครอบคลุม ใบรับรอง และโปรแกรมการฝึกอบรมแบบปฏิบัติ',
    'education.courses': 'หลักสูตร',
    'education.students': 'นักเรียน',
    'education.visit': 'เยี่ยมชมศูนย์',
    'education.partner': 'คุณเป็นศูนย์การศึกษา AI หรือไม่?',
    'education.partnerdesc': 'เป็นพันธมิตรกับ AiThaiMarketPlace.xyz เพื่อเข้าถึงผู้เรียน AI หลายพันคนทั่วประเทศไทย มาเติบโตชุมชน AI ไปด้วยกัน!',
    'education.partnerbtn': 'เป็นพันธมิตร',
    
    // Digital Marketing
    'marketing.badge': 'สร้างรายได้ออนไลน์',
    'marketing.title': 'การตลาดดิจิทัล & การสร้างรายได้ด้วย AI',
    'marketing.subtitle': 'เรียนรู้วิธีใช้เครื่องมือ AI เพื่อความสำเร็จในการตลาดดิจิทัล ตั้งแต่การตลาดแบบแอฟฟิลิเอตไปจนถึงการสร้างผลิตภัณฑ์ดิจิทัล ค้นพบกลยุทธ์ที่พิสูจน์แล้วในการสร้างรายได้ออนไลน์',
    'marketing.articles': 'บทความ',
    'marketing.learnmore': 'เรียนรู้เพิ่มเติม',
    'marketing.ctatitle': 'เติมเต็มวงจร: เรียนรู้ นำไปใช้ สร้างรายได้',
    'marketing.ctadesc': 'การเข้าใจเครื่องมือ AI เป็นเพียงจุดเริ่มต้น เรียนรู้วิธีใช้งานสำหรับวิธีการตลาดดิจิทัลที่คุณเลือกและเริ่มสร้างรายได้ เราให้ภาพรวมที่สมบูรณ์ - ตั้งแต่การเรียนรู้เกี่ยวกับผลิตภัณฑ์ไปจนถึงการนำไปใช้เพื่อผลกำไร',
    'marketing.start': 'เริ่มเรียนรู้',
    'marketing.viewall': 'ดูหัวข้อทั้งหมด',
    
    // Digital Products
    'products.badge': 'ผลิตภัณฑ์ดิจิทัล',
    'products.title': 'ทรัพยากร AI พรีเมียม & เทมเพลต',
    'products.subtitle': 'เข้าถึงคอลเลกชันพิเศษของพรอมต์ AI คู่มือ และชุดเครื่องมือเพื่อเร่งการเดินทาง AI ของคุณ',
    'products.downloads': 'ดาวน์โหลด',
    'products.purchase': 'ซื้อเลย',
    'products.info': 'ผลิตภัณฑ์ดิจิทัลทั้งหมดมาพร้อมการเข้าถึงตลอดชีพและการอัปเดตเป็นประจำ',
    'products.memberdisc': 'สมาชิกได้รับส่วนลดพิเศษสำหรับผลิตภัณฑ์ทั้งหมด!',
    
    // Community
    'community.title': 'เข้าร่วมชุมชน AI ที่เติบโต',
    'community.subtitle': 'เชื่อมต่อกับผู้ที่ชื่นชอบ AI หลายพันคน รับข้อมูลอัปเดตพิเศษ และเป็นส่วนหนึ่งของชุมชน AI ที่เติบโตเร็วที่สุดในประเทศไทย',
    'community.newsletter': 'จดหมายข่าวทางอีเมล',
    'community.newsletterdesc': 'รับเครื่องมือ AI บทเรียน และข่าวสารล่าสุดส่งตรงถึงกล่องจดหมายของคุณทุกสัปดาห์',
    'community.newslettersub': 'ข้อมูลเชิงลึก AI รายสัปดาห์',
    'community.emailplaceholder': 'กรอกอีเมลของคุณ',
    'community.skool': 'ชุมชน Skool',
    'community.skooldesc': 'เข้าร่วมชุมชน Skool ส่วนตัวของเราเพื่อการอภิปรายเชิงลึก การสร้างเครือข่าย และเนื้อหาพิเศษ',
    'community.skoolsub': 'การอภิปรายสมาชิกพิเศษ',
    'community.joinskool': 'เข้าร่วมบน Skool',
    'community.social': 'ติดตามเราบนโซเชียลมีเดีย',
    'community.consultancy': 'กำลังมองหาบริการบูรณาการ AI แบบมืออาชีพสำหรับธุรกิจของคุณหรือไม่?',
    'community.consultancylink': 'สำรวจบริการที่ปรึกษา AI ของเรา',
    
    // Footer
    'footer.description': 'ไดเรกทอรีเครื่องมือ AI และแพลตฟอร์มการเรียนรู้ชั้นนำของประเทศไทย เสริมพลังให้บุคคลและธุรกิจเพื่อเจริญรุ่งเรืองในยุค AI',
    'footer.quicklinks': 'ลิงก์ด่วน',
    'footer.resources': 'ทรัพยากร',
    'footer.contact': 'ติดต่อเรา',
    'footer.rights': 'สงวนลิขสิทธิ์',
    'footer.privacy': 'นโยบายความเป็นส่วนตัว',
    'footer.terms': 'ข้อกำหนดการให้บริการ',
    'footer.contactus': 'ติดต่อ'
  }
};
