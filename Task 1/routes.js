const requestHandeller = (req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Node Task 1</title></head>");
    res.write(
      '<body><h1>User Name :</h1> <form method="POST" action="/create-user"><input type="text" name="username" placeholder="Enter username"/> <button type="submit">Submit</button></form></body>',
    );
    res.write("</html>");
    return res.end();
  }
  if (url === "/username") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Node Task 1</title></head>");
    res.write(
      "<body><ol><li>User 1</li> <li>User 2</li> <li>User 3</li> <li>User 4</li></ol></body>",
    );
    res.write("</html>");
    return res.end();
  }
  if (url === "/create-user" && method === "POST") {
    const body = [];
    req.on("data", (chunk) => {
      body.push(chunk);
      console.log(chunk);
    });
    req.on("end", () => {
      const parsedData = Buffer.concat(body).toString();
      const message = parsedData.split("=")[1];
      console.log(parsedData);
      
      res.write("<head><title>Node Task 1</title></head>");
      res.write(
        `<body><h1>${message}</h1></body>`
      );
      res.write("</html>");
      return res.end();
    });
  }
};

module.exports = requestHandeller;
