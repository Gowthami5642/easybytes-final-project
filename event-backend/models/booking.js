
import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./user.js";
import Event from "./event.js";

const Booking = sequelize.define("Booking", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  qty: { type: DataTypes.INTEGER, defaultValue: 1 },
  amount: { type: DataTypes.FLOAT, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: "pending" },
  paymentRef: { type: DataTypes.STRING },
}, { timestamps: true });

// Relations
Booking.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Booking, { foreignKey: "userId" });

Booking.belongsTo(Event, { foreignKey: "eventId" });
Event.hasMany(Booking, { foreignKey: "eventId" });

export default Booking;
