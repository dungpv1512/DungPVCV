import type { CvSource } from './types';

/**
 * ★ SINGLE SOURCE OF TRUTH for everything shown on the site, in both languages.
 * Spec: openspec/specs/cv-content, openspec/specs/i18n.
 *
 * - Translatable text is a `{ vi, en }` pair; a missing language fails `npm run build`.
 * - Language-neutral data (dates, technology names, links, contact) is written once.
 * - Vietnamese text follows Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf, English text follows
 *   Pham_Van_Dung_CSharp_DotNet_CV.pdf (both at the repository root).
 * - Years of experience, durations and counts are computed (src/data/derive.ts).
 * - Lines marked "✎ editorial" are site copy that is not in the PDF CVs: review them freely.
 */
export const cv: CvSource = {
  site: {
    url: 'https://vandung.cv/', // site root: enables canonical, hreflang, og:url and og:image ('' to disable)
    themeColor: '#05050c',
    ogImage: { vi: 'og-image.png', en: 'og-image-en.png' },
  },

  person: {
    name: { vi: 'Phạm Văn Dũng', en: 'Pham Van Dung' },
    asciiName: 'Pham Van Dung',
    role: { vi: 'Lập trình viên C# / .NET', en: 'C# / .NET Developer' },
    focus: { vi: 'Backend & Fullstack', en: 'Backend & Fullstack Engineering' },
    location: {
      city: { vi: 'Hà Nội', en: 'Hanoi' },
      country: { vi: 'Việt Nam', en: 'Vietnam' },
      countryCode: 'VN',
      coordinates: '21.03° N · 105.85° E',
    },
    email: 'dungpv1512@gmail.com',
    phone: '+84 332 051 495',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dungpv1512' },
      // { label: 'GitHub', href: 'https://github.com/<username>' },
    ],
  },

  cvFile: {
    href: { vi: 'Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf', en: 'Pham_Van_Dung_CSharp_DotNet_CV.pdf' },
    meta: { vi: 'PDF · 2 trang', en: 'PDF · 2 pages' },
  },

  hero: {
    greeting: { vi: 'Xin chào, tôi là', en: "Hello, world. I'm" }, // ✎ editorial
    taglinePrefix: { vi: 'Tôi xây dựng', en: 'I build' }, // ✎ editorial
    // ✎ editorial — short phrases taken from the CV, typed in a loop under the name.
    phrases: [
      { vi: 'backend API C#/.NET', en: 'C#/.NET backend APIs' },
      { vi: 'giao diện Angular', en: 'Angular interfaces' },
      { vi: 'component React với Next.js', en: 'React components with Next.js' },
      { vi: 'tự động hóa quy trình', en: 'workflow automation' },
      { vi: 'nền tảng ứng dụng tái sử dụng', en: 'reusable application foundations' },
      { vi: 'điều phối triển khai với Redis lock', en: 'deployment orchestration with Redis locks' },
    ],
  },

  summary: {
    vi: 'Kỹ sư phần mềm với khoảng sáu năm kinh nghiệm phát triển (tính cả thời gian thực tập) trên các ứng dụng doanh nghiệp và chuyển đổi số. Có kinh nghiệm thực tế với C#/.NET, phát triển API và SQL Server, cùng nền tảng DevOps vững. Về frontend, thế mạnh là Angular (11 đến 20), đã làm thực tế với React và Next.js, có thể bắt nhịp nhanh với dự án React. Có kinh nghiệm xây dựng nền tảng ứng dụng tái sử dụng, tự động hóa quy trình, distributed lock bằng Redis cho điều phối triển khai, tối ưu hiệu năng, mentoring và làm dự án từ xa. Định hướng chuyên sâu backend C#/.NET và fullstack.',
    en: 'Software engineer with approximately six years of development experience, including an internship, across enterprise and digital transformation applications. Hands-on experience with C#/.NET, API development and SQL Server, backed by a strong DevOps background. On the frontend, strongest in Angular (11 to 20), with hands-on React and Next.js experience and quick ramp-up on React projects. Experienced in reusable application foundations, workflow automation, Redis-based distributed locking for deployment orchestration, performance optimization, mentoring and remote project delivery. Focused on C#/.NET backend and fullstack engineering.',
  },

  codeCard: {
    fileName: 'Engineer.cs',
    namespace: 'Portfolio',
    stack: ['C#', '.NET', 'SQL Server', 'Redis', 'Angular', 'React', 'Docker'],
  },

  // ✎ editorial — section headings and leads (kickers follow the CV headings).
  sections: {
    about: {
      nav: { vi: 'Giới thiệu', en: 'About' },
      kicker: { vi: 'Giới thiệu', en: 'About' },
      title: {
        vi: 'Chuyên sâu backend. *Vững fullstack.* Tư duy DevOps.',
        en: 'Backend-focused. *Fullstack-capable.* DevOps-minded.',
      },
      lead: {
        vi: 'Tôi chuyển yêu cầu nghiệp vụ thành thiết kế database, API và giao diện Angular, rồi đưa chúng lên môi trường development, staging và production.',
        en: 'I turn business requirements into database designs, APIs and Angular interfaces, then ship them to development, staging and production.',
      },
    },
    skills: {
      nav: { vi: 'Kỹ năng', en: 'Skills' },
      kicker: { vi: 'Kỹ năng chuyên môn', en: 'Skills' },
      title: { vi: 'Bộ công cụ cho *toàn bộ stack*.', en: 'A toolbox for *the whole stack*.' },
      lead: {
        vi: 'Từ service C#, SQL Server và Redis đến giao diện Angular, React và triển khai bằng Docker.',
        en: 'From C# services, SQL Server and Redis to Angular and React interfaces and Docker deployments.',
      },
    },
    experience: {
      nav: { vi: 'Kinh nghiệm', en: 'Experience' },
      kicker: { vi: 'Kinh nghiệm làm việc', en: 'Experience' },
      title: {
        vi: 'Từ thực tập sinh frontend đến *fullstack & DevOps*.',
        en: 'From frontend intern to *fullstack & DevOps*.',
      },
      lead: {
        vi: 'Sản phẩm doanh nghiệp và chuyển đổi số cho các công ty và khu vực công.',
        en: 'Enterprise and digital-transformation products for companies and the public sector.',
      },
    },
    projects: {
      nav: { vi: 'Dự án', en: 'Projects' },
      kicker: { vi: 'Dự án tiêu biểu', en: 'Selected projects' },
      title: { vi: 'Những sản phẩm tôi *đã góp sức xây dựng*.', en: 'Things I have *helped build*.' },
      lead: {
        vi: 'Nền tảng quy trình, tích hợp thanh toán, bảo tàng 3D và các side project quốc tế.',
        en: 'Workflow platforms, payment integrations, a 3D museum and international side projects.',
      },
    },
    honors: {
      nav: { vi: 'Thành tích', en: 'Honors' },
      kicker: { vi: 'Học vấn & thành tích', en: 'Education & honors' },
      title: { vi: 'Những *ghi nhận* trên hành trình.', en: 'Recognition *along the way*.' },
      lead: {
        vi: 'Thủ khoa tốt nghiệp, hai lần Nhân viên xuất sắc của năm và Mentor xuất sắc.',
        en: 'Valedictorian of my programme, Best Employee of the Year twice and Best Mentor.',
      },
    },
    contact: {
      nav: { vi: 'Liên hệ', en: 'Contact' },
      kicker: { vi: 'Liên hệ', en: 'Contact' },
      title: { vi: 'Cùng xây dựng điều gì đó *đáng tin cậy*.', en: "Let's build something *reliable*." },
      lead: {
        vi: 'Bạn đang có vị trí hoặc dự án backend C#/.NET hay fullstack? Rất vui được trao đổi với bạn.',
        en: 'Have a C#/.NET backend or fullstack role or project in mind? I would be glad to talk.',
      },
    },
  },

  skills: [
    {
      id: 'backend',
      title: { vi: 'Ngôn ngữ & backend', en: 'Languages & backend' },
      color: '#a78bfa',
      items: [
        'C#',
        '.NET Core',
        'ASP.NET Core MVC',
        'ASP.NET MVC',
        'SQL',
        { vi: 'Phát triển API', en: 'API development' },
        'OOP',
      ],
    },
    {
      id: 'data',
      title: { vi: 'Dữ liệu & tích hợp', en: 'Data & integration' },
      color: '#22d3ee',
      items: [
        'Microsoft SQL Server',
        'MySQL',
        'Redis (StackExchange.Redis)',
        'RabbitMQ',
        'Elasticsearch',
        'etcd',
        'Hangfire',
      ],
    },
    {
      id: 'frontend',
      title: { vi: 'Frontend', en: 'Frontend' },
      color: '#f472b6',
      // The PDFs list "React and Next.js (hands-on)" as one item; shown here as two chips.
      items: [
        { vi: 'Angular (11, 17, 20; thế mạnh chính)', en: 'Angular (11, 17, 20; primary)' },
        { vi: 'React (đã làm thực tế)', en: 'React (hands-on)' },
        { vi: 'Next.js (đã làm thực tế)', en: 'Next.js (hands-on)' },
        'Optimizely CMS',
        'TypeScript',
        'JavaScript',
        'NG-ZORRO',
        'Bootstrap',
        'Kendo UI',
        'HTML5',
        'SCSS',
        'Tailwind CSS',
        'Three.js',
      ],
    },
    {
      id: 'devops',
      title: { vi: 'DevOps & kiểm thử', en: 'DevOps & testing' },
      color: '#34d399',
      items: [
        'Docker',
        'Portainer',
        'Git',
        'xUnit',
        {
          vi: 'Triển khai môi trường development, staging và production',
          en: 'Development, staging & production deployment',
        },
      ],
    },
    {
      id: 'practices',
      title: { vi: 'Thực hành kỹ thuật', en: 'Engineering practices' },
      color: '#fbbf24',
      inSphere: false,
      countAsTech: false,
      items: [
        { vi: 'Xây dựng code nền tảng tái sử dụng', en: 'Reusable code foundations' },
        { vi: 'Tự động hóa quy trình', en: 'Workflow automation' },
        { vi: 'Distributed locking', en: 'Distributed locking' },
        { vi: 'Tối ưu hiệu năng', en: 'Performance optimization' },
        { vi: 'Phân tích yêu cầu', en: 'Requirements analysis' },
        { vi: 'Review code', en: 'Code review' },
        { vi: 'Viết tài liệu', en: 'Documentation' },
        { vi: 'Mentoring', en: 'Mentoring' },
        {
          vi: 'Ứng dụng AI trong phát triển phần mềm (Claude, Kiro)',
          en: 'AI-assisted engineering (Claude, Kiro)',
        },
      ],
    },
  ],

  experience: [
    {
      company: 'iDAS',
      role: { vi: 'Lập trình viên Fullstack & DevOps', en: 'Fullstack Developer & DevOps' },
      start: '2024-04',
      bullets: [
        {
          vi: 'Phát triển và bảo trì backend API C#/.NET và giao diện Angular cho eISO, gồm biểu mẫu động cho công việc trong quy trình, lập kế hoạch quy trình, tự động thực thi quy trình và phân quyền động.',
          en: 'Develop and maintain C#/.NET backend APIs and Angular interfaces for eISO, including dynamic forms for workflow tasks, workflow planning, automated process execution and dynamic authorization.',
        },
        {
          vi: 'Xây dựng nền tảng ứng dụng tái sử dụng, giảm khối lượng code lặp lại và tăng tốc độ ra tính năng cho cả nhóm phát triển.',
          en: 'Build reusable application foundations that reduce repetitive implementation work and accelerate feature delivery across the development team.',
        },
        {
          vi: 'Tự động hóa điều phối triển khai, tích hợp Portainer và Nginx Proxy Manager; dùng khóa nguyên tử Redis (StackExchange.Redis) để ngăn các lượt triển khai chồng chéo.',
          en: 'Implement automated deployment orchestration integrating Portainer and Nginx Proxy Manager; use Redis atomic locking with StackExchange.Redis to prevent overlapping deployment operations.',
        },
        {
          vi: 'Bổ sung background service định kỳ kiểm tra thời điểm khóa triển khai, hỗ trợ phát hiện và dọn dẹp khóa bị treo (stale lock).',
          en: 'Add a background service to periodically check deployment-lock timestamps and support the identification and cleanup of stale locks.',
        },
        {
          vi: 'Cải thiện hiệu năng backend bằng caching và giảm vòng lặp không cần thiết trong nghiệp vụ; tăng độ phản hồi frontend bằng tối ưu change detection và render component trong Angular.',
          en: 'Improve backend processing through caching and by reducing unnecessary iterations in business logic; improve frontend responsiveness through Angular change-detection and component-rendering optimization.',
        },
        {
          vi: 'Chuyển yêu cầu nghiệp vụ thành thiết kế database, API và giao diện; triển khai ứng dụng lên môi trường development, staging và production bằng Docker và Portainer.',
          en: 'Translate business requirements into database designs, APIs and UI features; deploy applications to development, staging and production environments using Docker and Portainer.',
        },
        {
          vi: 'Xây dựng quy tắc code riêng cho dự án, AI skill tái sử dụng và tài liệu kỹ thuật cho Claude và Kiro, giúp code nhất quán và tối ưu hơn.',
          en: 'Create project-specific coding rules, reusable AI skills and technical documentation for Claude and Kiro to support consistent development and code optimization.',
        },
      ],
    },
    {
      company: 'BKHolding',
      role: {
        vi: 'Lập trình viên Fullstack & Trưởng nhóm Frontend',
        en: 'Fullstack Developer & Frontend Team Leader',
      },
      start: '2020-10',
      end: '2024-04',
      bullets: [
        {
          vi: 'Đi lên từ thực tập sinh frontend thành lập trình viên fullstack, làm tính năng Angular và .NET cho các ứng dụng doanh nghiệp và khu vực công.',
          en: 'Progressed from frontend intern to fullstack developer, delivering Angular and .NET features for enterprise and public-sector applications.',
        },
        {
          vi: 'Tham gia phát triển Smart Work và nghiên cứu đóng gói code Angular tái sử dụng cho các dự án.',
          en: 'Contributed to Smart Work and researched packaging of reusable Angular code for project development.',
        },
        {
          vi: 'Phát triển API tích hợp thanh toán, viết tài liệu API và phối hợp với nhóm frontend.',
          en: 'Developed payment integration APIs, documented interfaces and collaborated with frontend teams.',
        },
        {
          vi: 'Kèm cặp thực tập sinh, review code, soạn tài liệu đào tạo Angular, điều phối công việc với BA và QA, triển khai ứng dụng lên môi trường test bằng Docker.',
          en: 'Mentored interns, reviewed code, created Angular training materials, coordinated tasks with BA and QA teams, and deployed applications to test environments with Docker.',
        },
      ],
    },
  ],

  projects: [
    {
      name: 'eISO',
      subtitle: { vi: 'Nền tảng quản lý quy trình doanh nghiệp', en: 'Enterprise Workflow & Management Platform' },
      period: { start: '2024', end: '2026' },
      stack: ['.NET', 'Angular 20', 'TypeScript', 'SQL Server', 'Redis', 'Docker'],
      teamSize: 8,
      purpose: {
        vi: 'Số hóa quy trình quản lý theo ISO cho VEAM, EVNHCMC và Công ty Than Vàng Danh – Vinacomin.',
        en: "Digitizes ISO-based management workflows for VEAM, EVNHCMC and Vinacomin's Vang Danh Coal Company.",
      },
      contribution: {
        vi: 'Phát triển backend API và giao diện Angular cho biểu mẫu động, công việc trong quy trình, lập kế hoạch quy trình, tự động thực thi và phân quyền động. Xây dựng nền tảng tái sử dụng cho quy trình cấu hình được.',
        en: 'Developed backend APIs and Angular UI for dynamic forms and workflow tasks, workflow planning, automated execution and dynamic authorization. Contributed reusable foundations for configurable business processes.',
      },
      featured: true,
    },
    {
      name: 'UCLA',
      subtitle: { vi: 'Phát triển phần mềm', en: 'Software Development' },
      period: { start: '2025-12', end: 'present' },
      stack: ['Angular', 'ASP.NET Core MVC', 'Microsoft SQL Server'],
      purpose: {
        vi: 'Hỗ trợ quy trình hành chính của trường đại học, gồm quản lý quỹ và báo cáo sáng chế công nghệ.',
        en: 'Supports university administrative workflows, including fund management and technology invention reporting.',
      },
      contribution: {
        vi: 'Phát triển, bảo trì tính năng và sửa lỗi module Fund Management và Technology Invention Report.',
        en: 'Develop and maintain features and resolve defects in Fund Management and Technology Invention Report modules.',
      },
      client: 'University of California, Los Angeles',
      tags: [
        { vi: 'Làm từ xa', en: 'Remote' },
        { vi: 'Side project', en: 'Side project' },
      ],
      link: { label: 'ucla.edu', href: 'https://www.ucla.edu' },
    },
    {
      name: 'GECU',
      subtitle: { vi: 'Website quỹ tín dụng', en: 'Credit Union Website' },
      period: { start: '2025' },
      stack: ['React', 'Next.js', 'Optimizely CMS'],
      purpose: {
        vi: 'Website của GECU, quỹ tín dụng tại El Paso, Texas (Mỹ) với hơn 400.000 thành viên.',
        en: 'Public website of GECU, a credit union in El Paso, Texas, with 400,000+ members.',
      },
      contribution: {
        vi: 'Phát triển các component UI bằng React với Next.js và tích hợp vào Optimizely CMS.',
        en: 'Developed React UI components with Next.js and integrated them with Optimizely CMS.',
      },
      tags: [
        { vi: 'Làm từ xa', en: 'Remote' },
        { vi: 'Side project', en: 'Side project' },
      ],
      link: { label: 'gecu.com', href: 'https://www.gecu.com' },
    },
    {
      name: 'Industracom',
      subtitle: { vi: 'Sàn thương mại B2B của Úc', en: 'Australian B2B Marketplace' },
      period: { start: '2023', end: '2025-11' },
      stack: ['.NET Framework', 'ASP.NET MVC', 'SQL Server', 'JavaScript'],
      teamSize: 8,
      purpose: {
        vi: 'Kết nối người mua và nhà cung cấp doanh nghiệp tại Úc qua sàn B2B trực tuyến.',
        en: 'Connects Australian business buyers and suppliers through an online B2B marketplace.',
      },
      contribution: {
        vi: 'Phát triển tính năng và sửa lỗi cho cổng khách hàng, dashboard nhà cung cấp và trang quản trị.',
        en: 'Built features and fixed defects across the customer portal, vendor dashboard and admin site.',
      },
      tags: [{ vi: 'Side project', en: 'Side project' }],
    },
    {
      name: 'Payment Gateway',
      subtitle: { vi: 'Vishipel', en: 'Vishipel' },
      period: { start: '2023' },
      stack: ['.NET Core', 'Angular 11', 'SQL Server', 'Docker'],
      teamSize: 4,
      purpose: {
        vi: 'Cung cấp giao diện chung để tích hợp thanh toán trực tuyến vào các ứng dụng nghiệp vụ.',
        en: 'Provides a common interface for integrating online payments into business applications.',
      },
      contribution: {
        vi: 'Tích hợp Viettel Money, VNPay; phát triển backend API, cổng thanh toán và tài liệu API cho frontend.',
        en: 'Integrated Viettel Money and VNPay; developed backend APIs and the payment portal; documented APIs for frontend integration.',
      },
    },
    {
      name: 'IT Helpdesk',
      subtitle: { vi: 'Vishipel', en: 'Vishipel' },
      period: { start: '2022', end: '2023' },
      stack: ['.NET Core', 'Angular 11', 'SQL Server', 'Docker'],
      teamSize: 4,
      purpose: {
        vi: 'Tập trung yêu cầu hỗ trợ IT và theo dõi ticket để điều phối xử lý sự cố.',
        en: 'Centralizes IT support requests and ticket tracking to coordinate issue resolution.',
      },
      contribution: {
        vi: 'Mở rộng Smart Work cho quản lý ticket IT, điều phối công việc và triển khai lên môi trường test.',
        en: 'Extended Smart Work for IT ticketing, coordinated tasks and deployed to test environments.',
      },
    },
    {
      name: 'Smart Work',
      subtitle: { vi: 'Sản phẩm lõi cho doanh nghiệp', en: 'Core Enterprise Product' },
      period: { start: '2021', end: '2023' },
      stack: ['.NET Core', 'Angular 11', 'SQL Server', 'Hangfire'],
      teamSize: 4,
      purpose: {
        vi: 'Nền tảng tái sử dụng cho quản lý công việc doanh nghiệp và các ứng dụng nghiệp vụ riêng.',
        en: 'Provides a reusable foundation for enterprise work management and business-specific applications.',
      },
      contribution: {
        vi: 'Phát triển giao diện, tích hợp backend API quản lý dữ liệu; nghiên cứu công nghệ, sửa lỗi sản phẩm lõi.',
        en: 'Developed UI and integrated backend APIs for data management; researched technologies and resolved core product defects.',
      },
    },
    {
      name: 'Smart Museum',
      subtitle: { vi: 'Bảo tàng tỉnh Ninh Bình', en: 'Ninh Binh Museum' },
      period: { start: '2021' },
      stack: ['Three.js', 'Angular 11', '.NET Core', 'SQL Server', 'Hangfire'],
      teamSize: 10,
      purpose: {
        vi: 'Đưa hiện vật bảo tàng lên môi trường số qua bộ sưu tập số và trình diễn 3D tương tác.',
        en: 'Makes museum exhibits accessible online through digital collections and interactive 3D visualization.',
      },
      contribution: {
        vi: 'Phát triển giao diện và API cho bảo tàng, gồm trình xem hiện vật 3D bằng Three.js.',
        en: 'Developed museum UI and API features, including a Three.js-based 3D artifact viewer.',
      },
      link: { label: 'baotangtinh.ninhbinh.gov.vn', href: 'https://baotangtinh.ninhbinh.gov.vn' },
    },
  ],

  otherProjects: [
    { name: { vi: 'Smart File', en: 'Smart File' }, description: { vi: 'Quản lý hồ sơ số', en: 'Digital file management' } },
    {
      name: { vi: 'Ecopark Tree Management', en: 'Ecopark Tree Management' },
      description: { vi: 'Quản lý tài sản cây xanh', en: 'Green asset management' },
    },
    {
      name: { vi: 'Tuyên Quang', en: 'Tuyen Quang' },
      description: { vi: 'Quản lý hoạt động công dân', en: 'Citizen activity management' },
    },
    {
      name: { vi: 'Thư viện số Bắc Giang', en: 'Bac Giang Digital Library' },
      description: { vi: 'Tài nguyên giáo dục', en: 'Educational resources' },
    },
    { name: { vi: 'Báo Ninh Bình', en: 'Ninh Binh Newspaper' }, description: { vi: 'Báo điện tử', en: 'Online news' } },
  ],

  projectFilters: ['Angular', 'React', 'Docker', 'Redis', 'Hangfire', 'Three.js'],

  highlightTerms: {
    vi: [
      'C#/.NET',
      'Angular',
      'React',
      'Next.js',
      '.NET',
      'eISO',
      'Smart Work',
      'nền tảng ứng dụng tái sử dụng',
      'Tự động hóa điều phối triển khai',
      'Portainer',
      'Nginx Proxy Manager',
      'khóa nguyên tử Redis',
      'StackExchange.Redis',
      'background service',
      'caching',
      'change detection',
      'Docker',
      'Claude',
      'Kiro',
      'API tích hợp thanh toán',
      'Kèm cặp thực tập sinh',
    ],
    en: [
      'C#/.NET',
      'Angular',
      'React',
      'Next.js',
      '.NET',
      'eISO',
      'Smart Work',
      'reusable application foundations',
      'automated deployment orchestration',
      'Portainer',
      'Nginx Proxy Manager',
      'Redis atomic locking',
      'StackExchange.Redis',
      'background service',
      'caching',
      'change-detection',
      'Docker',
      'Claude',
      'Kiro',
      'payment integration APIs',
      'Mentored interns',
    ],
  },

  education: [
    {
      school: {
        vi: 'Hệ thống Đào tạo Lập trình viên Quốc tế Aptech',
        en: 'Aptech International Programmer Training System',
      },
      field: { vi: 'Công nghệ thông tin', en: 'Information Technology' },
      period: { start: '2019', end: '2022' },
      distinction: { vi: 'Thủ khoa tốt nghiệp (2022)', en: 'Valedictorian (2022)' },
      project: {
        name: 'A1-CLOTHES',
        year: '2019',
        description: {
          vi: 'Website thương mại điện tử thời trang. Trưởng nhóm 4 người, thiết kế database và giao diện, phát triển tính năng và review code.',
          en: 'Clothing e-commerce website. Led a four-person team, designed database and UI, developed features and reviewed code.',
        },
        stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'Bootstrap 4', 'JavaScript', 'jQuery'],
      },
    },
  ],

  honors: [
    {
      title: { vi: 'Thủ khoa tốt nghiệp', en: 'Valedictorian' },
      year: '2022',
      context: { vi: 'Aptech · Công nghệ thông tin', en: 'Aptech · Information Technology' },
    },
    { title: { vi: 'Nhân viên xuất sắc của năm', en: 'Best Employee of the Year' }, year: '2021' },
    { title: { vi: 'Nhân viên xuất sắc của năm', en: 'Best Employee of the Year' }, year: '2022' },
    { title: { vi: 'Mentor xuất sắc', en: 'Best Mentor' }, year: '2023' },
  ],

  languages: [
    { name: { vi: 'Tiếng Việt', en: 'Vietnamese' }, code: 'vi', level: { vi: 'Bản ngữ', en: 'Native' } },
    {
      name: { vi: 'Tiếng Anh', en: 'English' },
      code: 'en',
      level: { vi: 'Đọc và viết tài liệu kỹ thuật', en: 'Technical documentation reading and writing' },
    },
  ],

  ui: {
    skipToContent: { vi: 'Bỏ qua, đến nội dung chính', en: 'Skip to content' },
    backToTopBrand: { vi: 'về đầu trang', en: 'back to top' },
    sectionsNav: { vi: 'Các mục', en: 'Sections' },
    language: { vi: 'Ngôn ngữ', en: 'Language' },
    heroNav: { vi: 'Xin chào', en: 'Hello' },
    techStack: { vi: 'Công nghệ sử dụng', en: 'Tech stack' },
    motion: { vi: 'Hiệu ứng', en: 'Motion' },
    motionTurnOff: { vi: 'Tắt hiệu ứng chuyển động', en: 'Turn animations off' },
    motionTurnOn: { vi: 'Bật hiệu ứng chuyển động', en: 'Turn animations on' },
    downloadCv: { vi: 'Tải CV', en: 'Download CV' },
    viewProjects: { vi: 'Xem dự án', en: 'View projects' },
    getInTouch: { vi: 'Liên hệ', en: 'Get in touch' },
    openMenu: { vi: 'Mở menu', en: 'Open menu' },
    closeMenu: { vi: 'Đóng menu', en: 'Close menu' },
    current: { vi: 'Hiện tại', en: 'Current' },
    present: { vi: 'nay', en: 'Present' },
    scroll: { vi: 'Cuộn', en: 'Scroll' },
    featured: { vi: 'Nổi bật', en: 'Featured' },
    purpose: { vi: 'Mục đích', en: 'Purpose' },
    contribution: { vi: 'Đóng góp', en: 'Contribution' },
    client: { vi: 'Khách hàng', en: 'Client' },
    teamSize: { vi: 'Nhóm {n} người', en: '{n}-person team' },
    allFilter: { vi: 'Tất cả', en: 'All' },
    filterLabel: { vi: 'Lọc dự án theo công nghệ', en: 'Filter projects by technology' },
    projectShownOne: { vi: 'Đang hiển thị 1 dự án', en: '1 project shown' },
    projectsShownMany: { vi: 'Đang hiển thị {n} dự án', en: '{n} projects shown' },
    otherProjects: { vi: 'Dự án khác', en: 'Other projects' },
    education: { vi: 'Học vấn', en: 'Education' },
    honors: { vi: 'Thành tích', en: 'Honors' },
    languages: { vi: 'Ngoại ngữ', en: 'Languages' },
    academicProject: { vi: 'Đồ án', en: 'Academic project' },
    email: { vi: 'Email', en: 'Email' },
    phone: { vi: 'Điện thoại', en: 'Phone' },
    location: { vi: 'Địa điểm', en: 'Location' },
    resume: { vi: 'CV', en: 'Résumé' },
    copyEmail: { vi: 'Sao chép địa chỉ email', en: 'Copy email address' },
    copy: { vi: 'Sao chép', en: 'Copy' },
    copied: { vi: 'Đã sao chép!', en: 'Copied!' },
    backToTop: { vi: 'Lên đầu trang', en: 'Back to top' },
    builtWith: {
      vi: 'Xây dựng bằng Three.js, TypeScript & Vite · đặc tả bằng OpenSpec',
      en: 'Built with Three.js, TypeScript & Vite · specs in OpenSpec',
    },
    sphereHint: {
      vi: 'Kéo để xoay · rê chuột vào nhóm để làm nổi bật',
      en: 'Drag to spin · hover a group to highlight',
    },
    codeCaption: { vi: 'Một record C# tóm tắt hồ sơ', en: 'A C# record that summarises the profile' },
    stats: {
      years: { vi: 'Năm kinh nghiệm', en: 'Years of experience' },
      projects: { vi: 'Dự án', en: 'Projects' },
      technologies: { vi: 'Công nghệ & công cụ', en: 'Technologies & tools' },
      honors: { vi: 'Thành tích & giải thưởng', en: 'Honors & awards' },
    },
    duration: {
      year: { vi: 'năm', en: 'yr' },
      years: { vi: 'năm', en: 'yrs' },
      month: { vi: 'tháng', en: 'mo' },
      months: { vi: 'tháng', en: 'mos' },
    },
    boot: {
      command: 'dotnet run --project {project}',
      lines: [
        { vi: 'Đang xác định các project cần restore...', en: 'Determining projects to restore...' },
        {
          vi: 'Đã restore {skillGroups} nhóm kỹ năng · {technologies} công nghệ',
          en: 'Restored {skillGroups} skill groups · {technologies} technologies',
        },
        {
          vi: 'Đã nạp {roles} vị trí · {projects} dự án · {honors} thành tích',
          en: 'Loaded {roles} roles · {projects} projects · {honors} honors',
        },
        { vi: 'Build succeeded. 0 Warning(s) 0 Error(s)', en: 'Build succeeded. 0 Warning(s) 0 Error(s)' },
        { vi: 'info: Đang dựng cảnh 3D bằng Three.js…', en: 'info: Rendering the 3D scene with Three.js…' },
      ],
      skip: { vi: 'Nhấn phím bất kỳ để bỏ qua', en: 'Press any key to skip' },
    },
  },
};
