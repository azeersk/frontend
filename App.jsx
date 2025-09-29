import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import TeamManagement from "./components/TeamManagement";
import TicketManagement from "./components/TicketManagement";
import TicketDetails from "./components/TicketDetails";
import Reports from "./components/Reports";
import Profile from "./components/Profile";
import TicketCreatePage from "./components/TicketCreatePage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navbar />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/teams" element={<TeamManagement />} />
      <Route path="/tickets" element={<TicketManagement />} />
      <Route path="/ticket/:id" element={<TicketDetails />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/ticketCreate" element={<TicketCreatePage/>}/>
    </Routes>
  );
}

export default App;
