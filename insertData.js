var con = require('mysql2').createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "lab16db"
});

con.connect();

require('fs').readFileSync('employee.csv', 'utf8').split('\n').slice(1).forEach(function(line) {
  if(line.trim()) {
    var p = line.split(',');
    con.query("INSERT INTO employee VALUES (" + p[0] + ", '" + p[1] + "', '" + p[2] + "')", function(err) {
      if(err && err.code != 'ER_DUP_ENTRY') throw err;
    });
  }
});

require('fs').readFileSync('invoice.csv', 'utf8').split('\n').slice(1).forEach(function(line) {
  if(line.trim()) {
    var p = line.split(',');
    con.query("INSERT INTO invoice VALUES (" + p[0] + ", " + p[1] + ", '" + p[2] + "', " + p[3] + ")", function(err) {
      if(err && err.code != 'ER_DUP_ENTRY') throw err;
    });
  }
});

console.log(true)
