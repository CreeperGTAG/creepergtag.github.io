const http = require('http');

const server = http.createServer(async (req, res) => {
  try {
       const clientIp = req.headers['cf-connecting-ip'] || req.socket.remoteAddress;

       if (req.method === 'GET' && req.url === '/api') {
         const response = {
           "discord-invite": "https://creepergtag.github.io/links/discord",
           "msg": `This is an api for my website used to fetch content`
         };

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(response));
        return;
      }

      console.log(`${clientIp} ${req.method} ${req.url}`);
      res.writeHead(500).end(JSON.stringify({ status: 500, message: "Something is going on, try coming back later" }));
    return;
  } catch (err) {
        console.error('Error processing request:', err.message);
        if (!res.headersSent) {
          res.writeHead(500, { 'Content-Type': 'application/json' }).end(JSON.stringify({ status: 500, error: err.message }));
        }
  }
});

const PORT = 8080;
server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}/`);
});
