const express = require("express");
const app = express();
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");
// const router = require("./api/api_test1");

app.use(bodyParser.json()); //ทำให้ API เห็น body ได้
app.use(
  bodyParser.urlencoded({
    extended: false,
  })
);

app.use(express.static(path.join(__dirname, "./files")));
app.use(cors());

const router = require("./api/api"); //เรียกไฟล์ api
app.use("/", router);
app.use("/user", require("./api/api"));
//================================================
app.listen(5000, () => {
  // run server
  console.log("DX_Backend is running...");
});
