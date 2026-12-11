import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";
import Favorites from "./pages/Favorites";
import AddProperty from "./pages/AddProperty";
import BookVisit from "./pages/BookVisit";
import Admin from "./pages/Admin";

import { FavoritesProvider } from "./context/FavoritesContext";
import { PropertyProvider } from "./context/PropertyContext";

function App() {
  return (
    <PropertyProvider>
      <FavoritesProvider>
        <BrowserRouter>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/properties" element={<Properties />} />

            <Route
              path="/property/:id"
              element={<PropertyDetails />}
            />

            <Route path="/favorites" element={<Favorites />} />

            <Route
              path="/add-property"
              element={<AddProperty />}
            />

            <Route
              path="/book-visit/:id"
              element={<BookVisit />}
            />

            <Route path="/admin" element={<Admin />} />
          </Routes>

        </BrowserRouter>
      </FavoritesProvider>
    </PropertyProvider>
  );
}

export default App;