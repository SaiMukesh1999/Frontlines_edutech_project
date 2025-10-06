import React, { useMemo } from "react";
import { useCompanies } from "../context/CompaniesContext";

export default function Filters() {
  const { state, dispatch } = useCompanies();
  const companies = state.companies;

  // derive unique options
  const industries = useMemo(
    () => ["All", ...Array.from(new Set(companies.map((c) => c.industry)))],
    [companies]
  );

  const locations = useMemo(
    () => ["All", ...Array.from(new Set(companies.map((c) => c.location)))],
    [companies]
  );

  const setFilter = (payload) => {
    dispatch({ type: "SET_FILTERS", payload });
  };

  return (
    <div className="controls">
      <input
        className="input"
        placeholder="Search by name..."
        value={state.filters.q}
        onChange={(e) => setFilter({ q: e.target.value })}
      />

      <select
        value={state.filters.industry}
        onChange={(e) => setFilter({ industry: e.target.value })}
      >
        {industries.map((ind) => (
          <option key={ind} value={ind}>
            {ind}
          </option>
        ))}
      </select>

      <select
        value={state.filters.location}
        onChange={(e) => setFilter({ location: e.target.value })}
      >
        {locations.map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>

      <button
        className="input"
        onClick={() =>
          dispatch({
            type: "SET_FILTERS",
            payload: { q: "", industry: "All", location: "All" },
          })
        }
      >
        Reset
      </button>
    </div>
  );
}
