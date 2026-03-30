import project1 from "../../public/images/project_1.png";
import project2 from "../../public/images/project_2.png";
import project3 from "../../public/images/project_3.png";
import project4 from "../../public/images/project_4.png";
import project5 from "../../public/images/project_5.png";
import project6 from "../../public/images/project_6.png";

export const Projects = [
  {
    id: 1,
    title: "Sistem Absensi Organisasi",
    category: "Fullstack Web App",
    desc: "A modern attendance management system built to easily track and manage organization members' presence in real-time.",
    image: project1,
    tech: ["Next.js", "Tailwind", "Supabase"],
  },
  {
    id: 2,
    title: "Sistem Pencatat Uang Pintar V2",
    category: "Finance Tool",
    desc: "The second iteration of a smart personal finance tracker, upgraded with Supabase for robust data management and a highly responsive frontend.",
    image: project2,
    tech: ["React.js", "Tailwind", "Supabase"],
  },
  {
    id: 3,
    title: "Sistem Input Data MataKuliah",
    category: "Academic Tool", // Kategori yang sebelumnya kosong sudah diisi
    desc: "A dynamic web application designed to help university students input, manage, and organize their college course schedules efficiently.",
    image: project3,
    tech: ["React.js", "Tailwind", "Vite"],
  },
  {
    id: 4,
    title: "Sistem Pencatat Uang Pintar V1",
    category: "Finance Tool",
    desc: "The initial version of my financial tracking application, utilizing Firebase for real-time database management and user authentication.",
    image: project4,
    tech: ["React.js", "Tailwind", "Firebase"],
  },
  {
    id: 5,
    title: "Web Portfolio V2",
    category: "Frontend Design",
    desc: "An upgraded personal portfolio website featuring interactive UI/UX and seamless animations to showcase my development journey.",
    image: project5,
    tech: ["React.js", "Tailwind", "Vite", "Firebase"],
  },
  {
    id: 6,
    title: "Web Portfolio V1",
    category: "Frontend Design",
    desc: "My very first personal developer portfolio, designed from scratch to showcase my early web development skills and projects.",
    image: project6,
    tech: ["React.js", "Tailwind", "Vite"],
  },
];
