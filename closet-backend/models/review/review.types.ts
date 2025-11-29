import mongoose, { Types } from "mongoose";

type ReviewType = {
  title: string;
  description?: string; 
  rating: number;
  status: string;
  customer: Types.ObjectId;
  product: Types.ObjectId;
 
};

export default ReviewType;