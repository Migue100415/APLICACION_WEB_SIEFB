const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const swaggerUi =
require("swagger-ui-express");
const swaggerSpec =
require("./docs/swagger");

dotenv.config();

const conectarDB = require("./config/db");

conectarDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/personas", require("./routes/personas"));
app.use("/api/partidos", require("./routes/partidos"));
app.use("/api/entrenamientos", require("./routes/entrenamientos"));
app.use("/api/registros-contables", require("./routes/registrosContables"));
app.use("/api/jugador-partido", require("./routes/jugadorPartido"));
app.use("/api/jugador-entrenamiento", require("./routes/jugadorEntrenamiento"));


app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`Servidor ejecutándose en puerto ${PORT}`);

});