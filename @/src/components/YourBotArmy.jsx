import React from "react";
import BotCard from "./BotCard";

function YourBotArmy({ army, onDischarge }) {
  return (
    <div>
      <h2>Your Bot Army</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {army.map((bot) => (
          <BotCard key={bot.id} bot={bot} onClick={() => onDischarge(bot)} />
        ))}
      </div>
    </div>
  );
}

export default YourBotArmy;  