import { MdDateRange, MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import {
  FaGithub,
  FaLinkedin,
  FaLocationDot,
  FaTransgender,
  FaUser,
} from "react-icons/fa6";

export const TITLES = {
  name: "Le Ngoc Duong",
  position: "Web Application Intern",
};

export const CAREER_OBJECTIVE = {
  title: "Career Objective",
  content:
    "To gain practical experience in a real-world development environment and continuously enhance my technical skills. My long-term goal is to become a professional software developer. ",
};

export const USER_INFO = [
  {
    id: 1,
    icon: MdDateRange,
    label: "Date of Birth",
    value: "09/04/2003",
    link: false,
  },
  {
    id: 2,
    icon: MdEmail,
    label: "Email",
    value: "ngocduongxk2003@gmail.com",
    link: false,
  },
  {
    id: 3,
    icon: FaPhoneAlt,
    label: "Phone",
    value: "0946242768",
    link: false,
  },
  {
    id: 4,
    icon: FaLocationDot,
    label: "Address",
    value: "Gia Lam, Ha Noi",
    link: false,
  },
  {
    id: 5,
    icon: FaTransgender,
    label: "Gender",
    value: "Male",
    link: false,
  },

  {
    id: 6,
    icon: FaGithub,
    label: "GitHub",
    value: "https://github.com/dducky203",
    link: true,
  },
  {
    id: 7,
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/le-ngoc-duong-4b6bb326a",
    link: true,
  },
  {
    id: 8,
    icon: FaUser,
    label: "Portfolio",
    value: "https://lnd-portfolio-nu.vercel.app",
    link: true,
  },
];

export const SKILLS = [
  {
    id: 1,
    content: "Front-end: HTML5, CSS3, Javascript, ReactJS, TailwindCss",
    rating: 7,
  },
  {
    id: 2,
    content: "Back-end: NodeJS Express, MySQL, SQL Server, MongoDB",
    rating: 7,
  },
];

export const PROJECTS = [
  {
    id: 1,
    position: "Web Developer Intern",
    time: "03/2024 - 06/2024",
    company: "ZENTSOFT Software Solutions JSC",
    projectName: "",
    member: 1,
    description:
      "Designed and analyzed database schema for a blog management platform.",
    features:
      "Implemented features: authentication, authorization, CRUD for users, posts.",
    techStack: "Developed back-end APIs using NodeJS & ExpressJS with MongoDB",
    github: "https://github.com/dducky203/Blog-NodeJs",
    demo: "",
  },
  {
    id: 2,
    position: "Personal Project",
    time: "11/2024 - 01/2025",
    company: "",
    projectName: "Apartment Rental Website",
    member: 1,
    description:
      "Description: A website that functions like a travel forum for users who want to rent or list vacation apartments.",
    features:
      "User login and registration, user management (CRUD), search functionality, apartment listing, booking system, user reviews, and responsive design.",
    techStack:
      "Front-end using ReactJS, Redux, TailwindCSS and Back-end using NodeJS, ExpressJS, MongoDB",
    github: "https://github.com/lnduong203/Home-Rentals",
    demo: "https://home-rentals-ten.vercel.app",
  },
];
