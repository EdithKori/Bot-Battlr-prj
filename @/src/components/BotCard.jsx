import React from "react";

function BotCard({ bot, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        width: "150px",
        textAlign: "center",
        cursor: "pointer",
      }}
    >
      <img
        src={bot.avatar_url}
        alt={bot.name}
        style={{ width: "100%", borderRadius: "6px" }}
      />
      <h3>{bot.name}</h3>
      <p>Class: {bot.bot_class}</p>
      <p>Health: {bot.health}</p>
      <p>Damage: {bot.damage}</p>
      <p>Armor: {bot.armor}</p>
    </div>
  );
}

export default BotCard;