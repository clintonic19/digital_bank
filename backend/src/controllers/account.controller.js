import  pool  from '../database/db.js';
import {nameEnquiry} from '../services/nibbs.services.js'

//create account controller
export const createAccount = async (req, res) => {
    try {
        const { userId } = req.user;
        const { account_number } = req.body;

        const customer = await pool.query({
            text: `SELECT * FROM customers WHERE id=$1`, values: [userId],
        })

        if(!customer.rows[0].verified){
            return res.status(404).json({
                status: "false",
                message: "Customer is not verified"
            });
        };

        // Check if the customer already has an account
        const existingCustomer = await pool.query({
            text: `SELECT * FROM accounts WHERE customer_id=$1`, values: [userId],
        });

        if(existingCustomer.rows.length > 0){
            return res.status(400).json({
                status: "false",
                message: "Customer already has an account"
            });
        };

        const accountNumber = Math.floor(1000000000 + Math.random() * 9000000000); // Generate a random 10-digit account number
        const accountType = req.body.accountType || "savings"; // Default to "savings" if not provided
        //add balance field to the accounts table and set it to 0 by default
        const balance = 15000; // Set initial balance to 15000

        const newAccount = await pool.query({
            text: `INSERT INTO accounts (account_number, account_type, balance, customer_id) 
            VALUES ($1, $2, $3, $4) RETURNING *`,
            values: [accountNumber, accountType, balance, userId],
        });

    
        return res.status(201).json({
            status: "true",
            message: "Account created successfully",
            data: newAccount.rows[0]
        });
    } catch (error) {
        console.error("Error creating account:", error);
        return res.status(500).json({
            status: "false",
            message: "Error creating account"
        });
    }
};


//Get all account
export const getAccount = async(req, res) =>{
    try {
         const { userId } = req.user;
        //  const {account_number} = req.body

          // Fetch account details from the database based on userId
        if( !userId || !req.user ){
            return res.status(404).json({
                status: 404,
                message: "Account Not Found"
            });
        };

console.log("error:", req.user);

        const account = await pool.query({
            text: `SELECT * FROM accounts WHERE customer_id = $1`,
            values: [userId]
        });

        // const account =  await nameEnquiry(account_number);

        res.status(200).json({
            status: 200,
            message: "Account retrieved successfully",
            data: account.rows[0] // Assuming you want to return the first account found
        });

    } catch (error) {
         res.status(500).json({
            status: 500,
            message: "Internal Server Error",
            error: error.message,
            // error: req.user
        });
    }
}

export default {
    createAccount,
    getAccount
}