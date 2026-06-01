import { useEffect, useState } from "react";
import API from "../services/api";

function Leads() {
  const [leads, setLeads] = useState([]);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("");

  const [sort, setSort] = useState("DESC");

  const [page, setPage] = useState(1);

  const fetchLeads = async () => {
    try {
      const res = await API.get(
        `/leads?page=${page}&search=${search}&status=${status}&sort=${sort}`,
        {
          headers: {
            Authorization:
              localStorage.getItem("token"),
          },
        }
      );

      setLeads(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [page, search, status, sort]);

  const deleteLead = async (id) => {
    try {
      await API.delete(`/leads/${id}`, {
        headers: {
          Authorization:
            localStorage.getItem("token"),
        },
      });

      alert("Lead Deleted");

      fetchLeads();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Leads</h2>

      <div className="row mb-3">
        <div className="col">
          <input
            type="text"
            placeholder="Search"
            className="form-control"
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className="col">
          <select
            className="form-control"
            onChange={(e) =>
              setStatus(e.target.value)
            }
          >
            <option value="">All Status</option>

            <option value="New">New</option>

            <option value="Closed">
              Closed
            </option>
          </select>
        </div>

        <div className="col">
          <select
            className="form-control"
            onChange={(e) =>
              setSort(e.target.value)
            }
          >
            <option value="DESC">
              Latest
            </option>

            <option value="ASC">
              Oldest
            </option>
          </select>
        </div>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>

            <th>Email</th>

            <th>Phone</th>

            <th>Status</th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.name}</td>

              <td>{lead.email}</td>

              <td>{lead.phone}</td>

              <td>{lead.status}</td>

              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    deleteLead(lead.id)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        className="btn btn-secondary me-2"
        onClick={() =>
          setPage(page > 1 ? page - 1 : 1)
        }
      >
        Prev
      </button>

      <button
        className="btn btn-secondary"
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Leads;