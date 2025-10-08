const mysql = require("mysql")


const con = mysql.createPool({
    connectionLimit: 10,
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});



exports.view = (req, res) => {

    con.getConnection((err, connection) => {
        if (err) throw err
        connection.query("select * from users", (err, rows) => {
            connection.release();
            if (!err) {

                res.render("home", { rows })
            }
            else {
                console.log("error in listing data" + err)
            }
        })
    });


};

exports.adduser = (req, res) => {
    res.render("adduser");

}

exports.create = (req, res) => {
  console.log(req.body);
  const { employee_name, employee_id, department, designation, project, type, status } = req.body;
}

exports.save = (req, res) => {
  con.getConnection((err, connection) => {
    if (err) throw err;

    const { employee_name, employee_id, department, designation, project, type, status } = req.body;

    connection.query(
      "INSERT INTO users (employee_name, employee_id, department, designation, project, type, status, profile_image) VALUES (?,?,?,?,?,?,?,?)",
      [employee_name, employee_id, department, designation, project, type, status, null],
      (err, result) => {
        if (!err) {
          connection.query("SELECT * FROM users", (err, rows) => {
            connection.release();
            if (!err) {
              res.render("home", { rows });
            } else {
              console.log("Error fetching users:", err);
            }
          });
        } else {
          console.log("Error inserting user:", err);
          connection.release();
        }
      }
    );
  });
};

exports.edituser = (req, res) => {
  con.getConnection((err, connection) => {
    if (err) throw err;

    let id = req.params.id; 
    connection.query("SELECT * FROM users WHERE ID = ?", [id], (err, rows) => { 
      connection.release();
      if (!err) {
        res.render("edituser", { rows });
      } else {
        console.log("Error fetching user data:", err);
      }
    });
  });
};



exports.update = (req, res) => {
  con.getConnection((err, connection) => {
    if (err) throw err;

    const { employee_name, employee_id, department, designation, project, type, status } = req.body;
    const id = req.params.id;

    // Update the user
    connection.query(
      "UPDATE users SET employee_name=?, employee_id=?, department=?, designation=?, project=?, type=?, status=? WHERE ID=?",
      [employee_name, employee_id, department, designation, project, type, status, id],
      (err, result) => {
        connection.release(); 
        if (!err) {
          
          res.redirect("/");
        } else {
          console.log("Error updating user:", err);
          res.send("Error updating user"); 
        }
      }
    );
  });
};



exports.delete=(req,res)=>{
 con.getConnection((err,connection)=> {
    if(err) throw err
    //get id from url
    let id=req.params.id;
    connection.query("delete from users where id=?",[id],
        (err,rows)=>{
            connection.release();
            if(!err) {
                res.redirect("/")
            }else{
                console.log(err)
            }

    })
 })
};

