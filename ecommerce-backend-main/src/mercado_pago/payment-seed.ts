// payment-seed.ts
// Run this script after the seed-admin to test Mercado Pago payment flow (Mexico).

import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const MP_API = 'https://api.mercadopago.com/v1';
const token = process.env.MP_ACCESS_TOKEN;
const publicKey = process.env.MP_PUBLIC_KEY;

if (!token) {
    console.error('MP_ACCESS_TOKEN not set in .env');
    process.exit(1);
}

const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
};

async function createCardToken() {
    const cardTokenBody = {
        card_number: '4509953566233704', // test Visa card
        expiration_year: '2026',
        expiration_month: 12,
        security_code: '123',
        cardholder: {
            identification: { type: 'DNI', number: '12345678' },
            name: 'Juan Perez',
        },
    };
    const url = `${MP_API}/card_tokens?public_key=${publicKey}`;
    const response = await axios.post(url, cardTokenBody, { headers });
    console.log('Card token created:', response.data.id);
    return response.data.id;
}

async function createPayment(cardTokenId: string) {
    // Minimal order object – you can adjust fields as needed.
    const order = {
        id_client: 1,
        id_address: 1,
        products: [{ id: 1, quantity: 1 }],
    };
    const paymentBody = {
        transaction_amount: 100.0,
        token: cardTokenId,
        installments: 1,
        issuer_id: '106', // Visa issuer for Mexico (example)
        payment_method_id: 'visa',
        payer: {
            email: 'adminDos@gmail.com',
            identification: { type: 'DNI', number: '12345678' },
        },
        order,
    };
    const url = `${MP_API}/payments`;
    const response = await axios.post(url, paymentBody, { headers });
    console.log('Payment response:', response.data);
}

(async () => {
    try {
        const cardTokenId = await createCardToken();
        await createPayment(cardTokenId);
    } catch (err) {
        console.error('Error during payment test:', err.response?.data || err.message);
    }
})();
