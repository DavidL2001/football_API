const express = require("express");
const app = express();

app.use(express.json());

app.use("/teams", require("./routes/teams.routes"));
app.use("/players", require("./routes/players.routes"));
app.use("/stats", require("./routes/stats.routes"));

module.exports = app;
