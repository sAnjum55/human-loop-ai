import cors from "cors"
import express from "express"
import http from "http"

const app = express();
const server = http.createServer(app)

app.use(cors())
app.use(express.json())

server.listen(3000,()=>{console.log("Backend running on port: 3000")})