import { createContext, useContext } from "react";
import { globalCompanyData } from "../data/globalCompanyData";

const AppContext = createContext({
  company: globalCompanyData,
});

export function AppProvider({ children }) {
  return (
    <AppContext.Provider value={{ company: globalCompanyData }}>
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  return useContext(AppContext);
}
