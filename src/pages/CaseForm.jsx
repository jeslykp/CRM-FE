import { useState, useEffect } from "react";
import API from "../api";

const CaseForm = ({ caseData = {}, onClose, onSuccess }) => {
  const [customerId, setCustomerId] = useState(caseData.customer_id || "");
  const [priority, setPriority] = useState(caseData.priority || "low");
  const [status, setStatus] = useState(caseData.status || "open");
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await API.get("/customers");
        setCustomers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCustomers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let res;
      if (caseData._id) {
        res = await API.patch(`/cases/${caseData._id}`, { customer_id: customerId, priority, status });
      } else {
        res = await API.post("/cases", { customer_id: customerId, priority, status });
      }
      onSuccess(res.data);
    } catch (err) {
      alert("Error saving case");
    }
  };

  return (
    <div className="p-4 bg-white shadow-md rounded mb-4">
      <h3 className="text-lg font-bold mb-2">{caseData._id ? "Edit Case" : "Add Case"}</h3>
      <form onSubmit={handleSubmit} className="space-y-2">
        <select
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          className="w-full border rounded px-2 py-1"
          required
        >
          {caseData._id ? null : <option value="">Select Customer</option>}
          {customers.map(c => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="w-full border rounded px-2 py-1"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border rounded px-2 py-1"
        >
          <option value="open">Open</option>
          <option value="closed">Closed</option>
        </select>

        <div className="flex space-x-2">
          <button type="submit" className="bg-teal-600 text-white px-3 py-1 rounded">
            {caseData._id ? "Update" : "Add"}
          </button>
          <button type="button" onClick={onClose} className="bg-gray-400 text-white px-3 py-1 rounded">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CaseForm;
