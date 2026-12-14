
const steps = [
    {
        number: "01",
        icon: <img src="icons/search-test.svg" alt="On-Time Sample Collection" className="trust-icon" />,
        title: "Search Tests",
        description: "Find the lab tests or health packages you need.",
    },
    {
        number: "02",
        icon: <img src="icons/select-lab.svg" alt="Healthcare" className="trust-icon" />,
        title: "Choose Lab & Branch",
        description: "Select your preferred diagnostic lab and branch.",
    },
    {
        number: "03",
        img: <img src="icons/on-time.svg" alt="On-Time Sample Collection" className="trust-icon" />,
        icon: <img src="icons/select-slot.svg" alt="On-Time Sample Collection" className="trust-icon" />,
        title: "Select Collection",
        description: "Choose convenient home collection or visit the lab.",
    },
    {
        number: "04",
        icon: <img src="icons/get-reports.svg" alt="Book & Get Reports" className="trust-icon" />,
        title: "Book & Get Reports",
        description: "Confirm your booking and access your reports online.",
    },
];

export default function HowItWorks() {
    return (
        <section className="how-it-works">
            <div className="section-heading">
                <span>Simple Process</span>
                <h2>How It Works</h2>
                <p>Book your lab tests in four simple steps.</p>
            </div>

            <div className="steps-wrapper">
                {/* <!-- Step 1 --> */}
                <div className="step-card">
                    <div className="step-icon">
                        <img src="icons/search-test.svg" alt="Search & Add Test" className="search-icon icon-img" />
                    </div>
                    <h3 className="step-title">Search & Add Test</h3>
                    <p className="step-desc">Search by test names and add it to your cart</p>

                    <div className="step-arrow" aria-hidden="true">
                        <div className="step-arrow-inner">
                            <img src="/icons/step-arrow.svg" alt="" className="arrow-icon" />
                        </div>
                    </div>
                </div>

                {/* <!-- Step 2 --> */}
                <div className="step-card">
                    <div className="step-icon">
                        <img src="icons/select-lab.svg" alt="Select Lab" className="lab-icon icon-img" />
                    </div>
                    <h3 className="step-title">Choose Lab & Branch</h3>
                    <p className="step-desc">Choose your preferred labs from top trusted partners</p>

                    <div className="step-arrow" aria-hidden="true">
                        <div className="step-arrow-inner">
                            <img src="/icons/step-arrow.svg" alt="" className="arrow-icon" />
                        </div>
                    </div>
                </div>

                {/* <!-- Step 3 --> */}
                <div className="step-card">
                    <div className="step-icon">
                        <img src="icons/select-slot.svg" alt="Select Date & Slot" className="slot-icon icon-img" />
                    </div>
                    <h3 className="step-title">Select Slot & Place</h3>
                    <p className="step-desc">Select a convenient date and time, and choose whether you prefer home sample collection or a lab visit for your test.</p>

                    <div className="step-arrow" aria-hidden="true">
                        <div className="step-arrow-inner">
                            <img src="/icons/step-arrow.svg" alt="" className="arrow-icon" />
                        </div>
                    </div>
                </div>

                {/* <Step 4 */}
                <div className="step-card">
                    <div className="step-icon">
                        <img src="icons/get-reports.svg" alt="Book & Get Reports" className="report-icon icon-img" />
                    </div>
                    <h3 className="step-title">Book & Get Reports</h3>
                    <p className="step-desc">Confirm your booking and access your reports online.</p>
                </div>
            </div>
        </section>


    );
}
