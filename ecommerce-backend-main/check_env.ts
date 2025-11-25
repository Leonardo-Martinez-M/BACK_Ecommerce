import * as dotenv from 'dotenv';
dotenv.config();

const token = process.env.MP_ACCESS_TOKEN;
console.log('Loaded Token:', token ? token.substring(0, 10) + '...' + token.substring(token.length - 5) : 'UNDEFINED');
