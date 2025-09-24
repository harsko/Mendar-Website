import { systemBackUpData } from "../json/system-backup";
import { taxRatesData } from "../json/tax-rates";
// import { customerWalletData } from '../json/customerWalletData';

const initialState = {
  // header_data: header,
  toggleSidebar: false,
  toggleSidebar2: false,
  showLoader: true,
  darkMode: false,
  mouseOverSidebar: false,
  // providersSidebar:providersSidebar,
  current_route: { base: "", page: "", last: "" },
  current_route_array: [],
  systemBackUp: systemBackUpData,
  taxRates: taxRatesData,
};

export default initialState;
