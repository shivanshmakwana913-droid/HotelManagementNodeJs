const express = require('express');
const router = express.Router();
const controller = require('../controllers/bookingController');

router.post('/', controller.createBooking);                
router.get('/', controller.getBookings);                   
router.get('/:id', controller.getBookingById);             
router.patch('/:id/status', controller.updateBookingStatus); 
router.delete('/:id', controller.cancelBooking);           

module.exports = router;