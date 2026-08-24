import dns from "node:dns"; 
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import mongoose from "mongoose";
import { mongodbConfig } from "./config";

(async () => {
  try {
    await mongoose.connect(mongodbConfig.url as string, {
      dbName: mongodbConfig.name,
      autoCreate: true,
      autoIndex: true,
    });
    console.log("***** Mongodb server connected succesfully ****");
  } catch (exception) {
    console.error(exception);
    console.log("*****Error Connecting mongodb*****");
    process.exit(1);
  }
})();
