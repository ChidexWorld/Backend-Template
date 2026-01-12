"use strict";
const bcrypt = require("bcrypt");

module.exports = {
  async up(queryInterface) {
    const password = await bcrypt.hash("123456", 10);

    await queryInterface.bulkInsert("Users", [
      {
        name: "Admin User",
        email: "admin@system.com",
        password,
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Dr John",
        email: "doctor@hospital.com",
        password,
        role: "doctor",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Jane Patient",
        email: "patient@gmail.com",
        password,
        role: "patient",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("Users", null, {});
  },
};
