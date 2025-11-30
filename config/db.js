// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect(process.env.MONGO_URL);
//     console.log("MONGO IS CONNECTED",conn.connection.host)
//   } catch (e) {
//     console.log(`ERROR in mongooDB cONNextion ${e}`);
//   }
// };

// export default connectDB

import mongoose from "mongoose";
export default () =>
  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => console.log("MONGO IS CONNECTED"))
    .catch((e) => console.log(`ERROR in mongooDB cONNextion ${e}`));
