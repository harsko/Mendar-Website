import { Link } from "react-router-dom";
interface breadCrumbProps {
  title: string;
  item1?: string;
  item2?: string;
}
import { TiHomeOutline } from "react-icons/ti";
const BreadCrumb: React.FC<breadCrumbProps> = ({ title, item1, item2 }) => {
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar text-center">
        <div className="container">
          <div className="row">
            <div className="col-md-12 col-12">
              <h2 className="breadcrumb-title mb-2">{title}</h2>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center mb-0">
                  <li className="breadcrumb-item">
                    <Link to={"/"}>
                      <TiHomeOutline size={20} className="text-dark" />
                    </Link>
                  </li>
                  {item2 ? (
                    <>
                      <li className="breadcrumb-item ">{item1}</li>
                      <li
                        className="breadcrumb-item active"
                        aria-current="page"
                      >
                        {item2}
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="breadcrumb-item active">{item1}</li>
                    </>
                  )}
                </ol>
              </nav>
            </div>
          </div>
          <div className="breadcrumb-bg">
            <img
              src="/assets/img/bg/breadcrumb-bg-01.png"
              className="breadcrumb-bg-1"
              alt="Img"
              loading="lazy"
            />
            <img
              src="/assets/img/bg/breadcrumb-bg-02.png"
              className="breadcrumb-bg-2"
              alt="Img"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      {/* /Breadcrumb */}
    </>
  );
};

export default BreadCrumb;
