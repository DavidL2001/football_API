const db = require("../config/db");

exports.createPlayer = (req, res) => {
    const {name, position, team_id} = req.body;

    db.query('INSERT INTO players (name, position, team_id) VALUES (?, ?, ?)',
    [name, position, team_id], (err, result) => {
        if (err) return res.status(500).json({error: err.message});
        res.status(201).json({id: result.insertId});
    });
};

exports.getAllPlayers = (req, res) => {
    db.query('SELECT * FROM players', (err, results) => {
        if (err) return res.status(500).json(err); res.json(results);
    } );
};

exports.getPlayerById = (req, res) => {
    db.query('SELECT * FROM players WHERE id = ?', [req.params.id], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results[0]);
    });
};

exports.updatePlayer = (req, res) => {

    db.query('UPDATE players SET  name = ?, position = ?, team_id = ? WHERE id = ?', [name, position, team_id, req.params.id], err => {
        if (err) return res.status(500).json(err);
        res.json({message: 'Player updated successfully'});
    });
};

exports.deletePlayer = (req, res) => {
    db.query(
        'DELETE FROM players WHERE id = ?',
        [req.params.id],
        err => {
            if (err) return res.status(500).json(err);
            res.json({ message: 'Player deleted successfully' });
        }
    );
};
