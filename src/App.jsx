import { List } from "./components/List.jsx";
import { Header } from "./components/List.jsx";
import Sidebar from "./components/Sidebar.jsx";
import { useState, useEffect } from "react";
import AddItem from "./components/AddItem.jsx";
import Modal from "./components/Modal.jsx";

const App = () => {
  const [selectedManufacture, setSelectedManufacture] = useState([]);
  const [filterOnOff, setFilterOnOff] = useState(false);
  const [figuresList, setFiguresList] = useState([]);
  const handleFilter = () => {
    setFilterOnOff((prev) => !prev);
  };
  const handleAddItem = async (newItem) => {
    try {
      const response = await fetch("http://localhost:3000/api/figures", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newItem),
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const createdFigure = await response.json();

      setFiguresList((prev) => [...prev, createdFigure]);
    } catch (error) {
      console.error("Failed to add figure:", error);
    }
  };
  const [selectedCard, setSelectedCard] = useState(null);
  const handleModalClose = () => {
    setSelectedCard(null);
  };
  async function getFigures() {
    try {
      const response = await fetch("http://localhost:3000/api/figures");
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      const figures = await response.json();
      setFiguresList(figures);
    } catch (error) {
      console.error("failed", error);
    }
  }
  useEffect(() => {
    getFigures();
  }, []);
  return (
    <>
      <Header filterToggle={handleFilter} />
      {selectedCard && <Modal figure={selectedCard} close={handleModalClose} />}

      <div
        className={`container ${filterOnOff ? "with-sidebar" : "wout-sidebar"}`}
      >
        <List
          figures={figuresList}
          selectedManufacture={selectedManufacture}
          onSelectedCard={setSelectedCard}
        />
        <div className="sidebar-container">
          <Sidebar
            selectedManufacture={selectedManufacture}
            setSelectedManufacture={setSelectedManufacture}
            figures={figuresList}
          />
        </div>
      </div>
      <AddItem onAddItem={handleAddItem} />
    </>
  );
};
export { App };
