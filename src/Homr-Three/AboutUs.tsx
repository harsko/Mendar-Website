import HomeHeader from "../components/HomeHeader";
import NewFooter from "../components/newFooter";
import { useTranslation } from "react-i18next";
import i18n from "../i18n/i18n";
import { useEffect, useState } from "react";
import axios from "axios";
import AOS from "aos";
import { AllData } from "../api/interface";

const AboutUs = () => {
  const { t } = useTranslation();
  const [isRTL, setIsRTL] = useState(i18n.language === "ar");
  useEffect(() => {
    setIsRTL(i18n.language === "ar");
  }, [i18n.language]);
  const [data, setData] = useState<AllData | null>(null);
  const [loading, setLoading] = useState(true);
  const apiUrl = (import.meta as any).env.VITE_BASEURL;
  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
    const handleScroll = () => {
      AOS.refresh();
    };
    window.addEventListener("scroll", handleScroll);
    const lng = localStorage.getItem("i18nextLng") || "en";
    axios
      .get(`${apiUrl}/website/home`, {
        headers: {
          "Accept-Language": lng,
        },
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
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  if (loading) {
    return <div className="loading-spinner">Loading...</div>;
  }
  if (!data) {
    return <div className="error-message">Error loading data</div>;
  }
  return (
    <>
      <HomeHeader type={1} data={data} />
      <section className="py-12 px-4 md:px-8 lg:px-16 bg-white text-gray-800">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-[#fec327] mb-4">
              {t("aboutUs.title")}
            </h1>
            <p className="text-lg leading-relaxed">
              {t("aboutUs.intro.first")}{" "}
              <span className="font-semibold text-black">
                {t("aboutUs.companyName")}
              </span>
              {t("aboutUs.intro.second")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className={`text-2xl ${
                  isRTL ? "text-end" : "text-start"
                } font-semibold text-[#fec327] mb-3`}
              >
                {t("aboutUs.vision.title")}
              </h2>
              <p
                className={`leading-relaxed ${
                  isRTL ? "text-end" : "text-start"
                }`}
              >
                {t("aboutUs.vision.content")}
              </p>
            </div>

            <div>
              <h2
                className={`text-2xl ${
                  isRTL ? "text-end" : "text-start"
                } font-semibold text-[#fec327] mb-3`}
              >
                {t("aboutUs.mission.title")}
              </h2>
              <ul
                className={`list-disc ${
                  isRTL ? "text-end pr-6" : "text-start pl-6"
                } space-y-2`}
              >
                <li>{t("aboutUs.mission.point1")}</li>
                <li>{t("aboutUs.mission.point2")}</li>
                <li>{t("aboutUs.mission.point3")}</li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-semibold text-[#fec327] mb-4">
              {t("aboutUs.why.title")}
            </h2>
            <ul className="inline-block space-y-2 text-lg">
              <li>✔ {t("aboutUs.why.point1")}</li>
              <li>✔ {t("aboutUs.why.point2")}</li>
              <li>✔ {t("aboutUs.why.point3")}</li>
              <li>✔ {t("aboutUs.why.point4")}</li>
              <li>✔ {t("aboutUs.why.point5")}</li>
            </ul>
          </div>

          <div className="text-center text-xl font-medium text-gray-700 pt-4">
            {t("aboutUs.closing.first")}{" "}
            <span className="font-semibold text-black">
              {t("aboutUs.companyName")}
            </span>{" "}
            {t("aboutUs.closing.second")} <br />
            <span className="text-[#fec327]">
              {t("aboutUs.closing.highlight")}
            </span>
          </div>
        </div>
      </section>
      <NewFooter data={data} />
    </>
  );
};

export default AboutUs;
