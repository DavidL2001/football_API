const db = require('../config/db');

exports.createTeam = (req, res) => {
    const {name, country, founded_year} = req.body;
    db.query('INSERT INTO teams (name, country, founded_year) VALUES (?, ?, ?)',
    [name, country, founded_year], (err, result) => {
        if (err) return res.status(500).json({error: err.message});
        res.status(201).json({id: result.insertId});
    });
};
exports.getAllTeams = (req, res) => {
    db.query('SELECT * FROM teams', (err, results) => {
        if (err) return res.status(500).json({error: err.message});
        res.json(results);
    });
};
exports.getTeamById = (req, res) => {
    db.query('SELECT * FROM teams WHERE id = ?', [req.params.id], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results[0]);

    });
};
exports.updateTeam = (req, res) => {
    db.query('UPDATE teams SET name = ?, country = ?, founded_year = ? WHERE id = ?',
    [req.body.name, req.body.country, req.body.founded_year, req.params.id],
    (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Team updated successfully' });
    })
};

exports.deleteTeam = (req, res) => {
    db.query(
        'DELETE FROM teams WHERE id = ?',
        [req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: 'Team deleted successfully' });
        }
    )
};

exports.getTeamWithPlayers = (req, res) => {
    db.query(`SELECT teams.name AS team_name, players.id AS player_id, players.name AS player_name, players.position
        FROM teams JOIN players ON teams.id = players.team_id
        WHERE teams.id = ?`, [req.params.id], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};
