const connectToMongo = require('./db');
const express = require('express');

// Connect to MongoDB before starting the server
connectToMongo();
var app = express();
//const app = express();
const port = 5000;

var cors = require('cors');


// Adds headers: Access-Control-Allow-Origin: *
app.use(cors());
// Tell Express to read JSON data from incoming requests
app.use(express.json());

// Available routes for the application
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

// Start the server and listen on the defined port
app.listen(port, () => {
  console.log(`iNotebook app listening on port ${port}`);
});