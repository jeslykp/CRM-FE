import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };
    return (
        <div className="p-6 max-w-6xl mx-auto fle">
            <div className="flex justify-between mb-4">
                <h1 className="text-2xl font-bold mb-6">CRM Dashboard</h1>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white text-sm px-2  rounded hover:bg-red-600"
                >
                    Logout
                </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Link
                    to="/customers"
                    className="p-6 bg-teal-500 text-white rounded shadow hover:bg-teal-600 transition"
                >
                    Customers
                </Link>
                <Link
                    to="/cases"
                    className="p-6 bg-blue-500 text-white rounded shadow hover:bg-blue-600 transition"
                >
                    Cases
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;
