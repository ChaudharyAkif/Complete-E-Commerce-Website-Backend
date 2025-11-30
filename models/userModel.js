// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       require: true,
//       trim: true,
//     },
//     email: {
//       type: String,
//       require: true,
//       unique: true,
//     },
//     password: {
//       type: String,
//       require: true,
//     },
//     phone: {
//       type: String,
//       require: true,
//     },
//     address: {
//       type: String,
//       require: true,
//     },
//     role: {
//       type: Number,
//       default: 0,
//     },
//   },
//   { timestamps: true, versionKey: true }
// );
// const userModel = mongoose.model("users", userSchema);
// export default userMOdel;

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  phone: String,
  address: String,
  role: { type: Number, default: 0 },
});

export default mongoose.model("User", userSchema);
