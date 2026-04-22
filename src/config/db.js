const mysql =require("mysql2");

const connection =mysql.createPool({
    host:"localhost",
    user:"root",
    database:"school_management_system",
    password:"",
    port:3306,
    connectionlimit:10,
    waitforconnections:true
})
module.exports =connection.promise();
    
