const router = require('express').Router();
const controller = require('../controllers/players.controller');

router.post('/', controller.createPlayer);
router.get('/', controller.getAllPlayers);
router.get('/:id', controller.getPlayerById);
router.put('/:id', controller.updatePlayer);
router.delete('/:id', controller.deletePlayer);


module.exports = router;
