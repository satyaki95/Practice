const path = require("path");

// console.log(path.basename(__filename));
// console.log(path);

const fs = require("fs");

// ! create file
// fs.writeFileSync("read.txt", "hello world");

// ! update file
// fs.appendFile("read.txt", "\nThis is an appended text.", (err) => {
//   if (err) throw err;
//   console.log("File updated successfully");
// });

// ! read file
// fs.readFile("read.txt", "utf8", (err, data) => {
//   if (err) throw err;
//   console.log("Content of the file:", data);
// });

// ! delete file
// fs.unlink("read.txt", (err) => {
//   if (err) throw err;
//   console.log("File deleted successfully");
// });

// *Server
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello, this is a simple HTTP server!");
});

const port = 3005;
server.listen(port, () => {
  console.log(`server is running port ${port}`);
});
