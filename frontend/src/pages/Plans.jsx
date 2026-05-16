import { useEffect, useState } from "react";

import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Plans() {

  const [plans, setPlans] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    api_limit: "",
    storage_limit: ""
  });

  const fetchPlans = async () => {

    try {

      const res = await API.get("/plans/");

      setPlans(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const createPlan = async () => {

    try {

      await API.post("/plans/", formData);

      fetchPlans();

      setFormData({
        name: "",
        price: "",
        api_limit: "",
        storage_limit: ""
      });

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold mb-8">
          Plans
        </h1>

        <div className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-2xl font-bold mb-4">
            Create Plan
          </h2>

          <div className="grid grid-cols-4 gap-4">

            <input
              type="text"
              placeholder="Plan Name"
              className="border p-3 rounded"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value
                })
              }
            />

            <input
              type="number"
              placeholder="Price"
              className="border p-3 rounded"
              value={formData.price}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  price: e.target.value
                })
              }
            />

            <input
              type="number"
              placeholder="API Limit"
              className="border p-3 rounded"
              value={formData.api_limit}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  api_limit: e.target.value
                })
              }
            />

            <input
              type="number"
              placeholder="Storage Limit"
              className="border p-3 rounded"
              value={formData.storage_limit}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  storage_limit: e.target.value
                })
              }
            />

          </div>

          <button
            onClick={createPlan}
            className="bg-black text-white px-6 py-3 rounded mt-4"
          >
            Create Plan
          </button>

        </div>

        <div className="grid grid-cols-3 gap-6">

          {plans.map((plan) => (

            <div
              key={plan.id}
              className="bg-white p-6 rounded-xl shadow"
            >

              <h2 className="text-2xl font-bold">
                {plan.name}
              </h2>

              <p className="text-3xl mt-4">
                ₹{plan.price}
              </p>

              <p className="mt-2">
                API Limit: {plan.api_limit}
              </p>

              <p className="mt-2">
                Storage: {plan.storage_limit} GB
              </p>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Plans;