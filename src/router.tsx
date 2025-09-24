import { Route, Routes } from "react-router-dom";
import PrivacyPolicy from "./Homr-Three/PrivacyPolicy";
import HomeThree from "./Homr-Three/HomeThree";
import AboutUs from "./Homr-Three/AboutUs";
import ContactUs from "./Homr-Three/ContactUs";
import TermsAndPrivacyPage from "./Homr-Three/Terms";
import { useDispatch, useSelector } from "react-redux";
import { AppState, ProviderEarningsadmindatas } from "./core/models/interface";
import { set_toggleSidebar_data } from "./core/data/redux/action";

const AllRoutes = () => {
  const mobileMenu = useSelector((state: AppState) => state.toggleSidebar);
  const toggle_data = useSelector(
    (state: ProviderEarningsadmindatas) => state.ProviderEarningsAdmin
  );
  const dispatch = useDispatch();
  const mobileSidebar = useSelector((state: AppState) => state.mobileSidebar);
  return (
    <div className={`main-wrapper ${mobileMenu ? "menu-opened" : ""}`}>
      <div
        className={`sidebar-overlay header-overlay ${
          mobileMenu ? "opened" : ""
        } ${toggle_data ? "opened" : ""} ${mobileSidebar ? "opened" : ""}`}
        onClick={() => dispatch(set_toggleSidebar_data(false))}
      ></div>
      <Routes>
        <Route path="/" element={<HomeThree />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/terms" element={<TermsAndPrivacyPage />} />
      </Routes>
    </div>
  );
};
export default AllRoutes;
