var con = require('mysql2').createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "lab16db"
});

con.connect();

require('http').createServer(function(req, res) {
  
  if (req.url == '/download') {
    con.query("SELECT e.id, e.name, e.address, i.inv_id, i.item, i.cost FROM employee e INNER JOIN invoice i ON e.id = i.cust_id", function(err, r3) {
      var csv = 'ID,Name,Address,Invoice ID,Item,Cost\n';
      r3.forEach(function(row) {
        csv += row.id + ',' + row.name + ',' + row.address + ',' + row.inv_id + ',' + row.item + ',' + row.cost + '\n';
      });
      res.writeHead(200, {'Content-Type': 'text/csv', 'Content-Disposition': 'attachment; filename=join.csv'});
      res.end(csv);
    });
    return;
  }
  
  var html = '<html><head><style>table {border-collapse: collapse; margin: 20px;} th, td {border: 1px solid black; padding: 8px;} button {margin: 20px; padding: 10px 20px; font-size: 16px;}</style></head><body>';
  
  con.query("SELECT * FROM employee", function(err, r1) {
    html += '<table><tr><th>ID</th><th>Name</th><th>Address</th></tr>';
    r1.forEach(function(row) {
      html += '<tr><td>' + row.id + '</td><td>' + row.name + '</td><td>' + row.address + '</td></tr>';
    });
    html += '</table>';
    
    con.query("SELECT * FROM invoice", function(err, r2) {
      html += '<table><tr><th>Invoice ID</th><th>Customer ID</th><th>Item</th><th>Cost</th></tr>';
      r2.forEach(function(row) {
        html += '<tr><td>' + row.inv_id + '</td><td>' + row.cust_id + '</td><td>' + row.item + '</td><td>' + row.cost + '</td></tr>';
      });
      html += '</table>';
      
      con.query("SELECT e.id, e.name, e.address, i.inv_id, i.item, i.cost FROM employee e INNER JOIN invoice i ON e.id = i.cust_id", function(err, r3) {
        html += '<table><tr><th>ID</th><th>Name</th><th>Address</th><th>Invoice ID</th><th>Item</th><th>Cost</th></tr>';
        r3.forEach(function(row) {
          html += '<tr><td>' + row.id + '</td><td>' + row.name + '</td><td>' + row.address + '</td><td>' + row.inv_id + '</td><td>' + row.item + '</td><td>' + row.cost + '</td></tr>';
        });
        html += '</table>';
        html += '<button onclick="window.location.href=\'/download\'">export</button>';
        html += '</body></html>';
        
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(html);
      });
    });
  });
}).listen(3000);

console.log("server on port 3000");
