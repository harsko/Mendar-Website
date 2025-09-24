import ReactDOM from "react-dom/client";
import "../src/assets/style/css/style.css";
import "aos/dist/aos.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.js";
import "../src/assets/style/scss/main.scss";
import "./index.css";
import { Provider } from "react-redux";
import store from "./core/data/redux/store.tsx";
import { BrowserRouter } from "react-router-dom";
import Cursor from "./components/Cursor.tsx";
import AllRoutes from "./router.tsx";
import "./i18n/i18n.ts";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Provider store={store}>
      <Cursor />
      <AllRoutes />
    </Provider>
  </BrowserRouter>
);
