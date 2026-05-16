import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import API from "../services/api";

function Signup() {

  const navigate = useNavigate();

  const [companyName, setCompanyName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const signup = async () => {

    try {

      const res = await API.post(
        "/signup",
        {
          company_name: companyName,
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        res.data.access_token
      );

      navigate("/dashboard");

    } catch (err) {

      console.log(err);

      alert("Signup failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow w-96">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Company Name"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) =>
            setCompanyName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={signup}
          className="bg-black text-white w-full p-3 rounded"
        >
          Sign Up
        </button>

        <p className="mt-4 text-center">

          Already have an account?

          <Link
            to="/"
            className="text-blue-500 ml-2"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Signup;