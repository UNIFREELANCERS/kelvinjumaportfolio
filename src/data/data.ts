import { Star, Award, ShieldCheck, LucideIcon } from 'lucide-react';

export interface Experience {
  company: string;
  duration: string;
  role: string;
  desc: string;
  dotColor: string;
}

export interface IconAndText {
  icon: LucideIcon;
  name: string;
}

export interface Blog {
  image: string;
  button: string;
  name: string;
  date: string;
  title: string;
  href?: string;
}

export interface PortfolioItem {
  id?: string;
  image: string;
  title: string;
  href?: string;
  desc: string;
  categories?: string[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface PortfolioProject {
  id?: string;
  title: string;
  image: string;
  description: string;
  categories: string[];
  href?: string;
  screenshots: ProjectScreenshot[];
}

export interface Review {
  name: string;
  role: string;
  rating: number;
  text: string;
}

export interface CardData {
  title: string;
  imageSrc: string;
}

export interface Certification {
  title: string;
  issuer: string;
  holder: string;
  issued: string;
  image: string;
  width: number;
  height: number;
  description: string;
}



export const experiences: Experience[] = [
  {
    company: "UNI Freelancers Africa",
    duration: "Current",
    role: "Founder and Team Lead",
    desc: "Leading digital skills development, web development training, youth empowerment, practical learning pathways, freelancing opportunities, and organisational website and digital-systems projects.",
    dotColor: "bg-[#FD853A]",
  },
  {
    company: "Freelance Web Development",
    duration: "5+ years",
    role: "Full-Stack Web Developer",
    desc: "Building business websites and database-driven applications, with frontend and backend development, API and payment integrations, maintenance, hosting, and deployment.",
    dotColor: "bg-[#1D2939]",
  },
  {
    company: "ChezaCheza Dance Foundation",
    duration: "Since 2022",
    role: "Dancer and Creative Contributor",
    desc: "Contributing to ChezaCheza All Stars and its academy through dance, creative performance, teamwork, youth engagement, and development activities.",
    dotColor: "bg-[#FD853A]",
  },
];

export const buttons: string[] = [
  "Websites",
  "Web Applications",
  "Business & Organisations",
  "Creative & Portfolio Websites",
  "Graphic Design",
];

export const iconAndText: IconAndText[] = [
  {
    icon: Star,
    name: "5+ Years in Web Development",
  },
  {
    icon: Award,
    name: "200+ Websites Worked On",
  },
  {
    icon: ShieldCheck,
    name: "Psychology Student, Chuka University",
  },
];

export const skills: string[] = [
  "Data Engineering",
  "Structured Data Handling",
  "AI Training and Evaluation",
  "AI Evaluation",
  "HTML5",
  "CSS3",
  "JavaScript",
  "Responsive Web Design",
  "React (Basic)",
  "Angular (Basic)",
  "API Integration",
  "PHP",
  "Laravel",
  "MySQL",
  "Database Management",
  "CRUD Operations",
  "Authentication Systems",
  "Payment Integration",
  "Git",
  "GitHub",
  "XAMPP",
  "Netlify",
  "Namecheap",
  "Domain and Hosting Management",
  "DNS Configuration",
  "Figma",
  "Adobe Photoshop",
  "Adobe InDesign",
  "Canva",
  "UI Implementation",
  "Visual Content Creation",
  "AI-Assisted Development",
  "AI Prompt Engineering",
  "AI Productivity Tools",
  "Digital Workflow Optimisation",
  "Data Entry",
  "Bookkeeping",
  "Monitoring and Evaluation",
  "Project Coordination",
  "Problem-Solving",
  "Communication",
  "Team Collaboration",
];

export const certifications: Certification[] = [
  {
    title: "Full-Stack Development",
    issuer: "Alison",
    holder: "Kelvin Juma",
    issued: "28 November 2024",
    image: "/assets/certifications/alison-full-stack-development.png",
    width: 1536,
    height: 1024,
    description: "Recognition of completing Alison's Full-Stack Development course.",
  },
  {
    title: "AI Training and Evaluation: The Expert",
    issuer: "Sovrano AI",
    holder: "Kelvin Juma",
    issued: "24 November 2026",
    image: "/assets/certifications/sovrano-ai-training-evaluation-expert.png",
    width: 991,
    height: 586,
    description: "Recognition of specialist training in AI training and evaluation.",
  },
];

export const aiEvaluationExperience: string[] = [
  "Mercor",
  "Outlier",
  "Turing",
  "Hashlist",
  "Loggy3",
  "Sovrano AI",
];

export const blogs: Blog[] = [
  {
    image: "/assets/projects/manu-desktop-home.jpg",
    button: "Visit Project",
    name: "Mathematics Association of Nairobi University",
    date: "Organisation",
    title: "An institutional platform with association information, resources, events, and member engagement.",
    href: "https://manuonbi.org/",
  },
  {
    image: "/assets/projects/maisha-foundation-desktop-home.png",
    button: "Visit Project",
    name: "Maisha Foundation",
    date: "Website",
    title: "A nonprofit website focused on dignity, care, and opportunity for women and young people.",
    href: "https://foundationmaishafreedemo.netlify.app/",
  },
  {
    image: "/assets/projects/nane-dance-hub-desktop-home.jpg",
    button: "Visit Project",
    name: "Nane Dance Hub",
    date: "Community",
    title: "A community platform supporting youth empowerment through dance, mentorship, and education.",
    href: "https://nanedancehub.org/",
  },
  {
    image: "/assets/projects/hair-hustler-home.png",
    button: "Visit Project",
    name: "Hair Hustler",
    date: "Website",
    title: "A barbershop and hair-services website with account-gated areas.",
    href: "https://unifreelancers.github.io/hairhustler/home.html",
  },
];

export const projectCategories = [
  "Websites",
  "Web Applications",
  "Business & Organisations",
  "Creative & Portfolio Websites",
  "Graphic Design",
];

export const selectedProjects: PortfolioProject[] = [
  {
    title: "Waymark Transport & Logistics",
    image: "/assets/projects/portfolio/waymark/01.png",
    description: "A transport and logistics company website showcasing freight services, fleet, and business contact options.",
    categories: ["Websites", "Business & Organisations"],
    href: "https://waymarktrasportandlogisticscompany.vercel.app/",
    screenshots: [
      { src: "/assets/projects/portfolio/waymark/01.png", alt: "Waymark Transport and Logistics homepage" },
      { src: "/assets/projects/portfolio/waymark/02.png", alt: "Waymark Transport and Logistics page screenshot 2" },
      { src: "/assets/projects/portfolio/waymark/03.png", alt: "Waymark Transport and Logistics page screenshot 3" },
    ],
  },
  {
    title: "Artelia Construction",
    image: "/assets/projects/portfolio/artelia/01.png",
    description: "A construction company website presenting its vision, expertise, and project enquiry options.",
    categories: ["Websites", "Business & Organisations"],
    href: "https://atelierconstructionsite.vercel.app/",
    screenshots: [
      { src: "/assets/projects/portfolio/artelia/01.png", alt: "Artelia Construction homepage" },
      { src: "/assets/projects/portfolio/artelia/02.png", alt: "Artelia Construction page screenshot 2" },
      { src: "/assets/projects/portfolio/artelia/03.png", alt: "Artelia Construction page screenshot 3" },
      { src: "/assets/projects/portfolio/artelia/04.png", alt: "Artelia Construction page screenshot 4" },
    ],
  },
  {
    title: "Maydo Kenya",
    image: "/assets/projects/portfolio/maydo/01.png",
    description: "An online electronics and accessories store with product browsing, accounts, wishlists, and shopping cart.",
    categories: ["Web Applications", "Business & Organisations"],
    href: "https://maydokenya.vercel.app/",
    screenshots: [
      { src: "/assets/projects/portfolio/maydo/01.png", alt: "Maydo Kenya online store homepage" },
      { src: "/assets/projects/portfolio/maydo/02.png", alt: "Maydo Kenya page screenshot 2" },
      { src: "/assets/projects/portfolio/maydo/03.png", alt: "Maydo Kenya page screenshot 3" },
    ],
  },
  {
    title: "UNI Freelancers Africa",
    image: "/assets/projects/portfolio/uni-freelancers-africa/01.webp",
    description: "An initiative connecting young people with digital skills, practical work, and economic opportunities.",
    categories: ["Websites", "Business & Organisations"],
    href: "https://unifreelancersafrica.org/",
    screenshots: [
      { src: "/assets/projects/portfolio/uni-freelancers-africa/01.webp", alt: "UNI Freelancers Africa homepage" },
      { src: "/assets/projects/portfolio/uni-freelancers-africa/02.webp", alt: "UNI Freelancers Africa project screenshot 2" },
      { src: "/assets/projects/portfolio/uni-freelancers-africa/03.webp", alt: "UNI Freelancers Africa project screenshot 3" },
      { src: "/assets/projects/portfolio/uni-freelancers-africa/04.webp", alt: "UNI Freelancers Africa project screenshot 4" },
      { src: "/assets/projects/portfolio/uni-freelancers-africa/05.webp", alt: "UNI Freelancers Africa project screenshot 5" },
    ],
  },
  {
    title: "Mathematics Association of Nairobi University",
    image: "/assets/projects/manu-home.png",
    description: "An institutional platform for MANU, with association information, student resources, events, and member engagement.",
    categories: ["Websites", "Business & Organisations"],
    href: "https://manuonbi.org/",
    screenshots: [
      { src: "/assets/projects/manu-home.png", alt: "MANU homepage" },
      { src: "/assets/projects/manu-partners.png", alt: "MANU partners section" },
    ],
  },
  {
    title: "Ballers Lane",
    image: "/assets/projects/ballers-lane-home.png",
    description: "A competitive football platform with match creation, escrow-based match funds, result verification, and payouts.",
    categories: ["Web Applications"],
    href: "https://ballerslane.online/",
    screenshots: [
      { src: "/assets/projects/ballers-lane-home.png", alt: "Ballers Lane competitive football homepage" },
      { src: "/assets/projects/ballers-lane-matches.png", alt: "Ballers Lane match listings" },
      { src: "/assets/projects/ballers-lane-operations.png", alt: "Ballers Lane operations dashboard" },
    ],
  },
  {
    title: "Maisha Foundation",
    image: "/assets/projects/maisha-foundation-desktop-home.png",
    description: "A nonprofit website demonstration focused on dignity, care, and opportunity for women, mothers, and young people.",
    categories: ["Websites", "Business & Organisations"],
    href: "https://foundationmaishafreedemo.netlify.app/",
    screenshots: [
      { src: "/assets/projects/maisha-foundation-desktop-home.png", alt: "Maisha Foundation homepage" },
    ],
  },
  {
    title: "Nane Dance Hub",
    image: "/assets/projects/nane-dance-hub-desktop-home.jpg",
    description: "A community platform highlighting youth empowerment through dance, mentorship, education, and holistic support.",
    categories: ["Websites", "Business & Organisations"],
    href: "https://nanedancehub.org/",
    screenshots: [
      { src: "/assets/projects/nane-dance-hub-desktop-home.jpg", alt: "Nane Dance Hub homepage on desktop" },
      { src: "/assets/projects/nane-dance-hub-mobile-home.jpg", alt: "Nane Dance Hub homepage on mobile" },
    ],
  },
  {
    title: "Hair Hustler",
    image: "/assets/projects/hair-hustler-home.png",
    description: "A barbershop and hair-services website with account-gated areas.",
    categories: ["Websites"],
    href: "https://unifreelancers.github.io/hairhustler/home.html",
    screenshots: [
      { src: "/assets/projects/hair-hustler-home.png", alt: "Hair Hustler barbershop homepage" },
      { src: "/assets/projects/hair-hustler-services.png", alt: "Hair Hustler services page" },
    ],
  },
  {
    title: "ChezaCheza Dress to Educate",
    image: "/assets/projects/portfolio/dresstoeducate/01.webp",
    description: "A merchandise and donation platform supporting children's education, wellbeing, and dance programming.",
    categories: ["Web Applications", "Business & Organisations"],
    href: "https://chezachezadresstoeducate.netlify.app/",
    screenshots: [
      { src: "/assets/projects/portfolio/dresstoeducate/01.webp", alt: "ChezaCheza Dress to Educate homepage" },
      { src: "/assets/projects/portfolio/dresstoeducate/02.webp", alt: "ChezaCheza Dress to Educate project screenshot 2" },
      { src: "/assets/projects/portfolio/dresstoeducate/03.webp", alt: "ChezaCheza Dress to Educate project screenshot 3" },
      { src: "/assets/projects/portfolio/dresstoeducate/04.webp", alt: "ChezaCheza Dress to Educate project screenshot 4" },
      { src: "/assets/projects/portfolio/dresstoeducate/05.webp", alt: "ChezaCheza Dress to Educate project screenshot 5" },
    ],
  },
  {
    title: "ChezaCheza All Stars Auditions 2026",
    image: "/assets/projects/portfolio/allstars-audition/01.webp",
    description: "An audition information and registration website for the ChezaCheza All Stars Academy 2026 intake.",
    categories: ["Web Applications", "Business & Organisations"],
    href: "https://chezachezaallstarsaudition2026.netlify.app/",
    screenshots: [
      { src: "/assets/projects/portfolio/allstars-audition/01.webp", alt: "ChezaCheza All Stars Auditions 2026 homepage" },
      { src: "/assets/projects/portfolio/allstars-audition/02.webp", alt: "ChezaCheza All Stars Auditions 2026 project screenshot 2" },
      { src: "/assets/projects/portfolio/allstars-audition/03.webp", alt: "ChezaCheza All Stars Auditions 2026 project screenshot 3" },
      { src: "/assets/projects/portfolio/allstars-audition/04.webp", alt: "ChezaCheza All Stars Auditions 2026 project screenshot 4" },
    ],
  },
  {
    title: "Huit Fambo Organisation",
    image: "/assets/projects/portfolio/huitfambo/01.webp",
    description: "An organisation website presenting youth empowerment through dance, mentorship, and environmental initiatives.",
    categories: ["Websites", "Business & Organisations"],
    href: "https://huitfamboorg.netlify.app/",
    screenshots: [
      { src: "/assets/projects/portfolio/huitfambo/01.webp", alt: "Huit Fambo homepage" },
      { src: "/assets/projects/portfolio/huitfambo/02.webp", alt: "Huit Fambo project screenshot 2" },
      { src: "/assets/projects/portfolio/huitfambo/03.webp", alt: "Huit Fambo project screenshot 3" },
      { src: "/assets/projects/portfolio/huitfambo/04.webp", alt: "Huit Fambo project screenshot 4" },
      { src: "/assets/projects/portfolio/huitfambo/05.webp", alt: "Huit Fambo project screenshot 5" },
      { src: "/assets/projects/portfolio/huitfambo/06.webp", alt: "Huit Fambo project screenshot 6" },
      { src: "/assets/projects/portfolio/huitfambo/07.webp", alt: "Huit Fambo project screenshot 7" },
    ],
  },
  {
    title: "Meshack Omondi Otieno",
    image: "/assets/projects/portfolio/meshack/01.webp",
    description: "A performing-artist portfolio presenting Meshack's dance work, biography, performances, and gallery.",
    categories: ["Websites", "Creative & Portfolio Websites"],
    href: "https://meshackprofessionalperformer.netlify.app/",
    screenshots: [
      { src: "/assets/projects/portfolio/meshack/01.webp", alt: "Meshack Omondi Otieno portfolio homepage" },
      { src: "/assets/projects/portfolio/meshack/02.webp", alt: "Meshack Omondi Otieno project screenshot 2" },
      { src: "/assets/projects/portfolio/meshack/03.webp", alt: "Meshack Omondi Otieno project screenshot 3" },
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    image: "/assets/projects/portfolio/graphic-design/01.webp",
    description: "A selection of social media graphics, promotional flyers, and visual design work.",
    categories: ["Graphic Design"],
    href: "/portfolio#graphic-design",
    screenshots: [
      { src: "/assets/projects/portfolio/graphic-design/01.webp", alt: "Website development service Instagram graphic" },
      { src: "/assets/projects/portfolio/graphic-design/02.webp", alt: "Pool Up to the Jungle event flyer" },
      { src: "/assets/projects/portfolio/graphic-design/03.webp", alt: "Customer Service Week social media graphic" },
      { src: "/assets/projects/portfolio/graphic-design/04.webp", alt: "Website development service Facebook graphic" },
      { src: "/assets/projects/portfolio/graphic-design/05.webp", alt: "Promotional graphic design sample" },
      { src: "/assets/projects/portfolio/graphic-design/06.webp", alt: "Nails By Denoo promotional graphic" },
      { src: "/assets/projects/portfolio/graphic-design/07.webp", alt: "Squash Dance Crew event flyer" },
      { src: "/assets/projects/portfolio/graphic-design/08.webp", alt: "Website development services promotional graphic" },
      { src: "/assets/projects/portfolio/graphic-design/09.webp", alt: "Website development Facebook graphic" },
      { src: "/assets/projects/portfolio/graphic-design/10.webp", alt: "UNI Freelancers Africa annual meeting invitation" },
      { src: "/assets/projects/portfolio/graphic-design/11.webp", alt: "Graphic designer resume" },
      { src: "/assets/projects/portfolio/graphic-design/12.webp", alt: "Baby shower invitation" },
      { src: "/assets/projects/portfolio/graphic-design/13.webp", alt: "Disability awareness illustration" },
      { src: "/assets/projects/portfolio/graphic-design/14.webp", alt: "Climate change impact presentation" },
      { src: "/assets/projects/portfolio/graphic-design/15.png", alt: "Happy Easter social media graphic" },
      { src: "/assets/projects/portfolio/graphic-design/16.png", alt: "Live webinar Instagram post" },
      { src: "/assets/projects/portfolio/graphic-design/17.png", alt: "ChezaCheza All Stars Auditions 2026 social media graphic" },
      { src: "/assets/projects/portfolio/graphic-design/18.png", alt: "Nicholas Otieno biography design" },
      { src: "/assets/projects/portfolio/graphic-design/19.png", alt: "Happy New Month social media graphic" },
      { src: "/assets/projects/portfolio/graphic-design/20.png", alt: "Motivational quote poster" },
      { src: "/assets/projects/portfolio/graphic-design/21.png", alt: "Infinite Learning promotional graphic" },
      { src: "/assets/projects/portfolio/graphic-design/22.png", alt: "Success and exam motivation graphic" },
      { src: "/assets/projects/portfolio/graphic-design/23.png", alt: "Zero-waste campaign graphic" },
      { src: "/assets/projects/portfolio/graphic-design/24.png", alt: "Merry Christmas and Happy New Year social media graphic" },
      { src: "/assets/projects/portfolio/graphic-design/25.png", alt: "Personal care promotional graphic" },
      { src: "/assets/projects/portfolio/graphic-design/26.png", alt: "Meshack Omondi biography design" },
      { src: "/assets/projects/portfolio/graphic-design/27.png", alt: "Pamuhuri Day celebration graphic" },
      { src: "/assets/projects/portfolio/graphic-design/28.png", alt: "Unitech Accessories promotional graphic" },
      { src: "/assets/projects/portfolio/graphic-design/29.png", alt: "Hair Hustler Studio promotional poster" },
      { src: "/assets/projects/portfolio/graphic-design/30.png", alt: "Internet access promotional graphic" },
      { src: "/assets/projects/portfolio/graphic-design/31.png", alt: "Online entrepreneur promotional graphic" },
      { src: "/assets/projects/portfolio/graphic-design/32.png", alt: "Barber shop promotional graphic" },
      { src: "/assets/projects/portfolio/graphic-design/33.png", alt: "Chuka University workshop poster" },
      { src: "/assets/projects/portfolio/graphic-design/34.png", alt: "Student representative election campaign poster" },
      { src: "/assets/projects/portfolio/graphic-design/35.png", alt: "VPN promotional graphic" },
      { src: "/assets/projects/portfolio/graphic-design/36.png", alt: "UNI Freelancers Africa digital literacy training invitation" },
      { src: "/assets/projects/portfolio/graphic-design/37.png", alt: "Vincent Ochieng biography design" },
    ],
  },
  {
    title: "ChezaCheza Attendance System",
    image: "/assets/projects/cheza-cheza-attendance-home.png",
    description: "An attendance and facilitator-verification system for ChezaCheza Dance Foundation.",
    categories: ["Web Applications"],
    href: "https://www.unifreelancersafricaprojects.online/",
    screenshots: [
      { src: "/assets/projects/cheza-cheza-attendance-home.png", alt: "ChezaCheza attendance system homepage" },
    ],
  },
];

export const portfolioData: PortfolioItem[] = selectedProjects.map((project) => ({
  id: project.id,
  image: project.image,
  title: project.title,
  href: project.href,
  desc: project.description,
  categories: project.categories,
}));

export const reviews: Review[] = [];

export const cardData: CardData[] = [
  { title: "Full-Stack Web Development", imageSrc: "/assets/services/fullstack.png" },
  { title: "Database-Driven Applications", imageSrc: "/assets/services/data.png" },
  { title: "API Integration", imageSrc: "/assets/services/api.png" },
  { title: "Payment Integration", imageSrc: "/assets/services/payments.png" },
  { title: "Website Maintenance", imageSrc: "/assets/services/maintainance.png" },
];
