import express from "express"; // backend framework
import userRoute from "./route/userRoute.js"; // user route
import "dotenv/config";
const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// app.use(express.json()); // to accept raw json data.
app.use('/api/v1/user', userRoute);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});