import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FiArrowRightCircle } from "react-icons/fi";

import BreadCrumb from "../components/BreadCrumb";
import HomeHeader from "../components/HomeHeader";
import NewFooter from "../components/newFooter";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import i18n from "../i18n/i18n";
import { AllData } from "../api/interface";
import axios from "axios";
import AOS from "aos";

const ContactUs = () => {
  const { t } = useTranslation();
  const [isRTL, setIsRTL] = useState(i18n.language === "ar");
  console.log("🚀 ~ ContactUs ~ setIsRTL:", setIsRTL);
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
      <BreadCrumb
        title={t("ContactUs")}
        item1={t("Home")}
        item2={t("ContactUs")}
      />
      <div className="page-wrapper">
        <div className="content">
          <div className="container">
            <div className="contacts">
              <div className="contacts-overlay-img d-none d-lg-block">
                <img
                  src="/assets/img/bg/bg-07.png"
                  alt="img"
                  className="img-fluid"
                  loading="lazy"
                />
              </div>
              <div className="contacts-overlay-sm d-none d-lg-block">
                <img
                  src="/assets/img/bg/bg-08.png"
                  alt="img"
                  className="img-fluid"
                  loading="lazy"
                />
              </div>
              {/* Contact Details */}
              <div className="contact-details">
                <div className="row justify-content-center">
                  <div className="col-md-6 col-lg-4 d-flex">
                    <div className="card flex-fill">
                      <div className="card-body">
                        <div className="d-flex align-items-center gap-3">
                          <span className="rounded-circle">
                            <FiPhone className="text-primary fs-4" />
                          </span>
                          <div>
                            <h6 className="fs-18 mb-1">{t("Phone")}</h6>
                            <p className="fs-14">096655055055</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-lg-4 d-flex">
                    <div className="card flex-fill">
                      <div className="card-body">
                        <div className="d-flex align-items-center gap-3">
                          <span className="rounded-circle">
                            <FiMail className="text-primary fs-4" />
                          </span>
                          <div>
                            <h6 className="fs-18 mb-1">{t("Email")}</h6>
                            <p className="fs-14">info@medar-ksa.com</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-lg-4 d-flex">
                    <div className="card flex-fill">
                      <div className="card-body">
                        <div className="d-flex align-items-center gap-3">
                          <span className="rounded-circle">
                            <FiMapPin className="text-primary fs-4" />
                          </span>
                          <div>
                            <h6 className="fs-18 mb-1">{t("Address")}</h6>
                            <p className="fs-14">{t("Kingdom")}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* /Contact Details */}

              {/* Get In Touch */}
              <div className="row">
                <div className="col-md-6 d-flex align-items-center">
                  <div className="contact-img flex-fill">
                    <img
                      src="/assets/img/services/service-76.jpg"
                      className="img-fluid"
                      alt="img"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="col-md-6 d-flex align-items-center justify-content-center">
                  <div className="contact-queries flex-fill">
                    <h2 className={`${isRTL ? "text-end" : "text-start"}`}>
                      {t("ContactUs")}
                    </h2>
                    <form>
                      <div className="row">
                        <div className="col-md-12">
                          <div className="mb-3">
                            <div className="form-group">
                              <input
                                className="form-control"
                                type="text"
                                placeholder={t("Your Name")}
                                dir={isRTL ? "rtl" : "ltr"}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-md-12">
                          <div className="mb-3">
                            <div className="form-group">
                              <input
                                className="form-control"
                                type="email"
                                placeholder={t("Your Email Address")}
                                dir={isRTL ? "rtl" : "ltr"}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-md-12">
                          <div className="mb-3">
                            <div className="form-group">
                              <input
                                className="form-control"
                                type="text"
                                placeholder={t("Your Phone Number")}
                                dir={isRTL ? "rtl" : "ltr"}
                              />
                            </div>
                          </div>
                          <div className="mb-3">
                            <div className="form-group">
                              <textarea
                                className="form-control"
                                placeholder={t("Type Message")}
                                id="floatingTextarea"
                                dir={isRTL ? "rtl" : "ltr"}
                                defaultValue={""}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-md-12 submit-btn text-end">
                          <button
                            className="btn btn-dark d-flex align-items-center justify-start"
                            type="button"
                          >
                            {t("Send Message")}
                            <FiArrowRightCircle className="ms-2" />
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <NewFooter data={data} />
    </>
  );
};

export default ContactUs;
