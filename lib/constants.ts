import { 
  Globe, 
  ShieldCheck, 
  Zap, 
  Users, 
  Ship, 
  Plane, 
  Truck, 
  Car,
  Layout,
  Box,
  BarChart3,
  Mail
} from 'lucide-react';

export const LOGO_URL = "https://i.ibb.co/shb0sLb/1773326395-Global-Business-Link.gif";

export const TRANSLATIONS = {
  en: {
    dir: 'ltr',
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About us',
      careers: 'Careers',
      news: 'News',
      contact: 'Contact us',
      forms: 'Online Forms',
      tracking: 'Tracking',
      features: 'Features',
      gallery: 'Gallery'
    },
    hero: {
      badge: 'Global Logistics Solutions',
      cta: 'Get Started',
      track: 'Track Shipment'
    },
    stats: {
      projects: 'Completed\nProjects',
      clients: 'Satisfied\nClients',
      experience: 'Years of\nExperience',
      support: 'Emergency\nSupport'
    },
    features: {
      badge: 'Global Business Link',
      title: 'Why Choose GBL?',
      desc: 'With over 20 years of experience, GBL delivers dependable shipping, warehousing, and logistics solutions tailored to each customer’s needs.',
      why: 'Why Choose GBL?',
      whyDesc: 'We combine industry knowledge, reliable service, and flexible transportation options to move cargo efficiently and safely across international and domestic markets.',
      apart: 'What sets us apart?',
      apartDesc: 'What sets us apart is our ability to provide complete logistics support in one place — from ocean freight and RORO shipping to inland transportation, warehousing, and tracking.',
      problem: 'The problem we solve',
      problemDesc: 'We solve the complexity of logistics. GBL helps customers move goods with confidence, on schedule, and with personalized support, avoiding costly shipping issues.'
    },
    services: {
      badge: 'Provide\nServices',
      title: 'We Providing The\nCargo Services'
    },
    reviews: {
      badge: 'Rated 4.9 by over 12k users',
      title: 'Words of praise from others\nabout our presence.'
    },
    contact: {
      badge: 'Get in touch',
      title: 'Ready to optimize your supply chain?',
      desc: 'Contact our logistics experts today for a customized solution tailored to your business needs.',
      info: {
        call: 'Call us directly',
        email: 'Send an email'
      },
      form: {
        name: 'Full Name',
        email: 'Email Address',
        message: 'Your Message',
        submit: 'Send Message',
        placeholderName: 'John Doe',
        placeholderEmail: 'john@example.com',
        placeholderMessage: 'How can we help you today?',
        selectService: 'Select a service...'
      }
    },
    sections: {
      shipper: 'Are You A\nShipper?',
      receiver: 'Are You A\nReceiver?',
      checkNow: 'Check Now',
      carriers: 'Connected with Major Ocean Carriers'
    },
    footer: {
      sitemap: 'Sitemap',
      partners: 'Partners',
      services: 'Services',
      support: 'Support',
      follow: 'Follow us',
      copyright: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      cookies: 'Cookies'
    },
    about: {
      title: 'Driven by Expertise Built\nfor Logistics',
      desc: 'As a trusted logistics partner, Transport Logistics plays a key role in streamlining global supply chains. From first mile to final destination, we deliver reliable, flexible, and efficient transport solutions that keep your business moving.',
      worldwide: 'Worldwide Service',
      worldwideDesc: 'We deliver across borders with a reliable global network you can count on.',
      support: '24/7 Online Support',
      supportDesc: 'Our support team is available around the clock to assist you anytime, anywhere.',
      more: 'Read More',
      founder: 'Co-Founder'
    }
  },
  ar: {
    dir: 'rtl',
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      about: 'من نحن',
      careers: 'وظائف',
      news: 'الأخبار',
      contact: 'اتصل بنا',
      forms: 'نماذج أونلاين',
      tracking: 'تتبع الشحنات',
      features: 'المميزات',
      gallery: 'المعرض'
    },
    hero: {
      badge: 'حلول لوجستية عالمية',
      cta: 'ابدأ الآن',
      track: 'تتبع الشحنة'
    },
    stats: {
      projects: 'مشاريع\nمكتملة',
      clients: 'عملاء\nراضون',
      experience: 'سنوات من\nالخبرة',
      support: 'دعم\nالطوارئ'
    },
    features: {
      badge: 'جلوبال بيزنس لينك',
      title: 'لماذا تختار GBL؟',
      desc: 'مع أكثر من 20 عاماً من الخبرة، تقدم GBL حلول شحن ومستودعات ولوجستيات موثوقة مصممة خصيصاً لاحتياجات كل عميل.',
      why: 'لماذا تختار GBL؟',
      whyDesc: 'نحن نجمع بين المعرفة الصناعية والخدمة الموثوقة وخيارات النقل المرنة لنقل البضائع بكفاءة وأمان عبر الأسواق الدولية والمحلية.',
      apart: 'ما الذي يميزنا؟',
      apartDesc: 'ما يميزنا هو قدرتنا على تقديم دعم لوجستي كامل في مكان واحد - من الشحن البحري وشحن RORO إلى النقل البري والمستودعات والتتبع.',
      problem: 'المشكلة التي نحلها',
      problemDesc: 'نحن نحل تعقيدات اللوجستيات. تساعد GBL العملاء على نقل البضائع بثقة، في الموعد المحدد، وبدعم مخصص، مع تجنب مشاكل الشحن المكلفة.',
    },
    services: {
      badge: 'تقديم\nالخدمات',
      title: 'نحن نقدم خدمات\nالشحن'
    },
    reviews: {
      badge: 'تم تقييمه بـ 4.9 من قبل أكثر من 12 ألف مستخدم',
      title: 'كلمات ثناء من الآخرين\nحول تواجدنا.'
    },
    contact: {
      badge: 'تواصل معنا',
      title: 'هل أنت مستعد لتحسين سلسلة التوريد الخاصة بك؟',
      desc: 'اتصل بخبرائنا اللوجستيين اليوم للحصول على حل مخصص يناسب احتياجات عملك.',
      info: {
        call: 'اتصل بنا مباشرة',
        email: 'أرسل بريداً إلكترونياً'
      },
      form: {
        name: 'الاسم الكامل',
        email: 'البريد الإلكتروني',
        message: 'رسالتك',
        submit: 'إرسال الرسالة',
        placeholderName: 'جون دو',
        placeholderEmail: 'john@example.com',
        placeholderMessage: 'كيف يمكننا مساعدتك اليوم؟',
        selectService: 'اختر خدمة...'
      }
    },
    sections: {
      shipper: 'هل أنت\nشاحن؟',
      receiver: 'هل أنت\nمستلم؟',
      checkNow: 'تحقق الآن',
      carriers: 'متصل بكبرى شركات الشحن البحري'
    },
    footer: {
      sitemap: 'خريطة الموقع',
      partners: 'الشركاء',
      services: 'الخدمات',
      support: 'الدعم',
      follow: 'تابعنا',
      copyright: 'جميع الحقوق محفوظة.',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
      cookies: 'ملفات تعريف الارتباط'
    },
    about: {
      title: 'مدفوعون بالخبرة المبنية\nللخدمات اللوجستية',
      desc: 'بصفتنا شريكاً لوجستياً موثوقاً به، تلعب ترانسبورت لوجيستيكس دوراً رئيسياً في تبسيط سلاسل التوريد العالمية. من الميل الأول إلى الوجهة النهائية، نقدم حلول نقل موثوقة ومرنة وفعالة تحافظ على استمرارية عملك.',
      worldwide: 'خدمة عالمية',
      worldwideDesc: 'نحن نقوم بالتوصيل عبر الحدود من خلال شبكة عالمية موثوقة يمكنك الاعتماد عليها.',
      support: 'دعم عبر الإنترنت 24/7',
      supportDesc: 'فريق الدعم لدينا متاح على مدار الساعة لمساعدتك في أي وقت وفي أي مكان.',
      more: 'اقرأ المزيد',
      founder: 'المؤسس المشارك'
    }
  },
  mx: {
    dir: 'ltr',
    nav: {
      home: 'Inicio',
      services: 'Servicios',
      about: 'Nosotros',
      careers: 'Carreras',
      news: 'Noticias',
      contact: 'Contacto',
      forms: 'Formularios',
      tracking: 'Rastreo',
      features: 'Características',
      gallery: 'Galería'
    },
    hero: {
      badge: 'Soluciones Logísticas Globales',
      cta: 'Comenzar',
      track: 'Rastrear Envío'
    },
    stats: {
      projects: 'Proyectos\nCompletados',
      clients: 'Clientes\nSatisfechos',
      experience: 'Años de\nExperiencia',
      support: 'Soporte de\nEmergencia'
    },
    features: {
      badge: 'Global Business Link',
      title: '¿Por qué elegir GBL?',
      desc: 'Con más de 20 años de experiencia, GBL ofrece soluciones confiables de envío, almacenamiento y logística adaptadas a las necesidades de cada cliente.',
      why: '¿Por qué elegir GBL?',
      whyDesc: 'Combinamos el conocimiento de la industria, un servicio confiable y opciones de transporte flexibles para mover la carga de manera eficiente y segura.',
      apart: '¿Qué nos diferencia?',
      apartDesc: 'Lo que nos diferencia es nuestra capacidad para brindar soporte logístico completo en un solo lugar, desde flete marítimo hasta almacenamiento y rastreo.',
      problem: 'El problema que resolvemos',
      problemDesc: 'Resolvemos la complejidad de la logística. GBL ayuda a los clientes a mover mercancías con confianza, a tiempo y con soporte personalizado.',
    },
    services: {
      badge: 'Proveer\nServicios',
      title: 'Brindamos Servicios\nde Carga'
    },
    reviews: {
      badge: 'Calificado con 4.9 por más de 12k usuarios',
      title: 'Palabras de elogio de otros\nsobre nuestra presencia.'
    },
    contact: {
      badge: 'Ponte en contacto',
      title: '¿Listo para optimizar su cadena de suministro?',
      desc: 'Contacte a nuestros expertos en logística hoy para una solución personalizada adaptada a sus necesidades comerciales.',
      info: {
        call: 'Llámenos directamente',
        email: 'Enviar un correo'
      },
      form: {
        name: 'Nombre Completo',
        email: 'Correo Electrónico',
        message: 'Tu Mensaje',
        submit: 'Enviar Mensaje',
        placeholderName: 'Juan Pérez',
        placeholderEmail: 'juan@ejemplo.com',
        placeholderMessage: '¿Cómo podemos ayudarte hoy?',
        selectService: 'Selecciona un servicio...'
      }
    },
    sections: {
      shipper: '¿Eres un\nRemitente?',
      receiver: '¿Eres un\nDestinatario?',
      checkNow: 'Consultar Ahora',
      carriers: 'Conectado con las principales navieras'
    },
    footer: {
      sitemap: 'Mapa del sitio',
      partners: 'Socios',
      services: 'Servicios',
      support: 'Soporte',
      follow: 'Síguenos',
      copyright: 'Todos los derechos reservados.',
      privacy: 'Política de Privacidad',
      terms: 'Términos de Servicio',
      cookies: 'Cookies'
    },
    about: {
      title: 'Impulsados por la Experiencia\npara la Logística',
      desc: 'Como socio logístico de confianza, Transport Logistics desempeña un papel clave en la optimización de las cadenas de suministro globales. Desde la primera milla hasta el destino final, ofrecemos soluciones de transporte confiables, flexibles y eficientes que mantienen su negocio en movimiento.',
      worldwide: 'Servicio Mundial',
      worldwideDesc: 'Entregamos a través de fronteras con una red global confiable en la que puede contar.',
      support: 'Soporte en Línea 24/7',
      supportDesc: 'Nuestro equipo de soporte está disponible las 24 horas para ayudarlo en cualquier momento y lugar.',
      more: 'Leer Más',
      founder: 'Co-Fundador'
    }
  }
};

export const SERVICES_DATA = [
  {
    id: 1,
    title: {
      en: "Ocean Cargo\nSolutions",
      ar: "حلول الشحن\nالبحري",
      mx: "Soluciones de\nCarga Oceánica"
    },
    description: {
      en: "Utilize our efficient logistics and extensive network for seamless transportation of your goods across global oceans.",
      ar: "استفد من خدماتنا اللوجستية الفعالة وشبكتنا الواسعة لنقل بضائعك بسلاسة عبر المحيطات العالمية.",
      mx: "Utilice nuestra logística eficiente y nuestra extensa red para el transporte fluido de sus mercancías a través de los océanos globales."
    },
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=800&auto=format&fit=crop",
    shortTitle: { en: "Cargo", ar: "شحن", mx: "Carga" },
    label: { en: "Ocean Freight", ar: "الشحن البحري", mx: "Flete Oceánico" }
  },
  {
    id: 2,
    title: {
      en: "Air Freight\nServices",
      ar: "خدمات الشحن\nالجوي",
      mx: "Servicios de\nFlete Aéreo"
    },
    description: {
      en: "Fast and reliable air cargo solutions to ensure your time-sensitive shipments reach their destinations promptly.",
      ar: "حلول شحن جوي سريعة وموثوقة لضمان وصول شحناتك الحساسة للوقت إلى وجهاتها على الفور.",
      mx: "Soluciones de carga aérea rápidas y confiables para garantizar que sus envíos urgentes lleguen a sus destinos con prontitud."
    },
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=800&auto=format&fit=crop",
    shortTitle: { en: "Air", ar: "جوي", mx: "Aéreo" },
    label: { en: "Air Freight", ar: "الشحن الجوي", mx: "Flete Aéreo" }
  },
  {
    id: 3,
    title: {
      en: "Warehouse\n& Storage",
      ar: "المستودعات\nوالتخزين",
      mx: "Almacén y\nAlmacenamiento"
    },
    description: {
      en: "Secure, scalable, and modern warehousing facilities equipped to handle all your inventory and storage needs.",
      ar: "مرافق تخزين آمنة وقابلة للتطوير وحديثة مجهزة للتعامل مع جميع احتياجات المخزون والتخزين الخاصة بك.",
      mx: "Instalaciones de almacenamiento seguras, escalables y modernas equipadas para manejar todas sus necesidades de inventario y almacenamiento."
    },
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=800&auto=format&fit=crop",
    shortTitle: { en: "Storage", ar: "تخزين", mx: "Almacén" },
    label: { en: "Warehouse", ar: "المستودع", mx: "Almacén" }
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    text: {
      en: "Global Business Link provided an amazing experience from start to finish. The custom logistics solutions they built are perfect for our needs.",
      ar: "قدمت جلوبال بيزنس لينك تجربة مذهلة من البداية إلى النهاية. الحلول اللوجستية المخصصة التي بنوها مثالية لاحتياجاتنا.",
      mx: "Global Business Link brindó una experiencia increíble de principio a fin. Las soluciones logísticas personalizadas que crearon son perfectas para nuestras necesidades."
    },
    name: "Karly Mintz",
    title: { en: "Marketing Coordinator", ar: "منسق تسويق", mx: "Coordinador de Marketing" },
    company: "Matrix New World",
    logo: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=100&auto=format&fit=crop",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
  },
  {
    id: 2,
    text: {
      en: "The team was great to work with and super efficient and professional in delivering a quality logistics plan for our global distribution!",
      ar: "كان الفريق رائعًا في التعامل معه وفعالًا للغاية ومحترفًا في تقديم خطة لوجستية عالية الجودة لتوزيعنا العالمي!",
      mx: "¡Fue genial trabajar con el equipo y fueron súper eficientes y profesionales al entregar un plan logístico de calidad para nuestra distribución global!"
    },
    name: "Connie Wong",
    title: { en: "Director of Marketing", ar: "مدير التسويق", mx: "Director de Marketing" },
    company: "GrowthPath",
    logo: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=100&auto=format&fit=crop",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
  },
  {
    id: 3,
    text: {
      en: "We hired Global Business Link as an A-to-Z solution for our brand launch. They offer high-end professional planning and executions.",
      ar: "استأجرنا جلوبال بيزنس لينك كحل شامل لإطلاق علامتنا التجارية. إنهم يقدمون تخطيطًا وتنفيذًا احترافيًا عالي المستوى.",
      mx: "Contratamos a Global Business Link como una solución de la A a la Z para el lanzamiento de nuestra marca. Ofrecen planificación y ejecuciones profesionales de alta gama."
    },
    name: "Eyal Azoulay",
    title: { en: "CO-FOUNDER AND CEO", ar: "المؤسس المشارك والمدير التنفيذي", mx: "COFUNDADOR Y CEO" },
    company: "Rollink",
    logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=100&auto=format&fit=crop",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop"
  },
  {
    id: 4,
    text: {
      en: "The Global Business Link team was great. Their overall quality of work is second to none. They handled our complex shipping needs with ease.",
      ar: "كان فريق جلوبال بيزنس لينك رائعًا. جودة عملهم الإجمالية لا يعلى عليها. لقد تعاملوا مع احتياجات الشحن المعقدة لدينا بسهولة.",
      mx: "El equipo de Global Business Link fue genial. Su calidad de trabajo en general es insuperable. Manejaron nuestras complejas necesidades de envío con facilidad."
    },
    name: "Stephen Dressner",
    title: { en: "Marketing Director", ar: "مدير تسويق", mx: "Director de Marketing" },
    company: "BeniGro",
    logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=100&auto=format&fit=crop",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop"
  }
];

export const HERO_SLIDES = [
  {
    id: 1,
    title: {
      en: "Full service in\nfreight transport",
      ar: "خدمة كاملة في\nنقل البضائع",
      mx: "Servicio completo en\ntransporte de carga"
    },
    description: {
      en: "Railway transportation solutions is not only particularly sustainable, but is also fast and cost effective.",
      ar: "حلول النقل بالسكك الحديدية ليست مستدامة بشكل خاص فحسب، بل هي أيضًا سريعة وفعالة من حيث التكلفة.",
      mx: "Las soluciones de transporte ferroviario no solo son particularmente sostenibles, sino que también son rápidas y rentables."
    },
    image: "https://i.ibb.co/3yrMgSF9/Logistics-Cover.jpg",
    label: { en: "1 Rail freight", ar: "1 الشحن بالسكك الحديدية", mx: "1 Flete ferroviario" }
  },
  {
    id: 2,
    title: {
      en: "Reliable & fast\nroad transport",
      ar: "نقل بري\nموثوق وسريع",
      mx: "Transporte por carretera\nconfiable y rápido"
    },
    description: {
      en: "Our extensive road network ensures your cargo reaches its destination safely and on time, every time.",
      ar: "تضمن شبكة الطرق الواسعة لدينا وصول حمولتك إلى وجهتها بأمان وفي الوقت المحدد، في كل مرة.",
      mx: "Nuestra extensa red de carreteras garantiza que su carga llegue a su destino de forma segura y a tiempo, siempre."
    },
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2000&auto=format&fit=crop",
    label: { en: "2 Road transport", ar: "2 النقل البري", mx: "2 Transporte por carretera" }
  },
  {
    id: 3,
    title: {
      en: "Global reach via\nsea freight",
      ar: "وصول عالمي عبر\nالشحن البحري",
      mx: "Alcance global vía\nflete marítimo"
    },
    description: {
      en: "Connect your business globally with our comprehensive ocean freight forwarding services and partnerships.",
      ar: "اربط عملك عالميًا من خلال خدمات وشراكات الشحن البحري الشاملة لدينا.",
      mx: "Conecte su negocio globalmente con nuestros servicios y asociaciones integrales de transporte marítimo."
    },
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2000&auto=format&fit=crop",
    label: { en: "3 Sea freight", ar: "3 الشحن البحري", mx: "3 Flete marítimo" }
  }
];
