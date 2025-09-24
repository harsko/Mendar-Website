import { TypeAnimation } from "react-type-animation";
import { useTranslation } from "react-i18next"; // Added i18n import
import { useEffect, useState } from "react";
import { AllData, DataItem } from "../api/interface";

type Props = {
  data?: AllData;
};

const HeroSection: React.FC<Props> = ({ data }) => {
  const { t, i18n } = useTranslation(); // Initialize translation hook
  const [isRTL, setIsRTL] = useState(i18n.language === "ar");
  const [key, setKey] = useState(0); // Add a key state
  console.log("🚀 ~ HeroSection ~ key:", key);
  const intro = data?.section_one_title?.map((item: DataItem) => item.value);

  useEffect(() => {
    setKey((prevKey) => prevKey + 1);
    setIsRTL(i18n.language === "ar");
  }, [i18n.language]);
  return (
    <section className="hero-section" id="home">
      <div className="hero-content position-relative overflow-hidden">
        <div className="container">
          <div
            className={`row align-items-center ${
              isRTL ? "flex-row-reverse" : ""
            }`}
          >
            <div className="col-lg-6">
              <div
                className="wow fadeInUp"
                data-wow-duration="1s"
                data-wow-delay=".25s"
              >
                <h1
                  className={`mb-2 ${
                    isRTL ? "text-end" : "text-start"
                  } leading-1 xl:w-[640px] lg:w-[450px] lg:h-[120px] w-full h-[90px] !border-0`}
                >
                  <TypeAnimation
                    sequence={intro?.flatMap((text) => [text, 2000]) || []}
                    wrapper="span"
                    className="leading-2 !border-0"
                    speed={50}
                    repeat={Infinity}
                  />
                </h1>
                <div
                  className={`flex md:flex-row md:${
                    isRTL ? "text-end justify-end" : "text-start justify-start"
                  } text-center flex-col gap-3`}
                >
                  <div
                    className={`flex font-bold p-2 items-${
                      isRTL ? "end" : "start"
                    } justify-${
                      isRTL ? "end" : "start"
                    } flex-col bg-[#00415f] rounded-xl`}
                  >
                    <h3
                      className="!text-base !text-[#fec327] cursor-pointer"
                      onClick={() => {
                        const url = data?.section_one_button2_url?.value;
                        if (url) window.open(url, "_blank");
                      }}
                    >
                      {data?.section_one_button2_text?.value}
                    </h3>
                  </div>
                  <div
                    className={`flex font-bold p-2 items-${
                      isRTL ? "end" : "start"
                    } justify-${
                      isRTL ? "end" : "start"
                    } flex-col bg-[#00415f] rounded-xl`}
                  >
                    <h3
                      className="!text-base !text-[#fec327] cursor-pointer"
                      onClick={() => {
                        const url = data?.section_one_button1_url?.value;
                        if (url) window.open(url, "_blank");
                      }}
                    >
                      {data?.section_one_button1_text?.value}
                    </h3>
                  </div>
                </div>
                <div
                  className={`d-flex ${
                    isRTL ? "flex-row-reverse" : "flex-row"
                  } align-items-center flex-wrap banner-info`}
                >
                  <div
                    className={`d-flex ${
                      isRTL ? "flex-row-reverse" : "flex-row"
                    } align-items-center ${isRTL ? "me-4" : "ms-4"} mt-4`}
                  >
                    <img
                      src="/assets/img/icons/success-01.svg"
                      alt="icon"
                      loading="lazy"
                    />
                    <div className={`${isRTL ? "ms-2" : "me-2"}`}>
                      <h6 className={`text-${isRTL ? "end" : "start"}`}>
                        {data?.section_one_providers_count?.value}
                      </h6>
                      <p
                        className={`text-${isRTL ? "end" : "start"}`}
                        dangerouslySetInnerHTML={{
                          __html: data?.section_one_providers_text
                            ?.value as string,
                        }}
                      ></p>
                    </div>
                  </div>
                  <div
                    className={`d-flex ${
                      isRTL ? "flex-row-reverse" : "flex-row"
                    } align-items-center ${isRTL ? "me-4" : "ms-4"} mt-4`}
                  >
                    <img
                      src={data?.section_one_completed_services_icon?.value}
                      alt="icon"
                      loading="lazy"
                    />
                    <div className={`${isRTL ? "ms-2" : "me-2"}`}>
                      <h6 className={`text-${isRTL ? "end" : "start"}`}>
                        {data?.section_one_completed_services_count?.value}
                      </h6>
                      <p
                        dangerouslySetInnerHTML={{
                          __html: data?.section_one_completed_services_text
                            ?.value as string,
                        }}
                        className={`text-${isRTL ? "end" : "start"}`}
                      ></p>
                    </div>
                  </div>
                  <div
                    className={`d-flex ${
                      isRTL ? "flex-row-reverse" : "flex-row"
                    } align-items-center ${isRTL ? "me-4" : "ms-4"} mt-4`}
                  >
                    <img
                      src={data?.section_one_global_ratings_icon?.value}
                      alt="icon"
                      loading="lazy"
                    />
                    <div className={`${isRTL ? "ms-2" : "me-2"}`}>
                      <h6
                        className={`text-${isRTL ? "end" : "start"}`}
                        dangerouslySetInnerHTML={{
                          __html: data?.section_one_global_ratings_count
                            ?.value as string,
                        }}
                      />

                      <p className={`text-${isRTL ? "end" : "start"}`}>
                        {t("hero.stats.reviewsGlobally")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`banner-img ${
                isRTL ? "absolute left-[10px]" : "absolute right-[10px]"
              } bottom-0 wow fadeInUp`}
              data-wow-duration="1s"
              data-wow-delay=".25s"
            >
              <img
                src={data?.section_one_main_image?.value}
                alt="img"
                className="img-fluid animation-float"
                loading="lazy"
              />
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="d-inline-flex bg-white p-2 rounded align-items-center shape-01 floating-x">
            <span className="avatar avatar-md bg-warning rounded-circle me-2">
              <i className="ti ti-star-filled" />
            </span>
            <span>
              4.9 / 5<small className="d-block">{t("hero.reviews")}</small>
            </span>
            <i className="border-edge" />
          </div>
          <div
            className={`d-inline-flex ${
              isRTL ? "top-[10%] left-[5%]" : "top-[10%] right-[4%]"
            } bg-white p-2 rounded align-items-center shape-02 floating-x`}
          >
            <span className="me-2">
              <img src="assets/img/icons/tick-banner.svg" alt="" />
            </span>
            <p className="fs-12 text-dark mb-0">
              {t("hero.bookingsCompleted")}
            </p>
            <i className="border-edge" />
          </div>
          <img
            src="/assets/img/bg/bg-03.svg"
            alt="img"
            className="shape-03"
            loading="lazy"
          />
          <img
            src="/assets/img/bg/bg-04.svg"
            alt="img"
            className="shape-04"
            loading="lazy"
          />
          <img
            src="/assets/img/bg/bg-05.svg"
            alt="img"
            className="shape-05"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
