const express = require("express");
const db = require("../database/connection");

const router = express.Router();


router.get("/", (req, res) => {

  db.all(
    `
      SELECT *
      FROM tarefas
      ORDER BY created_at DESC
    `,
    [],
    (err, rows) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.json(rows);

    }
  );

});


router.post("/", (req, res) => {

  const { titulo, descricao } = req.body;

  if (!titulo) {
    return res.status(400).json({
      error: "Título é obrigatório"
    });
  }

  db.run(
    `
      INSERT INTO tarefas (
        titulo,
        descricao
      )
      VALUES (?, ?)
    `,
    [titulo, descricao],
    function (err) {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.status(201).json({
        id: this.lastID,
        titulo,
        descricao
      });

    }
  );

});



router.put("/:id", (req, res) => {

  const { id } = req.params;
  const { status } = req.body;

  db.run(
    `
      UPDATE tarefas
      SET status = ?
      WHERE id = ?
    `,
    [status, id],
    function (err) {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.json({
        message: "Tarefa atualizada"
      });

    }
  );

});

module.exports = router;

router.delete("/:id", (req, res) => {

  const { id } = req.params;

  db.run(
    `
      DELETE FROM tarefas
      WHERE id = ?
    `,
    [id],
    function (err) {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.json({
        message: "Tarefa removida"
      });

    }
  );

});

module.exports = router;