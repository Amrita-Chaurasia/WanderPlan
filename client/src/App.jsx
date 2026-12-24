import Itinerary from "./pages/Itinerary";
import DestinationDetails from "./pages/DestinationDetails";
import Explore from "./pages/Explore";
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateTrip from "./pages/CreateTrip";
import EditTrip from "./pages/EditTrip";
import MyTrips from "./pages/MyTrips";
import PackingChecklist from "./components/PackingChecklist";
import BudgetBreakdown from "./components/BudgetBreakdown.jsx";

function App() {
  return (
    <BrowserRouter>
     <Navbar />
      <Routes>
        <Route path="/budget-breakdown" element={<BudgetBreakdown />} />
        <Route path="/packing-checklist" element={<PackingChecklist />} />
        <Route path="/itinerary" element={<Itinerary />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/explore" element={<Explore />} />
        <Route
  path="/edit-trip/:id"
  element={
    <ProtectedRoute>
      <EditTrip />
    </ProtectedRoute>
  }
/>
        <Route
  path="/destination/:name"
  element={<DestinationDetails />}
/>
        <Route
  path="/create-trip"
  element={
    <ProtectedRoute>
      <CreateTrip />
    </ProtectedRoute>
  }
/>
        <Route
  path="/my-trips"
  element={
    <ProtectedRoute>
      <MyTrips />
    </ProtectedRoute>
  }
/>

      </Routes>
       <Footer />
    </BrowserRouter>
  );
  
}

export default App;