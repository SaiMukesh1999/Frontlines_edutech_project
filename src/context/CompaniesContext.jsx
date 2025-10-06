import React, { createContext, useContext, useEffect, useReducer } from "react";

const CompaniesContext = createContext();

const initialState = {
  companies: [],
  filtered: [],
  loading: true,
  error: null,
  filters: {
    q: "",
    industry: "All",
    location: "All",
  },
};

function reducer(state, action) {
  switch (action.type) {
    case "FETCH_SUCCESS":
      return {
        ...state,
        companies: action.payload,
        filtered: action.payload,
        loading: false,
      };
    case "FETCH_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "APPLY_FILTERS":
      return { ...state, filtered: action.payload };
    default:
      return state;
  }
}

export function CompaniesProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    // fetch local mock file from public folder
    fetch("/companies.json")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => dispatch({ type: "FETCH_SUCCESS", payload: data }))
      .catch((err) => dispatch({ type: "FETCH_ERROR", payload: err.message }));
  }, []);

  useEffect(() => {
    // apply filters whenever filters or companies change
    const { q, industry, location } = state.filters;
    const filtered = state.companies.filter((c) => {
      const matchesQ = c.name.toLowerCase().includes(q.toLowerCase());
      const matchesIndustry =
        industry === "All" ? true : c.industry === industry;
      const matchesLocation =
        location === "All" ? true : c.location === location;
      
      return matchesQ && matchesIndustry && matchesLocation;
      
    });
    dispatch({ type: "APPLY_FILTERS", payload: filtered });
  }, [state.filters, state.companies]);

  return (
    <CompaniesContext.Provider value={{ state, dispatch }}>
      {children}
    </CompaniesContext.Provider>
  );
}

export function useCompanies() {
  return useContext(CompaniesContext);
}
