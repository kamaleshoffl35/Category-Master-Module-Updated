const { text } = require("body-parser")
const mongoose = require("mongoose")
const categorySchema = new mongoose.Schema(
    {
        parental_id:{type:String},
        name:{type: String, required: true},
        subcategory: { type: String, default: "" },
        code:{type: String,required:true},
        brand:{type:String,required:true},
        status: { type: Boolean, enum: ["active", "inactive"], default: "active" },
    },
    {timestamps: true}
)
module.exports = mongoose.model("Category", categorySchema)