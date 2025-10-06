const { default: mongoose } = require("mongoose")
const moongoose = require("mongoose")

const userSchema = new moongoose.Schema({
    username:String,
    password:String,
    email:String
})

const userModel = mongoose.model("user",userSchema)

module.exports = userModel