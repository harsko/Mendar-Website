import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import HomeHeader from "../components/HomeHeader";
import NewFooter from "../components/newFooter";
import WorkSection from "../new-home/workSection";
import HeroSection from "./HeroSection";
import OurPaterns from "./OurPaterns";
import Categories from "./Categories";
import DownloadApp from "./DownloadApp";
import OrderServices from "./OrderServices";
import axios from "axios";
import { AllData } from "../api/interface";

const HomeThree = () => {
  const [data, setData] = useState<AllData | null>(null);
  const [loading, setLoading] = useState(true);
  const [lng, setLng] = useState(localStorage.getItem("i18nextLng") || "en");
  console.log("🚀 ~ HomeThree ~ setLng:", setLng);

  const apiUrl = (import.meta as any).env.VITE_BASEURL;

  useEffect(() => {
    AOS.init({ duration: 1000 });
    const handleScroll = () => AOS.refresh();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${apiUrl}/website/home`, {
        headers: { lang: lng },
      })
      .then((response) => {
        if (response.data.success) {
          setData(response.data.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [lng, apiUrl]);

  if (loading) {
    return <div className="loading-spinner">Loading...</div>;
  }

  if (!data) {
    return <div className="error-message">Error loading data</div>;
  }

  return (
    <>
      <HomeHeader type={1} data={data} />
      <HeroSection data={data} />
      <OurPaterns data={data} />
      <Categories data={data} />
      <WorkSection data={data} />
      <OrderServices data={data} />
      <DownloadApp data={data} />
      <NewFooter data={data} />
    </>
  );
};

export default HomeThree;
