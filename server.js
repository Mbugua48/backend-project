const express = require("express");
const app = express();
const PORT = 3000;

console.log(`this is an extra line`);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});