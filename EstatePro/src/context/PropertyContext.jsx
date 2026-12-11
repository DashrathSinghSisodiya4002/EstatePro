import { createContext, useContext, useState } from "react";
import initialProperties from "../data/properties";

const PropertyContext = createContext();

export function PropertyProvider({ children }) {
  const [properties, setProperties] = useState(() => {
    const savedProperties = localStorage.getItem("estateProperties");

    return savedProperties
      ? JSON.parse(savedProperties)
      : initialProperties;
  });

  const addProperty = (property) => {
    setProperties((previous) => {
      const updatedProperties = [
        { ...property, id: Date.now() },
        ...previous,
      ];

      localStorage.setItem(
        "estateProperties",
        JSON.stringify(updatedProperties)
      );

      return updatedProperties;
    });
  };

  const deleteProperty = (id) => {
    setProperties((previous) => {
      const updatedProperties = previous.filter(
        (property) => property.id !== id
      );

      localStorage.setItem(
        "estateProperties",
        JSON.stringify(updatedProperties)
      );

      return updatedProperties;
    });
  };

  return (
    <PropertyContext.Provider
      value={{ properties, addProperty, deleteProperty }}
    >
      {children}
    </PropertyContext.Provider>
  );
}

export function useProperties() {
  return useContext(PropertyContext);
}