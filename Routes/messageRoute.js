const express=require('express');
const router=express.Router();

const addMessageController=require('../controllers/MessageController');
router.post('/addMessage',addMessageController.addMessages);
router.get('/GetMessages/:userId',addMessageController.showMessage);
module.exports=router;