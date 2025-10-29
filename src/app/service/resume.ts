import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Resume {
   data = {
    name: "Vipin Chaturvedi",
    title: "Java Backend & Angular Developer",
    phone: "+91-8827738436",
    email: "javavipin11@gmail.com",
    github: "https://github.com/Vipinchat",
    linkedin: "https://www.linkedin.com/in/vipin-chaturvedi-a5a180252/",
    summary: "Dedicated and results-oriented Java Developer with strong experience in Spring Boot and RESTful services. Adept at designing secure login systems, scalable APIs and deploying enterprise-grade applications using Docker, Jenkins, and Kubernetes.",
    skills: [
      {name: "Java", level: 92},
      {name: "Spring Boot", level: 88},
      {name: "Angular", level: 85},
      {name: "TypeScript", level: 80},
      {name: "Hibernate / JPA", level: 82},
      {name: "MySQL / Oracle", level: 78},
      {name: "Docker / Kubernetes", level: 70}
    ],
    techList: ["HTML", "CSS", "JS", "JSP", "Servlet", "Angular", "Spring Boot", "Hibernate", "JPA", "Oracle", "MongoDB", "PLSQL", "Maven", "Jenkins", "Docker", "Kubernetes", "JUnit", "Mockito", "Postman", "Swagger"],
    projects: [
      {
        title: "Healthcare Appointment Management System",
        tech: "Spring Boot, JPA, Angular, MySQL",
        desc: "Full-stack healthcare portal for patients & doctors with appointment booking, prescription tracking and API docs via Swagger.",
        link: "#"
      },
      {
        title: "Online Exam Portal",
        tech: "Spring Boot, Spring Security, MySQL, MongoDB",
        desc: "Modular online examination portal with role-based access and dynamic question management via MongoDB.",
        link:"#"
      },
      {
        title: "Inventory Management SPA",
        tech: "Angular, TypeScript, Spring Boot, MySQL",
        desc: "Responsive SPA for real-time inventory management using reactive forms and REST APIs.",
        link:"#"
      }
    ],
    education: [
      {
        title: "B.Tech in Computer Science",
        inst: "Shri Ram Institute of Technology, Jabalpur",
        date: "Aug 2020 – May 2024",
        detail: "CGPA: 8.29 / 10"
      }
    ],
    training: "Java Full Stack Development, Naresh i Technologies, Hyderabad (Jun 2024 – Jun 2025). Hands-on with Spring Boot, Hibernate, CI/CD with Jenkins, Docker, Kubernetes.",
    certifications: ["SQL for Beginners – Udemy", "Java Coding Practice – HackerRank"]
  };
}

