import dotenv from 'dotenv';
dotenv.config();
import  { Pool }  from 'pg';

const pool = new Pool({
    connectionString: process.env.DATABASE_URI, // Use DATABASE_URL for Heroku or other environments
    ssl: {
        rejectUnauthorized: true, // For development purposes, set to true in production
    }, 
})

// export a function to connect to the database
export const connectDB = async () => {
  try {
    await pool.connect();
    console.log("✅ Database connected successfully");
  } catch (err) {
    console.error(" ❌ Database connection error:", err.stack);
    process.exit(1);
  }
};
export default pool;

// import dotenv from "dotenv";
// import pkg from "pg";

// dotenv.config();

// const { Pool } = pkg;

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URI,
//   ssl: {
//     rejectUnauthorized: false, // required for Neon
//   },
// });

// // Test the database connection
// pool.connect()
// .then(() => {
//     console.log('✅ Database connected successfully');
// })
// .catch((err) => {
//     console.error('Database connection error:', err.stack);

//     if (!process.env.DATABASE_URI) {
//         console.error("⚠️ DATABASE_URI not loaded. Check your .env file and dotenv.config().");
//         }
//     console.log("ENV CHECK:", process.env.DATABASE_URI);
//     console.log("DATABASE_URI:", process.env.DATABASE_URI);
// });

// export default pool;