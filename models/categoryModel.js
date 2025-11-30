import mongoose from "mongoose";

const CetogoryScehme = new mongoose.Schema({
    name: { type: String, require:true, unique: true }
    , slug: {
        type: String,
        lowercase: true
    }
})


export default mongoose.model("Category",CetogoryScehme)