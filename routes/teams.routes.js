const router = require('express').Router();
const controller = require('../controllers/teams.controller');

router.post('/', controller.createTeam);
router.get('/', controller.getAllTeams);
router.get('/:id', controller.getTeamById);
router.put('/:id', controller.updateTeam);
router.delete('/:id', controller.deleteTeam);
router.get('/:id/players', controller.getTeamWithPlayers);

module.exports = router;
