import mongoose from "mongoose";
import dotenv from "dotenv";
import { conectarDB } from "./db.js";
import OnePiece from "./models/registro.js";
dotenv.config();
(async () => {
  try {
    console.log("🌍 Conectando a MongoDB Atlas para crear 'hunterxhunter'...");

    let base = process.env.MONGODB_URI;
    if (!base) throw new Error("❌ No se encontró MONGODB_URI en .env");

    // Agregar la base de datos /ONEPIECE si no está en la URI
    let uri = base;
    if (!uri.includes("/REGISTRO")) {
      if (uri.includes("?")) {
        uri = uri.replace("/?", "/REGISTRO?");
      } else if (uri.endsWith("/")) {
        uri = uri + "REGISTRO ";
      } else {
        uri = uri + "/REGISTRO";
      }
    }

    console.log("🔗 Conectando con:", uri.replace(/(mongodb\+srv:\/\/[^:]+:)[^@]+(@.+)/, "$1***$2"));

    await conectarDB(uri);

    await OnePiece.deleteMany({});
    console.log("🗑️ Base limpiada (REGISTRO)");

    const resultado = await OnePiece.insertMany(datos);
    console.log(`🌟 ${resultado.length} personajes insertados correctamente`);

    const total = await OnePiece.countDocuments();
    console.log("📊 Total de documentos en la colección:", total);
    console.log("✅ Nombres:", resultado.map(p => p.nombre).join(", "));

  } catch (error) {
    console.error("❌ Error en seed_registro:", error);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Conexión cerrada");
  }
})();
