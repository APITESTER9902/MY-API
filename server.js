const express = require("express");

const app = express();
const PORT = 3000;

// sample API route
app.get("/api/users", (req, res) => {
  const users = [
    { id: 1, name: "Farhan" },
    { id: 2, name: "Ali" }
  ];

  res.json(users);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});