import { hostels, students, attendanceToday, payments, grievances } from "@/data"

/** Demo mapping: PG Owner owns the two partner PGs */
export const OWNER_HOSTEL_IDS = ["h3", "h4"]
export const OWNER_HOSTEL_NAMES = hostels
  .filter((h) => OWNER_HOSTEL_IDS.includes(h.id))
  .map((h) => h.name)

/** Demo mapping: logged-in student */
export const MY_STUDENT_ID = "STU001"

export const ownerHostels = hostels.filter((h) => OWNER_HOSTEL_IDS.includes(h.id))
export const ownerStudents = students.filter((s) => OWNER_HOSTEL_IDS.includes(s.hostelId))
export const ownerAttendance = attendanceToday.filter((a) =>
  OWNER_HOSTEL_NAMES.includes(a.hostel)
)
export const ownerPayments = payments.filter((p) => OWNER_HOSTEL_NAMES.includes(p.hostel))
export const ownerGrievances = grievances.filter((g) => OWNER_HOSTEL_NAMES.includes(g.hostel))

export const myProfile =
  students.find((s) => s.id === MY_STUDENT_ID) ?? students[0]

export const myAttendance =
  attendanceToday.find((a) => a.studentId === MY_STUDENT_ID) ?? attendanceToday[0]

export const myPayment =
  payments.find((p) => p.student === myProfile.name) ?? payments[0]

export const myGrievances = grievances.filter((g) => g.student === myProfile.name)

/** Warden follow-up: anyone not fully paid */
export const feeFollowUps = payments.filter((p) => p.status !== "Paid")
