import "dotenv/config";
import express from "express";
import cors from 'cors';
// import path from "node:path";
import db from "./config/connection.js"; 
import routes from "./routes/index.js";
 
const app = express();
const PORT = process.env.PORT || 3001;

const corsOptions = {
    origin: 'http://localhost:5173'
}

app.use(cors(corsOptions))
 
app.use(express.json());
 
app.use(routes);

db.once('open', () => {
  app.listen(PORT, () => console.log(`🌍 Now listening on localhost:${PORT}`));
});

