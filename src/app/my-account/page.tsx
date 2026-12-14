
"use client";

import { useEffect, useState, useRef } from "react";
import styles from "./my-account.module.css";
import { mockBookings, type Booking } from "@/data/bookings";
import { useRouter } from "next/navigation";

type Profile = {
    name: string;
    email: string;
    mobile: string;
    dob: string;
    gender: string;
    emailVerified: boolean;
    mobileVerified: boolean;
};

const defaultProfile: Profile = {
    name: "Muthu Selvakumar",
    email: "muthu@gmail.com",
    mobile: "9876543210",
    dob: "",
    gender: "",
    emailVerified: false,
    mobileVerified: false,
};

type FamilyMember = {
    id: string;
    name: string;
    dob: string;
    gender: string;
    relationship: string;
    mobile: string;
};

const emptyFamilyForm = {
    name: "",
    dob: "",
    gender: "",
    relationship: "",
    mobile: "",
};

type Address = {
    id: string;
    addressType: string;
    address1: string;
    address2: string;
    landmark: string;
    city: string;
    state: string;
    pinCode: string;
    isDefault: boolean;
};

const emptyAddressForm = {
    addressType: "Home",
    address1: "",
    address2: "",
    landmark: "",
    city: "",
    state: "",
    pinCode: "",
    isDefault: false,
};

type BookingStatus = "Confirmed" | "Completed" | "Cancelled";

const menuItems = [
    { id: "personal", label: "Personal Details", icon: "👤" },
    { id: "family", label: "Family Members", icon: "👥" },
    { id: "addresses", label: "My Addresses", icon: "📍" },
    { id: "bookings", label: "My Bookings", icon: "📋" },
];

const RESCHEDULE_CUTOFF_HOURS = 12;

export default function MyAccountPage() {
    const [activeSection, setActiveSection] = useState("personal");
    const [profile, setProfile] = useState<Profile>(defaultProfile);
    const [formData, setFormData] = useState<Profile>(defaultProfile);
    const [isEditing, setIsEditing] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
    const [isAddingMember, setIsAddingMember] = useState(false);
    const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
    const [familyForm, setFamilyForm] = useState(emptyFamilyForm);
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
    const [addressForm, setAddressForm] = useState(emptyAddressForm);
    const [activeBookingTab, setActiveBookingTab] = useState<"Upcoming" | "Completed" | "Cancelled">("Upcoming");
    const router = useRouter();
    const [bookings, setBookings] = useState<Booking[]>(mockBookings);
    const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [newAppointmentDate, setNewAppointmentDate] = useState("");
    const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
    const [cancellationReason, setCancellationReason] = useState("");
    const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
    const [verificationType, setVerificationType] = useState<"email" | "mobile">("email");
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [isOtpSent, setIsOtpSent] = useState(false);
    const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const [otpError, setOtpError] = useState("");
    const [resendCountdown, setResendCountdown] = useState(30);
    const [resendCount, setResendCount] = useState(0);
    const [canResendOtp, setCanResendOtp] = useState(false);
    const [resendTimestamps, setResendTimestamps] = useState<number[]>([]);
    const [otpExpiryTime, setOtpExpiryTime] = useState<number | null>(null);
    const [otpAttempts, setOtpAttempts] = useState(0);
    const [isOtpExpired, setIsOtpExpired] = useState(false);

    useEffect(() => {
        try {
            const savedProfile = localStorage.getItem("laboraProfile");
            const savedUser = localStorage.getItem("laboraUser");

            const params = new URLSearchParams(window.location.search);
            const section = params.get("section");
            
            if (
                section === "bookings" ||
                section === "personal" ||
                section === "family" ||
                section === "addresses"
            ) {
                setActiveSection(section);
            }

            let updatedProfile = { ...defaultProfile };

            if (savedProfile) {
                updatedProfile = {
                    ...updatedProfile,
                    ...JSON.parse(savedProfile),
                };
            }

            if (savedUser) {
                const user = JSON.parse(savedUser);

                if (user.name) {
                    updatedProfile.name = user.name;
                }

                if (user.emailOrMobile) {
                    if (user.emailOrMobile.includes("@")) {
                        updatedProfile.email = user.emailOrMobile;
                    } else {
                        updatedProfile.mobile = user.emailOrMobile;
                    }
                }
            }

            setProfile(updatedProfile);
            setFormData(updatedProfile);
            const savedFamilyMembers = localStorage.getItem("laboraFamilyMembers");

            if (savedFamilyMembers) {
                setFamilyMembers(JSON.parse(savedFamilyMembers));
            }

            const savedAddresses = localStorage.getItem("laboraAddresses");

            if (savedAddresses) {
                setAddresses(JSON.parse(savedAddresses));
            }
        } catch (error) {
            console.error("Unable to load profile details:", error);
        } finally {
            setIsLoaded(true);
        }

    }, []);

    useEffect(() => {
        if (!isVerificationModalOpen || canResendOtp) {
            return;
        }

        const timer = window.setInterval(() => {
            setResendCountdown((previous) => {
                if (previous <= 1) {
                    window.clearInterval(timer);
                    setCanResendOtp(true);
                    return 0;
                }

                return previous - 1;
            });
        }, 1000);

        return () => window.clearInterval(timer);
    }, [isVerificationModalOpen, canResendOtp]);

    useEffect(() => {
        if (!isVerificationModalOpen || !otpExpiryTime) {
            return;
        }

        const timer = window.setInterval(() => {
            if (Date.now() >= otpExpiryTime) {
                setIsOtpExpired(true);
                setOtpError("OTP has expired. Please request a new OTP.");
                window.clearInterval(timer);
            }
        }, 1000);

        return () => window.clearInterval(timer);
    }, [isVerificationModalOpen, otpExpiryTime]);

    const handleEdit = () => {
        setFormData({ ...profile });
        setIsEditing(true);
    };

    const handleCancel = () => {
        setFormData({ ...profile });
        setIsEditing(false);
    };

    const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (formData.dob && formData.dob > new Date().toISOString().split("T")[0]) {
            alert("Date of Birth cannot be in the future.");
            return;
        }

        const updatedProfile = {
            ...profile,
            name: formData.name.trim(),
            dob: formData.dob,
            gender: formData.gender,
        };

        setProfile(updatedProfile);
        setFormData(updatedProfile);
        localStorage.setItem("laboraProfile", JSON.stringify(updatedProfile));

        // Keep the header profile name in sync.
        const savedUser = localStorage.getItem("laboraUser");

        if (savedUser) {
            const user = JSON.parse(savedUser);
            user.name = updatedProfile.name;
            localStorage.setItem("laboraUser", JSON.stringify(user));
            window.dispatchEvent(new Event("labora-auth-change"));
        }

        setIsEditing(false);
    };

    const handleFamilyFormChange = (
        field: keyof typeof emptyFamilyForm,
        value: string
    ) => {
        setFamilyForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleAddMember = () => {
        setFamilyForm({ ...emptyFamilyForm });
        setEditingMemberId(null);
        setIsAddingMember(true);
    };

    const handleEditMember = (member: FamilyMember) => {
        setFamilyForm({
            name: member.name,
            dob: member.dob,
            gender: member.gender,
            relationship: member.relationship,
            mobile: member.mobile,
        });

        setEditingMemberId(member.id);
        setIsAddingMember(true);
    };

    const handleCancelFamilyForm = () => {
        setIsAddingMember(false);
        setEditingMemberId(null);
        setFamilyForm({ ...emptyFamilyForm });
    };

    const handleSaveFamilyMember = (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!familyForm.name.trim()) {
            alert("Please enter the family member's name.");
            return;
        }

        if (!familyForm.relationship) {
            alert("Please select a relationship.");
            return;
        }

        if (
            familyForm.dob &&
            familyForm.dob > new Date().toISOString().slice(0, 10)
        ) {
            alert("Date of Birth cannot be in the future.");
            return;
        }

        let updatedMembers: FamilyMember[];

        if (editingMemberId) {
            updatedMembers = familyMembers.map((member) =>
                member.id === editingMemberId
                    ? { ...member, ...familyForm, name: familyForm.name.trim() }
                    : member
            );
        } else {
            const newMember: FamilyMember = {
                id: Date.now().toString(),
                ...familyForm,
                name: familyForm.name.trim(),
            };

            updatedMembers = [...familyMembers, newMember];
        }

        setFamilyMembers(updatedMembers);
        localStorage.setItem(
            "laboraFamilyMembers",
            JSON.stringify(updatedMembers)
        );

        handleCancelFamilyForm();
    };

    const handleDeleteMember = (memberId: string) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this family member?"
        );

        if (!confirmed) return;

        const updatedMembers = familyMembers.filter(
            (member) => member.id !== memberId
        );

        setFamilyMembers(updatedMembers);
        localStorage.setItem(
            "laboraFamilyMembers",
            JSON.stringify(updatedMembers)
        );
    };

    const handleAddressFormChange = (
        field: keyof typeof emptyAddressForm,
        value: string | boolean
    ) => {
        setAddressForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleAddAddress = () => {
        setAddressForm({
            ...emptyAddressForm,
            isDefault: addresses.length === 0,
        });
        setEditingAddressId(null);
        setIsAddressModalOpen(true);
    };

    const handleEditAddress = (address: Address) => {
        setAddressForm({
            addressType: address.addressType,
            address1: address.address1,
            address2: address.address2,
            landmark: address.landmark,
            city: address.city,
            state: address.state,
            pinCode: address.pinCode,
            isDefault: address.isDefault,
        });

        setEditingAddressId(address.id);
        setIsAddressModalOpen(true);
    };

    const handleCancelAddressForm = () => {
        setIsAddressModalOpen(false);
        setEditingAddressId(null);
        setAddressForm({ ...emptyAddressForm });
    };

    const handleSaveAddress = (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (
            !addressForm.address1.trim() ||
            !addressForm.city.trim() ||
            !addressForm.state.trim() ||
            !/^\d{6}$/.test(addressForm.pinCode.trim())
        ) {
            alert("Please enter all required address details and a valid 6-digit PIN code.");
            return;
        }

        const shouldBeDefault =
            addresses.length === 0 || addressForm.isDefault;

        let updatedAddresses: Address[];

        if (editingAddressId) {
            updatedAddresses = addresses.map((address) => ({
                ...address,
                ...(address.id === editingAddressId
                    ? {
                        ...addressForm,
                        address1: addressForm.address1.trim(),
                        address2: addressForm.address2.trim(),
                        landmark: addressForm.landmark.trim(),
                        city: addressForm.city.trim(),
                        state: addressForm.state.trim(),
                        pinCode: addressForm.pinCode.trim(),
                        isDefault: shouldBeDefault,
                    }
                    : {}),
                isDefault: shouldBeDefault
                    ? address.id === editingAddressId
                    : address.isDefault,
            }));
        } else {
            const newAddress: Address = {
                id: Date.now().toString(),
                ...addressForm,
                address1: addressForm.address1.trim(),
                address2: addressForm.address2.trim(),
                landmark: addressForm.landmark.trim(),
                city: addressForm.city.trim(),
                state: addressForm.state.trim(),
                pinCode: addressForm.pinCode.trim(),
                isDefault: shouldBeDefault,
            };

            updatedAddresses = [
                ...addresses.map((address) => ({
                    ...address,
                    isDefault: shouldBeDefault ? false : address.isDefault,
                })),
                newAddress,
            ];
        }

        setAddresses(updatedAddresses);
        localStorage.setItem("laboraAddresses", JSON.stringify(updatedAddresses));
        handleCancelAddressForm();
    };

    const handleSetDefaultAddress = (addressId: string) => {
        const updatedAddresses = addresses.map((address) => ({
            ...address,
            isDefault: address.id === addressId,
        }));

        setAddresses(updatedAddresses);
        localStorage.setItem("laboraAddresses", JSON.stringify(updatedAddresses));
    };

    const handleDeleteAddress = (address: Address) => {
        if (address.isDefault) {
            alert("Default address cannot be deleted.");
            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to delete this address?"
        );

        if (!confirmed) return;

        const updatedAddresses = addresses.filter(
            (item) => item.id !== address.id
        );

        setAddresses(updatedAddresses);
        localStorage.setItem("laboraAddresses", JSON.stringify(updatedAddresses));
    };

    const handleVerify = (type: "email" | "mobile") => {
        alert(
            `${type === "email" ? "Email" : "Mobile"} OTP verification will be connected here.`
        );
    };

    const handleOpenReschedule = (booking: Booking) => {
        const appointmentTime = new Date(
            booking.appointmentDateTime
        ).getTime();

        const currentTime = new Date().getTime();

        const remainingHours =
            (appointmentTime - currentTime) / (1000 * 60 * 60);

        if (remainingHours < RESCHEDULE_CUTOFF_HOURS) {
            alert(
                `Rescheduling is allowed only up to ${RESCHEDULE_CUTOFF_HOURS} hours before your appointment.`
            );
            return;
        }

        setSelectedBooking(booking);
        setNewAppointmentDate("");
        setSelectedTimeSlot("");
        setIsRescheduleModalOpen(true);
    };


    const handleConfirmReschedule = () => {
        if (!selectedBooking || !newAppointmentDate || !selectedTimeSlot) {
            return;
        }

        // Recheck the original appointment cutoff
        const appointmentTime = new Date(
            selectedBooking.appointmentDateTime
        ).getTime();

        const remainingHours =
            (appointmentTime - Date.now()) / (1000 * 60 * 60);

        if (remainingHours < RESCHEDULE_CUTOFF_HOURS) {
            setIsRescheduleModalOpen(false);
            alert(
                `Rescheduling is allowed only up to ${RESCHEDULE_CUTOFF_HOURS} hours before your appointment.`
            );
            return;
        }

        // Convert selected time to 24-hour format
        const [time, period] = selectedTimeSlot.split(" ");
        let [hours, minutes] = time.split(":").map(Number);

        if (period === "PM" && hours !== 12) hours += 12;
        if (period === "AM" && hours === 12) hours = 0;

        const appointmentDateTime =
            `${newAppointmentDate}T${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`;

        const date = new Date(appointmentDateTime);

        const updatedBooking: Booking = {
            ...selectedBooking,
            appointmentDate: date.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }),
            appointmentTime: date.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
            }),
            appointmentDateTime,
        };

        setBookings((previousBookings) =>
            previousBookings.map((booking) =>
                booking.id === selectedBooking.id
                    ? updatedBooking
                    : booking
            )
        );

        setIsRescheduleModalOpen(false);
        setSelectedBooking(null);
        setNewAppointmentDate("");
        setSelectedTimeSlot("");

        alert("Your appointment has been rescheduled successfully!");
    };

    const handleOpenCancel = (booking: Booking) => {
        const appointmentTime = new Date(
            booking.appointmentDateTime
        ).getTime();

        const remainingHours =
            (appointmentTime - Date.now()) / (1000 * 60 * 60);

        if (remainingHours < RESCHEDULE_CUTOFF_HOURS) {
            alert(
                `Cancellation is allowed only up to ${RESCHEDULE_CUTOFF_HOURS} hours before your appointment.`
            );
            return;
        }

        setSelectedBooking(booking);
        setCancellationReason("");
        setIsCancelModalOpen(true);
    };


    const handleConfirmCancellation = () => {
        if (!selectedBooking) return;

        // Recheck the 12-hour cancellation cutoff
        const appointmentTime = new Date(
            selectedBooking.appointmentDateTime
        ).getTime();

        const remainingHours =
            (appointmentTime - Date.now()) / (1000 * 60 * 60);

        if (remainingHours < RESCHEDULE_CUTOFF_HOURS) {
            setIsCancelModalOpen(false);
            alert(
                `Cancellation is allowed only up to ${RESCHEDULE_CUTOFF_HOURS} hours before your appointment.`
            );
            return;
        }

        const updatedBooking: Booking = {
            ...selectedBooking,
            status: "Cancelled",
            paymentStatus:
                selectedBooking.paymentStatus === "Paid"
                    ? "Pending"
                    : selectedBooking.paymentStatus,
        };

        setBookings((previousBookings) =>
            previousBookings.map((booking) =>
                booking.id === selectedBooking.id
                    ? updatedBooking
                    : booking
            )
        );

        setIsCancelModalOpen(false);
        setSelectedBooking(null);
        setCancellationReason("");

        alert(
            selectedBooking.paymentStatus === "Paid"
                ? "Booking cancelled successfully. Your refund is pending."
                : "Booking cancelled successfully."
        );
    };


    const handleDownloadReport = (booking: Booking) => {
        if (!booking.reportAvailable) {
            alert("Report is not available yet.");
            return;
        }

        const escapePdfText = (value: string) =>
            value
                .replace(/[^\x20-\x7E]/g, "?")
                .replace(/\\/g, "\\\\")
                .replace(/\(/g, "\\(")
                .replace(/\)/g, "\\)");

        const lines = [
            "LABORA DIAGNOSTICS",
            "LAB TEST REPORT",
            "",
            `Booking ID: ${booking.id}`,
            `Patient Name: ${booking.memberName}`,
            `Organization: ${booking.organization}`,
            `Branch: ${booking.branch}`,
            `Appointment Date: ${booking.appointmentDate}`,
            `Appointment Time: ${booking.appointmentTime}`,
            "",
            "TESTS",
            ...booking.tests.map((test) => `- ${test}`),
            "",
            `Collection Method: ${booking.collectionMethod}`,
            `Booking Amount: Rs. ${booking.amount}`,
            `Payment Status: ${booking.paymentStatus}`,
            "",
            "This is a sample report generated for demonstration.",
        ];

        const textCommands = lines
            .map((line, index) =>
                index === 0
                    ? `(${escapePdfText(line)}) Tj`
                    : `0 -20 Td (${escapePdfText(line)}) Tj`
            )
            .join("\n");

        const content = `BT
    /F1 12 Tf
    50 790 Td
    ${textCommands}
    ET`;

        const objects = [
            "<< /Type /Catalog /Pages 2 0 R >>",
            "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
            "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
            `<< /Length ${new TextEncoder().encode(content).length} >>\nstream\n${content}\nendstream`,
        ];

        let pdf = "%PDF-1.4\n";
        const offsets = [0];

        objects.forEach((object, index) => {
            offsets.push(new TextEncoder().encode(pdf).length);
            pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
        });

        const xrefOffset = new TextEncoder().encode(pdf).length;

        pdf += `xref
    0 ${objects.length + 1}
    0000000000 65535 f 
    `;

        offsets.slice(1).forEach((offset) => {
            pdf += `${String(offset).padStart(10, "0")} 00000 n 
    `;
        });

        pdf += `trailer
    << /Size ${objects.length + 1} /Root 1 0 R >>
    startxref
    ${xrefOffset}
    %%EOF`;

        const blob = new Blob([pdf], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = `${booking.id}-Report.pdf`;
        link.click();

        URL.revokeObjectURL(url);
    };

    const handleOpenVerification = (type: "email" | "mobile") => {
        setOtpExpiryTime(Date.now() + 5 * 60 * 1000);
        setOtpAttempts(0);
        setIsOtpExpired(false);
        setVerificationType(type);
        setOtp(["", "", "", "", "", ""]);
        setIsOtpSent(true);
        setIsVerificationModalOpen(true);
        setOtpError("");
        setResendCountdown(30);
        setCanResendOtp(false);
    };

    const handleVerifyOtp = () => {
        const enteredOtp = otp.join("");

        if (enteredOtp.length !== 6) {
            setOtpError("Please enter all 6 digits.");
            return;
        }

        if (isOtpExpired || !otpExpiryTime || Date.now() >= otpExpiryTime) {
            setIsOtpExpired(true);
            setOtpError("OTP has expired. Please request a new OTP.");
            return;
        }

        if (otpAttempts >= 5) {
            setOtpError("Maximum 5 attempts reached. Please request a new OTP.");
            return;
        }

        const currentAttempt = otpAttempts + 1;
        setOtpAttempts(currentAttempt);

        // Temporary demo OTP
        if (enteredOtp !== "123456") {
            if (currentAttempt >= 5) {
                setOtpError("Maximum 5 attempts reached. Please request a new OTP.");
            } else {
                setOtpError(
                    `Invalid OTP. ${5 - currentAttempt} attempts remaining.`
                );
            }
            return;
        }

        const updatedProfile = {
            ...profile,
            ...(verificationType === "email"
                ? { emailVerified: true }
                : { mobileVerified: true }),
        };

        setProfile(updatedProfile);

        localStorage.setItem(
            "laboraProfile",
            JSON.stringify(updatedProfile)
        );

        setIsVerificationModalOpen(false);
        setOtp(["", "", "", "", "", ""]);
        setOtpError("");
        setOtpAttempts(0);
        setOtpExpiryTime(null);
        setIsOtpExpired(false);

        alert(
            verificationType === "email"
                ? "Email verified successfully!"
                : "Mobile number verified successfully!"
        );
    };

    const handleResendOtp = () => {
        const currentTime = Date.now();

        // Keep only resend attempts made within the last hour
        const recentAttempts = resendTimestamps.filter(
            (time) => currentTime - time < 60 * 60 * 1000
        );

        if (recentAttempts.length >= 3) {
            alert("Maximum 3 OTP resend attempts allowed per hour.");
            return;
        }

        setResendTimestamps([...recentAttempts, currentTime]);
        setResendCount(recentAttempts.length + 1);

        // Reset OTP input and start a new countdown
        setOtp(["", "", "", "", "", ""]);
        setOtpError("");
        setResendCountdown(30);
        setCanResendOtp(false);
        setOtpExpiryTime(Date.now() + 5 * 60 * 1000);
        setOtpAttempts(0);
        setIsOtpExpired(false);

        alert("A new OTP has been sent successfully!");
    };

    const renderContent = () => {
        switch (activeSection) {
            case "personal":
                return (
                    <>
                        <div className={styles.sectionHeading}>
                            <div>
                                <h2>Personal Details</h2>
                                <p>Manage your personal information.</p>
                            </div>

                            {!isEditing && (
                                <button
                                    type="button"
                                    className={styles.editButton}
                                    onClick={handleEdit}
                                >
                                    ✎ Edit
                                </button>
                            )}
                        </div>

                        {isEditing ? (
                            <form className={styles.profileForm} onSubmit={handleSave}>
                                <div className={styles.formField}>
                                    <label htmlFor="fullName">Full Name</label>
                                    <input
                                        id="fullName"
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        required
                                    />
                                </div>

                                <div className={styles.formField}>
                                    <label>Email Address</label>
                                    <div className={styles.readOnlyField}>
                                        {profile.email}
                                        <span className={styles.readOnlyNote}>Cannot be edited</span>
                                    </div>
                                </div>

                                <div className={styles.formField}>
                                    <label>Mobile Number</label>
                                    <div className={styles.readOnlyField}>
                                        {profile.mobile}
                                        <span className={styles.readOnlyNote}>Cannot be edited</span>
                                    </div>
                                </div>

                                <div className={styles.formField}>
                                    <label htmlFor="dob">Date of Birth</label>
                                    <input
                                        id="dob"
                                        type="date"
                                        value={formData.dob}
                                        onChange={(e) =>
                                            setFormData({ ...formData, dob: e.target.value })
                                        }
                                    />
                                </div>

                                <div className={styles.formField}>
                                    <label htmlFor="gender">Gender</label>
                                    <select
                                        id="gender"
                                        value={formData.gender}
                                        onChange={(e) =>
                                            setFormData({ ...formData, gender: e.target.value })
                                        }
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                        <option value="Prefer not to say">Prefer not to say</option>
                                    </select>
                                </div>

                                <div className={styles.formActions}>
                                    <button
                                        type="button"
                                        className={styles.cancelButton}
                                        onClick={handleCancel}
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className={styles.saveButton}>
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className={styles.detailsGrid}>
                                <div className={styles.detailItem}>
                                    <label>Full Name</label>
                                    <p>{profile.name || "Not added"}</p>
                                </div>

                                <div className={styles.detailItem}>
                                    <div className={styles.detailLabelRow}>
                                        <label>Email Address</label>
                                        <span
                                            className={
                                                profile.emailVerified
                                                    ? styles.verifiedBadge
                                                    : styles.unverifiedBadge
                                            }
                                        >
                                            {profile.emailVerified ? "✓ Verified" : "Unverified"}
                                        </span>
                                    </div>
                                    <p>{profile.email || "Not added"}</p>
                                    {!profile.emailVerified && (
                                        <button
                                            type="button"
                                            className={styles.verifyButton}
                                            onClick={() => handleOpenVerification("email")}
                                        >
                                            Verify Now
                                        </button>
                                    )}
                                </div>

                                <div className={styles.detailItem}>
                                    <div className={styles.detailLabelRow}>
                                        <label>Mobile Number</label>
                                        <span
                                            className={
                                                profile.mobileVerified
                                                    ? styles.verifiedBadge
                                                    : styles.unverifiedBadge
                                            }
                                        >
                                            {profile.mobileVerified ? "✓ Verified" : "Unverified"}
                                        </span>
                                    </div>
                                    <p>{profile.mobile || "Not added"}</p>
                                    {!profile.mobileVerified && (
                                        <button
                                            type="button"
                                            className={styles.verifyButton}
                                            onClick={() => handleOpenVerification("mobile")}
                                        >
                                            Verify Now
                                        </button>
                                    )}
                                </div>

                                <div className={styles.detailItem}>
                                    <label>Date of Birth</label>
                                    <p>
                                        {profile.dob
                                            ? new Date(`${profile.dob}T00:00:00`).toLocaleDateString(
                                                "en-IN",
                                                {
                                                    day: "2-digit",
                                                    month: "short",
                                                    year: "numeric",
                                                }
                                            )
                                            : "Not added"}
                                    </p>
                                </div>

                                <div className={styles.detailItem}>
                                    <label>Gender</label>
                                    <p>{profile.gender || "Not added"}</p>
                                </div>
                            </div>
                        )}
                    </>
                );

            case "family":
                return (
                    <>
                        <div className={styles.sectionHeading}>
                            <div>
                                <h2>Family Members</h2>
                                <p>Manage family members for your bookings.</p>
                            </div>

                            <span className={styles.countBadge}>
                                {familyMembers.length + 1} Members
                            </span>

                            {!isAddingMember && (
                                <button
                                    type="button"
                                    className={styles.editButton}
                                    onClick={handleAddMember}
                                >
                                    + Add Member
                                </button>
                            )}
                        </div>



                        {isAddingMember && (
                            <div
                                className={styles.modalOverlay}
                                onClick={handleCancelFamilyForm}
                            >
                                <div
                                    className={styles.modalContent}
                                    onClick={(event) => event.stopPropagation()}
                                >
                                    <div className={styles.modalHeader}>
                                        <div>
                                            <h3>
                                                {editingMemberId
                                                    ? "Edit Family Member"
                                                    : "Add Family Member"}
                                            </h3>
                                            <p>Enter the family member details below.</p>
                                        </div>

                                        <button
                                            type="button"
                                            className={styles.modalClose}
                                            onClick={handleCancelFamilyForm}
                                            aria-label="Close"
                                        >
                                            ×
                                        </button>
                                    </div>

                                    <form
                                        className={styles.profileForm}
                                        onSubmit={handleSaveFamilyMember}
                                        noValidate
                                    >
                                        <div className={styles.formField}>
                                            <label htmlFor="familyName">Full Name</label>
                                            <input
                                                id="familyName"
                                                type="text"
                                                value={familyForm.name}
                                                onChange={(e) =>
                                                    handleFamilyFormChange("name", e.target.value)
                                                }
                                                placeholder="Enter full name"
                                                required
                                            />
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="relationship">Relationship</label>
                                            <select
                                                id="relationship"
                                                value={familyForm.relationship}
                                                onChange={(e) =>
                                                    handleFamilyFormChange("relationship", e.target.value)
                                                }
                                                required
                                            >
                                                <option value="">Select Relationship</option>
                                                <option value="Spouse">Spouse</option>
                                                <option value="Parent">Parent</option>
                                                <option value="Child">Child</option>
                                                <option value="Sibling">Sibling</option>
                                                <option value="Grandparent">Grandparent</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="familyDob">Date of Birth</label>
                                            <input
                                                id="familyDob"
                                                type="date"
                                                value={familyForm.dob}
                                                onChange={(e) =>
                                                    handleFamilyFormChange("dob", e.target.value)
                                                }
                                            />
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="familyGender">Gender</label>
                                            <select
                                                id="familyGender"
                                                value={familyForm.gender}
                                                onChange={(e) =>
                                                    handleFamilyFormChange("gender", e.target.value)
                                                }
                                            >
                                                <option value="">Select Gender</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Other">Other</option>
                                                <option value="Prefer not to say">
                                                    Prefer not to say
                                                </option>
                                            </select>
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="familyMobile">
                                                Mobile Number <span className={styles.optionalText}>(Optional)</span>
                                            </label>
                                            <input
                                                id="familyMobile"
                                                type="tel"
                                                value={familyForm.mobile}
                                                onChange={(e) =>
                                                    handleFamilyFormChange("mobile", e.target.value)
                                                }
                                                placeholder="Enter mobile number"
                                            />
                                        </div>

                                        <div className={styles.formActions}>
                                            <button
                                                type="button"
                                                className={styles.cancelButton}
                                                onClick={handleCancelFamilyForm}
                                            >
                                                Cancel
                                            </button>

                                            <button
                                                type="submit"
                                                className={styles.saveButton}
                                            >
                                                {editingMemberId ? "Update Member" : "Save Member"}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        <div className={styles.itemList}>
                            {/* Primary Account Holder - Always First */}
                            <div className={styles.accountItem}>
                                <div className={styles.itemIcon}>👤</div>

                                <div className={styles.itemInfo}>
                                    <h3>{profile.name || "Self"}</h3>
                                    <p>Primary Account Holder</p>
                                    <p>{profile.mobile}</p>
                                </div>

                                <span className={styles.defaultBadge}>Primary</span>
                            </div>

                            {/* Additional Family Members */}
                            {familyMembers.map((member) => (
                                <div className={styles.accountItem} key={member.id}>
                                    <div className={styles.itemIcon}>👤</div>

                                    <div className={styles.itemInfo}>
                                        <h3>{member.name}</h3>
                                        <p>Relationship: {member.relationship}</p>
                                        {member.mobile && <p>{member.mobile}</p>}
                                    </div>

                                    <div className={styles.memberActions}>
                                        <button
                                            type="button"
                                            onClick={() => handleEditMember(member)}
                                            className={styles.memberActionButton}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDeleteMember(member.id)}
                                            className={styles.deleteMemberButton}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {familyMembers.length === 0 && !isAddingMember && (
                                <div className={styles.emptyFamilyState}>
                                    <p>No family members added yet.</p>
                                    <span>Add family members to book tests for them.</span>
                                </div>
                            )}
                        </div>

                        {/* <span className={styles.countBadge}>
                            {familyMembers.length + 1}{" "}
                            {familyMembers.length + 1 === 1 ? "Member" : "Members"}
                        </span> */}
                    </>
                );

            case "addresses":
                return (
                    <>
                        <div className={styles.sectionHeading}>
                            <div>
                                <h2>My Addresses</h2>
                                <p>Manage your saved addresses for home collection.</p>
                            </div>

                            <div className={styles.addressHeadingActions}>
                                <span className={styles.countBadge}>
                                    {addresses.length} {addresses.length === 1 ? "Address" : "Addresses"}
                                </span>

                                <button
                                    type="button"
                                    className={styles.editButton}
                                    onClick={handleAddAddress}
                                >
                                    + Add Address
                                </button>
                            </div>
                        </div>

                        <div className={styles.itemList}>
                            {addresses.map((address) => (
                                <div className={styles.accountItem} key={address.id}>
                                    <div className={styles.itemIcon}>
                                        {address.addressType === "Home"
                                            ? "🏠"
                                            : address.addressType === "Work"
                                                ? "🏢"
                                                : "📍"}
                                    </div>

                                    <div className={styles.itemInfo}>
                                        <div className={styles.addressTitleRow}>
                                            <h3>{address.addressType}</h3>
                                            {address.isDefault && (
                                                <span className={styles.defaultBadge}>
                                                    Default Address
                                                </span>
                                            )}
                                        </div>

                                        <p>{address.address1}</p>

                                        {address.address2 && <p>{address.address2}</p>}
                                        {address.landmark && (
                                            <p>Landmark: {address.landmark}</p>
                                        )}

                                        <p>
                                            {address.city}, {address.state} - {address.pinCode}
                                        </p>
                                    </div>

                                    <div className={styles.addressActions}>
                                        {!address.isDefault && (
                                            <button
                                                type="button"
                                                className={styles.memberActionButton}
                                                onClick={() => handleSetDefaultAddress(address.id)}
                                            >
                                                Set Default
                                            </button>
                                        )}

                                        <button
                                            type="button"
                                            className={styles.memberActionButton}
                                            onClick={() => handleEditAddress(address)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            className={styles.deleteMemberButton}
                                            onClick={() => handleDeleteAddress(address)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {addresses.length === 0 && (
                                <div className={styles.emptyFamilyState}>
                                    <p>No addresses added yet.</p>
                                    <span>Add an address for your home collection bookings.</span>
                                </div>
                            )}
                        </div>

                        {isAddressModalOpen && (
                            <div
                                className={styles.modalOverlay}
                                onClick={handleCancelAddressForm}
                            >
                                <div
                                    className={styles.modalContent}
                                    onClick={(event) => event.stopPropagation()}
                                >
                                    <div className={styles.modalHeader}>
                                        <div>
                                            <h3>
                                                {editingAddressId
                                                    ? "Edit Address"
                                                    : "Add New Address"}
                                            </h3>
                                            <p>Enter your address details below.</p>
                                        </div>

                                        <button
                                            type="button"
                                            className={styles.modalClose}
                                            onClick={handleCancelAddressForm}
                                            aria-label="Close"
                                        >
                                            ×
                                        </button>
                                    </div>

                                    <form
                                        className={styles.profileForm}
                                        onSubmit={handleSaveAddress}
                                        noValidate
                                    >
                                        <div className={styles.formField}>
                                            <label htmlFor="addressType">Address Type</label>
                                            <select
                                                id="addressType"
                                                value={addressForm.addressType}
                                                onChange={(e) =>
                                                    handleAddressFormChange("addressType", e.target.value)
                                                }
                                            >
                                                <option value="Home">Home</option>
                                                <option value="Work">Work</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="address1">Address Line 1</label>
                                            <input
                                                id="address1"
                                                type="text"
                                                value={addressForm.address1}
                                                onChange={(e) =>
                                                    handleAddressFormChange("address1", e.target.value)
                                                }
                                                placeholder="House / Flat No., Street"
                                                required
                                            />
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="address2">
                                                Address Line 2 <span className={styles.optionalText}>(Optional)</span>
                                            </label>
                                            <input
                                                id="address2"
                                                type="text"
                                                value={addressForm.address2}
                                                onChange={(e) =>
                                                    handleAddressFormChange("address2", e.target.value)
                                                }
                                                placeholder="Area, Locality"
                                            />
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="landmark">
                                                Landmark <span className={styles.optionalText}>(Optional)</span>
                                            </label>
                                            <input
                                                id="landmark"
                                                type="text"
                                                value={addressForm.landmark}
                                                onChange={(e) =>
                                                    handleAddressFormChange("landmark", e.target.value)
                                                }
                                                placeholder="Nearby landmark"
                                            />
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="city">City</label>
                                            <input
                                                id="city"
                                                type="text"
                                                value={addressForm.city}
                                                onChange={(e) =>
                                                    handleAddressFormChange("city", e.target.value)
                                                }
                                                placeholder="Enter city"
                                                required
                                            />
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="state">State</label>
                                            <input
                                                id="state"
                                                type="text"
                                                value={addressForm.state}
                                                onChange={(e) =>
                                                    handleAddressFormChange("state", e.target.value)
                                                }
                                                placeholder="Enter state"
                                                required
                                            />
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="pinCode">PIN Code</label>
                                            <input
                                                id="pinCode"
                                                type="text"
                                                inputMode="numeric"
                                                maxLength={6}
                                                value={addressForm.pinCode}
                                                onChange={(e) =>
                                                    handleAddressFormChange(
                                                        "pinCode",
                                                        e.target.value.replace(/\D/g, "").slice(0, 6)
                                                    )
                                                }
                                                placeholder="Enter 6-digit PIN code"
                                                required
                                            />
                                        </div>

                                        <label className={styles.defaultCheckbox}>
                                            <input
                                                type="checkbox"
                                                checked={addressForm.isDefault}
                                                onChange={(e) =>
                                                    handleAddressFormChange("isDefault", e.target.checked)
                                                }
                                            />
                                            Set as default address
                                        </label>

                                        <div className={styles.formActions}>
                                            <button
                                                type="button"
                                                className={styles.cancelButton}
                                                onClick={handleCancelAddressForm}
                                            >
                                                Cancel
                                            </button>

                                            <button
                                                type="submit"
                                                className={styles.saveButton}
                                            >
                                                {editingAddressId ? "Update Address" : "Save Address"}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                    </>
                );

            case "bookings": {
                const filteredBookings = bookings.filter((booking) =>
                    activeBookingTab === "Upcoming"
                        ? booking.status === "Confirmed"
                        : booking.status === activeBookingTab
                );

                return (
                    <>
                        <div className={styles.sectionHeading}>
                            <div>
                                <h2>My Bookings</h2>
                                <p>View and manage your lab test bookings.</p>
                            </div>
                        </div>

                        <div className={styles.bookingTabs}>
                            {(["Upcoming", "Completed", "Cancelled"] as const).map(
                                (tab) => {
                                    const count = bookings.filter((booking) =>
                                        tab === "Upcoming"
                                            ? booking.status === "Confirmed"
                                            : booking.status === tab
                                    ).length;

                                    return (
                                        <button
                                            key={tab}
                                            type="button"
                                            className={`${styles.bookingTab} ${
                                                activeBookingTab === tab
                                                    ? styles.activeBookingTab
                                                    : ""
                                            }`}
                                            onClick={() => setActiveBookingTab(tab)}
                                        >
                                            {tab}
                                            <span>{count}</span>
                                        </button>
                                    );
                                }
                            )}
                        </div>

                        {filteredBookings.length === 0 ? (
                            <div className={styles.emptyState}>
                                <div>📋</div>
                                <h3>No {activeBookingTab.toLowerCase()} bookings</h3>
                                <p>
                                    Your {activeBookingTab.toLowerCase()} bookings will
                                    appear here.
                                </p>
                            </div>
                        ) : (
                            <div className={styles.bookingList}>
                                {filteredBookings.map((booking) => (
                                    <div
                                        className={styles.bookingCard}
                                        key={booking.id}
                                    >
                                        <div className={styles.bookingCardHeader}>
                                            <div>
                                                <h3>{booking.id}</h3>
                                                <p>
                                                    Booked on {booking.bookingDate}
                                                </p>
                                            </div>

                                            <span
                                                className={`${styles.bookingStatus} ${
                                                    booking.status === "Confirmed"
                                                        ? styles.confirmedStatus
                                                        : booking.status === "Completed"
                                                        ? styles.completedStatus
                                                        : styles.cancelledStatus
                                                }`}
                                            >
                                                {booking.status}
                                            </span>
                                        </div>

                                        <div className={styles.bookingCardBody}>
                                            <div className={styles.bookingInfo}>
                                                <span>Tests</span>
                                                <strong>
                                                    {booking.tests.join(", ")}
                                                </strong>
                                            </div>

                                            <div className={styles.bookingInfo}>
                                                <span>Organization & Branch</span>
                                                <strong>
                                                    {booking.organization} · {booking.branch}
                                                </strong>
                                            </div>

                                            <div className={styles.bookingInfo}>
                                                <span>Appointment</span>
                                                <strong>
                                                    {booking.appointmentDate} ·{" "}
                                                    {booking.appointmentTime}
                                                </strong>
                                            </div>

                                            <div className={styles.bookingInfo}>
                                                <span>Collection Method</span>
                                                <strong>{booking.collectionMethod}</strong>
                                            </div>

                                            <div className={styles.bookingInfo}>
                                                <span>Payment</span>
                                                <strong>
                                                    ₹{booking.amount} · {booking.paymentStatus}
                                                </strong>
                                            </div>
                                        </div>

                                        <div className={styles.bookingCardFooter}>
                                            <button
                                                type="button"
                                                className={styles.viewBookingButton}
                                                onClick={() =>
                                                    router.push(`/booking-details/${booking.id}`)
                                                }
                                            >
                                                View Details
                                            </button>

                                            {booking.status === "Confirmed" && (
                                                <>
                                                    <button
                                                        type="button"
                                                        className={styles.rescheduleButton}
                                                        onClick={() => handleOpenReschedule(booking)}
                                                        >
                                                        Reschedule
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={styles.cancelBookingButton}
                                                        onClick={() => handleOpenCancel(booking)}
                                                    >
                                                        Cancel Booking
                                                    </button>
                                                </>
                                            )}

                                            {booking.status === "Completed" && (
                                                booking.reportAvailable ? (
                                                    <button
                                                        type="button"
                                                        className={styles.viewBookingButton}
                                                        onClick={() => handleDownloadReport(booking)}
                                                    >
                                                        Download Report
                                                    </button>
                                                ) : (
                                                    <span className={styles.reportUnavailable}>
                                                        Report Not Available Yet
                                                    </span>
                                                )
                                            )}
                                        </div>

                                        {booking.status === "Confirmed" && (
                                            <p className={styles.bookingPolicyNote}>
                                                Rescheduling and cancellation are allowed up to 12 hours
                                                before your appointment. Requests within 12 hours are not permitted.
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                );
            }

            default:
                return null;
        }
    };

    if (!isLoaded) {
        return null;
    }

    return (
        <main className={styles.accountPage}>
            <div className={styles.accountContainer}>
                <div className={styles.pageHeading}>
                    <h1>My Account</h1>
                    <p>Manage your profile, family members, addresses and bookings.</p>
                </div>

                <div className={styles.accountLayout}>
                    <aside className={styles.sidebar}>
                        <div className={styles.sidebarProfile}>
                            <div className={styles.avatar}>
                                {profile.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h3>{profile.name}</h3>
                                <p>{profile.email}</p>
                            </div>
                        </div>

                        <nav className={styles.accountNavigation}>
                            {menuItems.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={`${styles.menuItem} ${activeSection === item.id ? styles.activeMenuItem : ""
                                        }`}
                                    onClick={() => setActiveSection(item.id)}
                                >
                                    <span>{item.icon}</span>
                                    {item.label}
                                    <span className={styles.menuArrow}>›</span>
                                </button>
                            ))}
                        </nav>
                    </aside>

                    <section className={styles.contentPanel}>{renderContent()}</section>
                </div>
            </div>

            {isRescheduleModalOpen && selectedBooking && (
                <div className={styles.modalOverlay}>
                    <div className={styles.rescheduleModal}>
                    <div className={styles.modalHeader}>
                        <div>
                        <h2>Reschedule Appointment</h2>
                        <p>Choose a new date and time for your appointment.</p>
                        </div>

                        <button
                        type="button"
                        className={styles.modalClose}
                        onClick={() => setIsRescheduleModalOpen(false)}
                        aria-label="Close modal"
                        >
                        &times;
                        </button>
                    </div>

                    <div className={styles.rescheduleBookingInfo}>
                        <span>Booking ID</span>
                        <strong>{selectedBooking.id}</strong>
                    </div>

                    <div className={styles.currentAppointment}>
                        <h3>Current Appointment</h3>
                        <p>
                        {selectedBooking.appointmentDate} at{" "}
                        {selectedBooking.appointmentTime}
                        </p>
                    </div>

                    <div className={styles.rescheduleForm}>
                        <label htmlFor="newAppointmentDate">
                        Select New Appointment Date
                        </label>

                        <input
                        id="newAppointmentDate"
                        type="date"
                        min={new Date().toISOString().split("T")[0]}
                        value={newAppointmentDate}
                        onChange={(e) => {
                            setNewAppointmentDate(e.target.value);
                            setSelectedTimeSlot("");
                        }}
                        />
                    </div>

                    {newAppointmentDate && (
                        <div className={styles.timeSlotSection}>
                        <h3>Available Time Slots</h3>

                        <div className={styles.timeSlotGrid}>
                            {[
                            "09:00 AM",
                            "09:30 AM",
                            "10:00 AM",
                            "10:30 AM",
                            "11:00 AM",
                            "11:30 AM",
                            "12:00 PM",
                            "12:30 PM",
                            ].map((slot) => (
                            <button
                                type="button"
                                key={slot}
                                className={
                                selectedTimeSlot === slot
                                    ? styles.selectedTimeSlot
                                    : styles.timeSlot
                                }
                                onClick={() => setSelectedTimeSlot(slot)}
                            >
                                {slot}
                            </button>
                            ))}
                        </div>
                        </div>
                    )}

                    <div className={styles.rescheduleNote}>
                        <p>
                        <strong>Note:</strong> Your organization, branch,
                        collection method and payment details will remain
                        unchanged.
                        </p>
                    </div>

                    <div className={styles.modalActions}>
                        <button
                        type="button"
                        className={styles.cancelModalButton}
                        onClick={() => setIsRescheduleModalOpen(false)}
                        >
                        Cancel
                        </button>

                        <button
                        type="button"
                        className={styles.confirmRescheduleButton}
                        disabled={!newAppointmentDate || !selectedTimeSlot}
                        onClick={handleConfirmReschedule}
                        >
                        Confirm Reschedule
                        </button>
                    </div>
                    </div>
                </div>
            )}

            {isCancelModalOpen && selectedBooking && (
                <div className={styles.modalOverlay}>
                    <div className={styles.rescheduleModal}>
                        <div className={styles.modalHeader}>
                            <div>
                                <h2>Cancel Booking</h2>
                                <p>Please review before cancelling your appointment.</p>
                            </div>

                            <button
                                type="button"
                                className={styles.modalClose}
                                onClick={() => setIsCancelModalOpen(false)}
                                aria-label="Close modal"
                            >
                                &times;
                            </button>
                        </div>

                        <div className={styles.rescheduleBookingInfo}>
                            <span>Booking ID</span>
                            <strong>{selectedBooking.id}</strong>
                        </div>

                        <div className={styles.currentAppointment}>
                            <h3>Appointment Details</h3>
                            <p>
                                {selectedBooking.appointmentDate} at{" "}
                                {selectedBooking.appointmentTime}
                            </p>
                            <p>
                                {selectedBooking.organization} - {selectedBooking.branch}
                            </p>
                        </div>

                        <div className={styles.cancelWarning}>
                            <p>
                                Are you sure you want to cancel this booking?
                                This action cannot be undone.
                            </p>
                        </div>

                        <div className={styles.rescheduleForm}>
                            <label htmlFor="cancellationReason">
                                Reason for Cancellation (Optional)
                            </label>

                            <select
                                id="cancellationReason"
                                value={cancellationReason}
                                onChange={(e) => setCancellationReason(e.target.value)}
                            >
                                <option value="">Select a reason</option>
                                <option value="Change in plans">Change in plans</option>
                                <option value="Booked by mistake">Booked by mistake</option>
                                <option value="Appointment not required">Appointment not required</option>
                                <option value="Found another lab">Found another lab</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className={styles.modalActions}>
                            <button
                                type="button"
                                className={styles.cancelModalButton}
                                onClick={() => setIsCancelModalOpen(false)}
                            >
                                Keep Booking
                            </button>

                            <button
                                type="button"
                                className={styles.confirmCancelButton}
                                onClick={handleConfirmCancellation}
                            >
                                Confirm Cancellation
                            </button>
                        </div>
                    </div>
                </div>
            )}


            {isVerificationModalOpen && (
                <div className={styles.modalOverlay}>
                    <div className={styles.rescheduleModal}>
                        <div className={styles.modalHeader}>
                            <div>
                                <h2>
                                    Verify {verificationType === "email" ? "Email" : "Mobile Number"}
                                </h2>
                                <p>
                                    Enter the 6-digit OTP to verify your{" "}
                                    {verificationType === "email" ? "email address" : "mobile number"}.
                                </p>
                            </div>

                            <button
                                type="button"
                                className={styles.modalClose}
                                onClick={() => setIsVerificationModalOpen(false)}
                                aria-label="Close modal"
                            >
                                &times;
                            </button>
                        </div>

                        <div className={styles.currentAppointment}>
                            <h3>OTP sent to</h3>
                            <p>
                                {verificationType === "email"
                                    ? profile.email
                                    : profile.mobile}
                            </p>
                        </div>

                        <div className={styles.otpVerificationSection}>
                            <label>Enter OTP</label>

                                <div className={styles.otpInputGroup}>
                                {otp.map((digit, index) => (
                                    <input
                                    key={index}
                                    ref={(element) => {
                                        otpInputRefs.current[index] = element;
                                    }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    onFocus={(e) => e.currentTarget.select()}
                                    disabled={otpAttempts >= 5 || isOtpExpired}
                                    onInput={(e) => {
                                        const input = e.currentTarget;
                                        const newDigit = input.value.replace(/\D/g, "").slice(-1);

                                        input.value = newDigit;

                                        setOtp((previous) =>
                                        previous.map((item, i) =>
                                            i === index ? newDigit : item
                                        )
                                        );

                                        if (newDigit && index < 5) {
                                        requestAnimationFrame(() => {
                                            otpInputRefs.current[index + 1]?.focus();
                                        });
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === "Backspace") {
                                            if (!otp[index] && index > 0) {
                                                otpInputRefs.current[index - 1]?.focus();
                                            }
                                            return;
                                        }

                                        if (e.key === "ArrowLeft" && index > 0) {
                                            e.preventDefault();
                                            otpInputRefs.current[index - 1]?.focus();
                                            return;
                                        }

                                        if (e.key === "ArrowRight" && index < 5) {
                                            e.preventDefault();
                                            otpInputRefs.current[index + 1]?.focus();
                                            return;
                                        }
                                    }}
                                    aria-label={`OTP digit ${index + 1}`}
                                    />
                                ))}
                                </div>

                        </div>

                        <div className={styles.resendOtpSection}>
                            {canResendOtp ? (
                                <button
                                    type="button"
                                    onClick={handleResendOtp}
                                >
                                    Resend OTP
                                </button>
                            ) : (
                                <p>
                                    Resend OTP available in{" "}
                                    <strong>{resendCountdown}s</strong>
                                </p>
                            )}
                        </div>

                        {otpError && (
                            <p className={styles.otpError}>
                                {otpError}
                            </p>
                        )}

                        <div className={styles.modalActions}>
                            <button
                                type="button"
                                className={styles.cancelModalButton}
                                onClick={() => setIsVerificationModalOpen(false)}
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                className={styles.confirmRescheduleButton}
                                disabled={otp.some((digit) => digit === "") || otpAttempts >= 5 || isOtpExpired}
                                onClick={handleVerifyOtp}
                            >
                                Verify OTP
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </main>
    );
}