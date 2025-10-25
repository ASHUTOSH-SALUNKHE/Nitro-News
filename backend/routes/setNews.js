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

Router.put("/:userId",async(req, res)=>{
    try{
        const {userId} = req.params;
        const {uuid , title, description, image_url, url, categories } = req.body;

        if(!userId){
            return res.status(400).json({message : "Error while getting user id" });
        }
        if(!uuid || !title || !description || !image_url || !url || !categories){
            return res.status(400).json({message : "All fields are required" });
        }
        
        const db = await dbPromise;

        const checkNews = await db.get(
            `SELECT * FROM news WHERE uuid = ? AND user_id = ?`,
            [uuid , userId]
        )
        if(checkNews){
            await db.run(
                `DELETE FROM news WHERE uuid = ? AND user_id = ?`,
                [uuid , userId]
            )
            return res.status(200).json({message : "News Removed Successfully" });
        }


        const news = await db.run(
          `INSERT INTO news (uuid,title,description,image_url,url,categories , user_id) VALUES (? , ? , ? , ? ,? ,?,?)`,
          [
            uuid,
            title,
            description,
            image_url,
            url,
            JSON.stringify(categories),
            userId,
          ]
        );

        return res.status(201).json({message : "News added successfully" , news: news  } );
        

    }
    catch(err){
        console.error(err);
        return res.status(500).json({message : "Internal server error", error: err.message})
    }
})

export default Router;