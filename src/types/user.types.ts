import { Optional } from "sequelize";

export interface IUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  role: "user" | "admin" | "superadmin";
  profilePic?: string;
  kycStatus: "pending" | "approved" | "rejected";
  kycId?: number;       // foreign key to KYC table
  addressId?: number;   // foreign key to Address table
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IAddress {
  id: number;
  userId: number; // foreign key to User
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  isPrimary: boolean;   // one default address
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IKyc {
  id: number;
  userId: number;       // foreign key to User
  aadhaarId?: number;   // foreign key to Aadhaar table
  panId?: number;       // foreign key to PAN table
  gstId?: number;       // foreign key to GST table
  status: "pending" | "approved" | "rejected";
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IAadhar {
  id: number;
  kycId: number;        // foreign key to KYC
  aadhaarNumber: string;
  nameOnAadhaar: string;
  dob: Date;
  address: string;
  verified: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IPan {
  id: number;
  kycId: number;        // foreign key to KYC
  panNumber: string;
  nameOnPan: string;
  dob: Date;
  verified: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IGst {
  id: number;
  kycId: number;        // foreign key to KYC
  gstNumber: string;
  businessName: string;
  registeredAddress: string;
  verified: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}


export interface AadharAttributes {
  id: number;
  number: string;
  documentUrl: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AadharCreationAttributes extends Optional<AadharAttributes, "id"> {}


export interface PanAttributes {
  id: number;
  number: string;
  documentUrl: string;
}

export interface PanCreationAttributes extends Optional<PanAttributes, "id"> {}

export interface GstAttributes {
  id: number;
  number: string;
  documentUrl: string;
}

export interface GstCreationAttributes extends Optional<GstAttributes, "id"> {}