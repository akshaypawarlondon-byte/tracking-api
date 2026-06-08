const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/track", async (req, res) => {
  try {
    const docno = req.query.docno;

    const response = await fetch(
      `http://crm.markerp.in/Frm_DocTrackWeb.aspx?docno=${docno}`
    );

    const html = await response.text();

    res.send(html);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.listen(3000, () => {
  console.log("Server running");
});