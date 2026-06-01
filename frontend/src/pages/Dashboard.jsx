import { useEffect, useState } from "react";

import API from "../services/api";

import { Link } from "react-router-dom";

function Dashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get(
        "/leads/stats/dashboard",
        {
          headers: {
            Authorization:
              localStorage.getItem("token"),
          },
        }
      );

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");

    window.location.href = "/";
  };

  return (
    <div className="container mt-5">
      <h1>Dashboard</h1>

      <button
        className="btn btn-danger mb-3"
        onClick={logout}
      >
        Logout
      </button>

      <div className="row">
        <div className="col-md-4">
          <div className="card p-3">
            <h3>Total Leads</h3>

            <h1>{stats.total}</h1>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h3>New Leads</h3>

            <h1>{stats.new}</h1>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h3>Closed Leads</h3>

            <h1>{stats.closed}</h1>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <Link
          to="/create-lead"
          className="btn btn-primary me-2"
        >
          Create Lead
        </Link>

        <Link
          to="/leads"
          className="btn btn-success"
        >
          View Leads
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;