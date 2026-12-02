export type Hostel = {
  id: string
  slug: string
  name: string
  type: "institution" | "partner_pg"
  address: string
  capacity: number
  occupancy: number
  rating: number
  reviewCount: number
  /** Two colours for the drawn cover; no photos are shipped with the demo. */
  cover: [string, string]
  amenities: string[]
  warden: string
  priceSharing: number
  priceSingle: number
}

export const hostels: Hostel[] = [
  {
    id: "h1",
    slug: "aryabhatta-bhawan",
    name: "Aryabhatta Bhawan",
    type: "institution",
    address: "North Campus, Block A • 0.4 km from Admin",
    capacity: 120,
    occupancy: 112,
    rating: 4.6,
    reviewCount: 87,
    cover: ["#0071e3", "#5ac8fa"],
    amenities: ["Wi-Fi 200 Mbps", "24/7 Security", "Laundry", "Study Hall", "Gym"],
    warden: "Dr. R. Mehta",
    priceSharing: 96000,
    priceSingle: 168000,
  },
  {
    id: "h2",
    slug: "sarojini-hostel",
    name: "Sarojini Hostel",
    type: "institution",
    address: "South Campus, Gate 2 • 0.2 km from LMS Hub",
    capacity: 80,
    occupancy: 74,
    rating: 4.3,
    reviewCount: 64,
    cover: ["#af52de", "#ff7aa8"],
    amenities: ["CCTV", "Mess", "Library Access", "Medical Room"],
    warden: "Prof. S. Rao",
    priceSharing: 88000,
    priceSingle: 152000,
  },
  {
    id: "h3",
    slug: "uptown-pg-sector-9",
    name: "Uptown PG — Sector 9",
    type: "partner_pg",
    address: "Sector 9, M-Block • Partner PG",
    capacity: 60,
    occupancy: 38,
    rating: 4.1,
    reviewCount: 142,
    cover: ["#ff9500", "#ffcc00"],
    amenities: ["QR Gate", "Meals Included", "Housekeeping", "LMS Linked"],
    warden: "Owner: Aman Verma",
    priceSharing: 108000,
    priceSingle: 180000,
  },
  {
    id: "h4",
    slug: "scholar-residency",
    name: "Scholar Residency",
    type: "partner_pg",
    address: "Lakeview Road • Partner PG • 0.9 km campus",
    capacity: 40,
    occupancy: 22,
    rating: 3.9,
    reviewCount: 56,
    cover: ["#34c759", "#30b0c7"],
    amenities: ["QR Gate", "Food", "Laundry", "Study Zone"],
    warden: "Owner: Neha Singh",
    priceSharing: 92000,
    priceSingle: 160000,
  },
]

export const students = [
  { id: "STU001", name: "Aarav Sharma", course: "B.Tech CSE", year: "2nd Year", hostelId: "h1", room: "A-204 • Sharing", plan: "Yearly", avatar: "AS" },
  { id: "STU002", name: "Diya Patel", course: "BBA", year: "1st Year", hostelId: "h2", room: "B-112 • Single", plan: "Yearly", avatar: "DP" },
  { id: "STU003", name: "Kabir Singh", course: "MBA", year: "1st Year", hostelId: "h3", room: "101 • Sharing", plan: "Yearly", avatar: "KS" },
  { id: "STU004", name: "Ananya Gupta", course: "B.Tech ECE", year: "3rd Year", hostelId: "h1", room: "A-108 • Single", plan: "Yearly", avatar: "AG" },
  { id: "STU005", name: "Rohan Mehra", course: "B.Sc Physics", year: "2nd Year", hostelId: "h4", room: "G-03 • Sharing", plan: "Flexi (trial)", avatar: "RM" },
  { id: "STU006", name: "Ishita Reddy", course: "B.Des", year: "2nd Year", hostelId: "h3", room: "102 • Single", plan: "Yearly", avatar: "IR" },
  { id: "STU007", name: "Vivaan Joshi", course: "B.Tech CSE", year: "3rd Year", hostelId: "h1", room: "A-301 • Sharing", plan: "Yearly", avatar: "VJ" },
  { id: "STU008", name: "Sanya Kapoor", course: "LLB", year: "1st Year", hostelId: "h2", room: "B-205 • Sharing", plan: "Yearly", avatar: "SK" },
]

export const attendanceToday = [
  { studentId: "STU001", name: "Aarav Sharma", hostel: "Aryabhatta Bhawan", time: "07:42 AM", status: "Present" as const, method: "QR", lms: "Synced" },
  { studentId: "STU002", name: "Diya Patel", hostel: "Sarojini Hostel", time: "08:05 AM", status: "Late" as const, method: "QR", lms: "Synced" },
  { studentId: "STU003", name: "Kabir Singh", hostel: "Uptown PG — Sector 9", time: "07:58 AM", status: "Present" as const, method: "QR", lms: "Synced" },
  { studentId: "STU004", name: "Ananya Gupta", hostel: "Aryabhatta Bhawan", time: "—", status: "Absent" as const, method: "—", lms: "Pending" },
  { studentId: "STU005", name: "Rohan Mehra", hostel: "Scholar Residency", time: "08:12 AM", status: "Late" as const, method: "QR", lms: "Synced" },
  { studentId: "STU006", name: "Ishita Reddy", hostel: "Uptown PG — Sector 9", time: "07:33 AM", status: "Present" as const, method: "QR", lms: "Synced" },
  { studentId: "STU007", name: "Vivaan Joshi", hostel: "Aryabhatta Bhawan", time: "07:50 AM", status: "Present" as const, method: "QR", lms: "Synced" },
  { studentId: "STU008", name: "Sanya Kapoor", hostel: "Sarojini Hostel", time: "—", status: "On Leave" as const, method: "—", lms: "Approved" },
]

export const reviews = [
  { id: 1, hostelId: "h3", author: "Aarav S.", verified: true, course: "B.Tech 2nd Year", rating: 5, text: "QR entry is smooth, warden is responsive. Mess food improved a lot after feedback system.", date: "2 days ago", clean: 5, food: 4, safety: 5 },
  { id: 2, hostelId: "h3", author: "Priya M.", verified: true, course: "BBA 1st Year", rating: 4, text: "Good location for campus. Rooms cleaned daily. Some noise from main road.", date: "5 days ago", clean: 4, food: 4, safety: 4 },
  { id: 3, hostelId: "h1", author: "Rahul K.", verified: true, course: "MBA", rating: 5, text: "Best institution hostel. Attendance reflects in our LMS — parents can see too.", date: "1 week ago", clean: 5, food: 5, safety: 5 },
  { id: 4, hostelId: "h3", author: "Simran T.", verified: false, course: "Visitor", rating: 3, text: "Visited for my brother. Nice but sharing rooms are compact.", date: "1 week ago", clean: 3, food: 3, safety: 4 },
  { id: 5, hostelId: "h2", author: "Neel D.", verified: true, course: "B.Sc 3rd Year", rating: 4, text: "Sarojini is quiet, good for study. LMS attendance sync helps with scholarship proof.", date: "2 weeks ago", clean: 4, food: 4, safety: 5 },
]

export const grievances = [
  { id: "GRV-1042", student: "Aarav Sharma", hostel: "Aryabhatta Bhawan", category: "Maintenance", title: "AC not cooling - Room A-204", priority: "High", status: "In Progress", sla: "6h left", created: "Today 9:14 AM", assignee: "Maintenance" },
  { id: "GRV-1041", student: "Ishita Reddy", hostel: "Uptown PG — Sector 9", category: "Food", title: "Dinner portion reduced", priority: "Medium", status: "Open", sla: "14h left", created: "Today 8:02 AM", assignee: "Mess" },
  { id: "GRV-1040", student: "Rohan Mehra", hostel: "Scholar Residency", category: "Cleanliness", title: "Washroom not cleaned 2 days", priority: "High", status: "Resolved", sla: "Resolved in 4h", created: "Yesterday", assignee: "Housekeeping" },
  { id: "GRV-1039", student: "Diya Patel", hostel: "Sarojini Hostel", category: "Safety", title: "Gate QR scanner flickering", priority: "High", status: "In Progress", sla: "2h left", created: "Yesterday", assignee: "Tech" },
]

export const messMenu = [
  { day: "Mon", breakfast: "Poha + Tea", lunch: "Rajma Chawal", dinner: "Paneer + Roti", optIn: 168, rating: 4.2 },
  { day: "Tue", breakfast: "Paratha + Curd", lunch: "Chole Bhature", dinner: "Dal Makhani + Rice", optIn: 172, rating: 4.5 },
  { day: "Wed", breakfast: "Idli Sambhar", lunch: "Veg Biryani", dinner: "Chicken Curry + Roti", optIn: 165, rating: 4.0 },
  { day: "Thu", breakfast: "Upma + Tea", lunch: "Kadhi Chawal", dinner: "Mix Veg + Roti", optIn: 170, rating: 4.3 },
  { day: "Fri", breakfast: "Aloo Paratha", lunch: "Pulao + Raita", dinner: "Paneer Lababdar", optIn: 158, rating: 4.6 },
  { day: "Sat", breakfast: "Chole Kulche", lunch: "Sambhar Rice", dinner: "Egg Curry + Roti", optIn: 142, rating: 4.1 },
  { day: "Sun", breakfast: "Puri Sabzi", lunch: "Special Thali", dinner: "Veg Noodles", optIn: 138, rating: 4.4 },
]

export const payments = [
  { student: "Aarav Sharma", hostel: "Aryabhatta Bhawan", room: "Sharing", plan: "Yearly • 2 installments", yearly: 96000, paid: 48000, due: "15 Oct 2026", mode: "UPI", status: "Partial" as const, reconciled: true },
  { student: "Diya Patel", hostel: "Sarojini Hostel", room: "Single", plan: "Yearly • Paid full", yearly: 152000, paid: 152000, due: "—", mode: "Bank Transfer", status: "Paid" as const, reconciled: true },
  { student: "Kabir Singh", hostel: "Uptown PG — Sector 9", room: "Sharing", plan: "Yearly • 2 installments", yearly: 108000, paid: 54000, due: "01 Nov 2026", mode: "PG Linkage", status: "Partial" as const, reconciled: true },
  { student: "Rohan Mehra", hostel: "Scholar Residency", room: "Sharing", plan: "Flexi • Per day ₹400", yearly: 92000, paid: 2800, due: "Weekly", mode: "UPI", status: "Flexi" as const, reconciled: false },
  { student: "Ishita Reddy", hostel: "Uptown PG — Sector 9", room: "Single", plan: "Yearly • Overdue", yearly: 180000, paid: 90000, due: "Overdue 5 days", mode: "Bank Transfer", status: "Overdue" as const, reconciled: false },
]

export const lmsLogs = [
  { time: "09:42:11", endpoint: "College list", payload: "STU001 • Aryabhatta • 07:42 • qr: a7f3…", status: 200, msg: "Sent to college" },
  { time: "09:41:33", endpoint: "College list", payload: "STU006 • Uptown Sector 9 • 07:33 • qr: 9c2e…", status: 200, msg: "Sent to college" },
  { time: "09:12:04", endpoint: "Student list", payload: "Fetch B.Tech CSE • 2nd Year • 42 students", status: 200, msg: "Student list updated" },
  { time: "08:12:44", endpoint: "College list", payload: "STU005 • Scholar • 08:12 • qr: 1b8d…", status: 200, msg: "Marked late for college" },
  { time: "08:05:22", endpoint: "College list", payload: "STU002 • Sarojini • 08:05 • qr: 4f1a…", status: 200, msg: "Marked late" },
  { time: "07:58:10", endpoint: "College list", payload: "STU003 • Uptown Sector 9 • 07:58 • qr: 7e3b…", status: 409, msg: "Already sent" },
]

export const classTimetable: { day: string; periods: { time: string; subject: string; room: string; faculty: string }[] }[] = [
  { day: "Mon", periods: [
    { time: "09:00 – 09:55", subject: "Data Structures", room: "CSE-204", faculty: "Dr. Nair" },
    { time: "10:00 – 10:55", subject: "DBMS", room: "CSE-204", faculty: "Prof. Iyer" },
    { time: "11:15 – 12:10", subject: "Operating Systems", room: "CSE-205", faculty: "Dr. Bose" },
    { time: "14:00 – 16:00", subject: "DBMS Lab", room: "Lab 3", faculty: "Prof. Iyer" },
  ]},
  { day: "Tue", periods: [
    { time: "09:00 – 09:55", subject: "Operating Systems", room: "CSE-205", faculty: "Dr. Bose" },
    { time: "10:00 – 10:55", subject: "Maths IV", room: "CSE-204", faculty: "Dr. Rao" },
    { time: "11:15 – 12:10", subject: "Data Structures", room: "CSE-204", faculty: "Dr. Nair" },
    { time: "14:00 – 15:00", subject: "Placement Talk", room: "Seminar Hall", faculty: "Cell" },
  ]},
  { day: "Wed", periods: [
    { time: "09:00 – 09:55", subject: "DBMS", room: "CSE-204", faculty: "Prof. Iyer" },
    { time: "10:00 – 10:55", subject: "Data Structures", room: "CSE-204", faculty: "Dr. Nair" },
    { time: "11:15 – 12:10", subject: "Maths IV", room: "CSE-204", faculty: "Dr. Rao" },
    { time: "14:00 – 16:00", subject: "OS Lab", room: "Lab 2", faculty: "Dr. Bose" },
  ]},
  { day: "Thu", periods: [
    { time: "09:00 – 09:55", subject: "Maths IV", room: "CSE-204", faculty: "Dr. Rao" },
    { time: "10:00 – 10:55", subject: "Operating Systems", room: "CSE-205", faculty: "Dr. Bose" },
    { time: "11:15 – 12:10", subject: "Economics", room: "CSE-206", faculty: "Prof. Sen" },
  ]},
  { day: "Fri", periods: [
    { time: "09:00 – 09:55", subject: "Data Structures", room: "CSE-204", faculty: "Dr. Nair" },
    { time: "10:00 – 10:55", subject: "DBMS", room: "CSE-204", faculty: "Prof. Iyer" },
    { time: "11:15 – 12:10", subject: "Maths IV (Tutorial)", room: "CSE-204", faculty: "Dr. Rao" },
    { time: "14:00 – 16:00", subject: "Mini Project", room: "Lab 1", faculty: "Mentors" },
  ]},
  { day: "Sat", periods: [
    { time: "10:00 – 11:30", subject: "Coding Club", room: "CSE-206", faculty: "Club" },
    { time: "12:00 – 13:00", subject: "Mentor Hour", room: "CSE-204", faculty: "Dr. Nair" },
  ]},
  { day: "Sun", periods: [] },
]

export const hostelTimings = [
  { label: "Breakfast", time: "7:30 – 9:00 AM" },
  { label: "Lunch", time: "12:30 – 2:00 PM" },
  { label: "Dinner", time: "7:30 – 9:00 PM" },
  { label: "Gate closes", time: "10:00 PM" },
  { label: "Study hall", time: "6:00 – 10:00 PM" },
  { label: "Warden office", time: "10 AM – 12 PM" },
]

export const myAttendanceWeek = [
  { d: "Mon", s: "P" as const }, { d: "Tue", s: "P" as const }, { d: "Wed", s: "L" as const },
  { d: "Thu", s: "P" as const }, { d: "Fri", s: "P" as const }, { d: "Sat", s: "A" as const }, { d: "Sun", s: "P" as const },
]

export const kpis = {
  totalStudents: 180,
  attendanceToday: "94.2%",
  present: 142,
  late: 11,
  absent: 8,
  onLeave: 19,
  revenueCollected: "₹2.14 Cr",
  revenueExpected: "₹2.45 Cr",
  collectionPct: 87,
  openGrievances: 7,
  avgRating: 4.3,
  occupancy: 82,
}
