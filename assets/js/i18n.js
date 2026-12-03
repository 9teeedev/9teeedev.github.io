'use strict';

(function () {
  const STORAGE_KEY = 'portfolio-lang';
  const SUPPORTED_LANGS = ['en', 'th'];
  const DEFAULT_LANG = 'en';

  const translations = {
    en: {
      'page.title': 'Phongsathorn Lansettha | Portfolio',

      'sidebar.name': 'Phongsathorn Lansettha',
      'sidebar.firstName': 'Phongsathorn',
      'sidebar.lastName': 'Lansettha',
      'sidebar.showContacts': 'Show Contacts',
      'sidebar.email': 'Email',
      'sidebar.phone': 'Phone',
      'sidebar.location': 'Location',
      'sidebar.address': 'Nong Kwang, Ban Muang, Sakon Nakhon 47140',

      'nav.about': 'About',
      'nav.resume': 'Resume',
      'nav.portfolio': 'Portfolio',
      'nav.contact': 'Contact',
      'nav.langSwitchAria': 'Switch language',

      'about.title': 'About me',
      'about.bio1': "I'm a third-year Computer Science student at Udon Rajabhat University (GPAX 3.85) with a passion for building software and designing backend systems. I have hands-on experience developing web systems, applications, database design and automation for organisations and clients.",
      'about.bio2': "I also bring algorithmic problem-solving skills from competing in ACM ICPC at the national level, and I'm always eager to learn new technologies and work with software development teams.",
      'about.serviceTitle': "What i'm doing",
      'about.service1.title': 'Backend & API Development',
      'about.service1.text': 'Building reliable RESTful APIs and server-side systems with Node.js, Next.js API Routes, and Prisma ORM.',
      'about.service2.title': 'Database & System Design',
      'about.service2.text': 'Designing relational schemas, ER diagrams, and data flows for PostgreSQL, Supabase, MySQL, and SQLite.',
      'about.service3.title': 'Automation & Integration',
      'about.service3.text': 'Connecting workflows and bots using n8n, LINE Messaging API, and scheduled SaaS automation.',
      'about.service4.title': 'Frontend & Deployment',
      'about.service4.text': 'Shipping responsive interfaces with React, Next.js, and Tailwind CSS on Docker, Linux VPS, and Cloudflare.',
      'about.techStackTitle': 'Tech Stack',

      'awards.title': 'Awards & Activities',
      'awards.1.title': 'National Software Competition (NSC), Thailand',
      'awards.1.result': 'Regional Winner, 2026',
      'awards.1.text': 'Built a working software prototype and won at the regional level, presenting the system architecture to the judges.',
      'awards.2.title': 'ACM ICPC',
      'awards.2.result': 'Regional & national rounds, 2026',
      'awards.2.text': 'Qualified for and competed in both rounds, solving data structure and algorithm problems under strict time limits.',
      'awards.3.title': 'Competitive Programming 2025',
      'awards.3.result': '3rd edition, Ubon Ratchathani',
      'awards.3.text': 'University-level programming contest held in Ubon Ratchathani province.',
      'awards.4.title': 'UDRU Startup Competition',
      'awards.4.result': '3rd place',
      'awards.4.text': 'Team member developing the business innovation concept and designing the prototype system architecture at university level.',
      'awards.5.title': 'Data Studio Workshop',
      'awards.5.result': 'Guest speaker · University Staff',
      'awards.5.text': 'Hands-on workshop on data visualization and digital tools using Google Looker Studio (Data Studio) for university staff.',
      'awards.6.title': 'Roblox Studio Workshop',
      'awards.6.result': 'Guest speaker · High School Students',
      'awards.6.text': 'Hands-on game development and scripting workshop using Roblox Studio for high school students.',

      'certs.title': 'Certificates',
      'certs.1.title': 'B1 Intermediate English',
      'certs.1.result': 'Udon Thani Rajabhat University · 2025',
      'certs.1.text': 'Completed the Udon Thani Rajabhat University English Test at B1 Intermediate Level.',
      'certs.2.title': 'Cybersecurity Foundation',
      'certs.2.result': 'NCSA / THNCA · 2025',
      'certs.2.text': 'Completed the 21-hour Cybersecurity Foundation Course via NCSA e-Learning.',
      'certs.3.title': 'AI Skills for All',
      'certs.3.result': 'NCSA & Microsoft Thailand · 2025',
      'certs.3.text': 'Completed the online AI Skills for All training program by NCSA and Microsoft Thailand.',
      'certs.4.title': 'Design Thinking in Practice',
      'certs.4.result': 'NIA & SET e-Learning · 2025',
      'certs.4.text': 'Completed the Design Thinking in Practice e-Learning course by NIA and the Stock Exchange of Thailand.',
      'certs.5.title': 'Entrepreneurial Mindset',
      'certs.5.result': 'NIA & SET e-Learning · 2025',
      'certs.5.text': 'Completed the Entrepreneurial Mindset e-Learning course by NIA and the Stock Exchange of Thailand.',
      'certs.6.title': 'Network & Security (Lv. 4–5)',
      'certs.6.result': 'TPQI · 2023 (5 Certificates)',
      'certs.6.text': 'Completed 5 competency training modules in Digital Industry: Network & Security (Level 4–5) by TPQI.',
      'certs.7.title': 'Investment Risk & Return',
      'certs.7.result': 'SET & SLF e-Learning · 2024',
      'certs.7.text': 'Completed the e-Learning course on investment returns and risk management by SET and SLF.',
      'certs.8.title': 'Investment Products',
      'certs.8.result': 'SET & SLF e-Learning · 2024',
      'certs.8.text': 'Completed the e-Learning course on investment product fundamentals by SET and SLF.',
      'certs.9.title': 'Portfolio Management',
      'certs.9.result': 'SET & SLF e-Learning · 2024',
      'certs.9.text': 'Completed the e-Learning course on resilient stock portfolio adjustment by SET and SLF.',

      'resume.title': 'Resume',
      'resume.educationTitle': 'Education',
      'resume.edu1.school': 'Udon Rajabhat University',
      'resume.edu1.period': '2024 — Present',
      'resume.edu1.desc': "Bachelor's degree in Computer Science, Faculty of Science and Technology (currently in year 3). GPAX: 3.85",
      'resume.edu2.school': 'Sawang Daen Din Technical College',
      'resume.edu2.period': '2021 — 2023',
      'resume.edu2.desc': 'Vocational certificate (ปวช.) in Information Technology.',
      'resume.experienceTitle': 'Experience',
      'resume.exp1.role': 'Student Intern, CP All Public Company Limited (7-Eleven)',
      'resume.exp1.period': 'Internship',
      'resume.exp1.desc': 'Managed product stock, kept the store front in order and served customers under company standards. Practised teamwork, on-the-spot problem solving and responsibility under pressure.',
      'resume.skillsTitle': 'My skills',
      'resume.skills.languages': 'Languages',
      'resume.skills.backendWeb': 'Backend & Web',
      'resume.skills.databases': 'Databases & Design',
      'resume.skills.automation': 'Automation & Infra',
      'resume.skills.aiSoft': 'AI & Soft Skills',
      'resume.skills.soft1': 'System Analysis & Design',
      'resume.skills.soft2': 'Technical Presentation',
      'resume.skills.humanLang': 'Human Languages',
      'resume.skills.thai': 'Thai (Native)',
      'resume.skills.english': 'English (B1)',

      'portfolio.title': 'Portfolio',
      'portfolio.selectCategory': 'Select category',
      'portfolio.filter.all': 'All',
      'portfolio.filter.webDesign': 'Web design',
      'portfolio.filter.applications': 'Applications',
      'portfolio.filter.webDev': 'Web development',
      'portfolio.project1.desc': 'Social media management and automated post scheduling SaaS platform.',
      'portfolio.project1.urlLabel': 'Visit Postkub',
      'portfolio.project2.desc': 'Historical and cultural information portal for the Sri Kotaboon Kingdom.',
      'portfolio.project2.urlLabel': 'Visit Srikotaboon',
      'portfolio.project3.desc': 'Online attendance and time-tracking system with QR check-in, participation verification, and database reporting.',
      'portfolio.project3.urlLabel': 'View on GitHub',
      'portfolio.project4.desc': 'Automated attendance system using real-time face detection and recognition to record check-ins accurately and reduce duplication.',
      'portfolio.project4.urlLabel': 'View on GitHub',

      'contact.title': 'Contact',
      'contact.formTitle': 'Contact Form',
      'contact.fullnamePlaceholder': 'Full name',
      'contact.emailPlaceholder': 'Email address',
      'contact.messagePlaceholder': 'Your Message',
      'contact.sendMessage': 'Send Message',
      'contact.error.fullname': 'Please enter your full name.',
      'contact.error.email': 'Please enter your email address.',
      'contact.error.emailInvalid': 'Please enter a valid email address.',
      'contact.error.message': 'Please enter your message.',
      'contact.error.required': 'This field is required.',
      'contact.mailtoSubject': 'Portfolio Contact from',
      'contact.mailtoNameLabel': 'Name',
      'contact.mailtoEmailLabel': 'Email',

      'modal.prevImage': 'Previous image',
      'modal.nextImage': 'Next image',
      'modal.close': 'Close modal'
    },

    th: {
      'page.title': 'พงษ์ศธร หลานเศรษฐา | พอร์ตโฟลิโอ',

      'sidebar.name': 'พงษ์ศธร หลานเศรษฐา',
      'sidebar.firstName': 'พงษ์ศธร',
      'sidebar.lastName': 'หลานเศรษฐา',
      'sidebar.showContacts': 'แสดงข้อมูลติดต่อ',
      'sidebar.email': 'อีเมล',
      'sidebar.phone': 'โทรศัพท์',
      'sidebar.location': 'ที่อยู่',
      'sidebar.address': 'ต.หนองกวั่ง อ.บ้านม่วง จ.สกลนคร 47140',

      'nav.about': 'เกี่ยวกับ',
      'nav.resume': 'ประวัติย่อ',
      'nav.portfolio': 'ผลงาน',
      'nav.contact': 'ติดต่อ',
      'nav.langSwitchAria': 'สลับภาษา',

      'about.title': 'เกี่ยวกับฉัน',
      'about.bio1': 'นักศึกษาชั้นปีที่ 3 สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยราชภัฏอุดรธานี (GPAX 3.85) ที่มีความหลงใหลในการพัฒนาซอฟต์แวร์และออกแบบระบบหลังบ้าน (Backend) มีประสบการณ์จริงในการพัฒนาระบบเว็บ แอปพลิเคชัน การออกแบบฐานข้อมูล และระบบอัตโนมัติ (Automation) ให้กับหน่วยงานและลูกค้า',
      'about.bio2': 'รวมถึงมีทักษะการแก้ปัญหาเชิงอัลกอริทึมจากการแข่งขัน ACM ICPC ระดับประเทศ พร้อมเรียนรู้เทคโนโลยีใหม่และทำงานร่วมกับทีมพัฒนาซอฟต์แวร์',
      'about.serviceTitle': 'สิ่งที่ฉันทำ',
      'about.service1.title': 'พัฒนา Backend และ API',
      'about.service1.text': 'พัฒนา RESTful API และระบบฝั่งเซิร์ฟเวอร์ที่มีเสถียรภาพด้วย Node.js, Next.js API Routes และ Prisma ORM',
      'about.service2.title': 'ออกแบบฐานข้อมูลและระบบ',
      'about.service2.text': 'ออกแบบโครงสร้างฐานข้อมูลเชิงสัมพันธ์, ER Diagram และ Data Flow สำหรับ PostgreSQL, Supabase, MySQL และ SQLite',
      'about.service3.title': 'ระบบอัตโนมัติและการเชื่อมต่อ',
      'about.service3.text': 'เชื่อมต่อเวิร์กโฟลว์และบอทด้วย n8n, LINE Messaging API และระบบตั้งเวลาอัตโนมัติบน SaaS',
      'about.service4.title': 'Frontend และ Deployment',
      'about.service4.text': 'พัฒนาหน้าเว็บ Responsive ด้วย React, Next.js และ Tailwind CSS พร้อมนำขึ้นระบบบน Docker, Linux VPS และ Cloudflare',
      'about.techStackTitle': 'เทคโนโลยีที่ใช้',

      'awards.title': 'รางวัล การแข่งขัน และกิจกรรม',
      'awards.1.title': 'การแข่งขันพัฒนาโปรแกรมคอมพิวเตอร์แห่งประเทศไทย (NSC)',
      'awards.1.result': 'รางวัลชนะเลิศระดับภาค, 2569',
      'awards.1.text': 'พัฒนาซอฟต์แวร์ต้นแบบที่ใช้งานได้จริงและผ่านการคัดเลือกเป็นผู้ชนะในระดับภูมิภาค พร้อมนำเสนอสถาปัตยกรรมซอฟต์แวร์ต่อคณะกรรมการ',
      'awards.2.title': 'ACM ICPC',
      'awards.2.result': 'ระดับภูมิภาคและระดับประเทศ, 2569',
      'awards.2.text': 'ผ่านการคัดเลือกและเข้าร่วมแข่งขันทั้งสองรอบ แสดงทักษะด้าน Data Structures และ Algorithms ในการแก้ปัญหาภายใต้เวลาจำกัด',
      'awards.3.title': 'Competitive Programming 2025',
      'awards.3.result': 'ครั้งที่ 3 จ.อุบลราชธานี',
      'awards.3.text': 'การแข่งขันเขียนโปรแกรมด้วยภาษาคอมพิวเตอร์ ระดับอุดมศึกษา ณ จังหวัดอุบลราชธานี',
      'awards.4.title': 'UDRU Startup Competition',
      'awards.4.result': 'รางวัลรองชนะเลิศอันดับ 2',
      'awards.4.text': 'ร่วมทีมพัฒนาแนวคิดนวัตกรรมธุรกิจและออกแบบโครงสร้างระบบต้นแบบในระดับมหาวิทยาลัย',
      'awards.5.title': 'วิทยากรอบรม Data Studio',
      'awards.5.result': 'วิทยากร · บุคลากรมหาวิทยาลัย',
      'awards.5.text': 'อบรมเชิงปฏิบัติการด้านการวิเคราะห์ข้อมูลและเครื่องมือดิจิทัลด้วย Google Looker Studio (Data Studio) ให้แก่บุคลากรมหาวิทยาลัย',
      'awards.6.title': 'วิทยากรอบรม Roblox Studio',
      'awards.6.result': 'วิทยากร · นักเรียนมัธยมศึกษา',
      'awards.6.text': 'อบรมเชิงปฏิบัติการด้านการพัฒนาเกมและการเขียนสคริปต์ด้วย Roblox Studio ให้แก่นักเรียนระดับมัธยมศึกษา',

      'certs.title': 'เกียรติบัตรและใบรับรอง',
      'certs.1.title': 'ภาษาอังกฤษระดับกลาง B1',
      'certs.1.result': 'มหาวิทยาลัยราชภัฏอุดรธานี · 2568',
      'certs.1.text': 'ผ่านการทดสอบวัดระดับภาษาอังกฤษ มหาวิทยาลัยราชภัฏอุดรธานี ระดับ B1 Intermediate',
      'certs.2.title': 'พื้นฐานความมั่นคงปลอดภัยไซเบอร์',
      'certs.2.result': 'สกมช. (NCSA / THNCA) · 2568',
      'certs.2.text': 'ผ่านการอบรมหลักสูตรพื้นฐานความมั่นคงปลอดภัยไซเบอร์ 21 ชั่วโมง ผ่านระบบ NCSA e-Learning',
      'certs.3.title': 'AI Skills for All',
      'certs.3.result': 'สกมช. และ Microsoft ประเทศไทย · 2568',
      'certs.3.text': 'ผ่านการอบรมออนไลน์หลักสูตร AI Skills for All โดย สกมช. และ Microsoft ประเทศไทย',
      'certs.4.title': 'Design Thinking in Practice',
      'certs.4.result': 'NIA และ SET e-Learning · 2568',
      'certs.4.text': 'ผ่านการอบรมออนไลน์หลักสูตรกระบวนการคิดเชิงออกแบบ โดย NIA และตลาดหลักทรัพย์แห่งประเทศไทย',
      'certs.5.title': 'Entrepreneurial Mindset',
      'certs.5.result': 'NIA และ SET e-Learning · 2568',
      'certs.5.text': 'ผ่านการอบรมออนไลน์หลักสูตรแนวคิดการเป็นผู้ประกอบการ โดย NIA และตลาดหลักทรัพย์แห่งประเทศไทย',
      'certs.6.title': 'เครือข่ายและความปลอดภัย (ระดับ 4–5)',
      'certs.6.result': 'สถาบันคุณวุฒิวิชาชีพ (TPQI) · 2566 (5 ใบรับรอง)',
      'certs.6.text': 'ผ่านการฝึกอบรมสมรรถนะด้านอุตสาหกรรมดิจิทัล สาขาเครือข่ายและความปลอดภัย ระดับ 4–5 จำนวน 5 หลักสูตร โดย TPQI',
      'certs.7.title': 'ผลตอบแทนและความเสี่ยงจากการลงทุน',
      'certs.7.result': 'SET และ กยศ. e-Learning · 2567',
      'certs.7.text': 'ผ่านหลักสูตร e-Learning ด้านผลตอบแทนและการบริหารความเสี่ยงจากการลงทุน โดยตลาดหลักทรัพย์ฯ และ กยศ.',
      'certs.8.title': 'ผลิตภัณฑ์การลงทุน',
      'certs.8.result': 'SET และ กยศ. e-Learning · 2567',
      'certs.8.text': 'ผ่านหลักสูตร e-Learning พื้นฐานผลิตภัณฑ์การลงทุน โดยตลาดหลักทรัพย์ฯ และ กยศ.',
      'certs.9.title': 'การบริหารพอร์ตการลงทุน',
      'certs.9.result': 'SET และ กยศ. e-Learning · 2567',
      'certs.9.text': 'ผ่านหลักสูตร e-Learning การปรับพอร์ตหุ้นให้ทนทานต่อความผันผวน โดยตลาดหลักทรัพย์ฯ และ กยศ.',

      'resume.title': 'ประวัติย่อ',
      'resume.educationTitle': 'ประวัติการศึกษา',
      'resume.edu1.school': 'มหาวิทยาลัยราชภัฏอุดรธานี',
      'resume.edu1.period': '2567 — ปัจจุบัน',
      'resume.edu1.desc': 'ระดับปริญญาตรี สาขาวิชาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์ (กำลังศึกษา ชั้นปีที่ 3) GPAX: 3.85',
      'resume.edu2.school': 'วิทยาลัยเทคนิคสว่างแดนดิน',
      'resume.edu2.period': '2564 — 2566',
      'resume.edu2.desc': 'ระดับประกาศนียบัตรวิชาชีพ (ปวช.) สาขาวิชาเทคโนโลยีสารสนเทศ',
      'resume.experienceTitle': 'ประสบการณ์ทำงาน',
      'resume.exp1.role': 'นักศึกษาฝึกงาน บริษัท ซีพี ออลล์ จำกัด (มหาชน) (7-Eleven)',
      'resume.exp1.period': 'ฝึกงาน',
      'resume.exp1.desc': 'บริหารจัดการสต็อกสินค้า ดูแลความเรียบร้อยหน้าร้าน และให้บริการลูกค้าภายใต้มาตรฐานองค์กร ฝึกฝนการทำงานเป็นทีม การแก้ไขปัญหาเฉพาะหน้า และความรับผิดชอบภายใต้สภาวะกดดัน',
      'resume.skillsTitle': 'ทักษะความสามารถ',
      'resume.skills.languages': 'ภาษาโปรแกรม',
      'resume.skills.backendWeb': 'Backend และเว็บ',
      'resume.skills.databases': 'ฐานข้อมูลและการออกแบบ',
      'resume.skills.automation': 'ระบบอัตโนมัติและโครงสร้างพื้นฐาน',
      'resume.skills.aiSoft': 'AI และทักษะเสริม',
      'resume.skills.soft1': 'วิเคราะห์และออกแบบระบบ',
      'resume.skills.soft2': 'การนำเสนอเชิงเทคนิค',
      'resume.skills.humanLang': 'ภาษาที่ใช้สื่อสาร',
      'resume.skills.thai': 'ภาษาไทย (ดีเยี่ยม)',
      'resume.skills.english': 'ภาษาอังกฤษ (ระดับ B1)',

      'portfolio.title': 'ผลงาน',
      'portfolio.selectCategory': 'เลือกหมวดหมู่',
      'portfolio.filter.all': 'ทั้งหมด',
      'portfolio.filter.webDesign': 'ออกแบบเว็บ',
      'portfolio.filter.applications': 'แอปพลิเคชัน',
      'portfolio.filter.webDev': 'พัฒนาเว็บ',
      'portfolio.project1.desc': 'แพลตฟอร์มบริหารจัดการและตั้งเวลาโพสต์โซเชียลมีเดียอัตโนมัติ (SaaS)',
      'portfolio.project1.urlLabel': 'เยี่ยมชม Postkub',
      'portfolio.project2.desc': 'เว็บไซต์เผยแพร่ข้อมูลทางประวัติศาสตร์และวัฒนธรรมอาณาจักรศรีโคตรบูร',
      'portfolio.project2.urlLabel': 'เยี่ยมชม Srikotaboon',
      'portfolio.project3.desc': 'ระบบบันทึกเวลาและเช็กชื่อออนไลน์ด้วย QR Code ตรวจสอบสถานะการเข้าร่วมงาน/เข้าเรียน พร้อมระบบจัดเก็บและสรุปผลข้อมูลผ่านฐานข้อมูล',
      'portfolio.project3.urlLabel': 'ดูบน GitHub',
      'portfolio.project4.desc': 'ระบบเช็กชื่ออัตโนมัติด้วยการตรวจจับและจดจำใบหน้าแบบเรียลไทม์ ลดความซ้ำซ้อนและเพิ่มความแม่นยำในการตรวจสอบตัวตน',
      'portfolio.project4.urlLabel': 'ดูบน GitHub',

      'contact.title': 'ติดต่อ',
      'contact.formTitle': 'แบบฟอร์มติดต่อ',
      'contact.fullnamePlaceholder': 'ชื่อ-นามสกุล',
      'contact.emailPlaceholder': 'อีเมล',
      'contact.messagePlaceholder': 'ข้อความของคุณ',
      'contact.sendMessage': 'ส่งข้อความ',
      'contact.error.fullname': 'กรุณากรอกชื่อ-นามสกุล',
      'contact.error.email': 'กรุณากรอกอีเมล',
      'contact.error.emailInvalid': 'กรุณากรอกอีเมลให้ถูกต้อง',
      'contact.error.message': 'กรุณากรอกข้อความ',
      'contact.error.required': 'กรุณากรอกข้อมูลในช่องนี้',
      'contact.mailtoSubject': 'ติดต่อจากพอร์ตโฟลิโอโดย',
      'contact.mailtoNameLabel': 'ชื่อ',
      'contact.mailtoEmailLabel': 'อีเมล',

      'modal.prevImage': 'ภาพก่อนหน้า',
      'modal.nextImage': 'ภาพถัดไป',
      'modal.close': 'ปิดหน้าต่าง'
    }
  };

  let currentLang = DEFAULT_LANG;
  const listeners = [];

  const normalizeLang = function (lang) {
    if (!lang) return null;
    const normalized = String(lang).toLowerCase().trim();
    return SUPPORTED_LANGS.includes(normalized) ? normalized : null;
  };

  const readStoredLang = function () {
    try {
      return normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    } catch (_err) {
      return null;
    }
  };

  const writeStoredLang = function (lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // ignore storage restrictions (e.g. private browsing / restricted file://)
    }
  };

  const readQueryLang = function () {
    try {
      const params = new URLSearchParams(window.location.search);
      return normalizeLang(params.get('lang'));
    } catch (_err) {
      return null;
    }
  };

  const t = function (key) {
    const dict = translations[currentLang] || translations[DEFAULT_LANG];
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    if (Object.prototype.hasOwnProperty.call(translations[DEFAULT_LANG], key)) {
      return translations[DEFAULT_LANG][key];
    }
    return key;
  };

  const applyTranslations = function () {
    document.documentElement.lang = currentLang;
    document.title = t('page.title');

    const textNodes = document.querySelectorAll('[data-i18n]');
    for (let i = 0; i < textNodes.length; i++) {
      const el = textNodes[i];
      el.textContent = t(el.dataset.i18n);
    }

    const titleNodes = document.querySelectorAll('[data-i18n-title]');
    for (let i = 0; i < titleNodes.length; i++) {
      const el = titleNodes[i];
      const key = el.dataset.i18nTitle || el.dataset.i18n;
      if (key) el.setAttribute('title', t(key));
    }

    const placeholderNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (let i = 0; i < placeholderNodes.length; i++) {
      const el = placeholderNodes[i];
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    }

    const ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (let i = 0; i < ariaNodes.length; i++) {
      const el = ariaNodes[i];
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    }

    const langButtons = document.querySelectorAll('[data-lang-btn]');
    for (let i = 0; i < langButtons.length; i++) {
      const btn = langButtons[i];
      const active = btn.dataset.langBtn === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  };

  const setLang = function (lang, options) {
    const target = normalizeLang(lang) || DEFAULT_LANG;
    const persist = !options || options.persist !== false;

    currentLang = target;
    if (persist) writeStoredLang(target);
    applyTranslations();

    for (let i = 0; i < listeners.length; i++) {
      listeners[i](currentLang);
    }
  };

  const init = function () {
    const queryLang = readQueryLang();
    const storedLang = readStoredLang();
    currentLang = queryLang || storedLang || DEFAULT_LANG;

    const langButtons = document.querySelectorAll('[data-lang-btn]');
    for (let i = 0; i < langButtons.length; i++) {
      langButtons[i].addEventListener('click', function () {
        const nextLang = this.dataset.langBtn;
        if (nextLang && nextLang !== currentLang) {
          setLang(nextLang);
        }
      });
    }

    applyTranslations();
  };

  window.portfolioI18n = {
    translations: translations,
    getLang: function () { return currentLang; },
    t: t,
    setLang: setLang,
    onChange: function (callback) {
      if (typeof callback === 'function') listeners.push(callback);
    },
    init: init
  };
})();
