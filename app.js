const express = require("express");
const app = express();
const routes = require("./routes/index");

const PORT = process.env.PORT ?? 3000;

app.get("/", (req, res) => {
    res.status(200).send("<h1>Hola mundo!</h1>");
})

app.use(routes);

app.listen(PORT, () => {
    console.log(`Corriendo en el puerto ${PORT}`);
});