import { verifyBVN } from "../services/nibbs.services.js";
import pool from "../database/db.js";

export const verifyCustomer = async (req, res) => {
  try {
    const { bvn } = req.body;
  const { userId } = req.user;

  if (!bvn || bvn.length !== 11) {
  return res.status(400).json({
    message: "Invalid BVN. Must be 11 digits"
  });
};

  const result = await verifyBVN(bvn);

  if (!result || !result.success) {
    return res.status(400).json({ 
        status: "false",
        message: "Verification failed"
     });
  }

  if (result?.verified) {
  return res.status(400).json({
    status: true,
    message: "Customer already verified",
  });
}

  await pool.query(
    "UPDATE customers SET bvn=$1, verified=true WHERE id=$2",
    [bvn, userId]
  );

  res.status(200).json({ 
    status: "true",
    message: "Verified successfully", 
    data: result.data
});

  } catch (error) {
    res.status(500).json({
        status: "false",
        message: "Error verifying customer",
        error: error.message
    });
  }
};

export default verifyCustomer;