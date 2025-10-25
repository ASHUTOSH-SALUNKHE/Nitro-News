import express from "express";
import sqlite3 from "sqlite3";
import {open } from "sqlite";
import bcrypt from "bcrypt";

const dbPromise = open({
    filename : './database/users.db',
    driver : sqlite3.Database
}).then((db)=>{
    db.run(`PRAGMA foreign_keys = ON`);
    return db;
})
const Router = express.Router();

Router.post("/", async(req, res) => {
    try{

    const {email , password} = req.body;
    const db = await dbPromise;

    if(!email || !password){
        return res.status(400).json({message : "All fields are required", success: false});
    }

    const user = await db.get(`SELECT * FROM users WHERE email = ?`, [email]);
    
    if(!user){
        return res
          .status(400)
          .json({ message: "Invalid credentials", success: false });
    }
    const ispasswordmatch = await bcrypt.compare(password , user.password);

    if(!ispasswordmatch){
        return res
          .status(400)
          .json({ message: "Invalid credentials", success: false});
    }

    return res.status(200).json({message : "login successfull" , success : true , user: {email :user.email , id: user.id}});
  
    }
    catch(err){
        return res.status(500).json({message : "Internal server error", error : err.message ,success: false});
    }
 
});

export default Router;