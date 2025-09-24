import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import axios from "axios";
import { useTranslation } from "react-i18next";
import WhatsAppButton from "./Whatsapp";
import { AllData } from "../api/interface";

interface SocialMedia {
  url: string;
  image: string;
}
type Props = {
  data?: AllData;
};

interface FooterType {
  email: string;
  phone: string;
  whatsapp: string;
  social_media: SocialMedia[];
}

const NewFooter: React.FC<Props> = ({ data }) => {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  const payments = [
    { src: "/assets/payment/apple.svg", alt: "Apple Pay" },
    {
      src: "/assets/payment/mada.svg",
      alt: "Mada",
    },
    {
      src: "/assets/payment/master.svg",
      alt: "Master Card",
    },
    {
      src: "/assets/payment/stc.svg",
      alt: "STC Pay",
    },
    {
      src: "/assets/payment/visa.svg",
      alt: "Visa Card",
    },
  ];
  const { i18n, t } = useTranslation();
  useEffect(() => {
    setSelectedLanguage(i18n.language);
  }, []);

  const apiUrl = (import.meta as any).env.VITE_BASEURL;
  const [footer, setFooter] = useState<FooterType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${apiUrl}/website/customer-service`);
        if (response.data.success) {
          setFooter(response.data.data);
        }
      } catch (error) {
        console.error("خطأ في جلب البيانات", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);
  if (loading) {
    return (
      <div className="text-center my-4">
        <p className="text-[#00415f]">جاري تحميل بيانات الفوتر...</p>
      </div>
    );
  }

  const trademarkNumber = "TM-01-00-52138-24";

  return (
    <>
      {/* Footer */}
      <footer>
        <div className="footer-top">
          <div className="container">
            <div
              className={`row ${
                selectedLanguage === "en" ? "!flex-row-reverse" : "!flex-row"
              }`}
            >
              <div className="col-md-6 col-xl-3">
                <div className="footer-widget">
                  <h5 className="mb-4 md:!text-start text-center">
                    {t("Download")}
                  </h5>
                  <ul className="footer-menu">
                    <div className="flex items-center md:justify-start justify-center">
                      <li>
                        <p className="!text-[#00415f] whitespace-nowrap !mb-2">
                          {t("Download Our App")}
                        </p>
                        <Link
                          to={
                            data?.section_six_provider_app_store
                              ?.value as string
                          }
                        >
                          <img
                            src="/assets/img/icons/app-store.svg"
                            alt="img"
                            loading="lazy"
                          />
                        </Link>
                      </li>
                      <li className="flex flex-col mb-3 !text-[#00415f]">
                        <p className="!text-[#00415f] text-end !mb-2">
                          {t("mendar-fani")}
                        </p>
                        <Link
                          to={
                            data?.section_six_provider_app_google_play
                              ?.value as string
                          }
                        >
                          <img
                            src="assets/img/icons/goolge-play.svg"
                            alt="img"
                            loading="lazy"
                          />
                        </Link>
                      </li>
                    </div>
                    <div className="flex items-center md:justify-start justify-center">
                      <li>
                        <p className="!text-[#00415f] whitespace-nowrap !mb-2">
                          {t("Download Our App")}
                        </p>
                        <Link
                          to={data?.section_six_user_app_store?.value as string}
                        >
                          <img
                            src="/assets/img/icons/app-store.svg"
                            alt="img"
                            loading="lazy"
                          />
                        </Link>
                      </li>
                      <li className="flex flex-col mb-3 !text-[#00415f]">
                        <p className="!text-[#00415f] text-end !mb-2">
                          {t("mendar-afrad")}
                        </p>
                        <Link
                          to={
                            data?.section_six_user_app_google_play
                              ?.value as string
                          }
                        >
                          <img
                            src="assets/img/icons/goolge-play.svg"
                            alt="img"
                            loading="lazy"
                          />
                        </Link>
                      </li>
                    </div>
                    <ul className="flex md:justify-start justify-center gap-2 !w-full items-center mb-3">
                      {payments.map((social) => (
                        <li className="!m-0">
                          <div>
                            <img
                              src={social?.src}
                              className="img !w-20"
                              alt="Img"
                              loading="lazy"
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </ul>
                </div>
              </div>
              <div className="col-md-6 col-xl-3">
                <div className="footer-widget">
                  <h5 className="mb-4 md:!text-start text-center">
                    {t("TechnicalSupport")}
                  </h5>
                  <ul className="footer-menu md:items-start items-center flex flex-col">
                    <li>
                      <Link to={"#"}>{footer?.email}</Link>
                    </li>
                    <li>
                      <Link to={"#"}>{footer?.phone}</Link>
                    </li>
                    <li className="font-bold">CR : 1010169482</li>
                    <li className="mt-1">
                      <img
                        src="/assets/img/cr.jpg"
                        alt="Support Center"
                        className="mx-auto md:mx-auto h-[120px] w-[120px] rounded-md shadow-sm"
                        loading="lazy"
                      />
                    </li>
                    <ul className="social-icon flex justify-center gap-2 items-center mb-3">
                      {footer?.social_media.map((social) => (
                        <li className="!m-0">
                          <Link to={social?.url}>
                            <img
                              src={social?.image}
                              className="img"
                              alt="Img"
                              loading="lazy"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </ul>
                </div>
              </div>
              <div className="col-md-6 col-xl-2">
                <div className="footer-widget">
                  <h5 className="mb-4 text-[#00415f] md:!text-start text-center font-semibold">
                    {t("Who")}
                  </h5>
                  <ul className="footer-menu md:items-start items-center flex flex-col">
                    <li>
                      <Link to="/">{t("Home")}</Link>
                    </li>
                    <li>
                      <Link to="/about">{t("AboutUs")}</Link>
                    </li>
                    <li>
                      <Link to="/privacy">{t("PrivacyPolicy")}</Link>
                    </li>
                    <li>
                      <Link to="/terms">{t("Terms")}</Link>
                    </li>
                    <li>
                      <Link to="/contact">{t("ContactUs")}</Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-md-6 col-xl-4">
                <div className="footer-widget">
                  <img
                    src={data?.logo?.value}
                    alt=" logo"
                    className="img-fluid"
                  />
                  <p
                    className={`text-wrap text-sm whitespace-pre-line ${
                      selectedLanguage === "en" ? "!text-start" : "!text-end"
                    } text-[#00415f]`}
                    dangerouslySetInnerHTML={{
                      __html: data?.footer_text?.value as string,
                    }}
                  />
                  {/*    {t("TheMendar")}
                  </p> */}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="container">
            <div className="row">
              <div
                className="col-md-12"
                dir={i18n.language === "ar" ? "rtl" : "ltr"}
              >
                <div
                  className={`d-flex align-items-center justify-content-between flex-wrap ${
                    i18n.language === "ar" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div className="col-12 col-md-4 mb-2 text-center md:text-start">
                    <p
                      className={`mb-0 ${
                        i18n.language === "ar" ? "text-end" : "text-start"
                      }`}
                    >
                      {i18n.language === "ar"
                        ? `© جميع الحقوق محفوظة لمندار ${new Date().getFullYear()} - رقم العلامة التجارية:`
                        : `© All Rights Reserved to Mendar ${new Date().getFullYear()} - Trademark Number:`}
                      <span className="font-bold block mt-1">
                        {trademarkNumber}
                      </span>
                    </p>
                  </div>

                  <div className="col-12 col-md-4 mb-2 text-center">
                    <p className="mb-0">
                      {t("developedBy")}{" "}
                      <Link
                        to="https://brandraize.com/"
                        className="!underline !text-gray-500"
                      >
                        Brandraize
                      </Link>
                    </p>
                  </div>

                  <div className="col-12 col-md-4 mb-2">
                    <ul
                      className={`menu-links d-flex gap-3 justify-content-center md:justify-content-end ${
                        i18n.language === "ar" ? "flex-row-reverse" : ""
                      }`}
                    >
                      <li>
                        <Link to="/terms">{t("Terms and Conditions")}</Link>
                      </li>
                      <li>
                        <Link to="/privacy">{t("Privacy Policy")}</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <WhatsAppButton phoneNumber={footer?.whatsapp} />
      </footer>
    </>
  );
};

export default NewFooter;
