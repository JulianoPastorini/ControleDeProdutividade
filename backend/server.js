require("./database/init");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Productivity Hub API"
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

const tarefasRoutes = require("./routes/tarefas.routes");

app.use("/tarefas", tarefasRoutes);