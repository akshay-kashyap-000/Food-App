const express  = require('express')
const foodController = require('../controllers/food.controller.js')
const authMiddleware = require('../middlewares/auth.middleware.js')
const router = express.Router()
const multer = require('multer') //! used read files (video, audio, ...) from frontend

const upload = multer({
    storage:multer.memoryStorage(),
})

//! POST /api/food/  [protected]
router.post('/', 
    authMiddleware.authFoodPartnerMiddleware, 
    upload.single("video"), //? video(name) must match with frontend file name
    foodController.createFood
);


//! GET /api/food/  [protected]
router.get('/',
    authMiddleware.authUserMiddleware,
    foodController.getFoodItems
)


module.exports  = router;