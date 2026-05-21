const express = require("express");

const routes = require('./routes');

const app = express();

// Isso é um middleware
app.use(express.json());
app.use(routes);

app.listen(3000, () => console.log('Server is running on http://localhost:3000'));
