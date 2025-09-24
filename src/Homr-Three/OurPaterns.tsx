import { useEffect, useState } from "react";
import axios from "axios";
import SlickSlider from "react-slick";

const Slider: any = SlickSlider;
import type { Settings } from "react-slick";
/* import { useTranslation } from "react-i18next";
 */ import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AllData } from "../api/interface";

type Props = {
  data?: AllData;
};

const sliderSettings: Settings = {
  dots: false,
  infinite: true,
  speed: 500,
  slidesToShow: 5,
  slidesToScroll: 5,
  autoplay: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 4,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
  ],
};

interface Brand {
  id: string;
  image: string;
  name: string;
}

const OurPaterns: React.FC<Props> = ({ data }) => {
  const [partners, setPartners] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const apiUrl = (import.meta as any).env.VITE_BASEURL;

  useEffect(() => {
    axios
      .get(`${apiUrl}/website/brand`)
      .then((response) => {
        if (response.data.success) {
          setPartners(response.data.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching partners:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section className="blog-section pt-8">
      <div className="container">
        <div className="row">
          <div className="col-md-12 text-center aos" data-aos="fade-up">
            <div className="section-heading sec-header">
              <h2
                dangerouslySetInnerHTML={{
                  __html: data?.section_two_title?.value as string,
                }}
              />
            </div>
            {loading ? (
              <p>جارٍ التحميل...</p>
            ) : (
              <div className="partners-slider-container">
                <Slider {...sliderSettings}>
                  {partners.map((partner) => (
                    <div
                      className="partner-img"
                      key={partner.id}
                      onClick={() => {
                        const url = data?.section_one_button2_url?.value;
                        if (url) window.open(url, "_blank");
                      }}
                    >
                      <img
                        src={partner.image}
                        alt={partner.name}
                        loading="lazy"
                        className="mx-auto"
                      />
                    </div>
                  ))}
                </Slider>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
export default OurPaterns;
