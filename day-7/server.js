/*
- server ko start krna.
- database se connect krna.
Ritesh
HCExuuMCwSbDeOcn
*/
require("dotenv").config()
const mongoose = require("mongoose");
const app = require("./src/app");
const connectToDb = require("./src/config/database");

connectToDb()

app.listen(3000, () => {
  console.log("server is running on PORT 3000");
});
