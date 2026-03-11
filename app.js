import express from "express";
import studentRoute from "./routes/student.route.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/service/students", studentRoute);

app.get("/", (req, res) => {
  res.send({
    message: "Dis is ma kingdom cum!",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});
