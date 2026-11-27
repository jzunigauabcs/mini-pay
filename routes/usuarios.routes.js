const router = require("express").Router();

router.get("/", (req, res) => {
    res.status(200).send("Ruta usuarios");
})

module.exports = router;