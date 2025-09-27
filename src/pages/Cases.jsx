import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const Cases = () => {
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const fetchCases = async () => {
        setLoading(true);
        try {
            const res = await API.get("/cases");
            setCases(res.data);
        } catch (err) {
            console.error(err);
            alert("Error fetching cases");
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this case?")) return;
        try {
            await API.delete(`/cases/${id}`);
            setCases(cases.filter((c) => c._id !== id));
        } catch (err) {
            console.error(err);
            alert("Error deleting case");
        }
    };

    useEffect(() => {
        fetchCases();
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
            <div className="flex justify-center items-center mb-4">

                <h2 className="text-4xl font-bold ">Cases</h2>
            </div>

            <div className="grid gap-4">
                {cases.map((c) => (
                    <div key={c._id} className="bg-white shadow-md p-4 rounded">
                        <p>
                            <strong>Customer:</strong>{" "}
                            {c.customer_id?.name || "Not assigned"}
                        </p>
                        <p>
                            <strong>Assigned To:</strong>{" "}
                            {c.assigned_to?.username || "Not assigned"}
                        </p>
                        <p>
                            <strong>Priority:</strong> {c.priority}
                        </p>
                        <p>
                            <strong>Status:</strong> {c.status}
                        </p>
                        <p>
                            <strong>Created At:</strong>{" "}
                            {new Date(c.created_at).toLocaleString()}
                        </p>
                        <div className="mt-2 flex space-x-2">
                            <button
                                onClick={() => navigate(`/cases/edit/${c._id}`)}
                                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(c._id)}
                                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Cases;
