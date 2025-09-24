/* import { useTranslation } from "react-i18next";
 */ import i18n from "../i18n/i18n";
import { useEffect, useState } from "react";
import { AllData } from "../api/interface";

type Props = {
  data?: AllData;
};

const WorkSection: React.FC<Props> = ({ data }) => {
  /*   const { t } = useTranslation();
   */ const [isRTL, setIsRTL] = useState(i18n.language === "ar");
  useEffect(() => {
    setIsRTL(i18n.language === "ar");
  }, [i18n.language]);
  return (
    <>
      {/* Work Section*/}
      <section className="section pt-0" id="business">
        <div className="container">
          <div className="work-section bg-black m-0">
            <div className="row align-items-center bg-01">
              <div className="col-md-12 wow fadeInUp" data-wow-delay="0.2s">
                <div
                  className={`section-header text-center ${
                    isRTL ? "rtl" : "ltr"
                  }`}
                >
                  <h2
                    className="text-white"
                    dangerouslySetInnerHTML={{
                      __html: data?.section_four_title?.value as string,
                    }}
                  ></h2>
                  <p
                    className="text-light"
                    dangerouslySetInnerHTML={{
                      __html: data?.section_four_sub_title?.value as string,
                    }}
                  ></p>
                </div>
              </div>
            </div>
            <div
              className={`row ${
                isRTL ? "!flex-row" : "!flex-row-reverse"
              } gx-0 gy-4`}
            >
              <div className="col-lg-4 d-flex">
                <div
                  className={`work-item work-03 text-center flex-fill ${
                    isRTL ? "text-end" : "text-start"
                  }`}
                >
                  <div
                    className="mb-3"
                    onClick={() => {
                      const url = data?.section_one_button2_url?.value;
                      if (url) window.open(url, "_blank");
                    }}
                  >
                    <img
                      src={data?.section_four_group3_icon?.value}
                      alt="img"
                    />
                  </div>
                  <div
                    className={`flex gap-1 ${isRTL ? "flex-row-reverse" : ""}`}
                  >
                    {isRTL ? ".3" : "3."}
                    <p
                      className="text-white mb-2"
                      dangerouslySetInnerHTML={{
                        __html: data?.section_four_group3_title
                          ?.value as string,
                      }}
                    />
                    {/*                       {t("work.step3.title")}
                     */}{" "}
                    {/*   </desc> */}
                  </div>
                  <p
                    dangerouslySetInnerHTML={{
                      __html: data?.section_four_group3_description
                        ?.value as string,
                    }}
                  >
                    {/* t("work.step3.description") */}
                  </p>
                </div>
              </div>
              <div className="col-lg-4 d-flex">
                <div
                  className={`text-center flex-fill ${
                    isRTL ? "text-end work-item" : "text-start work-item0"
                  }`}
                >
                  <div
                    className="mb-3"
                    onClick={() => {
                      const url = data?.section_one_button2_url?.value;
                      if (url) window.open(url, "_blank");
                    }}
                  >
                    <img
                      src={data?.section_four_group2_icon?.value as string}
                      alt="img"
                    />
                  </div>
                  <div
                    className={`flex gap-1 ${isRTL ? "flex-row-reverse" : ""}`}
                  >
                    {isRTL ? ".2" : "2."}
                    <p
                      className="text-white mb-2"
                      dangerouslySetInnerHTML={{
                        __html: data?.section_four_group2_title
                          ?.value as string,
                      }}
                    >
                      {/*  {t("work.step2.title")} */}
                    </p>
                  </div>
                  <p
                    dangerouslySetInnerHTML={{
                      __html: data?.section_four_group2_description
                        ?.value as string,
                    }}
                  />
                </div>
              </div>
              <div className="col-lg-4 d-flex">
                <div
                  className={` text-center flex-fill ${
                    isRTL ? "text-end work-item" : "text-start work-item0"
                  }`}
                >
                  <div
                    className="mb-3"
                    onClick={() => {
                      const url = data?.section_one_button2_url?.value;
                      if (url) window.open(url, "_blank");
                    }}
                  >
                    <img
                      src={data?.section_four_group1_icon?.value}
                      alt="img"
                    />
                  </div>
                  <div
                    className={`flex gap-1 ${isRTL ? "flex-row-reverse" : ""}`}
                  >
                    {isRTL ? ".1" : "1."}
                    <p
                      className="text-white mb-2"
                      dangerouslySetInnerHTML={{
                        __html: data?.section_four_group1_title
                          ?.value as string,
                      }}
                    />
                    {/*                       {t("work.step1.title")}
                     */}{" "}
                    {/* </p> */}
                  </div>
                  <p
                    dangerouslySetInnerHTML={{
                      __html: data?.section_four_group1_description
                        ?.value as string,
                    }}
                  />
                  {/* {t("work.step1.description")} */}
                  {/* </p> */}
                </div>
              </div>
              <p
                className={`text-[white] text-center !mt-8 ${
                  isRTL ? "text-end" : "text-start"
                }`}
                dangerouslySetInnerHTML={{
                  __html: data?.section_four_note?.value as string,
                }}
              />
              {/* {t("work.footer")}{" "}
                <span className="text-[#fec327]">
                  {t("work.footerHighlight")}
                </span> */}
              {/*   </p> */}
            </div>
            <div className="work-bg1">
              <img
                src="/assets/img/bg/work-bg-01.svg"
                className="img-fluid"
                alt="img"
              />
            </div>
            <div className="work-bg2">
              <img
                src="/assets/img/bg/work-bg-02.svg"
                className="img-fluid"
                alt="img"
              />
            </div>
          </div>
        </div>
      </section>
      {/* /Work Section */}
    </>
  );
};

export default WorkSection;
