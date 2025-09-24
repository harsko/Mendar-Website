import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { set_toggleSidebar_data } from "../core/data/redux/action";
import { AppState } from "../core/models/interface";
import Header from "../core/data/json/header";
import { X } from "react-feather";
import { AllData } from "../api/interface";

type Props = {
  type: number;
  data?: AllData;
};

const HomeHeader: React.FC<Props> = ({ type, data }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const toggle_data = useSelector((state: AppState) => state.toggleSidebar);
  const [scrollYPosition, setScrollYPosition] = useState<number>(0);

  const toogle = () => {
    dispatch(set_toggleSidebar_data(!toggle_data));
    const menuWrapper = document.querySelector(".main-menu-wrapper");
    if (menuWrapper) {
      menuWrapper.classList.toggle("show-menu");
    }
  };

  const handleScroll = () => {
    setScrollYPosition(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const submenus = document.querySelectorAll(".has-submenu");
    submenus.forEach((submenu) => {
      submenu.classList.remove("active");
      submenu.querySelectorAll("li, .single-demo").forEach((item) => {
        if (item.classList.contains("active")) {
          submenu.classList.add("active");
        }
      });
    });
  }, [location.pathname]);

  if (type !== 1) return null;

  return (
    <header
      className={`header header-new ${scrollYPosition > 200 ? "fixed" : ""}`}
    >
      <div className="container-fluid">
        <nav className="navbar navbar-expand-lg header-nav">
          <div className="navbar-header">
            <Link onClick={toogle} id="mobile_btn" to="#">
              <span className="bar-icon">
                <span />
                <span />
                <span />
              </span>
            </Link>
            <Link to="/" className="navbar-brand logo">
              <img
                src={data?.logo?.value || "/assets/logo.png"}
                className="img-fluid"
                alt="Logo"
                loading="lazy"
              />
            </Link>
            <Link to="/" className="navbar-brand logo-small ml-8">
              <img
                src="/assets/logo-small.png"
                className="img-fluid"
                alt="Logo"
                loading="lazy"
              />
            </Link>
          </div>

          <div className="main-menu-wrapper">
            <div className="menu-header">
              <Link to="/" className="menu-logo">
                <img
                  src="/assets/logo5.png"
                  className="img-fluid"
                  alt="Logo"
                  loading="lazy"
                />
              </Link>
              <Link
                onClick={toogle}
                id="menu_close"
                className="menu-close"
                to="#"
              >
                <X />
              </Link>
            </div>
            <Header />
          </div>

          <ul className="nav header-navbar-rht"></ul>
        </nav>
      </div>
    </header>
  );
};

export default HomeHeader;
