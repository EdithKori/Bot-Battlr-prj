# Bot Battlr

### Joy Kori

---

## Description

Bot Battlr is a web application that allows users to browse, enlist, and manage their bots.  
Each bot has unique attributes like health, damage, and armor.  

The app demonstrates data fetching, state management, and event handling in React while interacting with a mock backend built with JSON Server.

---

## Core Features

- View all bots in the Bot Collection  
- Enlist bots into your army by clicking on them (each bot can only be enlisted once)  
- Release bots from your army by clicking on them again  
- Permanently discharge (delete) bots from both the backend and the frontend  
- Sort bots by health, damage, or armor (optional advanced feature)  
- Filter bots by class (optional advanced feature)

---

## Project Structure

bot-battlr/
├── @latest/                # React frontend
│   ├── src/
│   │   ├── components/    # All React components
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── main.jsx
│   └── package.json
│
└── server/                # JSON backend
    ├── db.json
    └── ...

---

## Getting Started

### Step 1: Clone the repository

git clone <your-repository-link>
cd BOT-BATTLR-PRJ

### Step 2: Install dependencies

Navigate to the @latest folder and install dependencies:

cd @
npm install

### Step 3: Start the backend server

Open a second terminal in the server folder 

make sure you also cd into @latest and install json server:

sudo npm install -g json-server

Then run:

json-server --watch db.json

You should see:

JSON Server is running at http://localhost:8001

### Step 4: Start the frontend

Back in the first terminal in the @latest folder, run:

npm run dev

Your app will automatically open at:

http://localhost:5173

Click on the link to see the bots


## Objectives

This project demonstrates practical use of:

- React components and props  
- State management using useState and useEffect  
- Event handling and conditional rendering  
- Fetching data from an API  
- Performing CRUD operations (GET, DELETE)  
- Organizing and structuring React projects  


## Technologies Used

- React.js (Frontend UI)
- JSON Server (Mock Backend)
- JavaScript (ES6+)
- HTML5 & CSS3
- Node.js & npm


## Example Endpoints

GET /bots  
Returns a list of all available bots.

DELETE /bots/:id  
Deletes a bot permanently from the server.


## License


Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
