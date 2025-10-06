import React from "react";

function TableView({ companies }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Industry</th>
          <th>Location</th>
          <th>Employees</th>
        </tr>
      </thead>
      <tbody>
        {companies.map((c) => (
          <tr key={c.id}>
            <td>{c.name}</td>
            <td>{c.industry}</td>
            <td>{c.location}</td>
            <td>{c.employees}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function CardView({ companies }) {
  return (
    <div className="card-grid">
      {companies.map((c) => (
        <div className="card" key={c.id}>
          <h3>{c.name}</h3>
          <div>Industry: {c.industry}</div>
          <div>Location: {c.location}</div>
          <div>Employees: {c.employees}</div>
        </div>
      ))}
    </div>
  );
}

export default function CompanyList({ companies }) {
  // show table for wide screens, cards for narrow by CSS and structure
  return (
    <div style={{ marginTop: 12 }}>
      {/* Simple responsive approach: table on wide, cards underneath for small screens */}
      <div className="desktop-only">
        <TableView companies={companies} />
      </div>

      {/* <div className="mobile-only" style={{ marginTop: 12 }}>
        <CardView companies={companies} />
      </div> */}
    </div>
  );
}
