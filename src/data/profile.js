import aboutImage from '../assets/011.png';
import heroImage from '../assets/012.png';

export const profileData = {
  navName: 'DECHA TUNCHAEM',
  heroTitleTop: 'HI, I AM',
  heroTitleBottom: 'DECHA TUNCHAEM',
  heroDescription:
    'นักพัฒนาเว็บฝั่งฟรอนท์เอนด์ที่สนใจการออกแบบประสบการณ์ใช้งานที่ชัดเจน ใช้งานง่าย และมีคุณภาพในทุกหน้าจอ',
  aboutLead:
    'ผมเป็นนักพัฒนาเว็บไซต์ฝั่งฟรอนท์เอนด์ที่ทำงานอยู่ในกรุงเทพฯ กำลังมองหาโอกาสใหม่ที่ได้เติบโตและพัฒนาทักษะด้านวิศวกรรมซอฟต์แวร์อย่างต่อเนื่อง',
  aboutBody:
    'ชอบให้ความสำคัญกับการเข้าถึง (accessibility) การเขียนโค้ดที่ดูแลง่าย และการออกแบบที่ช่วยให้ผู้ใช้งานทำงานได้ลื่นไหลมากขึ้น ปัจจุบันกำลังเรียนรู้ React และการออกแบบ UI/UX เพิ่มเติมอยู่เสมอ เวลาว่างชอบเล่นฟุตบอล ถ่ายภาพ และทดลองทำโปรเจ็กต์เล็กๆ เพื่อฝึกทักษะใหม่',
  capabilitiesDescription:
    'ผมมีความสนใจในการพัฒนาเว็บที่ทั้งน่าใช้งาน ดูดี และตอบโจทย์การใช้งานจริง โดยเน้นงานฝั่ง Front-End การจัดโครงสร้าง UI และการทำงานร่วมกับ API',
  capabilities: [
    'HTML',
    'CSS',
    'JavaScript',
    'Flutter',
    'Dart',
    'IoT',
    'React',
    'Database',
  ],
  experiences: [
    {
      role: 'Freelance Developer',
      period: 'Nov 2025 - Present',
      description:
        'พัฒนาและปรับปรุงส่วนติดต่อผู้ใช้สำหรับเว็บแอปพลิเคชันโดยใช้ React ดูแลการออกแบบหน้าเพจให้ตอบสนองต่อทุกอุปกรณ์ พร้อมจัดการโครงสร้างคอมโพเนนต์และสถานะเพื่อให้ทีมต่อยอดได้ง่ายขึ้น',
    },
    {
      role: 'Front-End Intern',
      period: 'Sep 2023 - Nov 2026',
      description:
        'พัฒนาฟีเจอร์ด้วย HTML, CSS และ JavaScript ร่วมกับทีมในการเชื่อมต่อข้อมูลจาก API และปรับปรุงงานด้าน accessibility ให้สอดคล้องกับมาตรฐานการใช้งานเบื้องต้น',
    },
  ],
  socialLinks: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/',
      icon: 'linkedin',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/',
      icon: 'github',
    },
  ],
  contactHref: 'mailto:decha@example.com',
  resumeHref: 'https://example.com/resume.pdf',
  heroImage,
  heroImageAlt: 'รูปโปรไฟล์หลัก',
  aboutImage,
  aboutImageAlt: 'รูปโปรไฟล์ลำดับที่สอง',
  footerText: `© ${new Date().getFullYear()} Created by SAU-Dev-Team`,
};
