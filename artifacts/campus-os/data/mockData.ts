export const SUBJECTS = [
  { id: "s1", code: "CS501", name: "Database Management Systems", faculty: "Dr. Priya Suresh", present: 28, total: 36 },
  { id: "s2", code: "CS502", name: "Computer Networks", faculty: "Mr. Vijay Kumar", present: 32, total: 36 },
  { id: "s3", code: "CS503", name: "Operating Systems", faculty: "Dr. Meena Raj", present: 21, total: 35 },
  { id: "s4", code: "CS504", name: "Software Engineering", faculty: "Dr. Anil Sharma", present: 30, total: 34 },
  { id: "s5", code: "CS505", name: "Web Technologies", faculty: "Ms. Divya Nair", present: 33, total: 33 },
];

export const INTERNAL_MARKS = [
  { id: "m1", subject: "Database Management Systems", code: "CS501", cat1: 18, cat2: 17, assignment: 9, total: 44, max: 50 },
  { id: "m2", subject: "Computer Networks", code: "CS502", cat1: 16, cat2: 19, assignment: 10, total: 45, max: 50 },
  { id: "m3", subject: "Operating Systems", code: "CS503", cat1: 14, cat2: 15, assignment: 8, total: 37, max: 50 },
  { id: "m4", subject: "Software Engineering", code: "CS504", cat1: 20, cat2: 18, assignment: 9, total: 47, max: 50 },
  { id: "m5", subject: "Web Technologies", code: "CS505", cat1: 19, cat2: 20, assignment: 10, total: 49, max: 50 },
];

export const TIMETABLE_TODAY = [
  { id: "t1", period: 1, time: "8:00 - 8:50", subject: "DBMS", code: "CS501", room: "CS-101", faculty: "Dr. Priya Suresh", type: "theory" },
  { id: "t2", period: 2, time: "8:50 - 9:40", subject: "Computer Networks", code: "CS502", room: "CS-102", faculty: "Mr. Vijay Kumar", type: "theory" },
  { id: "t3", period: 3, time: "9:50 - 10:40", subject: "OS Lab", code: "CS503L", room: "Lab-A", faculty: "Dr. Meena Raj", type: "lab" },
  { id: "t4", period: 4, time: "10:40 - 11:30", subject: "OS Lab", code: "CS503L", room: "Lab-A", faculty: "Dr. Meena Raj", type: "lab" },
  { id: "t5", period: 5, time: "11:40 - 12:30", subject: "Software Engineering", code: "CS504", room: "CS-103", faculty: "Dr. Anil Sharma", type: "theory" },
  { id: "t6", period: 6, time: "1:20 - 2:10", subject: "Web Technologies", code: "CS505", room: "CS-104", faculty: "Ms. Divya Nair", type: "theory" },
];

export const FEE_DATA = {
  total: 95000,
  paid: 45000,
  pending: 50000,
  dueDate: "June 30, 2025",
  transactions: [
    { id: "p1", date: "Jan 15, 2025", amount: 25000, mode: "Online", ref: "TXN2025011501", status: "paid" },
    { id: "p2", date: "Mar 2, 2025", amount: 20000, mode: "DD", ref: "DD2025030201", status: "paid" },
    { id: "p3", date: "Jun 30, 2025", amount: 50000, mode: "-", ref: "-", status: "pending" },
  ],
};

export const COMPLAINTS = [
  { id: "c1", type: "Hostel Food", description: "Food quality is poor in the hostel mess", date: "May 20", status: "under_review", ticketId: "TKT-001" },
  { id: "c2", type: "Infrastructure", description: "Projector not working in CS-102", date: "May 15", status: "resolved", ticketId: "TKT-002" },
];

export const ASSIGNMENTS = [
  { id: "a1", subject: "DBMS", title: "ER Diagram for Hospital DB", dueDate: "Jun 5, 2025", status: "pending", marks: null, maxMarks: 10 },
  { id: "a2", subject: "CN", title: "Subnetting Practice Problems", dueDate: "May 28, 2025", status: "submitted", marks: null, maxMarks: 10 },
  { id: "a3", subject: "SE", title: "Software Requirements Spec", dueDate: "May 22, 2025", status: "graded", marks: 9, maxMarks: 10 },
];

export const STUDY_MATERIALS = [
  { id: "r1", subject: "DBMS", title: "Unit 1 - ER Model Notes", type: "PDF", size: "2.4 MB", uploaded: "May 10", uploadedBy: "Dr. Priya" },
  { id: "r2", subject: "CN", title: "Chapter 3 - TCP/IP Slides", type: "PPT", size: "5.1 MB", uploaded: "May 8", uploadedBy: "Mr. Vijay" },
  { id: "r3", subject: "OS", title: "Process Scheduling Video", type: "VIDEO", size: "45 MB", uploaded: "May 5", uploadedBy: "Dr. Meena" },
  { id: "r4", subject: "SE", title: "CAT-2 Question Paper", type: "PDF", size: "0.8 MB", uploaded: "Apr 28", uploadedBy: "Dr. Anil" },
];

export const FACULTY_CLASSES_TODAY = [
  { id: "fc1", period: 1, time: "8:00 - 8:50", subject: "DBMS", section: "CS-A", room: "CS-101", students: 62, attendanceDone: true },
  { id: "fc2", period: 2, time: "8:50 - 9:40", subject: "DBMS Lab", section: "CS-B", room: "Lab-A", students: 30, attendanceDone: false },
  { id: "fc3", period: 5, time: "11:40 - 12:30", subject: "DBMS", section: "CS-C", room: "CS-201", students: 58, attendanceDone: false },
];

export const STUDENT_LIST = [
  { id: "st1", name: "Aarav Kumar", regNo: "CS21001", rollNo: 1, isPresent: true },
  { id: "st2", name: "Aditi Sharma", regNo: "CS21002", rollNo: 2, isPresent: true },
  { id: "st3", name: "Akash Patel", regNo: "CS21003", rollNo: 3, isPresent: true },
  { id: "st4", name: "Anjali Nair", regNo: "CS21004", rollNo: 4, isPresent: true },
  { id: "st5", name: "Arjun Krishnan", regNo: "CS21005", rollNo: 5, isPresent: true },
  { id: "st6", name: "Deepika Singh", regNo: "CS21006", rollNo: 6, isPresent: true },
  { id: "st7", name: "Harish Raj", regNo: "CS21007", rollNo: 7, isPresent: false },
  { id: "st8", name: "Kavitha M", regNo: "CS21008", rollNo: 8, isPresent: true },
  { id: "st9", name: "Manoj Reddy", regNo: "CS21009", rollNo: 9, isPresent: false },
  { id: "st10", name: "Nithya Priya", regNo: "CS21010", rollNo: 10, isPresent: true },
  { id: "st11", name: "Pradeep S", regNo: "CS21011", rollNo: 11, isPresent: true },
  { id: "st12", name: "Ranjith Kumar", regNo: "CS21012", rollNo: 12, isPresent: true },
  { id: "st13", name: "Sathya Priya", regNo: "CS21013", rollNo: 13, isPresent: false },
  { id: "st14", name: "Surya Kiran", regNo: "CS21014", rollNo: 14, isPresent: true },
  { id: "st15", name: "Vijaya Lakshmi", regNo: "CS21015", rollNo: 15, isPresent: true },
];

export const FACULTY_LIST = [
  { id: "f1", name: "Dr. Priya Suresh", emp: "FAC001", subjects: ["DBMS"], status: "in_class", room: "CS-101", inTime: "8:05 AM" },
  { id: "f2", name: "Mr. Vijay Kumar", emp: "FAC002", subjects: ["CN"], status: "free", room: "-", inTime: "7:55 AM" },
  { id: "f3", name: "Dr. Meena Raj", emp: "FAC003", subjects: ["OS"], status: "in_class", room: "Lab-A", inTime: "8:02 AM" },
  { id: "f4", name: "Dr. Anil Sharma", emp: "FAC004", subjects: ["SE"], status: "absent", room: "-", inTime: "-" },
  { id: "f5", name: "Ms. Divya Nair", emp: "FAC005", subjects: ["Web Tech"], status: "hall_duty", room: "-", inTime: "7:50 AM" },
  { id: "f6", name: "Mr. Ravi P", emp: "FAC006", subjects: ["Math"], status: "in_class", room: "CS-301", inTime: "8:10 AM" },
];

export const LEAVE_REQUESTS = [
  { id: "l1", faculty: "Dr. Anil Sharma", type: "Medical", from: "Jun 3", to: "Jun 5", reason: "Fever", status: "pending" },
  { id: "l2", faculty: "Ms. Divya Nair", type: "Hall Duty", from: "Jun 8", to: "Jun 8", reason: "External exam duty", status: "pending" },
  { id: "l3", faculty: "Mr. Vijay Kumar", type: "Personal", from: "May 28", to: "May 28", reason: "Family function", status: "approved" },
];

export const ADMIN_STATS = {
  totalStudents: 1240,
  totalFaculty: 48,
  departments: 8,
  todayPresent: 1148,
  feeCollected: 45600000,
  openComplaints: 12,
  pendingLeaves: 5,
  lowAttendance: 34,
};
