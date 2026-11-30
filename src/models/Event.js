const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Event = sequelize.define("Event", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  titre: { type: DataTypes.STRING(150), allowNull: false },
  description: { type: DataTypes.TEXT },
  lieu: { type: DataTypes.STRING(255), allowNull: false },
  photoCouverture: { type: DataTypes.STRING(500), allowNull: true },
  dateDebut: { type: DataTypes.DATE, allowNull: false },
  dateFin: { type: DataTypes.DATE, allowNull: false, validate: { isAfterStart(value) { if (this.dateDebut && value <= this.dateDebut) throw new Error("La date de fin doit être après la date de début."); } } },
  capacite: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 50, validate: { min: 1 } },
  statut: { type: DataTypes.ENUM("a_venir", "en_cours", "termine", "annule"), defaultValue: "a_venir" },
  publique: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  shoppingListActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  carpoolActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
}, { tableName: "events", timestamps: true });
module.exports = Event;
