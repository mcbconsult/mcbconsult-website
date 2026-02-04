
import React from 'react';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram,
  Globe, 
  Megaphone, 
  Languages, 
  TrendingUp, 
  Rocket, 
  BrainCircuit 
} from 'lucide-react';
import { Project, Experience, Skill } from './types';

export const TRANSLATIONS: Record<string, any> = {
  EN: {
    nav: { home: 'Home', about: 'About', portfolio: 'Portfolio', services: 'Services', contact: 'Contact' },
    hero: { location: 'Brussels, Belgium', title1: 'Digital', title2: 'Architecture', title3: 'For Pioneers.', subtitle: 'We are a premium software agency architecting high-performance digital ecosystems, intelligent AI integrations, and the future of human-machine interaction.', btn1: 'Our Solutions', btn2: 'About Us' },
    aboutTeaser: { tag: 'Collective Vision', title: 'Our Philosophy.', mindset: 'The Collective Mindset', mindsetDesc: 'Our multidisciplinary team bridges the gap between complex engineering and intuitive design. We operate as a tactical extension of your team.', focus: 'Precision Focus', focusDesc: 'We focus on a limited number of high-impact partnerships per year, ensuring every project receives our full strategic attention.', infra: 'Infrastructure', infraDesc: 'Leveraging hyperscale cloud architectures to ensure unmatched performance and security.', rapid: 'Rapid Deployment Protocol', rapidDesc: 'Our proprietary internal tooling allows us to ship production-ready ecosystems 3x faster than traditional agencies.' },
    aboutPage: {
      return: 'Return to Origin',
      title1: 'The',
      titleAccent: 'Collective',
      title2: 'Intelligence.',
      desc: 'MCB Digital is a strategic engineering firm operating at the intersection of high-fidelity design and cognitive computing. We are the architects for the brave.',
      stats: { established: 'ESTABLISHED', hq: 'HEADQUARTERS', hqVal: 'BRUSSELS.BE', modality: 'MODALITY', modalityVal: 'DISTRIBUTED.HYBRID' },
      vision: { tag: 'The North Star', visionTitle: 'Vision', visionText: 'To bridge the gap between human intuition and machine precision, creating digital ecosystems that feel alive.', missionTitle: 'Mission', missionText: 'We architect the digital infrastructure that empowers the next generation of pioneers. Our mission is to transform complex technological hurdles into seamless, high-performance competitive advantages.' },
      domains: { tag: 'Core Domains', title: 'Core', titleAccent: 'Specialization' },
      collective: { tag: 'The Mindset', title: 'The Collective.', desc: 'A distributed network of elite specialists, united by a singular obsession with digital excellence.' },
      cta: { title: 'Ready to', titleAccent: 'Upgrade', title2: 'Your Reality?', btn: 'Start Discovery' }
    },
    projects: { tag: 'Portfolio', title: 'Selected Works.', viewCase: 'View Case Study' },
    services: { 
      tag: 'Strategic Solutions', 
      title: 'Measurable and sustainable digital services that grow your business.', 
      return: 'Return to Origin', 
      priority: 'Node Priority', 
      analysis: 'Strategic Analysis', 
      protocol: 'The Execution Protocol', 
      coreStack: 'Core Framework.', 
      impact: 'Strategic Impact.', 
      impactDesc: 'Our deployment is calculated for maximum market disruption and sustainable scaling.', 
      cta: 'Initialize This Protocol?', 
      ctaBtn: 'Start Handshake' 
    },
    contact: { tag: 'Deployment Gateway', title: 'Get In Touch.', emailNode: 'Email Node', fullName: 'Full Name', nextConfig: 'Next: Configuration', nextFinal: 'Next: Finalize', back: 'Back', backIdentity: 'Back to Identity', backServices: 'Back to Services', entity: 'Business Entity', goals: 'Strategic Goals', budget: 'Target Budget Range', transmit: 'Transmit Proposal', syncing: 'SYNCHRONIZING...', transmitted: 'Transmitted' },
    footer: { 
      engineering: 'Engineering Excellence', 
      desc: 'Architecting high-performance digital ecosystems and the future of human-machine interaction.', 
      navigation: 'Pages', 
      communication: 'Company', 
      emailNode: 'E-mail Node', 
      directLine: 'Direct Line', 
      backToTop: 'Back to top',
      categories: {
        services: 'Services',
        company: 'Company',
        legal: 'Legal'
      },
      links: {
        webPlatform: 'Websites & Platforms',
        seoMarketing: 'SEO & Online Marketing',
        seoCompany: 'SEO Agency',
        ecommerce: 'E-commerce Solutions',
        contentStrategy: 'Content Strategy',
        aboutBrand: 'About MCB Digital',
        insights: 'Insights',
        faq: 'FAQ',
        contact: 'Contact',
        privacy: 'Privacy Policy',
        cookies: 'Cookies',
        terms: 'Terms & Conditions'
      }
    },
    ai: {
      welcome: 'Hello! I am your strategic advisor. How can I help you architect your digital future today?',
      label: 'System Active',
      placeholder: 'Transmit query...',
      version: 'MCB ADVISOR V.2.5'
    }
  },
  TR: {
    nav: { home: 'Anasayfa', about: 'Hakkımızda', portfolio: 'Portfolyo', services: 'Hizmetler', contact: 'İletişim' },
    hero: { location: 'Brüksel, Belçika', title1: 'Dijital', title2: 'Mimari', title3: 'Öncüler İçin.', subtitle: 'Yüksek performanslı dijital ekosistemler, akıllı yapay zeka entegrasyonları ve insan-makine etkileşiminin geleceğini inşa eden premium bir yazılım ajansıyız.', btn1: 'Çözümlerimiz', btn2: 'Hakkımızda' },
    aboutTeaser: { tag: 'Kolektif Vizyon', title: 'Felsefemiz.', mindset: 'Kolektif Düşünce Yapısı', mindsetDesc: 'Multidisipliner ekibimiz, karmaşık mühendislik ile sezgisel tasarım arasındaki boşluğu doldurur. Ekibinizin taktiksel bir uzantısı olarak çalışıyoruz.', focus: 'Hassas Odak', focusDesc: 'Her projenin tam stratejik dikkatimizi almasını sağlamak için yılda sınırlı sayıda yüksek etkili ortaklığa odaklanıyoruz.', infra: 'Altyapı', infraDesc: 'Eşsiz performans ve güvenlik sağlamak için hiper ölçekli bulut mimarilerinden yararlanıyoruz.', rapid: 'Hızlı Dağıtım Protokolü', rapidDesc: 'Özel dahili araçlarımız, üretime hazır ekosistemleri geleneksel ajanslardan 3 kat daha hızlı sunmamızı sağlar.' },
    aboutPage: {
      return: 'Başlangıca Dön',
      title1: 'Kolektif',
      titleAccent: 'Zeka',
      title2: 'Ağı.',
      desc: 'MCB Digital, yüksek kaliteli tasarım ve bilişsel bilişimin kesişme noktasında faaliyet gösteren stratejik bir mühendislik firmasıdır. Cesurlar için mimarlık yapıyoruz.',
      stats: { established: 'KURULUŞ', hq: 'MERKEZ', hqVal: 'BRÜKSEL.BE', modality: 'MODALİTE', modalityVal: 'DAĞITIK.HİBRİT' },
      vision: { tag: 'Kuzey Yıldızı', visionTitle: 'Vizyon', visionText: 'İnsan sezgisi ile makine hassasiyeti arasındaki boşluğu doldurmak, canlı hissettiren dijital ekosistemler yaratmak.', missionTitle: 'Misyon', missionText: 'Yeni nesil öncüleri güçlendiren dijital altyapıyı mimar ediyoruz. Misyonumuz, karmaşık teknolojik engelleri sorunsuz, yüksek performanslı rekabet avantajlarına dönüştürmektir.' },
      domains: { tag: 'Uzmanlık Alanları', title: 'Temel', titleAccent: 'Uzmanlık' },
      collective: { tag: 'Düşünce Yapısı', title: 'Kolektif.', desc: 'Dijital mükemmellik tutkusuyla birleşmiş, seçkin uzmanlardan oluşan dağıtık bir ağ.' },
      cta: { title: 'Gerçekliğini', titleAccent: 'Yükseltmeye', title2: 'Hazır mısın?', btn: 'Keşfi Başlat' }
    },
    projects: { tag: 'Portfolyo', title: 'Seçilmiş İşler.', viewCase: 'Vaka Çalışmasını Görüntüle' },
    services: { 
      tag: 'Stratejik Çözümler', 
      title: 'İşinizi büyüten, ölçülebilir ve sürdürülebilir dijital hizmetler.', 
      return: 'Başlangıca Dön', 
      priority: 'Düğüm Önceliği', 
      analysis: 'Stratejik Analiz', 
      protocol: 'Uygulama Protokolü', 
      coreStack: 'Temel Mimari.', 
      impact: 'Stratejik Etki.', 
      impactDesc: 'Dağıtımımız, maksimum pazar etkisi ve sürdürülebilir ölçeklendirme için hesaplanmıştır.', 
      cta: 'Bu Protokolü Başlat?', 
      ctaBtn: 'El Sıkışmayı Başlat' 
    },
    contact: { tag: 'Dağıtım Geçidi', title: 'Bize Ulaşın.', emailNode: 'E-posta Düğümü', fullName: 'Ad Soyad', nextConfig: 'İleri: Yapılandırma', nextFinal: 'İleri: Tamamla', back: 'Geri', backIdentity: 'Kimliğe Geri Dön', backServices: 'Hizmetlere Geri Dön', entity: 'Ticari Kuruluş', goals: 'Stratejik Hedefler', budget: 'Hedef Bütçe Aralığı', transmit: 'Teklifi Gönder', syncing: 'SENKRONİZE EDİLİYOR...', transmitted: 'Gönderildi' },
    footer: { 
      engineering: 'Mühendislik Mükemmelliği', 
      desc: 'Yüksek performanslı dijital ekosistemler ve insan-makine etkileşiminin geleceğini mimar ediyoruz.', 
      navigation: 'Sayfalar', 
      communication: 'İletişim', 
      emailNode: 'E-posta Düğümü', 
      directLine: 'Doğrudan Hat', 
      backToTop: 'Başa dön',
      categories: {
        services: 'Hizmetler',
        company: 'Şirket',
        legal: 'Juridisch'
      },
      links: {
        webPlatform: 'Web Siteleri & Platformlar',
        seoMarketing: 'SEO & Online Pazarlama',
        seoCompany: 'SEO Ajansı',
        ecommerce: 'E-ticaret Çözümleri',
        contentStrategy: 'İçerik Stratejisi',
        aboutBrand: 'MCB Digital Hakkında',
        insights: 'İçgörüler',
        faq: 'SSS',
        contact: 'İletişim',
        privacy: 'Privacy',
        cookies: 'Cookie\'ler',
        terms: 'Algemene voorwaarden'
      }
    },
    ai: {
      welcome: 'Merhaba! Ben stratejik danışmanınızım. Bugün dijital geleceğinizi tasarlamanıza nasıl yardımcı olabilirim?',
      label: 'Sistem Aktif',
      placeholder: 'Sorguyu ilet...',
      version: 'MCB ADVISOR V.2.5'
    }
  },
  FR: {
    nav: { home: 'Accueil', about: 'À Propos', portfolio: 'Portfolio', services: 'Services', contact: 'Contact' },
    hero: { location: 'Bruxelles, Belgique', title1: 'Architecture', title2: 'Numérique', title3: 'Pour Les Pionniers.', subtitle: 'Nous sommes une agence logicielle premium concevant des écosystèmes numériques haute performance et le futur de l\'interaction homme-machine.', btn1: 'Nos Solutions', btn2: 'À Propos' },
    aboutTeaser: { tag: 'Vision Collective', title: 'Notre Philosophie.', mindset: 'L\'Esprit Collectif', mindsetDesc: 'Notre équipe multidisciplinaire comble le fossé entre l\'ingénierie complexe et le design intuitif. Nous opérons comme une extension tactique de votre équipe.', focus: 'Focus Précis', focusDesc: 'Nous nous concentrons sur un nombre limité de partenariats à fort impact par an, garantissant que chaque projet reçoit toute notre attention.', infra: 'Infrastructure', infraDesc: 'Utilisation d\'architectures cloud hyperscale pour assurer des performances et une sécurité inégalées.', rapid: 'Protocole de Déploiement Rapide', rapidDesc: 'Nos outils internes exclusifs nous permettent de livrer des écosystèmes prêts pour la production 3 fois plus vite que les agences traditionnelles.' },
    aboutPage: {
      return: 'Retour à l\'Origine',
      title1: 'L\'Intelligence',
      titleAccent: 'Collective',
      title2: '.',
      desc: 'MCB Digital est un cabinet d\'ingénierie stratégique opérant à l\'intersection du design haute fidélité et de l\'informatique cognitive. Nous sommes les architectes pour les braves.',
      stats: { established: 'ÉTABLI', hq: 'SIÈGE SOCIAL', hqVal: 'BRUXELLES.BE', modality: 'MODALITÉ', modalityVal: 'DISTRIBUÉ.HYBRIDE' },
      vision: { tag: 'L\'Étoile du Nord', visionTitle: 'Vision', visionText: 'Combler le fossé entre l\'intuition humaine et la précision des machines, en créant des écosystèmes numériques qui semblent vivants.', missionTitle: 'Mission', missionText: 'Nous concevons l\'infrastructure numérique qui donne du pouvoir à la prochaine génération de pionniers. Notre mission est de transformer les obstacles technologiques complexes en avantages concurrentiels fluides et performants.' },
      domains: { tag: 'Domaines de Compétences', title: 'Spécialisation', titleAccent: 'Centrale' },
      collective: { tag: 'Le Collectif.', desc: 'Un réseau distribué de spécialistes d\'élite, unis par une obsession singulière pour l\'excellence numérique.' },
      cta: { title: 'Prêt à', titleAccent: 'Améliorer', title2: 'Votre Réalité ?', btn: 'Lancer la Découverte' }
    },
    projects: { tag: 'Portfolio', title: 'Travaux Sélectionnés.', viewCase: 'Voir l\'étude de cas' },
    services: { 
      tag: 'Solutions Stratégiques', 
      title: 'Des services numériques mesurables et durables qui font croître votre entreprise.', 
      return: 'Retour à l\'Origine', 
      priority: 'Priorité du Nœud', 
      analysis: 'Analyse Stratégique', 
      protocol: 'Protocole d\'Exécution', 
      coreStack: 'Framework Central.', 
      impact: 'Impact Stratégique.', 
      impactDesc: 'Notre déploiement est calculé pour une perturbation maximale du marché et une mise à l\'échelle durable.', 
      cta: 'Initialiser ce Protocole ?', 
      ctaBtn: 'Lancer le Contact' 
    },
    contact: { tag: 'Passerelle de Déploiement', title: 'Contactez-nous.', emailNode: 'Nœud E-mail', fullName: 'Nom Complet', nextConfig: 'Suivant : Configuration', nextFinal: 'Suivant : Finaliser', back: 'Retour', backIdentity: 'Retour à l\'Identité', backServices: 'Retour aux Services', entity: 'Entité Commerciale', goals: 'Objectifs Stratégiques', budget: 'Tranche de Budget', transmit: 'Transmettre Proposition', syncing: 'SYNCHRONISATION...', transmitted: 'Transmis' },
    footer: { 
      engineering: 'Excellence en Ingénierie', 
      desc: 'Architecture d\'écosystèmes numériques haute performance et futur de l\'interaction homme-machine.', 
      navigation: 'Navigation', 
      communication: 'Communication', 
      emailNode: 'Nœud E-mail', 
      directLine: 'Ligne Directe', 
      backToTop: 'Retour en haut',
      categories: {
        services: 'Diensten',
        company: 'Bedrijf',
        legal: 'Juridique'
      },
      links: {
        webPlatform: 'Sites Web & Plateformes',
        seoMarketing: 'SEO & Marketing en Ligne',
        seoCompany: 'Agence SEO',
        ecommerce: 'Solutions E-commerce',
        contentStrategy: 'Stratégie de Contenu',
        aboutBrand: 'À propos de MCB Digital',
        insights: 'Insights',
        faq: 'FAQ',
        contact: 'Contact',
        privacy: 'Privacy',
        cookies: 'Cookies',
        terms: 'Conditions Générales'
      }
    },
    ai: {
      welcome: 'Bonjour ! Je suis votre conseiller stratégique. Comment puis-je vous aider à concevoir votre avenir numérique aujourd\'hui ?',
      label: 'Système Actif',
      placeholder: 'Transmettre la requête...',
      version: 'MCB ADVISOR V.2.5'
    }
  },
  NL: {
    nav: { home: 'Home', about: 'Over Ons', portfolio: 'Portfolio', services: 'Diensten', contact: 'Contact' },
    hero: { location: 'Brussel, België', title1: 'Digitale', title2: 'Architectuur', title3: 'Voor Pioniers.', subtitle: 'Wij zijn bir premium softwarebureau dat hoogwaardige digitale ecosystemen, intelligente AI-integraties en de toekomst van mens-machine-interactie ontwerpt.', btn1: 'Onze Oplossingen', btn2: 'Over Ons' },
    aboutTeaser: { tag: 'Collectieve Visie', title: 'Onze Filosofie.', mindset: 'De Collectieve Mindset', mindsetDesc: 'Ons multidisciplinaire team overbrugt de kloof tussen complexe engineering en intuïtief ontwerp. Wij opereren als bir tactische extensie van uw team.', focus: 'Precisie Focus', focusDesc: 'We focussen op bir beperkt aantal hoogwaardige partnerschappen per year, zodat elk project onze volledige strategische aandacht krijgt.', infra: 'Infrastructuur', infraDesc: 'Gebruikmaken van hyperscale cloudarchitecturen om ongeævenaarde prestaties en beveiliging te garanderen.', rapid: 'Snel Implementatie Protocol', rapidDesc: 'Onze eigen interne tools stellen ons in staat om productierijpe ecosystemen 3x sneller te leveren dan traditionele bureaus.' },
    aboutPage: {
      return: 'Terug naar Oorsprong',
      title1: 'De',
      titleAccent: 'Collectieve',
      title2: 'Intelligentie.',
      desc: 'MCB Digital is bir strategisch ingenieursbureau dat opereert op het snijvlak van high-fidelity design and cognitive computing. Wij zijn de architecten voor de dapperen.',
      stats: { established: 'OPGERICHT', hq: 'HOOFDKANTOOR', hqVal: 'BRUSSEL.BE', modality: 'MODALITEIT', modalityVal: 'GEDISTRIBUEERD.HYBRIDE' },
      vision: { tag: 'De Noordster', visionTitle: 'Visie', visionText: 'De kloof dichten tussen menselijke intuïtie and machineprecisie, door digitale ecosystemen te creëren die levend aanvoelen.', missionTitle: 'Missie', missionText: 'Wij ontwerpen de digitale infrastructuur die de volgende generatie pioniers in staat stelt. Onze missie is om complexe technologische hindernissen te transformeren in naadloze, hoogwaardige concurrentievoordelen.' },
      domains: { tag: 'Kerngebieden', title: 'Kern', titleAccent: 'Specialisatie' },
      collective: { tag: 'De Mindset', title: 'Het Collectief.', desc: 'Een gedistribueerd netwerk van elite specialisten, verenigd door bir unieke obsessie met digitale uitmuntendheid.' },
      cta: { title: 'Klaar om', titleAccent: 'Je Realiteit', title2: 'te Upgraden?', btn: 'Start Ontdekking' }
    },
    projects: { tag: 'Portfolio', title: 'Geselecteerd Werk.', viewCase: 'Bekijk Case Study' },
    services: { 
      tag: 'Strategische Oplossingen', 
      title: 'Meetbare en duurzame digitale diensten die uw bedrijf laten groeien.', 
      return: 'Terug naar Oorsprong', 
      priority: 'Knooppunt Prioriteit', 
      analysis: 'Strategische Analyse', 
      protocol: 'Het Uitvoeringsprotocol', 
      coreStack: 'Kernframework.', 
      impact: 'Strategische Impact.', 
      impactDesc: 'Onze implementatie is berekend op maximale marktverstoring en duurzame schaling.', 
      cta: 'Dit Protocol Initialiseren?', 
      ctaBtn: 'Start Handshake' 
    },
    contact: { tag: 'Implementatie Gateway', title: 'Neem Contact Op.', emailNode: 'E-mail Knooppunt', fullName: 'Volledige Naam', nextConfig: 'Volgende: Configuratie', nextFinal: 'Volgende: Afronden', back: 'Terug', backIdentity: 'Terug naar Identiteit', backServices: 'Terug naar Diensten', entity: 'Bedrijfseenheid', goals: 'Strategische Doelen', budget: 'Doelbudgetbereik', transmit: 'Voorstel Verzenden', syncing: 'SYNCHRONISEREN...', transmitted: 'Verzonden' },
    footer: { 
      engineering: 'Uitmuntende Engineering', 
      desc: 'Architectuur van hoogwaardige digitale ecosystemen and de toekomst van mens-machine-interactie.', 
      navigation: 'Sayfalar', 
      communication: 'İletişim', 
      emailNode: 'E-mail Knooppunt', 
      directLine: 'Directe Lijn', 
      backToTop: 'Terug naar boven',
      categories: {
        services: 'Diensten',
        company: 'Bedrijf',
        legal: 'Juridisch'
      },
      links: {
        webPlatform: 'Websites & Platformen',
        seoMarketing: 'SEO & Online Marketing',
        seoCompany: 'SEO Bedrijf',
        ecommerce: 'E-commerce Oplossingen',
        contentStrategy: 'Content Strategie',
        aboutBrand: 'Over Hexade',
        insights: 'Insights',
        faq: 'FAQ',
        contact: 'Contact',
        privacy: 'Privacy',
        cookies: 'Cookies',
        terms: 'Algemene voorwaarden'
      }
    },
    ai: {
      welcome: 'Hallo! Ik ben uw strategische adviseur. Hoe kan ik u vandaag helpen bij het ontwerpen van uw digitale toekomst?',
      label: 'Systeem Aktief',
      placeholder: 'Vraag verzenden...',
      version: 'MCB ADVISOR V.2.5'
    }
  }
};

export const getProjects = (lang: string): Project[] => [
  {
    id: 1,
    title: "NeuroLink Enterprise",
    description: lang === 'TR' ? "Biotech Corp için sunulan kapsamlı AI tabanlı biyolojik izleme sistemi." : lang === 'FR' ? "Système complet de surveillance biologique piloté par l'IA livré pour Biotech Corp." : lang === 'NL' ? "Een uitgebreid AI-gestuurd biologisch monitoringsysteem geleverd voor Biotech Corp." : "A comprehensive AI-driven biological monitoring system delivered for Biotech Corp.",
    tags: ["React", "Enterprise AI", "Three.js", "Gemini Pro"],
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=800",
    link: "#",
    github: "https://github.com"
  },
  {
    id: 2,
    title: "EcoSphere Global",
    description: lang === 'TR' ? "STK'lar için gerçek zamanlı ekolojik değişiklikleri takip eden uydu zekası platformu." : lang === 'FR' ? "Plateforme d'intelligence satellitaire suivant les changements écologiques en temps réel pour les ONG." : lang === 'NL' ? "Satellietintelligentieplatform dat ecologische veranderingen in realtime volgt voor NGO's." : "Satellite intelligence platform tracking ecological changes in real-time for NGOs.",
    tags: ["Next.js", "Python", "Cloud Infrastructure", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    link: "#",
    github: "https://github.com"
  },
  {
    id: 3,
    title: "Prism Identity",
    description: lang === 'TR' ? "Tier-1 Finans kurumu için özel merkeziyetsiz kimlik çözümü." : lang === 'FR' ? "Solution d'identité decentralisée personnalisée pour une institution Fintech de rang 1." : lang === 'NL' ? "Aangepaste gedecentraliseerde identiteitsoplossing voor bir Tier-1 Fintech-instelling." : "Custom decentralized identity solution for a Tier-1 Fintech institution.",
    tags: ["Web3", "React", "ZK-Proofs", "Tailwind"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800",
    link: "#",
    github: "https://github.com"
  }
];

export interface ServiceDetail extends Experience {
  iconName: string;
  stack: string[];
  process: { step: string; label: string; desc: string }[];
  metrics: { label: string; val: string; color: string }[];
  impactPoints: { label: string; desc: string; icon: 'resilience' | 'optimization' | 'speed' | 'accuracy' | 'growth' | 'reach' }[];
  strategicGoal: string;
}

export const getServices = (lang: string): ServiceDetail[] => {
  const isTR = lang === 'TR';
  const isFR = lang === 'FR';
  const isNL = lang === 'NL';

  const accentColor = "#8b5cf6"; // Default accent

  return [
    {
      id: 1,
      role: isTR ? "Dijital Altyapı & Web Çözümleri" : isFR ? "Infrastructure Digitale & Solutions Web" : isNL ? "Digitale Infrastructuur & Weboplossingen" : "Digital Infrastructure & Web Solutions",
      company: isTR ? "Mimari Mükemmellik" : "Architectural Excellence",
      period: "Production Ready",
      iconName: "Globe",
      stack: ["React", "Next.js", "Tailwind", "TypeScript", "Vercel"],
      strategicGoal: "Engineering ultra-fast, search-optimized web platforms that function as a core business asset, not just a digital brochure.",
      metrics: [
        { label: 'Core Web Vital Score', val: '99/100', color: '#10b981' },
        { label: 'Infrastructure Latency', val: '< 50ms', color: accentColor },
        { label: 'SEO Visibility Node', val: 'Indexable', color: '#3b82f6' }
      ],
      impactPoints: [
        { label: 'High Availability', desc: '99.99% uptime via global edge deployment.', icon: 'resilience' },
        { label: 'Conversion Logic', desc: 'Seamless UI/UX engineered for user retention.', icon: 'optimization' }
      ],
      process: [
        { step: "01", label: "Wireframing", desc: "Low-fidelity structural planning of high-conversion user flows." },
        { step: "02", label: "Architecture", desc: "Component-driven development using React and atomic design." },
        { step: "03", label: "Optimization", desc: "Lighthouse audit and asset compression for sub-second loading." },
        { step: "04", label: "Deployment", desc: "Hyperscale distribution via global CDNs and edge functions." }
      ],
      description: [
        "Fast, secure, and scalable web systems.",
        "High-performance, modern websites and platforms.",
        "Security, maintenance and continuous technical optimization.",
        "CMS integrations and long-term infrastructure support."
      ]
    },
    {
      id: 2,
      role: isTR ? "Marka & Sosyal Medya Yönetimi" : isFR ? "Gestion de Marque & Médias Sociaux" : isNL ? "Merk & Social Media Management" : "Brand & Social Media Management",
      company: isTR ? "Yönetim & Strateji" : "Management & Strategy",
      period: "Algorithmic Growth",
      iconName: "Megaphone",
      strategicGoal: "Crafting a digital identity that resonates with your audience while leveraging social algorithms for exponential organic reach.",
      metrics: [
        { label: 'Organic Resonance', val: 'High', color: '#f472b6' },
        { label: 'Algorithmic Rank', val: 'Tier 01', color: accentColor },
        { label: 'Sentiment Index', val: 'Positive', color: '#10b981' }
      ],
      impactPoints: [
        { label: 'Visual Authority', desc: 'Premium design language that demands market attention.', icon: 'reach' },
        { label: 'Brand Loyalty', desc: 'Community building protocols that convert followers into fans.', icon: 'growth' }
      ],
      stack: ["Meta Ads", "TikTok Studio", "Buffer", "Canva Pro", "Adobe Suite"],
      process: [
        { step: "01", label: "Audit", desc: "Analyzing current algorithmic performance and competitor nodes." },
        { step: "02", label: "Visual Language", desc: "Designing a high-fidelity aesthetic for the digital identity." },
        { step: "03", label: "Content Matrix", desc: "Creating a 90-day viral-ready content architecture." },
        { step: "04", label: "Engagement", desc: "Scaling community interaction through proactive management." }
      ],
      description: [
        "Positioning your brand in the digital landscape.",
        "Social media strategy and content planning.",
        "Community management and engagement scaling.",
        "Algorithm-ready, brand-focused content production."
      ]
    },
    {
      id: 3,
      role: isTR ? "Çok Dilli İçerik & Lokalizasyon" : isFR ? "Contenu Multilingue & Localisation" : isNL ? "Meertalige Content & Lokalisatie" : "Multi-lingual Content & Localization",
      company: isTR ? "Dilsel Hassasiyet" : "Linguistic Precision",
      period: "Global Localization",
      iconName: "Languages",
      strategicGoal: "Eliminating the language barrier by providing native-level translations that preserve your strategic tone across all global markets.",
      metrics: [
        { label: 'Semantic Accuracy', val: '100%', color: '#10b981' },
        { label: 'Market Adaptation', val: 'Native', color: accentColor },
        { label: 'Error Ratio', val: '0.00%', color: '#3b82f6' }
      ],
      impactPoints: [
        { label: 'Global Scale', desc: 'Access 20+ markets without technical or linguistic friction.', icon: 'reach' },
        { label: 'Market Trust', desc: 'Culturally-relevant communication that builds local authority.', icon: 'accuracy' }
      ],
      stack: ["Phrase", "DeepL API", "GPT-4o Custom", "Crowdin", "Notion"],
      process: [
        { step: "01", label: "Semantic Audit", desc: "Mapping core brand terminology for global consistency." },
        { step: "02", label: "Translation", desc: "Native-level transformation of technical and creative data." },
        { step: "03", label: "LQA", desc: "Linguistic Quality Assurance and secondary proofing cycles." },
        { step: "04", label: "Sync", desc: "Pushing translated strings into production CMS/API nodes." }
      ],
      description: [
        "Ensure your message is correctly understood in every market.",
        "Technical, software, and corporate translation.",
        "Culturally aligned content localization.",
        "SEO-friendly multi-language web and content solutions."
      ]
    },
    {
      id: 4,
      role: isTR ? "Dijital Reklam & Performans Pazarlaması" : isFR ? "Publicité Digitale & Marketing de Performance" : isNL ? "Digitale Advertenties & Performance Marketing" : "Digital Advertising & Performance Marketing",
      company: "Meta & Google Ads",
      period: "ROI-Focused Engines",
      iconName: "TrendingUp",
      strategicGoal: "Converting ad spend into high-quality customer acquisition using precision targeting and data-driven creative iteration.",
      metrics: [
        { label: 'Avg ROAS', val: '4.5x', color: '#10b981' },
        { label: 'CPA Efficiency', val: 'Optimized', color: accentColor },
        { label: 'Conversion Ratio', val: '+12%', color: '#3b82f6' }
      ],
      impactPoints: [
        { label: 'Funnel Precision', desc: 'Eliminating budget waste via surgical audience targeting.', icon: 'growth' },
        { label: 'Scale Velocity', desc: 'Rapidly increasing spend on winning creative nodes.', icon: 'speed' }
      ],
      stack: ["Google Ads", "Meta Pixel", "GA4", "Mixpanel", "Hotjar"],
      process: [
        { step: "01", label: "Targeting", desc: "Deep audience persona mapping and intent analysis." },
        { step: "02", label: "Creative Hub", desc: "Producing high-performance ad variations for A/B testing." },
        { step: "03", label: "Scaling", desc: "Deploying winning nodes with dynamic budget allocation." },
        { step: "04", label: "Analysis", desc: "Bi-weekly cohort reporting and funnel optimization." }
      ],
      description: [
        "Turning your advertising budget into measurable results.",
        "Meta & Google Ads campaign management.",
        "Conversion-driven advertising strategies.",
        "Data analysis, testing cycles, and scaling protocols."
      ]
    },
    {
      id: 5,
      role: isTR ? "Büyüme & Kullanıcı Kazanımı" : isFR ? "Croissance & Acquisition d'Utilisateurs" : isNL ? "Groei & Gebruikerswerving" : "Growth & User Acquisition",
      company: isTR ? "Kullanıcı Edinimi" : "User Acquisition",
      period: "Scalable Funnels",
      iconName: "Rocket",
      strategicGoal: "Building self-sustaining growth loops that lower acquisition costs and maximize the long-term value of every user.",
      metrics: [
        { label: 'Retention Lift', val: '25%', color: '#3b82f6' },
        { label: 'K-Factor', val: '1.2', color: accentColor },
        { label: 'Churn Delta', val: '-8%', color: '#10b981' }
      ],
      impactPoints: [
        { label: 'Viral Loops', desc: 'Engineering referral systems that grow your user base organically.', icon: 'growth' },
        { label: 'Lifecycle CRM', desc: 'Automated retention flows to maximize customer lifetime value.', icon: 'resilience' }
      ],
      stack: ["Segment", "Amplitude", "Braze", "Zapier", "Customer.io"],
      process: [
        { step: "01", label: "Discovery", desc: "Identifying high-potential growth levers in your existing product." },
        { step: "02", label: "Automation", desc: "Setting up lifecycle messaging and behavioral triggers." },
        { step: "03", label: "Experiment", desc: "Launching rapid growth tests across referral channels." },
        { step: "04", label: "Scale", desc: "Institutionalizing winning growth protocols into the core business." }
      ],
      description: [
        "More users, higher revenue output.",
        "User acquisition and funnel optimization.",
        "Behavioral analysis and retention strategies.",
        "Automated marketing ecosystem deployment."
      ]
    },
    {
      id: 6,
      role: isTR ? "Yapay Zeka & Otomasyon Çözümleri" : isFR ? "Solutions d'IA & Automatisation" : isNL ? "AI & Automatisering Oplossingen" : "AI & Automation Solutions",
      company: isTR ? "Akıllı Sistemler" : "Intelligent Systems",
      period: "AI Orchestration",
      iconName: "BrainCircuit",
      strategicGoal: "Leveraging LLMs and agentic workflows to automate repetitive tasks and provide intelligent insights from your unstructured data.",
      metrics: [
        { label: 'Automation Gain', val: '70%', color: '#10b981' },
        { label: 'Token Efficiency', val: '95%', color: accentColor },
        { label: 'RAG Accuracy', val: 'High', color: '#3b82f6' }
      ],
      impactPoints: [
        { label: 'Neural Intelligence', desc: 'Custom RAG systems for instant institutional knowledge retrieval.', icon: 'accuracy' },
        { label: 'Agentic Ops', desc: 'Autonomous workflows that handle complex, multi-step tasks.', icon: 'optimization' }
      ],
      stack: ["Gemini API", "Pinecone", "LangChain", "Python", "OpenAI"],
      process: [
        { step: "01", label: "Prompt Eng.", desc: "Designing system instructions for high-fidelity model outputs." },
        { step: "02", label: "Vector Index", desc: "Ingesting organizational data into semantic search nodes." },
        { step: "03", label: "Agent Config", desc: "Building autonomous workflows for multi-step tasks." },
        { step: "04", label: "Monitoring", desc: "Real-time evaluation of LLM performance and hallucinations." }
      ],
      description: [
        "Accelerate business processes with intelligent systems.",
        "AI-powered business automations.",
        "Smart search and data intelligence systems.",
        "Custom AI solution architecture and integration."
      ]
    }
  ];
};

export const SKILLS: Skill[] = [
  { name: "Frontend Engineering", level: 98, category: 'frontend' },
  { name: "UI/UX Strategy", level: 95, category: 'frontend' },
  { name: "Scalable React", level: 95, category: 'frontend' },
  { name: "Node.js Architecture", level: 90, category: 'backend' },
  { name: "Cloud Engineering", level: 85, category: 'backend' },
  { name: "AI/LLM Deployment", level: 92, category: 'ai' },
  { name: "Vector Databases", level: 80, category: 'ai' },
  { name: "Kubernetes/CI-CD", level: 85, category: 'tools' }
];

export const SOCIAL_LINKS = [
  { icon: <Github size={20} />, href: "https://github.com/mcb-digital", label: "GitHub" },
  { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/company/mcb-consult/", label: "LinkedIn" },
  { icon: <Twitter size={20} />, href: "https://twitter.com/mcb_digital", label: "Twitter" },
  { icon: <Instagram size={20} />, href: "https://www.instagram.com/mcbconsult/", label: "Instagram" }
];
