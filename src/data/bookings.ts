
export type BookingStatus = "Confirmed" | "Completed" | "Cancelled";

export type Booking = {
  id: string;
  bookingDate: string;
  tests: string[];
  organization: string;
  branch: string;
  appointmentDate: string;
  appointmentTime: string;
  appointmentDateTime: string;
  collectionMethod: "Home Collection" | "Visit Lab";
  amount: number;
  paymentStatus: "Paid" | "Pending" | "Refunded";
  status: BookingStatus;
  memberName: string;
  address: string;
  paymentMethod: string;
  subtotal: number;
  discount: number;
  reportAvailable?: boolean;
};

export const mockBookings: Booking[] = [
  {
    id: "LAB-20261204001",
    bookingDate: "04 Dec 2026",
    tests: ["Complete Blood Count (CBC)", "Blood Sugar"],
    organization: "Labora Diagnostics",
    branch: "Anna Nagar, Chennai",
    appointmentDate: "08 Dec 2026",
    appointmentTime: "10:30 AM",
    appointmentDateTime: "2026-12-08T10:30:00",
    collectionMethod: "Home Collection",
    amount: 750,
    paymentStatus: "Paid",
    status: "Confirmed",
    memberName: "Self",
    address: "No. 12, Anna Nagar, Chennai, Tamil Nadu - 600040",
    paymentMethod: "UPI",
    subtotal: 750,
    discount: 0,
    reportAvailable: false,
  },
  {
    id: "LAB-20261204002",
    bookingDate: "04 Dec 2026",
    tests: ["Complete Blood Count (CBC)", "Blood Sugar"],
    organization: "Labora Diagnostics",
    branch: "Anna Nagar, Chennai",
    appointmentDate: "04 Dec 2026",
    appointmentTime: "10:30 PM",
    appointmentDateTime: "2026-12-04T22:30:00",
    collectionMethod: "Home Collection",
    amount: 750,
    paymentStatus: "Paid",
    status: "Confirmed",
    memberName: "Self",
    address: "No. 12, Anna Nagar, Chennai, Tamil Nadu - 600040",
    paymentMethod: "UPI",
    subtotal: 750,
    discount: 0,
    reportAvailable: false,
  },
  {
    id: "LAB-20261120001",
    bookingDate: "20 Nov 2026",
    tests: ["Lipid Profile"],
    organization: "Labora Diagnostics",
    branch: "T. Nagar, Chennai",
    appointmentDate: "22 Nov 2026",
    appointmentTime: "09:00 AM",
    appointmentDateTime: "2026-11-22T09:00:00",
    collectionMethod: "Visit Lab",
    amount: 600,
    paymentStatus: "Paid",
    status: "Completed",
    memberName: "Self",
    address: "",
    paymentMethod: "UPI",
    subtotal: 600,
    discount: 0,
    reportAvailable: true,
  },
  {
    id: "LAB-20261120002",
    bookingDate: "20 Nov 2026",
    tests: ["Lipid Profile"],
    organization: "Labora Diagnostics",
    branch: "T. Nagar, Chennai",
    appointmentDate: "22 Nov 2026",
    appointmentTime: "09:00 AM",
    appointmentDateTime: "2026-11-22T09:00:00",
    collectionMethod: "Visit Lab",
    amount: 600,
    paymentStatus: "Paid",
    status: "Completed",
    memberName: "Self",
    address: "",
    paymentMethod: "UPI",
    subtotal: 600,
    discount: 0,
    reportAvailable: false,
  },
  {
    id: "LAB-20261115001",
    bookingDate: "15 Nov 2026",
    tests: ["Thyroid Profile"],
    organization: "Labora Diagnostics",
    branch: "Velachery, Chennai",
    appointmentDate: "18 Nov 2026",
    appointmentTime: "11:00 AM",
    appointmentDateTime: "2026-11-18T11:00:00",
    collectionMethod: "Visit Lab",
    amount: 500,
    paymentStatus: "Refunded",
    status: "Cancelled",
    memberName: "Self",
    address: "",
    paymentMethod: "UPI",
    subtotal: 500,
    discount: 0,
    reportAvailable: false,
  },
];

