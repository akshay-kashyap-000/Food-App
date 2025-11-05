const foodModel = require('../models/food.model');
const userModel = require('../models/user.model')
const storageService = require("../services/storage.service")
const {v4: uuid} = require('uuid')
const jwt = require('jsonwebtoken');
const likeModel = require('../models/likes.model');
const saveModel = require('../models/save.model');

async function createFood(req, res) {    
    const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid())

    const foodItem = await foodModel.create({
        name:req.body.name,
        description:req.body.description,
        video:fileUploadResult.url,
        foodPartner:req.foodPartner._id
    })
    
    
    res.status(201).json({
        message:"Food created successfully",
        food: foodItem
    })
}

async function getFoodItems(req, res) {
    const foodItems = await foodModel.find({})

    res.status(200).json({
        message:"Food item fetched successfully",
        foodItems
    })
}

async function likeFood(req,res){
    const {foodId} = req.body;
    const user = req.user;

    const isAlreadyLiked = await likeModel.findOne({
        user: user._id,
        food: foodId
    })
    if(isAlreadyLiked){
        await likeModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { likeCount: -1 }
        })

        return res.status(200).json({
            message:"Food unliked successfully"
        })
    }

    const like = await likeModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount: 1 }
    })

    return res.status(201).json({
        message:"Food liked Successfully",
        like
    })
}

async function saveFood(req,res){
    const {foodId} = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({
        user: user._id,
        food: foodId
    })

    if(isAlreadySaved){
        await saveModel.deleteOne({
            user: user._id,
            food: foodId
        })
        return res.status(200).json({
            message:"Food unsaved successfully"
        })
    }

    await saveModel.create({
        user: user._id,
        food: foodId
    })

    return res.status(201).json({
        message:"Food saved successfully"
    })
}

module.exports = {
    createFood,
    getFoodItems,
    likeFood,
    saveFood
}