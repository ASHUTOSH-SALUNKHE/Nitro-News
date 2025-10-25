import express from "express";
import sqlite3 from "sqlite3";
import {open} from "sqlite";

const Router = express.Router();

const dbPromise = open({
    filename : './database/users.db',
    driver : sqlite3.Database
}).then((db)=>{
    db.run(`PRAGMA foreign_keys = ON`);
    return db;
})

Router.get("/:userId",async(req , res)=>{
    try{
        const {userId} = req.params;
        const db = await dbPromise;

        if(!userId){
            return res.status(400).json({message : "Error while getting user id" });
        }

        const newsIds = await db.all(
            `SELECT uuid FROM news WHERE user_id = ?` ,
            [userId]
        )

        res.status(200).json({newsIds : newsIds , message : "Saved News IDs fetched successfully" } );
    }
    catch(err){
        console.error(err);
        res.status(500).json({message : "Internal server error" });
    }
})

export default Router;