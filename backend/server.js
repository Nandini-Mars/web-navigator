const express = require("express");
const cors = require("cors");
const uploadRoute = require("./uploadRoute");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

app.use("/api", uploadRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
