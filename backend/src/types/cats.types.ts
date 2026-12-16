import type { Document } from "mongoose";

export interface ICat extends Document {
  name: string;
  breed: string;
  description: string;
  kidsfriendly: boolean;
  apartmentFriendly: boolean;
  lifeSpan: number;
  energyLevel: string;
  image: string;

  createdAt?: Date;
  updatedAt?: Date;
}
