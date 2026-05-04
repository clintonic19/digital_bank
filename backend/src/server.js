import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import {connectDB } from './database/db.js'; // Import the database connection pool
import mainRoutes from './routes/main.route.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to the database
connectDB();

app.use(cors(
    {
        origin: 'http://localhost:5173', // Change this to your frontend URL in production
        methods: ['GET', 'POST', 'PUT', 'DELETE'], // Specify allowed methods
        credentials: true, // Allow credentials if needed
    }
)); // Allow all origins for development purposes

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', mainRoutes); // Importing API routes

// app.use("*", (req, res) =>{
//     res.status(404).json({ 
//         status: 404,
//         message: "Invalid Url Not Found"
//      });
// })

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});
