import * as dotenv from 'dotenv';
dotenv.config();

export const MERCADO_PAGO_API = 'https://api.mercadopago.com/v1';
export const MERCADO_PAGO_HEADERS = {
    'Authorization': `Bearer ${process.env.MP_ACCESS_TOKEN}`,
    'Content-Type': 'application/json'
}
// Bind address for the Nest app. Use '0.0.0.0' to listen on all interfaces
// Change to '127.0.0.1' or a specific IP if you need to restrict access.
export const API = process.env.API_HOST || '0.0.0.0';