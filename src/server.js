import app from "./app.js";
import connectDB from "./config/mongodb/database,js";
import { BASE_URL_SERVER, PORT } from "./utils/env.js"; 

(async () => {
    await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${BASE_URL_SERVER}`);
  });
})();