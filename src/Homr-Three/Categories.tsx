import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Axios } from "../api/axios";
import i18n from "../i18n/i18n";
import { AllData } from "../api/interface";

interface Category {
  id: string;
  name: string;
  status: string;
  image: string;
}

type Props = {
  data?: AllData;
};

const Categories: React.FC<Props> = ({ data }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showAll, setShowAll] = useState<boolean>(false);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await Axios.get(`/website/category`);
        if (response.data.success) {
          setCategories(response.data.data);
        }
      } catch (error) {
        console.error("خطأ في جلب البيانات", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [i18n.language]);

  const handleViewToggle = () => {
    setShowAll((prev) => !prev); // Toggle between showing all and showing less
  };

  // Use 12 as the limit for initial display
  const displayedCategories = showAll ? categories : categories.slice(0, 12);

  return (
    <section className="section category-section">
      <div className="container">
        <div className="row justify-content-center">
          <div
            className="col-lg-6 text-center wow fadeInUp"
            data-wow-delay="0.2s"
          >
            <div className="section-header text-center">
              <h2
                className="mb-1 !text-[#00415f]"
                dangerouslySetInnerHTML={{
                  __html: data?.section_three_title?.value as string,
                }}
              />

              <p
                className="sub-title"
                dangerouslySetInnerHTML={{
                  __html: data?.section_three_sub_title?.value as string,
                }}
              >
                {/* {t("AllServices")} */}
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <p className="text-center">{t("Loading")}</p>
        ) : (
          <div className="row g-4 row-cols-xxl-6 row-cols-xl-6 row-cols-md-4 row-cols-sm-2 row-cols-1 justify-content-center">
            {displayedCategories.map((category, index) => (
              <div
                className="col d-flex"
                key={category.id}
                onClick={() => {
                  const url = data?.section_one_button2_url?.value;
                  if (url) window.open(url, "_blank");
                }}
              >
                <div
                  className="category-item text-center flex-fill wow fadeInUp"
                  data-wow-delay={`${0.1 * (index + 1)}s`}
                >
                  <div className="mx-auto mb-3">
                    <img
                      src={category.image}
                      className="img-fluid"
                      alt={category.name}
                      loading="lazy"
                    />
                  </div>
                  <h6 className="fs-14 mb-1">{category.name}</h6>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && categories.length > 12 && (
          <div className="row">
            <div className="col-md-12">
              <div
                className="text-center view-all wow fadeInUp"
                data-wow-delay="0.2s"
              >
                <Link
                  to={"#"}
                  className="btn btn-dark !text-white"
                  onClick={handleViewToggle}
                >
                  {showAll ? t("ShowLess") : t("ViewAll")}
                  <i
                    className={`ti ti-arrow-${showAll ? "up" : "right"} ms-2`}
                  />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Categories;
