import type { Education } from "@/features/portfolio/types/education";

export const EDUCATION: Education[] = [
  {
    id: "btech",
    school: "DCRUST, Murthal",
    degree: "B.Tech",
    fieldOfStudy: "Computer Science and Engineering",
    period: {
      start: "2023",
      end: "2027",
    },
    description:
      "Studying computer science while building full-stack products. Coursework covers data structures, algorithms, databases, and systems.",
    skills: [
      "Data Structures",
      "Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
    ],
  },
  // {
  //   id: "senior-secondary",
  //   school: "Senior Secondary School, Indore",
  //   degree: "Class 12",
  //   fieldOfStudy: "Physics, Chemistry, Mathematics",
  //   period: {
  //     start: "2021",
  //     end: "2023",
  //   },
  //   description:
  //     "Moved to an English-medium school and completed senior secondary education with a focus on PCM.",
  //   skills: ["Mathematics", "Physics", "Chemistry"],
  // },
  // {
  //   id: "secondary",
  //   school: "Secondary School, Haryana",
  //   degree: "Class 10",
  //   period: {
  //     start: "2021",
  //     end: "2021",
  //   },
  //   description:
  //     "Completed secondary education with 80% and built my early interest in mathematics and problem solving.",
  //   skills: ["Mathematics", "Science", "English"],
  // },
];
