import { Link, useNavigate } from "react-router-dom";
import HomeHeader from "../components/HomeHeader";
import NewFooter from "../components/newFooter";
import { useTranslation } from "react-i18next";
import i18n from "../i18n/i18n";
import axios from "axios";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { AllData } from "../api/interface";

const TermsAndPrivacyPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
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
      <div className="min-h-screen">
        <div className="my-4 text-end ml-4">
          <Link
            to="/"
            className="px-6 py-2 bg-[#fec327] text-white font-semibold rounded-lg hover:bg-yellow-400 transition-colors"
          >
            {t("terms.returnToHomepage")}
          </Link>
        </div>
        <div className="max-w-4xl mx-auto p-6">
          <h1 className="text-3xl font-bold text-center text-[#fec327] mb-6">
            {t("terms.title")}
          </h1>

          {/* Sections */}
          <section className="space-y-6 mt-5 text-lg text-gray-700">
            <div>
              <h2
                className={`!text-[20px] ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }  font-semibold text-[#fec327]`}
              >
                {t("terms.registration.title")}
              </h2>
              <p
                className={` ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }`}
              >
                {t("terms.registration.content")}
              </p>
            </div>
            <div>
              <h2
                className={`!text-[20px] ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }  font-semibold text-[#fec327]`}
              >
                {t("terms.services.title")}
              </h2>
              <p
                className={` ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }`}
              >
                {t("terms.services.content")}
              </p>
            </div>
            <div>
              <h2
                className={`!text-[20px] ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }  font-semibold text-[#fec327]`}
              >
                {t("terms.pricing.title")}
              </h2>
              <p
                className={` ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }`}
              >
                {t("terms.pricing.content")}
              </p>
            </div>
            <div>
              <h2
                className={`!text-[20px] ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }  font-semibold text-[#fec327]`}
              >
                {t("terms.ratings.title")}
              </h2>
              <p
                className={` ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }`}
              >
                {t("terms.ratings.content")}
              </p>
            </div>
            <div>
              <h2
                className={`!text-[20px] ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }  font-semibold text-[#fec327]`}
              >
                {t("terms.cancellation.title")}
              </h2>
              <p
                className={` ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }`}
              >
                {t("terms.cancellation.content")}
              </p>
            </div>
            <div>
              <h2
                className={`!text-[20px] ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }  font-semibold text-[#fec327]`}
              >
                {t("terms.responsibility.title")}
              </h2>
              <p
                className={` ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }`}
              >
                {t("terms.responsibility.content")}
              </p>
            </div>
            <div>
              <h2
                className={`!text-[20px] ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }  font-semibold text-[#fec327]`}
              >
                {t("terms.intellectualProperty.title")}
              </h2>
              <p
                className={` ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }`}
              >
                {t("terms.intellectualProperty.content")}
              </p>
            </div>
            <div>
              <h2
                className={`!text-[20px] ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }  font-semibold text-[#fec327]`}
              >
                {t("terms.amendments.title")}
              </h2>
              <p
                className={` ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }`}
              >
                {t("terms.amendments.content")}
              </p>
            </div>
            <div>
              <h2
                className={`!text-[20px] ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }  font-semibold text-[#fec327]`}
              >
                {t("terms.contactUs.title")}
              </h2>
              <p
                className={` ${
                  i18n.language === "ar" ? "text-end" : "text-start"
                }`}
              >
                {t("terms.contactUs.content")}
                <span
                  className="!underline cursor-pointer hover:text-[#fec327]"
                  onClick={() => navigate("/contact")}
                >
                  {t("terms.contactUs.link")}
                </span>
              </p>
            </div>
          </section>
        </div>
      </div>
      <NewFooter data={data} />
    </>
  );
};

export default TermsAndPrivacyPage;
