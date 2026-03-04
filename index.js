const express = require("express");

const app = express()

app.get("/", (req, res) => {
    res.send("app desplegada con github actions")
})

app.listen(3000, () => {
    console.log(`server corriendo en http://localholst:${3000}`)
})
