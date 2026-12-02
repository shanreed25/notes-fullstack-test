import "dotenv/config";
import express from "express";
import cors from 'cors';
// import path from "node:path";
import db from "./config/connection.js"; 
import routes from "./routes/index.js";
 
const app = express();
const PORT = process.env.PORT || 3001;

// const corsOptions = {
//     origin: process.env.ORIGIN
// }

let corsOptions = {
  origin: process.env.CLIENT_ORIGIN
}

app.use(cors(corsOptions))

// app.use(cors())
 
app.use(express.json());
 
app.use(routes);

db.once('open', () => {
  app.listen(PORT, () => console.log(`🌍 Now listening on localhost:${PORT}`));
});

