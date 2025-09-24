import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HomeHeader from "../components/HomeHeader";
/* import NewFooter from "../components/newFooter";
 */ import { Axios } from "../api/axios";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";

import { AllData } from "../api/interface";

const PrivacyPolicy = () => {
  const [content, setContent] = useState<string | null>(null);
  const [data, setData] = useState<AllData | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const apiUrl = (import.meta as any).env.VITE_BASEURL;
  const currentLang = localStorage.getItem("i18nextLng") || "en";

  // AOS init
  useEffect(() => {
    AOS.init({ duration: 1000 });
    const handleScroll = () => AOS.refresh();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch home data & privacy policy
  useEffect(() => {
    setLoading(true);

    const fetchHome = axios.get(`${apiUrl}/website/home`, {
      headers: { lang: currentLang },
    });

    const fetchPrivacy = Axios.get(`/website/privacy-policy`);

    Promise.all([fetchHome, fetchPrivacy])
      .then(([homeRes, privacyRes]) => {
        if (homeRes.data.success) setData(homeRes.data.data);
        if (privacyRes.data.success) setContent(privacyRes.data.data.value);
      })
      .catch((err) => console.error("Error fetching data:", err))
      .finally(() => setLoading(false));
  }, [currentLang, apiUrl]);

  return (
    <>
      <HomeHeader type={1} data={data as any} />
      <section
        className="py-10 container"
        dir={currentLang === "ar" ? "rtl" : "ltr"}
      >
        <div className="mb-6 text-end">
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-[#fec327] text-white rounded-xl hover:bg-yellow-500 transition"
          >
            {currentLang === "ar"
              ? "الرجوع إلى الصفحة الرئيسية"
              : "Back to Home"}
          </button>
        </div>

        {loading ? (
          <p className="text-center">
            {currentLang === "ar" ? "جارٍ التحميل..." : "Loading..."}
          </p>
        ) : content ? (
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <p className="text-center text-red-500">
            {currentLang === "ar"
              ? "لم يتم العثور على المحتوى."
              : "Content not found."}
          </p>
        )}
      </section>
      {/*       <NewFooter />
       */}{" "}
    </>
  );
};

export default PrivacyPolicy;
