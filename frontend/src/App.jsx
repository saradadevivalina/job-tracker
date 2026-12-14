import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/jobs";
const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function request(url, method = "GET", body) {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  }

  async function run(action) {
  try {
    setBusy(true);
    setError("");
    if (action) await action();
    setJobs(await request(API));
  } catch (err) {
    setError(err.message);
  } finally {
    setBusy(false);
  }
}

  useEffect(() => {
    run();
  }, []);

  function addJob(e) {
    e.preventDefault();
    if (!company.trim() || !role.trim()) {
      setError("Company and role are required");
      return;
    }
    run(async () => {
      await request(API, "POST", { company, role });
      setCompany("");
      setRole("");
    });
  }

  const shown = jobs.filter((j) => filter === "All" || j.status === filter);

  return (
    <main style={{ maxWidth: 600, margin: "30px auto", fontFamily: "sans-serif" }}>
      <h1>Job Application Tracker</h1>

      <form onSubmit={addJob}>
        <input placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} />{" "}
        <input placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} />{" "}
        <button disabled={busy}>{busy ? "Please wait..." : "Add"}</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>
        Show:{" "}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          {["All", ...STATUSES].map((s) => <option key={s}>{s}</option>)}
        </select>
      </p>

      {shown.length === 0 && <p>No applications to show.</p>}

      <ul>
        {shown.map((job) => (
          <li key={job._id} style={{ marginBottom: 10 }}>
            <b>{job.company}</b> - {job.role}{" "}
            <select
              value={job.status}
              disabled={busy}
              onChange={(e) => run(() => request(`${API}/${job._id}`, "PUT", { status: e.target.value }))}
            >
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>{" "}
            <button
  disabled={busy}
  onClick={() => {
    if (window.confirm(`Delete ${job.company}?`)) {
      run(() => request(`${API}/${job._id}`, "DELETE"));
    }
  }}
>
  Delete
</button>
          </li>
        ))}
      </ul>
    </main>
  );
}