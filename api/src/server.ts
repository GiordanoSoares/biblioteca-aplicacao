import "dotenv/config";
import express from "express";
import cors from "cors";
import appRouter from "./router";

const app = express();

const port = Number(process.env.PORT ?? 3333);

app.use(cors());
app.use(express.json());

app.use("/", appRouter);

app.listen(port, () => {

  console.log(`Rodando em ${port}`);

})