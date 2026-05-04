import  pool  from '../database/db.js';
import { comparePassword, generateToken, hashPassword } from '../utils/password.encrypt.js';

//register user controller
export const registerUser = async (req, res) => {
    try {
        const {firstName, lastName, email, password}=req.body;

    //validate input
    if(!firstName || !lastName || !email || !password){
        return res.status(400).json({
            status: "false",
            message: "All fields are required",
        });
    };

    //check for existing user
    const existingUser = await pool.query(
       { text: `SELECT * FROM customers WHERE email=$1`, values: [email], });

       if(existingUser.rows.length > 0){
        return res.status(400).json({
            status: "false",
            message: "User already exists"
        });
       };

       //Hashed user password
       const securedPassword = await hashPassword(password);
       if(!securedPassword){
        return res.status(500).json({ 
            status: "false", 
            message: "Error hashing password"
        });
       };
        // Insert new user into the database
        const newUser = await pool.query({
            text:`INSERT INTO customers ( firstname, lastname, email, password) VALUES ($1, $2, $3, $4) RETURNING *`,
            values: [ firstName, lastName, email, securedPassword]
        });
        //  newUser.rows[0].password = undefined; // Remove password from response
         const { password: _, ...userData } = newUser.rows[0];

        // Send success response
        res.status(201).json({
            status: "true",
            message: "customer registered successfully",
            data: userData
        });

    } catch (error) {
        console.error("Error registering customer:", error);
        return res.status(500).json({ 
            status: "false", 
            message: "Error registering customer",
            error: error.message
        });
    };
};

//Login user controller
export const loginUser = async(req, res) =>{
    try {
         const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                status: "false",
                message: "Email and password are required"
            });
        }

        // Check if user exists
        const result = await pool.query({
            text: `SELECT * FROM customers WHERE email = $1`, 
            values: [email]
        });

        const user = result.rows[0]; // Get the first user from the result
        // If user does not exist
        if (!user) {
            return res.status(404).json({
                status: "false",
                message: "Invalid email and password"
            });
        }
        // Compare the provided password with the stored hashed password
        // Using the comparePassword function to check if the password matches
        const isPasswordMatch = await comparePassword(password, user?.password); // Compare the password with the hashed password
       
        if (!isPasswordMatch) {
            return res.status(401).json({
                status: "false",
                message: "Invalid email and password"
            });
        }

        const token = generateToken(user.id); // Generate JWT token for the user

        // Remove password from response
        user.password = undefined;

        // Send success response with user data and token
        res.status(200).json({
            status: "true",
            message: "User logged in successfully",
            data: {
                user: user,
                token: token
            }
        });
        
    } catch (error) {
        console.error("Error Logging user:", error);
        res.status(500).json({
            status: "false",
            message: `Internal server error, ${error.message}`
        });  
    }
}

//logout user controller
export const logoutUser = async (req, res) => {
    try {
        // Clear the JWT token from the client (e.g., by clearing cookies or instructing the client to remove the token)
        res.clearCookie('jwt'); // Clear the cookie named 'jwt' if you are using cookies to store the token
        // Send success response
        res.status(200).json({
            status: "true",
            message: "User logged out successfully"
        });
    } catch (error) {
        console.error("Error logging out user:", error);
        return res.status(500).json({
            status: "false",
            message: "Error logging out user"
        });
    }
};

export default {
    registerUser,
    loginUser,
    logoutUser
}