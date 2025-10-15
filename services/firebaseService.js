// services/firebaseService.js
var serviceAccount = require("../env/serviceAccountKey.json");
const admin = require('firebase-admin');

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}
const db = admin.firestore();

module.exports = db;
