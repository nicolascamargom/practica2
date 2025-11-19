import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import usuarioRouter from "./routes/usuarios.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// =======================
//  Conexión a MongoDB
// =======================
const MONGO_URI = process.env.MONGODB_URI;

if (!MONGO_URI) {
  console.error("❌ MONGODB_URI no definido en .env");
  process.exit(1);
}

try {
  await mongoose.connect(MONGO_URI);
  console.log("✅ Conectado a MongoDB Atlas");
} catch (err) {
  console.error("❌ Error al conectar a MongoDB:", err);
  process.exit(1);
}

// =======================
//  Rutas
// =======================
app.use("/api", usuarioRouter);

app.get("/", (req, res) => {
  res.json({ status: "OK", msg: "Servicio NoSQL activo" });
});

// =======================
//  Servidor
// =======================
const PORT = process.env.PORT || 8081;
app.listen(PORT, () =>
  console.log(`🚀 Servicio NoSQL corriendo en puerto ${PORT}`)
);
