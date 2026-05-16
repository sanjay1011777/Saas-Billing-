import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Plans from "./pages/Plans";
import Usage from "./pages/Usage";
import Invoices from "./pages/Invoices";
import Signup from "./pages/Signup";
import Customers from "./pages/Customers";
function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/plans"
          element={<Plans />}
        />

        <Route
          path="/usage"
          element={<Usage />}
        />

        <Route
  path="/signup"
  element={<Signup />}
/>

<Route
  path="/customers"
  element={<Customers />}
/>


        <Route
          path="/invoices"
          element={<Invoices />}
        />

      </Routes>

        
    </BrowserRouter>
  );
}

export default App;