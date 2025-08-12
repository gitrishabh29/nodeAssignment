const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());


const router = require('./routes/blogRoutes')
app.use("/blogs", router);

const Port = 4000
app.listen(Port, () => {
  console.log(`Server is running on http://localhost:${Port}`);
});
