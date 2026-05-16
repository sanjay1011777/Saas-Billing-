import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
function Sidebar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const fetchUser = async () => {

  try {

    const res = await API.get("/me");

    setUser(res.data);

  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {
  fetchUser();
}, []);

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");
  };

  return (
    <div className="w-64 h-screen bg-black text-white p-6 flex flex-col justify-between">

      <div>

        <h1 className="text-2xl font-bold mb-10">
          SaaS Billing
        </h1>

        {user && (

  <div className="mb-8">

    <p className="text-gray-400 text-sm">
      Logged in as
    </p>

    <h2 className="font-bold">
      {user.company_name}
    </h2>

    <p className="text-sm text-gray-400">
      {user.email}
    </p>

  </div>
)}

        <div className="flex flex-col gap-4">

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/plans">
            Plans
          </Link>
          <Link to="/customers">
  Customers
</Link>

          <Link to="/usage">
            Usage
          </Link>

          <Link to="/invoices">
            Invoices
          </Link>

        </div>

      </div>

      <button
        onClick={logout}
        className="bg-red-500 p-3 rounded-lg"
      >
        Logout
      </button>

    </div>
  );
}

export default Sidebar;