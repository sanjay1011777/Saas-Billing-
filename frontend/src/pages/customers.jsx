import { useEffect, useState } from "react";

import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Customers() {

  const [customers, setCustomers] =
    useState([]);

  const [plans, setPlans] =
    useState([]);

  const [formData, setFormData] =
    useState({
      name: "",
      email: ""
    });

  const [subscriptionData, setSubscriptionData] =
    useState({
      customer_id: "",
      plan_id: ""
    });

  const fetchCustomers = async () => {

    try {

      const res = await API.get(
        "/customers/"
      );

      setCustomers(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const fetchPlans = async () => {

    try {

      const res = await API.get(
        "/plans/"
      );

      setPlans(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const createCustomer = async () => {

    try {

      await API.post(
        "/customers/",
        formData
      );

      fetchCustomers();

      setFormData({
        name: "",
        email: ""
      });

    } catch (err) {
      console.log(err);
    }
  };

  const assignPlan = async () => {

    try {

      await API.post(
        "/subscriptions/",
        subscriptionData
      );

      alert(
        "Plan assigned successfully"
      );

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {

    fetchCustomers();
    fetchPlans();

  }, []);

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold mb-8">
          Customers
        </h1>

        <div className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-2xl font-bold mb-4">
            Add Customer
          </h2>

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="Customer Name"
              className="border p-3 rounded w-full"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value
                })
              }
            />

            <input
              type="email"
              placeholder="Customer Email"
              className="border p-3 rounded w-full"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value
                })
              }
            />

          </div>

          <button
            onClick={createCustomer}
            className="bg-black text-white px-6 py-3 rounded mt-4"
          >
            Add Customer
          </button>

        </div>

        <div className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-2xl font-bold mb-4">
            Assign Plan
          </h2>

          <div className="flex gap-4">

            <select
              className="border p-3 rounded w-full"
              onChange={(e) =>
                setSubscriptionData({
                  ...subscriptionData,
                  customer_id: e.target.value
                })
              }
            >

              <option>
                Select Customer
              </option>

              {customers.map((customer) => (

                <option
                  key={customer.id}
                  value={customer.id}
                >
                  {customer.name}
                </option>
              ))}

            </select>

            <select
              className="border p-3 rounded w-full"
              onChange={(e) =>
                setSubscriptionData({
                  ...subscriptionData,
                  plan_id: e.target.value
                })
              }
            >

              <option>
                Select Plan
              </option>

              {plans.map((plan) => (

                <option
                  key={plan.id}
                  value={plan.id}
                >
                  {plan.name}
                </option>
              ))}

            </select>

          </div>

          <button
            onClick={assignPlan}
            className="bg-black text-white px-6 py-3 rounded mt-4"
          >
            Assign Plan
          </button>

        </div>

        <table className="w-full bg-white rounded-xl shadow">

          <thead>

            <tr className="border-b">

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

            </tr>

          </thead>

          <tbody>

            {customers.map((customer) => (

              <tr
                key={customer.id}
                className="border-b"
              >

                <td className="p-4">
                  {customer.name}
                </td>

                <td className="p-4">
                  {customer.email}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Customers;