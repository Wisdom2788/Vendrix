import express from "express";
import path from "path";
import { clerkMiddleware } from '@clerk/express'
import { ENV } from "./config/env.js";
import { databaseConnection } from "./config/db.js";

 const app = express();

 const __dirname = path.resolve() 

 app.use(clerkMiddleware()); // This middleware adds an auth object to under req 
 // so one can say => req.auth under this call

 app.get("/api/health", (req, res) => {
    res.status(200).json({message: "Success"});
 });

//  This will make the project ready for deploy ment
if (ENV.NODE_ENV === "production") {
   app.use(express.static(path.join(__dirname, "../admin/dist")))

   app.get("/{*any}", (req,res) => {
      res.sendFile(path.join(__dirname, "../admin", "dist", "index.html"));
   });
}

const startServer = async () => {
  await databaseConnection();
  app.listen(ENV.PORT, () => {
   console.log("This server is Up and Running...");
  });
};

startServer();