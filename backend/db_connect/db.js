//Reference
const Sequelize = require("sequelize");
// //=========================================================
const db_assy = new Sequelize("employee_info", "sa", "sa@admin", {
  host: "STANAT0A", // Local
  timezone: "utc+7",
  dialect: "mssql",

  logging: false,
  dialectOptions: {
    keepAlive: true, // Enables connection keep-alive
    connectTimeout: 600000, // 60 seconds
    options: {
      instanceName: "",
      encrypt: false,
      requestTimeout: 30000, // เพิ่ม timeout เป็น 30 วินาที
    },
  },
  pool: {
    max: 5,
    min: 0,
    acquire: 60000, // 60 seconds
    idle: 10000,
  },
});

(async () => {
  await db_assy.authenticate();
})();
module.exports = db_assy;
