const express =require("express");
const db = require('../config/db')

const router =express.Router();

router.get('/students',async(req,res) => {
    try{
        const[rows]=await db.query("select * from students");
        if(rows.length===0){
            res.status(404).json({message:'students not found'});

        }
        res.status(200).json({message:'students retrieved successfully',rows});

    }catch(err){
        res.status(500).json({message:"internal server error",err});

    }

});
router.post('/c',async(req,res) =>{
    const { fname, lname, age, gender, admision_number} = req.body;
    try{
        const [insert] =await db.query('INSERT INTO students(fname,lname,age,gender,admision_number) values (?,?,?,?,?)',[ fname, lname, age, gender, admision_number]);
        res.status(201).json({message:'inserted successfully',insert})
    }catch{
          res.status(400).json({message:'bad request',err});
    }
});

module.exports =router;