import os from "os";
import fs from "fs";
import http from "http";
const users = [
  { id: 1, name: "Laiba", prof: "dev" },
  { id: 2, name: "Laiba", prof: "dev" },
  { id: 3, name: "Laiba", prof: "dev" },
];

// console.log(`CPU cores: ${os.cpus().length}`);

// fs.appendFileSync(N
//   "newFile.tst",
//   `log entery sync file ${new Date().toISOString()}\n`
// );
// fs.appendFile("asyncFile.tst", "Aync Log Entry\n", (err) => {
//   if (err) {
//     console.log("error", err);
//   } else {
//     console.log("File added");
//   }
// });
const server = http.createServer((req, res) => {
    const {url, method} = req;
if (url === "/users" && method === "GET") {
 res.statusCode = 200;
  res.setHeader("Content-Type", "application/json")
  return res.end(JSON.stringify(users));

}
 }

);
server.listen(8081, ()=> {
    console.log('Server is running on port' , 8081)
})
