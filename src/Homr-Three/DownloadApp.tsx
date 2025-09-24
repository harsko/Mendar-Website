import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import i18n from "../i18n/i18n";
import { AllData } from "../api/interface";

type Props = {
  data?: AllData;
};

const DownloadApp: React.FC<Props> = ({ data }) => {
  const { t } = useTranslation();
  const [isRTL, setIsRTL] = useState(i18n.language === "ar");

  useEffect(() => {
    setIsRTL(i18n.language === "ar");
  }, [i18n.language]);

  return (
    <section className="app-section">
      <div className="app-out-bg d-none d-md-block">
        <img
          src="/assets/img/bg/spring-01.png"
          className="img-fluid"
          alt="bg"
          loading="lazy"
        />
      </div>
      <div className="container">
        <div className="app-sec pb-lg-0">
          <div className="app-bg-1 d-none d-lg-block"></div>
          <div className="app-bg-2 d-none d-lg-block">
            <img
              src="/assets/img/bg/ellipse-02.png"
              className="img-fluid"
              alt="bg"
              loading="lazy"
            />
          </div>
          <div className="app-bg-3 d-none d-md-block">
            <img
              src="/assets/img/bg/dot-white.png"
              className="img-fluid"
              alt="bg"
              loading="lazy"
            />
          </div>

          <div className={`row ${isRTL ? "!flex-row" : "!flex-row-reverse"}`}>
            {/* الصورة الرئيسية */}
            <div className="col-lg-6 col-12">
              <div
                className="appimg-set aos d-none d-lg-block"
                data-aos="fade-up"
              >
                <img
                  src={data?.section_six_main_image?.value}
                  className={`img-fluid ${
                    isRTL ? "" : "!ml-[200px] !mt-[100px]"
                  }`}
                  alt="img"
                  loading="lazy"
                />
              </div>
            </div>

            {/* روابط التحميل */}
            <div className="col-lg-6 col-12">
              <div className="col-md-12">
                <div
                  className={`heading aos ${isRTL ? "text-end" : "text-start"}`}
                  data-aos="fade-up"
                >
                  <h2
                    dangerouslySetInnerHTML={{
                      __html: data?.section_six_title?.value as string,
                    }}
                  />
                  <p className="text-xl !pb-0 !mb-0">
                    {t("downloadApp.description")}
                  </p>
                  <span className="text-2xl !mt-0 font-bold p-1 text-[#fec327]">
                    {t("downloadApp.highlight")}
                  </span>
                </div>
              </div>

              {/* روابط تطبيق المستخدم */}
              <div className="flex flex-col py-4">
                <h2
                  className={`!text-2xl mb-3 text-white ${
                    isRTL ? "text-end" : "text-start"
                  }`}
                  dangerouslySetInnerHTML={{
                    __html: data?.section_six_user_app_title?.value as string,
                  }}
                />

                <div
                  className={`downlaod-btn ${
                    isRTL ? "!justify-end" : "!justify-start"
                  } aos`}
                  data-aos="fade-up"
                >
                  <a
                    href={data?.section_six_user_app_google_play?.value}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/assets/img/icons/goolge-play.svg"
                      alt="Google Play"
                    />
                  </a>
                  <a
                    href={data?.section_six_user_app_store?.value}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/assets/img/icons/app-store.svg"
                      alt="App Store"
                    />
                  </a>
                </div>
              </div>

              {/* روابط تطبيق المزود */}
              <div className="flex flex-col py-4 z-50">
                <h2
                  className={`!text-2xl mb-3 text-white ${
                    isRTL ? "text-end" : "text-start"
                  }`}
                  dangerouslySetInnerHTML={{
                    __html: data?.section_six_provider_app_title
                      ?.value as string,
                  }}
                />

                <div
                  className={`downlaod-btn ${
                    isRTL ? "!justify-end" : "!justify-start"
                  } aos`}
                  data-aos="fade-up"
                >
                  <a
                    href={data?.section_six_provider_app_google_play?.value}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/assets/img/icons/goolge-play.svg"
                      alt="Google Play"
                    />
                  </a>
                  <a
                    href={data?.section_six_provider_app_store?.value}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/assets/img/icons/app-store.svg"
                      alt="App Store"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadApp;
