import 'dotenv/config'; // Load environment variables first

import app from "./app.js";

// Ensure PORT is read AFTER dotenv is loaded
const PORT = process.env.PORT || 5000;

// Server startup
app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});