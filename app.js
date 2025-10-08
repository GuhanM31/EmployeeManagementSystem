const express = require("express");
const exphbs = require("express-handlebars");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

// Body parser
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Static files
app.use(express.static("public"));

// Handlebars helpers
const hbs = exphbs.create({
  extname: ".hbs",
  helpers: {
    eq: (a, b) => a === b, 
  },
});

// Template engine
app.engine("hbs", hbs.engine);
app.set("view engine", "hbs");

// Routes
const routes = require("./server/routes/employee");
app.use("/", routes);

// Start server
app.listen(port, () => {
  console.log("Listening Port :" + port);
});
