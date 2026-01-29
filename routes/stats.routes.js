const router = require('express').Router()
const controller = require('../controllers/stats.controller')

router.get('/players-per-team', controller.playersPerTeam)

router.get('/players-per-position', controller.playersPerPosition)

router.get('/oldest-team', controller.oldestTeam)

module.exports = router
