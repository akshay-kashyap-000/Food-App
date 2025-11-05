const mongoose = require('mongoose')

const foodSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    video:{
        type:String, // store url of video which will be stored in cloud storage provider
        required:true,
    },
    description:{
        type:String,
    },
    foodPartner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "foodpartner"
    },
    likeCount:{
        type:Number,
        default:0
    }

})

const foodModel = mongoose.model("food",foodSchema)

module.exports = foodModel;