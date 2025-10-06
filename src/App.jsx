import React from "react";
import { CompaniesProvider } from "./context/CompaniesContext";
import CompanyPages from "./pages/CompanyPages";

function App() {
  return (
    <div className="app">
      <CompaniesProvider>
        <CompanyPages />
      </CompaniesProvider>
    </div>
  );
}

export default App;
