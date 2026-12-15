import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT;

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("JWT_SECRET no está definida");
}

export const claveJwt: string = jwtSecret;
export const stripeSecrect=process.env.STRIPE_SECRET_KEY as string;
export const clienteUrl=process.env.CLIENT_URL||"http://localhost:3000";
export const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET as string;
export const databaseUrl = process.env.DATABASE_URL as string;