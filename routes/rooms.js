const express = require('express');
const router = express.Router();
const controller = require('../controllers/roomController');

router.post('/', controller.createRoom);        
router.get('/', controller.getRooms);           
router.get('/:id', controller.getRoomById);     
router.put('/:id', controller.updateRoom);      
router.delete('/:id', controller.deleteRoom);   

module.exports = router;