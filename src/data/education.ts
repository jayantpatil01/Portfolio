export interface EducationMilestoneItem {
  id: number;
  level: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: string;
  completionYear: string;
  location: string;
  grade?: string;
  description: string;
}

export const educationMilestones: EducationMilestoneItem[] = [
  {
    id: 1,
    level: "School Education (SSC)",
    institution: "St. Ann's School (CBSE)",
    degree: "Secondary School Certificate (10th)",
    fieldOfStudy: "CBSE Curriculum",
    startYear: "2017",
    completionYear: "2018",
    location: "Dahegaon, India",
    description:
      "Completed SSC (CBSE) at St. Ann's School, building a strong analytical foundation in mathematics and science.",
  },
  {
    id: 2,
    level: "Higher Secondary (HSC)",
    institution: "MVK (Maharashtra State Board)",
    degree: "Higher Secondary Certificate (12th)",
    fieldOfStudy: "Science & Mathematics",
    startYear: "2018",
    completionYear: "2020",
    location: "Maharashtra, India",
    description:
      "Completed HSC under the Maharashtra State Board, focusing on science, mathematics, and computing fundamentals.",
  },
  {
    id: 3,
    level: "Graduation",
    institution: "Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)",
    degree: "Bachelor of Science (B.Sc.)",
    fieldOfStudy: "Microbiology",
    startYear: "2020",
    completionYear: "2023",
    location: "Nagpur, India",
    description:
      "Completed Bachelor of Science (B.Sc.) from RTMNU while building a strong foundation in programming, databases, and web technologies.",
  },
  {
    id: 4,
    level: "Technical Diploma",
    institution: "DIIT, Nagpur",
    degree: "Full-Stack Developer Diploma",
    fieldOfStudy: "Full-Stack Web Development",
    startYear: "2023",
    completionYear: "2024",
    location: "Nagpur, India",
    description:
      "Completed specialized Full-Stack Developer training covering modern frontend, backend APIs, and relational databases.",
  },
  {
    id: 5,
    level: "Post Graduation",
    institution: "RKDF University, Bhopal",
    degree: "Master of Computer Applications (MCA)",
    fieldOfStudy: "Computer Applications & Software Engineering",
    startYear: "2025",
    completionYear: "Present",
    location: "Bhopal, India",
    description:
      "Pursuing Master of Computer Applications (MCA) with a focus on advanced software architecture, distributed systems, and modern full-stack engineering.",
  },
];
