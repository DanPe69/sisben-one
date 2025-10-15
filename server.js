// server.js
const express = require('express');
const path = require('path');
const cors = require('cors');

const sqlRoutes = require('./routes/mysql/sqlRoutes');
//const firebaseRoutes = require('./routes/firebase/firebaseRoutes');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Mount routers
app.use('/sql', sqlRoutes);
//app.use('/nosql', firebaseRoutes);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
