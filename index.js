const express = require('express');
const app = express();

app.get('/apple/callback', (req, res) => {
  console.log("🔐 Apple redirect callback hit!");
  console.log("Query params received:", req.query);

  // Apple sẽ trả về các thông tin:
  // - code (authorizationCode)
  // - id_token
  // - state

  // Trả trang HTML nhỏ để Flutter WebView bắt URL
  res.send(`
    <html>
      <body>
        <h3>Apple Sign-in completed.</h3>
        <script>
          // Gửi toàn bộ URL trả về lại cho Flutter
          window.location.href = "flutter://apple-signin?" + window.location.search.substring(1);
        </script>
      </body>
    </html>
  `);
});

app.listen(8080, () => {
  console.log("🔥 Apple redirect server listening on port 8080");
});
