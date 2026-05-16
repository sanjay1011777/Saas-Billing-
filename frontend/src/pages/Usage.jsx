import { useEffect, useState } from "react";

import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Usage() {

  const [usage, setUsage] = useState([]);

  const [usageData, setUsageData] = useState({
    metric: "",
    count: ""
  });

  const fetchUsage = async () => {

    try {

      const res = await API.get("/usage/");

      setUsage(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const addUsage = async () => {

    try {

      await API.post("/usage/", usageData);

      fetchUsage();

      setUsageData({
        metric: "",
        count: ""
      });

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUsage();
  }, []);

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold mb-8">
          Usage Logs
        </h1>

        <div className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-2xl font-bold mb-4">
            Add Usage
          </h2>

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="Metric"
              className="border p-3 rounded w-full"
              value={usageData.metric}
              onChange={(e) =>
                setUsageData({
                  ...usageData,
                  metric: e.target.value
                })
              }
            />

            <input
              type="number"
              placeholder="Count"
              className="border p-3 rounded w-full"
              value={usageData.count}
              onChange={(e) =>
                setUsageData({
                  ...usageData,
                  count: e.target.value
                })
              }
            />

          </div>

          <button
            onClick={addUsage}
            className="bg-black text-white px-6 py-3 rounded mt-4"
          >
            Add Usage
          </button>

        </div>

        <table className="w-full bg-white rounded-xl shadow">

          <thead>

            <tr className="border-b">

              <th className="p-4 text-left">
                Metric
              </th>

              <th className="p-4 text-left">
                Count
              </th>

            </tr>

          </thead>

          <tbody>

            {usage.map((item) => (

              <tr
                key={item.id}
                className="border-b"
              >

                <td className="p-4">
                  {item.metric}
                </td>

                <td className="p-4">
                  {item.count}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Usage;