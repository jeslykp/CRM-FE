import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import CaseForm from "./CaseForm";

const Customers = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCaseForm, setShowCaseForm] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const res = await API.get("/customers");
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching customers");
    }
    setLoading(false);
  };

  const handleAddCase = (customer) => {
    setSelectedCustomer(customer);
    setShowCaseForm(true);
  };

  const handleCaseFormClose = () => {
    setSelectedCustomer(null);
    setShowCaseForm(false);
  };

  const handleCaseFormSuccess = (newCase) => {
    alert("Case added successfully");
    handleCaseFormClose();
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <button
        onClick={() => navigate("/dashboard")}
        className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 mb-4"
      >
        ⬅ Back to Dashboard
      </button>

      <h2 className="text-2xl font-bold mb-4">Customers</h2>

      <div className="grid gap-4">
        {customers.map((c) => (
          <div key={c._id} className="bg-white shadow-md p-4 rounded">
            <p><strong>Name:</strong> {c.name}</p>
            <p><strong>Contact:</strong> {c.contact_info}</p>
            <p><strong>Status:</strong> {c.status}</p>

            <div className="mt-2 flex space-x-2">
              <button
                onClick={() => handleAddCase(c)}
                className="bg-teal-600 text-white px-3 py-1 rounded hover:bg-teal-700"
              >
                + Add Case
              </button>
            </div>
          </div>
        ))}
      </div>

      {showCaseForm && selectedCustomer && (
        <CaseForm
          caseData={{ customer_id: selectedCustomer._id }}
          onClose={handleCaseFormClose}
          onSuccess={handleCaseFormSuccess}
        />
      )}
    </div>
  );
};

export default Customers;
