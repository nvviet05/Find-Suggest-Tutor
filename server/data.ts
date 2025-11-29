/**
 * Hardcoded data for tutors, students, sessions, and feedback
 * This file serves as the data layer for the MVP
 */

export interface Tutor {
  id: string;
  name: string;
  email: string;
  expertise: string[]; // Areas of expertise (e.g., "Mathematics", "Physics")
  bio: string;
  rating: number; // 0-5
  reviewCount: number;
  availability: {
    day: string; // "Monday", "Tuesday", etc.
    startTime: string; // "09:00"
    endTime: string; // "17:00"
  }[];
  meetingType: ("in-person" | "online")[]; // Types of meetings offered
  department: string;
  yearsOfExperience: number;
  imageUrl?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  supportNeeds: string[]; // Areas needing support
  department: string;
  academicLevel: string; // "Freshman", "Sophomore", etc.
}

export interface Session {
  id: string;
  tutorId: string;
  studentId: string;
  date: string; // ISO date
  time: string; // HH:MM format
  duration: number; // minutes
  type: "in-person" | "online";
  status: "scheduled" | "completed" | "cancelled";
  topic: string;
  location?: string; // For in-person sessions
  notes?: string;
}

export interface Feedback {
  id: string;
  sessionId: string;
  studentId: string;
  tutorId: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string; // ISO date
}

// Hardcoded tutors data
export const TUTORS: Tutor[] = [
  {
    id: "tutor-001",
    name: "Dr. Nguyễn Văn A",
    email: "nguyenvana@hcmut.edu.vn",
    expertise: ["Mathematics", "Calculus", "Linear Algebra"],
    bio: "Experienced mathematics instructor with 8 years of teaching experience. Specializes in helping students master calculus and linear algebra concepts.",
    rating: 4.8,
    reviewCount: 45,
    availability: [
      { day: "Monday", startTime: "09:00", endTime: "12:00" },
      { day: "Wednesday", startTime: "14:00", endTime: "17:00" },
      { day: "Friday", startTime: "10:00", endTime: "13:00" },
    ],
    meetingType: ["online", "in-person"],
    department: "Faculty of Applied Mathematics and Informatics",
    yearsOfExperience: 8,
  },
  {
    id: "tutor-002",
    name: "Trần Thị B",
    email: "tranthib@hcmut.edu.vn",
    expertise: ["Physics", "Mechanics", "Thermodynamics"],
    bio: "Physics tutor with strong background in mechanics and thermodynamics. Patient and dedicated to helping students understand complex concepts.",
    rating: 4.6,
    reviewCount: 32,
    availability: [
      { day: "Tuesday", startTime: "13:00", endTime: "16:00" },
      { day: "Thursday", startTime: "09:00", endTime: "12:00" },
      { day: "Saturday", startTime: "10:00", endTime: "14:00" },
    ],
    meetingType: ["online"],
    department: "Faculty of Applied Science",
    yearsOfExperience: 6,
  },
  {
    id: "tutor-003",
    name: "Lê Văn C",
    email: "levanc@hcmut.edu.vn",
    expertise: ["Programming", "Python", "Data Structures"],
    bio: "Software engineer turned tutor. Passionate about teaching programming fundamentals and data structures to students.",
    rating: 4.9,
    reviewCount: 58,
    availability: [
      { day: "Monday", startTime: "14:00", endTime: "17:00" },
      { day: "Wednesday", startTime: "10:00", endTime: "13:00" },
      { day: "Friday", startTime: "13:00", endTime: "16:00" },
    ],
    meetingType: ["online", "in-person"],
    department: "Faculty of Applied Mathematics and Informatics",
    yearsOfExperience: 5,
  },
  {
    id: "tutor-004",
    name: "Phạm Thị D",
    email: "phamthid@hcmut.edu.vn",
    expertise: ["Chemistry", "Organic Chemistry", "General Chemistry"],
    bio: "Chemistry specialist with expertise in both organic and general chemistry. Makes complex reactions easy to understand.",
    rating: 4.7,
    reviewCount: 28,
    availability: [
      { day: "Tuesday", startTime: "09:00", endTime: "12:00" },
      { day: "Thursday", startTime: "14:00", endTime: "17:00" },
    ],
    meetingType: ["in-person"],
    department: "Faculty of Applied Science",
    yearsOfExperience: 7,
  },
  {
    id: "tutor-005",
    name: "Đỗ Văn E",
    email: "dovane@hcmut.edu.vn",
    expertise: ["English", "Technical Writing", "Communication"],
    bio: "English language specialist focused on technical writing and professional communication skills for engineering students.",
    rating: 4.5,
    reviewCount: 22,
    availability: [
      { day: "Monday", startTime: "10:00", endTime: "13:00" },
      { day: "Wednesday", startTime: "13:00", endTime: "16:00" },
      { day: "Friday", startTime: "09:00", endTime: "12:00" },
    ],
    meetingType: ["online"],
    department: "Faculty of Applied Science",
    yearsOfExperience: 4,
  },
  {
    id: "tutor-006",
    name: "Vũ Thị F",
    email: "vuthif@hcmut.edu.vn",
    expertise: ["Database Design", "SQL", "System Design"],
    bio: "Database expert with years of experience in designing efficient database systems and teaching SQL optimization.",
    rating: 4.8,
    reviewCount: 41,
    availability: [
      { day: "Tuesday", startTime: "14:00", endTime: "17:00" },
      { day: "Thursday", startTime: "10:00", endTime: "13:00" },
      { day: "Saturday", startTime: "14:00", endTime: "17:00" },
    ],
    meetingType: ["online", "in-person"],
    department: "Faculty of Applied Mathematics and Informatics",
    yearsOfExperience: 9,
  },
];

// Hardcoded students data
export const STUDENTS: Student[] = [
  {
    id: "student-001",
    name: "Nguyễn Minh Tuấn",
    email: "nguyenminhtuan@student.hcmut.edu.vn",
    supportNeeds: ["Calculus", "Linear Algebra"],
    department: "Faculty of Applied Mathematics and Informatics",
    academicLevel: "Sophomore",
  },
  {
    id: "student-002",
    name: "Trần Hương Giang",
    email: "tranhoanggiang@student.hcmut.edu.vn",
    supportNeeds: ["Physics", "Mechanics"],
    department: "Faculty of Applied Science",
    academicLevel: "Freshman",
  },
  {
    id: "student-003",
    name: "Phạm Quốc Huy",
    email: "phamquochuy@student.hcmut.edu.vn",
    supportNeeds: ["Programming", "Python", "Data Structures"],
    department: "Faculty of Applied Mathematics and Informatics",
    academicLevel: "Junior",
  },
];

// Hardcoded sessions data
export const SESSIONS: Session[] = [
  {
    id: "session-001",
    tutorId: "tutor-001",
    studentId: "student-001",
    date: "2025-12-01",
    time: "10:00",
    duration: 60,
    type: "online",
    status: "scheduled",
    topic: "Calculus - Derivatives",
    notes: "Focus on chain rule and product rule",
  },
  {
    id: "session-002",
    tutorId: "tutor-003",
    studentId: "student-003",
    date: "2025-11-28",
    time: "14:00",
    duration: 90,
    type: "in-person",
    status: "completed",
    topic: "Python - Data Structures",
    location: "Building A, Room 101",
    notes: "Covered lists, dictionaries, and sets",
  },
];

// Hardcoded feedback data
export const FEEDBACKS: Feedback[] = [
  {
    id: "feedback-001",
    sessionId: "session-002",
    studentId: "student-003",
    tutorId: "tutor-003",
    rating: 5,
    comment: "Excellent tutor! Very clear explanations and patient with my questions.",
    createdAt: "2025-11-28",
  },
];
