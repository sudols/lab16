var con = require('mysql2').createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "lab16db"
});

con.connect(function(err) {
  if (err) throw err;
  con.query("CREATE TABLE employee (id INT PRIMARY KEY, name VARCHAR(255), address VARCHAR(255))");
  con.query("CREATE TABLE invoice (inv_id INT PRIMARY KEY, cust_id INT, item VARCHAR(255), cost INT)");
});
