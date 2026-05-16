import { useEffect, useState } from "react";

import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Invoices() {

  const [invoices, setInvoices] = useState([]);

  const fetchInvoices = async () => {

    try {

      const res = await API.get(
        "/billing/invoices"
      );

      setInvoices(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const generateInvoice = async () => {

    try {

      await API.post(
        "/billing/generate-invoice"
      );

      fetchInvoices();

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold mb-8">
          Invoices
        </h1>

        <button
          onClick={generateInvoice}
          className="bg-black text-white px-6 py-3 rounded mb-6"
        >
          Generate Invoice
        </button>

        <table className="w-full bg-white rounded-xl shadow">

          <thead>

            <tr className="border-b">

              <th className="p-4 text-left">
                Amount
              </th>

              <th className="p-4 text-left">
                Usage Charge
              </th>

              <th className="p-4 text-left">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {invoices.map((invoice) => (

              <tr
                key={invoice.id}
                className="border-b"
              >

                <td className="p-4">
                  ₹{invoice.amount}
                </td>

                <td className="p-4">
                  ₹{invoice.usage_charge}
                </td>

                <td className="p-4">
                  {invoice.status}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Invoices;