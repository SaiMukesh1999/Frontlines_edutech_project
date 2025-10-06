import React from "react";
import { useCompanies } from "../context/CompaniesContext";
import Filters from "../ui/Filters";
import CompanyList from "../ui/CompanyList";

export default function CompanyPages() {
  const { state } = useCompanies();

  return (
    <div>
      <div className="header">
        <h1>Company Directory</h1>
        <div style={{ color: "#666" }}>Total: {state.filtered.length}</div>
      </div>

      <Filters />

      {state.loading && <div className="loading">Loading companies...</div>}
      {state.error && <div className="error">Error: {state.error}</div>}

      {!state.loading && !state.error && (
        <CompanyList companies={state.filtered} />
      )}

      <div className="footer">
        Built with React • Local mock API (public/companies.json)
      </div>
    </div>
  );
}
