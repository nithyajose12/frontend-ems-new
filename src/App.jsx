import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./components/Navbar";
import { useEffect, useState } from "react";
import { fetchEmployees, createEmployee, fetchDepartments } from "./api";
import EmployeeTable from "./components/EmployeeTable";
import './App.css';
import EmployeeForm from "./components/EmployeeForm";
import { Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProtectedRoute from "./components/ProtectedRoute";
import EmployeesPage from "./pages/EmployeePage";
import DepartmentsPage from "./pages/DepartmentPage";
function App() {
  // create useState hooks for employee list, loading, and error states
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
const [departments, setDepartments] = useState([]);
  // load employees on mount
  useEffect(() => {
    loadEmployees();
    loadDepartments();
  }, []);
  const loadDepartments = async () => {
  try {
    const data = await fetchDepartments();
    setDepartments(Array.isArray(data) ? data : []);
  } catch (err) {
    console.error("Failed to fetch departments", err);
  }
};
  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError(null);
      const employeesData = await fetchEmployees();
      setEmployees(Array.isArray(employeesData) ? employeesData : []);
      console.log(employeesData)
    } 
    catch (err) {
      setError("Failed to fetch employees");
    } finally {
      setLoading(false);
    }
  };
  const handleCreateEmployee = async (payload) => {
  try {
    await createEmployee(payload);   // send to backend
    await loadEmployees();           // reload fresh data
  } catch (err) {
    console.error("Failed to create employee", err);
  }
};

 return (
  <>
    <Navbar />
    <div className="container my-5">
      <Routes>
         <Route path="/login" element={<LoginPage />} />
  <Route path="/signup" element={<SignupPage />} />
{/* Default route shows employees */}
   
<Route path="/" element={
  <ProtectedRoute>
    <EmployeesPage />
</ProtectedRoute>} />
{/* Departments route */}
<Route path="/departments" 
element={
 <ProtectedRoute>
  <DepartmentsPage  />
</ProtectedRoute>
}
/>
</Routes>
     
     
    
      {/* Status
      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      {/* Employee List */}
      {/* <EmployeeTable
        data={employees}
        onEdit={() => {}}
        onDelete={() => {}}
      /> */} 
    </div>
  </>
);

}

export default App;