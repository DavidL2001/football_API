const db = require("../config/db");

exports.playersPerTeam = (req, res) => {
    db.query(
        'SELECT teams.name as team, COUNT(players.id) as player_count FROM teams LEFT JOIN players ON teams.id = players.team_id GROUP BY teams.id',
        (err, results) => {
            if (err) return res.status(500).json(err);
            res.json(results);
        }
    );
};

exports.playersPerPosition = (req, res) => {
    db.query(
        'SELECT position, COUNT(*) as total_players FROM players GROUP BY position',
        (err, results) => {
            if (err) return res.status(500).json(err);
            res.json(results);
        }
    );
};

exports.oldestTeam = (req, res) => {
    db.query(
        'SELECT name, country, founded_year FROM teams ORDER BY founded_year ASC LIMIT 1',
        (err, results) => {
            if (err) return res.status(500).json(err);
            res.json(results[0]);
        }
    );
};
