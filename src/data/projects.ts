export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  categories: ProjectCategory[];
  visual: ProjectVisual;
  contributions: string[];
  architecture: string;
  challenges: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudy?: boolean;
  status: 'shipped' | 'in-progress' | 'featured';
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
}

export type ProjectCategory =
  | 'Mobile Apps'
  | 'Web Applications'
  | 'Full-Stack'
  | 'Enterprise'
  | 'Personal / Learning';

export type ProjectVisual = 'mobile' | 'web' | 'dashboard' | 'travel';

export const projects: Project[] = [
  {
    id: 'koding-caravan-mobile',
    title: 'Koding Caravan Mobile App',
    tagline: 'Mobile application for Koding Caravan',
    description:
      'A mobile application built for Koding Caravan, delivering educational content and interactive learning experiences to users on iOS and Android platforms.',
    technologies: ['React Native', 'Node.js'],
    categories: ['Mobile Apps', 'Full-Stack'],
    visual: 'mobile',
    image: '/projects/kodingcaravanmobile.png',
    imageAlt: 'Koding Caravan mobile app screens',
    contributions: [
      'Developed cross-platform mobile interfaces with React Native',
      'Integrated backend APIs for content delivery and user management',
      // TODO: Add specific functionality and achievements
    ],
    architecture:
      'React Native frontend communicating with a Node.js backend over REST APIs.',
    challenges:
      'TODO: Add specific challenges encountered and how they were solved.',
    status: 'featured',
  },
  {
    id: 'vishwas-edu-tech',
    title: 'Vishwas Edu Tech Mobile App',
    tagline: 'Educational technology mobile application',
    description:
      'A mobile application engineered for the education sector, featuring backend integration for content management and user engagement.',
    technologies: ['React Native', 'Node.js'],
    categories: ['Mobile Apps', 'Full-Stack'],
    visual: 'mobile',
    image: '/projects/vishwasmobile.webp',
    imageAlt: 'Vishwas Edu Tech mobile app screen',
    imageFit: 'contain',
    contributions: [
      'Built mobile application UI and navigation flows',
      'Integrated backend services for educational content delivery',
      // TODO: Add specific achievements
    ],
    architecture:
      'React Native mobile client with Node.js backend providing REST API endpoints.',
    challenges:
      'TODO: Add specific challenges encountered and how they were solved.',
    status: 'shipped',
  },
  {
    id: 'koding-caravan-web',
    title: 'Koding Caravan Web',
    tagline: 'Modern web platform for Koding Caravan',
    description:
      'A web application showcasing modern web development practices, frontend engineering, and seamless backend integration.',
    technologies: ['Next.js', 'Node.js'],
    categories: ['Web Applications', 'Full-Stack'],
    visual: 'web',
    image: '/projects/kodingcaravanweb.png',
    imageAlt: 'Koding Caravan website preview',
    contributions: [
      'Developed server-rendered pages with Next.js for performance and SEO',
      'Built backend integration layers with Node.js',
      // TODO: Add specific achievements
    ],
    architecture:
      'Next.js frontend with SSR/SSG capabilities, backed by Node.js API services.',
    challenges:
      'TODO: Add specific challenges encountered and how they were solved.',
    status: 'shipped',
  },
  {
    id: 'happy-minds-360',
    title: 'Happy Minds 360',
    tagline: 'Enterprise application development',
    description:
      'An enterprise-grade application built with Java and Spring Boot, demonstrating full-stack Java development capabilities.',
    technologies: ['Java', 'Spring Boot', 'Full-Stack Java'],
    categories: ['Web Applications', 'Full-Stack', 'Enterprise'],
    visual: 'dashboard',
    contributions: [
      'Contributed to enterprise application development with Java and Spring Boot',
      'Implemented business logic and data access layers',
      // TODO: Add specific responsibilities and achievements
    ],
    architecture:
      'Java Spring Boot backend with MVC architecture and enterprise patterns.',
    challenges:
      'TODO: Add specific challenges encountered and how they were solved.',
    status: 'shipped',
  },
  {
    id: 'school-management-system',
    title: 'School Management System',
    tagline: 'Full-stack school management platform',
    description:
      'A school management system featuring a Flutter mobile app, Go backend APIs, and PostgreSQL relational data modeling for school administration workflows.',
    technologies: ['Flutter', 'Go', 'PostgreSQL'],
    categories: ['Mobile Apps', 'Full-Stack'],
    visual: 'dashboard',
    contributions: [
      'Developed Flutter mobile application for school management workflows',
      'Designed and built Go backend APIs',
      'Modeled relational database schema in PostgreSQL for school entities',
    ],
    architecture:
      'Flutter mobile frontend with Go backend APIs and PostgreSQL relational database.',
    challenges:
      'TODO: Add specific challenges encountered and how they were solved.',
    status: 'shipped',
  },
  {
    id: 'mysafarr',
    title: 'MySafarr',
    tagline: 'Full-stack web application',
    description:
      'A full-stack web application built with Next.js and NestJS, showcasing modern web development and API integration patterns.',
    technologies: ['Next.js', 'NestJS'],
    categories: ['Web Applications', 'Full-Stack', 'Personal / Learning'],
    visual: 'travel',
    contributions: [
      'Built frontend with Next.js for a responsive web experience',
      'Developed structured backend API layer with NestJS',
      // TODO: Add specific achievements
    ],
    architecture:
      'Next.js frontend with NestJS backend providing structured, modular REST APIs.',
    challenges:
      'TODO: Add specific challenges encountered and how they were solved.',
    status: 'shipped',
  },
];
