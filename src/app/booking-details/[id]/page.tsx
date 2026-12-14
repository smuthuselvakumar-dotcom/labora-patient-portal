
import Link from "next/link";
import { notFound } from "next/navigation";
import { mockBookings } from "@/data/bookings";
import styles from "./booking-details.module.css";

type Props = {
    params: Promise<{ id: string }>;
};

export default async function BookingDetailsPage({ params }: Props) {
    const { id } = await params;

    const booking = mockBookings.find((item) => item.id === id);

    if (!booking) {
        notFound();
    }

    const statusClass =
        booking.status === "Confirmed"
            ? styles.confirmedStatus
            : booking.status === "Completed"
            ? styles.completedStatus
            : styles.cancelledStatus;

    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <Link
                    href="/my-account?section=bookings"
                    className={styles.backLink}
                >
                    ← Back to My Bookings
                </Link>

                <div className={styles.pageHeader}>
                    <div>
                        <h1>Booking Details</h1>
                        <p>View your booking information and payment details.</p>
                    </div>

                    <span className={`${styles.statusBadge} ${statusClass}`}>
                        {booking.status}
                    </span>
                </div>

                <section className={styles.card}>
                    <div className={styles.bookingHeader}>
                        <div>
                            <span className={styles.label}>Booking ID</span>
                            <h2>{booking.id}</h2>
                        </div>
                        <div className={styles.bookingDate}>
                            <span className={styles.label}>Booked On</span>
                            <strong>{booking.bookingDate}</strong>
                        </div>
                    </div>

                    <div className={styles.divider} />

                    <h3 className={styles.sectionTitle}>Appointment Information</h3>

                    <div className={styles.infoGrid}>
                        <div className={styles.infoItem}>
                            <span className={styles.label}>Appointment Date</span>
                            <strong>{booking.appointmentDate}</strong>
                        </div>
                        <div className={styles.infoItem}>
                            <span className={styles.label}>Appointment Time</span>
                            <strong>{booking.appointmentTime}</strong>
                        </div>
                        <div className={styles.infoItem}>
                            <span className={styles.label}>Collection Method</span>
                            <strong>{booking.collectionMethod}</strong>
                        </div>
                        <div className={styles.infoItem}>
                            <span className={styles.label}>Organization</span>
                            <strong>{booking.organization}</strong>
                        </div>
                        <div className={styles.infoItem}>
                            <span className={styles.label}>Branch</span>
                            <strong>{booking.branch}</strong>
                        </div>
                        <div className={styles.infoItem}>
                            <span className={styles.label}>Assigned To</span>
                            <strong>{booking.memberName}</strong>
                        </div>
                    </div>
                </section>

                <section className={styles.card}>
                    <h3 className={styles.sectionTitle}>Tests & Members</h3>

                    <div className={styles.testList}>
                        {booking.tests.map((test, index) => (
                            <div className={styles.testItem} key={`${test}-${index}`}>
                                <div className={styles.testIcon}>🧪</div>
                                <div className={styles.testInfo}>
                                    <strong>{test}</strong>
                                    <span>Assigned to: {booking.memberName}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {booking.collectionMethod === "Home Collection" && (
                    <section className={styles.card}>
                        <h3 className={styles.sectionTitle}>Collection Address</h3>
                        <div className={styles.addressBox}>
                            <span className={styles.addressIcon}>📍</span>
                            <div>
                                <strong>Home Collection Address</strong>
                                <p>{booking.address}</p>
                            </div>
                        </div>
                    </section>
                )}

                <section className={styles.card}>
                    <h3 className={styles.sectionTitle}>Payment Summary</h3>

                    <div className={styles.paymentRows}>
                        <div>
                            <span>Subtotal</span>
                            <strong>₹{booking.subtotal}</strong>
                        </div>
                        <div>
                            <span>Discount</span>
                            <strong>- ₹{booking.discount}</strong>
                        </div>
                        <div className={styles.totalRow}>
                            <strong>Total Amount</strong>
                            <strong>₹{booking.amount}</strong>
                        </div>
                        <div>
                            <span>Payment Method</span>
                            <strong>{booking.paymentMethod}</strong>
                        </div>
                        <div>
                            <span>Payment Status</span>
                            <strong>{booking.paymentStatus}</strong>
                        </div>
                    </div>
                </section>

                <section className={styles.card}>
                    <h3 className={styles.sectionTitle}>Booking Timeline</h3>

                    <div className={styles.timeline}>
                        <div className={styles.timelineItem}>
                            <span className={styles.timelineDot} />
                            <div>
                                <strong>Booking Created</strong>
                                <p>{booking.bookingDate}</p>
                            </div>
                        </div>

                        {booking.status === "Confirmed" && (
                            <div className={styles.timelineItem}>
                                <span className={styles.timelineDot} />
                                <div>
                                    <strong>Booking Confirmed</strong>
                                    <p>Your appointment is confirmed.</p>
                                </div>
                            </div>
                        )}

                        {booking.status === "Completed" && (
                            <div className={styles.timelineItem}>
                                <span className={styles.timelineDot} />
                                <div>
                                    <strong>Booking Completed</strong>
                                    <p>Your appointment has been completed.</p>
                                </div>
                            </div>
                        )}

                        {booking.status === "Cancelled" && (
                            <div className={styles.timelineItem}>
                                <span className={styles.timelineDot} />
                                <div>
                                    <strong>Booking Cancelled</strong>
                                    <p>This booking has been cancelled.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}
