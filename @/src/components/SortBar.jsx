import React from "react";

function SortBar({ onSortChange, onFilterChange }) {
  const botClasses = ["Support", "Medic", "Assault", "Defender", "Captain", "Witch"];

  return (
    <div
      style={{
        display: "flex",
        gap: 20,
        marginBottom: 20,
        alignItems: "center",
      }}
    >
      <div>
        <label>Sort by: </label>
        <select onChange={(e) => onSortChange(e.target.value)}>
          <option value="">None</option>
          <option value="health">Health</option>
          <option value="damage">Damage</option>
          <option value="armor">Armor</option>
        </select>
      </div>

      <div>
        <label>Filter by class: </label>
        <select onChange={(e) => onFilterChange(e.target.value)}>
          <option value="">All</option>
          {botClasses.map((cls) => (
            <option key={cls} value={cls}>
              {cls}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default SortBar;