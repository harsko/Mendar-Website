import i18n from "../i18n/i18n";
import { useState, useEffect } from "react";
import { AllData } from "../api/interface";
type Props = {
  data?: AllData;
};
const OrderServices: React.FC<Props> = ({ data }) => {
  const [isRTL, setIsRTL] = useState(i18n.language === "ar");
  useEffect(() => {
    setIsRTL(i18n.language === "ar");
  }, [i18n.language]);
  const steps = [
    {
      icon: data?.section_five_group1_icon?.value,
      title: data?.section_five_group1_title?.value,
      description: data?.section_five_group1_description?.value,
      className: isRTL ? "work-first" : "work-first0",
    },
    {
      icon: data?.section_five_group2_icon?.value,
      title: data?.section_five_group2_title?.value,
      description: data?.section_five_group2_description?.value,
      className: isRTL ? "work-last" : "work-last0",
    },
    {
      icon: data?.section_five_group3_icon?.value,
      title: data?.section_five_group3_title?.value,
      description: data?.section_five_group3_description?.value,
      className: "",
    },
  ];
  return (
    <section className="work-section-two" id="service">
      <div className="container">
        <div className="row">
          <div className="col-md-12 text-center">
            <div className="section-heading sec-header aos" data-aos="fade-up">
              <h2
                className="!text-[#00415f]"
                dangerouslySetInnerHTML={{
                  __html: data?.section_five_title?.value as string,
                }}
              />
              <p
                dangerouslySetInnerHTML={{
                  __html: data?.section_five_sub_title?.value as string,
                }}
              />
            </div>
          </div>
        </div>

        <div
          className={`row ${
            isRTL ? "!flex-row" : "!flex-row-reverse"
          } justify-content-center`}
        >
          {steps.map((step, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div
                onClick={() => {
                  const url = data?.section_one_button2_url?.value;
                  if (url) window.open(url, "_blank");
                }}
                className={`work-wrap-box ${step.className} aos`}
                data-aos="fade-up"
              >
                <div className="work-icon">
                  <span>
                    <img src={step.icon} alt="icon" loading="lazy" />
                  </span>
                </div>
                <h5
                  dangerouslySetInnerHTML={{
                    __html: step.title || "",
                  }}
                />
                <p
                  dangerouslySetInnerHTML={{
                    __html: step.description || "",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default OrderServices;
