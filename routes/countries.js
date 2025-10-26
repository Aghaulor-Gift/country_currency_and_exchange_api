const express = require('express');
const router = express.Router();
const controller = require('../controllers/countriesController');

router.post('/refresh', controller.refreshCountries);
router.get('/', controller.getCountries);
router.get('/:name', controller.getCountryByName);
router.delete('/:name', controller.deleteCountry);
router.get('/image', controller.getSummaryImage);

module.exports = router;
