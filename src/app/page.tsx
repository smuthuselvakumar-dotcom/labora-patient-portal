import Header from "@/components/layout/Header";
import HomeBanner from "@/components/home/HomeBanner";
import HealthCategories from "@/components/home/HealthCategories";
import TopBookedTests from "@/components/home/TopBookedTests";
import HealthPackages from "@/components/home/HealthPackages";
import WhyChooseLabora from "@/components/home/WhyChooseLabora";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      {/* <Header /> */}

      <main>
        <HomeBanner />
        <HealthCategories />
        <TopBookedTests />
        <HealthPackages/>
        <WhyChooseLabora />
        <HowItWorks />
        <Testimonials />
        <FAQ />
      </main>

      {/* <Footer /> */}
    </>
  );
}
