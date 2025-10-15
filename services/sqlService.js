// services/sqlService.js
const mysql = require('mysql2/promise');
const config = require('../env/mysqlConfig');

class SqlService {
  constructor() {
    // Create pool once per instance
    this.pool = mysql.createPool({
      host: config.host,
      user: config.user,
      password: config.password,
      database: config.database,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
  }

  async query(sql, params) {
    try {
      const [rows] = await this.pool.execute(sql, params);
      return rows;
    } catch (err) {
      throw err;
    }
  }

  async closeConnection() {
    try {
      await this.pool.end();
    } catch (err) {
      // ignore
    }
  }
}

module.exports = SqlService;
