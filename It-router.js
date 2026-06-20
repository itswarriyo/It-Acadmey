let express = require("express");
const { enqueryInsert } = require("../Controller/It-enquery-Controller");


let enqueryroute = express.Router();

enqueryroute.post("/insert", enqueryInsert );

module.exports = enqueryroute;


