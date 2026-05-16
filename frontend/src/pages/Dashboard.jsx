import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import API from "../services/api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {

  const [stats, setStats] = useState({
    revenue: 0,
    invoices: 0,
    usage: 0,
    subscriptions: 0
  });

  const data = [
    { month: "Jan", revenue: 4000 },
    { month: "Feb", revenue: 7000 },
    { month: "Mar", revenue: 12000 },
  ];

  const fetchAnalytics = async () => {

    try {

      const res = await API.get(
        "/analytics/dashboard"
      );

      setStats(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {

    fetchAnalytics();

    const interval = setInterval(() => {
      fetchAnalytics();
    }, 5000);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold mb-8">
          Dashboard
        </h1>

        <div className="grid grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-gray-500">
              Revenue
            </h2>

            <p className="text-3xl font-bold mt-2">
              ₹{stats.revenue}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-gray-500">
              Invoices
            </h2>

            <p className="text-3xl font-bold mt-2">
              {stats.invoices}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-gray-500">
              Usage Logs
            </h2>

            <p className="text-3xl font-bold mt-2">
              {stats.usage}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-gray-500">
              Subscriptions
            </h2>

            <p className="text-3xl font-bold mt-2">
              {stats.subscriptions}
            </p>
          </div>

        </div>

        <div className="bg-white p-6 rounded-xl shadow mt-8">

          <h2 className="text-2xl font-bold mb-6">
            Revenue Analytics
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <LineChart data={data}>

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="revenue"
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;