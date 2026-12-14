import Image from "next/image";

export default function HomeBanner() {
    return (
        <section className="home-banner">
            <div className="banner-content">
                {/* <span className="banner-label">
                    Home Collection Service
                </span> */}

                <h1>
                    Lab Tests at Home,
                    <br />
                    <span>Made Easy</span>
                </h1>

                <p>
                    Book lab tests from the comfort of your home.
                    <br />
                    Safe, convenient and hassle-free sample collection..
                </p>

                <button className="banner-button">
                    Book Home Collection
                    <span>→</span>
                </button>

                <div className="trust-strip">
                    <div className="trust-item">
                        <img src="icons/safe-hygienic.svg" alt="Safe & Hygienic" className="trust-icon" />
                        <div className="trust-text">
                            Safe &amp;<br />Hygienic
                        </div>
                    </div>

                    <div className="trust-divider"></div>

                    <div className="trust-item">
                        <img src="icons/on-time.svg" alt="On-Time Sample Collection" className="trust-icon" />
                        <div className="trust-text">
                            On-Time<br />Sample Collection
                        </div>
                    </div>

                    <div className="trust-divider"></div>

                    <div className="trust-item">
                        <img src="icons/reports.svg" alt="Accurate Reports" className="trust-icon" />
                        <div className="trust-text">
                            Accurate<br />Reports
                        </div>
                    </div>
                </div>
            </div>

            <div className="banner-illustration">
                <Image
                    src="/images/home-collection.png"
                    alt="Labora home sample collection service"
                    width={2048}
                    height={1024}
                    priority
                    className="banner-image"
                />
            </div>
        </section>
    );
}
