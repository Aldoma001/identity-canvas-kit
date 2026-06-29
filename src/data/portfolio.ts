import { 
  Github, 
  Linkedin, 
  Mail, 
  Code, 
  Layout, 
  Smartphone, 
  Database, 
  Palette, 
  Globe, 
  Share2, 
  Camera, 
  Video, 
  Briefcase, 
  Users, 
  Lightbulb,
  Award,
  Search,
  Zap,
  Phone,
  MapPin
} from 'lucide-react';

export const portfolioData = {
  name: "Alfred Ubandoma",
  role: "Web Developer | Media Consultant | AI Data Annotation Trainee",
  headline: "Digital Communications Enthusiast",
  profileImage: "https://storage.googleapis.com/dala-prod-public-storage/attachments/b01623e7-f59a-40bf-906e-e2482a969034/1782191536142_Alfred_Ubandoma.jpg",
  secondaryImage: "https://storage.googleapis.com/dala-prod-public-storage/attachments/b01623e7-f59a-40bf-906e-e2482a969034/1782207287395_outfit.png",
  summary: "I am a passionate Web Developer and Digital Communications Professional with experience in website development, media management, content creation, and humanitarian projects. I currently serve as a Media Consultant at Ameesha Humanitarian Foundation, where I support awareness campaigns and digital storytelling.",
  about: "I am committed to leveraging technology and digital communication to create meaningful impact. My background combines web development, graphic design, media consulting, and community engagement. I enjoy building digital solutions, managing online presence, creating visual content, and supporting humanitarian initiatives that promote education, health, peacebuilding, and social development.",
  email: "alfredubandoma1@gmail.com",
  phone: "+234 8034504428",
  location: "Abuja, Nigeria",
  socials: [
    { name: "GitHub", icon: Github, url: "https://github.com/Aldoma001" },
    { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/alfred-ubandoma/" },
  ],
  skills: {
    technical: [
      { name: "Frontend Web Development", level: 90 },
      { name: "HTML5/CSS3", level: 95 },
      { name: "JavaScript", level: 85 },
      { name: "Responsive Web Design", level: 90 },
      { name: "WordPress", level: 80 },
      { name: "AI Data Annotation", level: 75 },
      { name: "SEO", level: 70 },
    ],
    media: [
      { name: "Graphic Design", icon: Palette },
      { name: "Social Media Management", icon: Share2 },
      { name: "Content Creation", icon: Lightbulb },
      { name: "Photography/Editing", icon: Camera },
      { name: "Video Editing", icon: Video },
      { name: "Branding", icon: Briefcase },
    ],
    professional: [
      { name: "Project Coordination", icon: Users },
      { name: "Communication", icon: Zap },
      { name: "Team Collaboration", icon: Users },
      { name: "Leadership", icon: Award },
    ]
  },
  services: [
    { title: "Website Development", description: "Designing and developing responsive, high-performance websites tailored to your needs.", icon: Globe },
    { title: "Graphic Design", description: "Creating stunning visual content, including logos, flyers, and digital campaign materials.", icon: Palette },
    { title: "Social Media Management", description: "Managing your online presence and engaging your audience through strategic content.", icon: Share2 },
    { title: "Media Consulting", description: "Providing expert advice on digital communications and storytelling strategies.", icon: Briefcase },
    { title: "AI Data Annotation", description: "High-quality data labeling and annotation for machine learning and AI model training.", icon: Search },
  ],
  projects: [
    {
      title: "Personal Portfolio Website",
      description: "A professional portfolio showcasing skills, projects, and achievements with a modern navy and gold theme.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/2e7c3a26-cfb1-4bcb-bcf5-3bc0a4cb228a/web-dev-workspace-b05841f4-1782190193213.webp",
      tags: ["React", "Tailwind CSS", "Vite"],
      link: "#"
    },
    {
      title: "NGO Awareness Campaigns",
      description: "Designed flyers, posters, and digital campaigns for humanitarian programs and community development.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/2e7c3a26-cfb1-4bcb-bcf5-3bc0a4cb228a/ngo-campaigns-296bc52a-1782190902324.webp",
      tags: ["Graphic Design", "Branding", "Advocacy"],
      link: "#"
    },
    {
      title: "AI Data Annotation Workflows",
      description: "Contribution to high-quality datasets for machine learning applications and AI training.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/2e7c3a26-cfb1-4bcb-bcf5-3bc0a4cb228a/ai-data-annotation-137ea2d0-1782190901911.webp",
      tags: ["AI", "Machine Learning", "Data Labeling"],
      link: "#"
    }
  ],
  experience: [
    {
      company: "Ameesha Humanitarian Foundation",
      role: "Media Consultant (Volunteer)",
      period: "2025 - Present",
      description: "Design awareness materials, manage digital communications, and support humanitarian outreach programs."
    },
    {
      company: "Freelance",
      role: "Web Developer",
      period: "2023 - Present",
      description: "Develop responsive websites, provide technical support, and optimize performance for various clients."
    },
    {
      company: "AI Training Program",
      role: "AI Data Annotation Trainee",
      period: "2026 - Present",
      description: "Annotate datasets for machine learning, performing data labeling and quality assurance."
    }
  ],
  certifications: [
    "AI Data Annotation Bootcamp (In Progress)",
    "Web Development Certifications",
    "Digital Marketing Training",
    "Graphic Design Training"
  ]
};
