const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let names = [];


app.post("/api/names", (req, res) => {
  const { name } = req.body;

  if (!name || typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Name must be a non-empty string",
    });
  }

  names.push(name.trim());

  res.status(201).json({
    success: true,
    message: "Name stored successfully",
  });
});


app.get("/api/names", (req, res) => {
  res.json({
    success: true,
    names,
  });
});

app.delete("/api/names/:name", (req, res) => {
  const nameToDelete = req.params.name;

  const index = names.findIndex(
    (n) => n.toLowerCase() === nameToDelete.toLowerCase()
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Name not found",
    });
  }

  names.splice(index, 1);

  res.json({
    success: true,
    message: "Name deleted successfully",
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
