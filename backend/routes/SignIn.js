import express from "express";
import sqlite3 from "sqlite3";
import {open } from "sqlite";
import bcrypt from "bcrypt";

const Router = express.Router();




const dbPromise = open({
  filename: "./database/users.db",
  driver: sqlite3.Database,
}).then((db)=>{
  db.run(`PRAGMA foreign_keys = ON`);
  return db;
})

Router.post("/", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const db = await dbPromise;
  const hashedPassword = await bcrypt.hash(password, 10);

  try{
  const user = await db.get(
    `SELECT * FROM users WHERE email = ? `,
    [email]
  );

  if (user) {
    return res.status(400).json({ message: "User already exists" });
  }
  }catch(err){
    return res.status(500).json({ message: "Unable to get data", error: err.message });
  }

  
  try{
    const newUser = await db.run(
      `INSERT INTO users (email,password) VALUES (?,?)`,
      [email, hashedPassword]
    );

    
      if(newUser){
        return res.status(201).json({ message: "User created successfully", user: newUser.lastID , newsUser: userSavedNews.lastID });
      }
  }
  catch(err){
    return res.status(500).json({ message: "Unable to create user", error: err.message });
  }
  

  

  
});

export default Router;