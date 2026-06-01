import { useState } from "react";
import API from "../services/api";

function CreateLead() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    source: "",
    status: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/leads",
        formData,
        {
          headers: {
            Authorization:
              localStorage.getItem("token"),
          },
        }
      );

      alert("Lead Created");
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4">
        <h2>Create Lead</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Lead Name"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Lead Email"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="text"
            name="source"
            placeholder="Source"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="text"
            name="status"
            placeholder="Status"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <textarea
            name="notes"
            placeholder="Notes"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <button className="btn btn-success">
            Create Lead
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateLead;