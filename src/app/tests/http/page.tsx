import React from "react";
import http from "node:http";
import fs from "node:fs";

const routes = {
  GET: {
    "/": (req, res) => {
      const html = fs.createReadStream(
        process.cwd() + "/src/static-pages/home.html",
        "utf-8"
      );
      res.writeHead(200, { "Content-Type": "plain/html" });
      html.on("data", (chunk) => {
        res.write(chunk);
      });
      return res.end();
    },
  },
};

const server = http.createServer((req, res) => {
  const reqMethod = req.method;
  const url = req.url;
  routes[reqMethod][url](req, res);
  if (reqMethod != "GET") {
    res.end("404");
  }
});

server.listen(8000, () => console.log(`server is running on port 8000`));

const HttpServerPage = async () => {
  return (
    <React.Fragment>
      <main></main>
    </React.Fragment>
  );
};

export default HttpServerPage;
