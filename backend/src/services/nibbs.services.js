import axios from "axios";
import dotenv from 'dotenv';
dotenv.config();

const API = axios.create({
  baseURL: process.env.NIBSS_BASE_URL,
  headers: {
    "x-api-key": process.env.NIBSS_API_KEY,
    "Content-Type": "application/json",
  },
   withCredentials: true,
});

export const verifyBVN = async (bvn) => {
  const response = await API?.post(`/api/validateBvn`, { bvn });
  return response.data;
};

export const validateNin = async (nin) => {
  const response = await API?.post(`/api/validateNin`, { nin });
  return response.data;
};

export const nameEnquiry = async (account_number) => {
  const response = await API.get(`/account/name-enquiry/${account_number}`);
  console.log("NAME ENQUIRY RESPONSE:", response.data);
  return response.data;
};

export const interbankTransfer = async (payload) => {
  const response = await API.post("/transfer", payload); 
  console.log("INTERBANK TRANSFER RESPONSE:", response.data);
  return response?.data;
};

export default {
    interbankTransfer,
    nameEnquiry,
  verifyBVN,

}