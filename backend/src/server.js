import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import sequelize from './config/db.js';
import authRouter from './routes/authRoutes.js';

const app = express()
app.use(cors())
app.use(express.json())
app.use("/api", authRouter)

const startServer = async () => {
    try {
        await sequelize.authenticate()
        await sequelize.sync()
        const port = process.env.Port || process.env.PORT || 3001;
        app.listen(port, () => {
            console.log(`Server running on port ${port}`)
        })
    } catch (err) {
        console.log(`unexpected error: ${err}`)
    }
}
startServer()