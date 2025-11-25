// seed-admin.ts
// This seed creates the minimal data required to test Mercado Pago payments (Mexico).

import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Rol } from '../roles/rol.entity';
import { User } from '../users/user.entity';
import { Category } from '../categories/category.entity';
import { Product } from '../products/product.entity';
import { Address } from '../address/address.entity';
import { Order } from '../orders/order.entity';
import { OrderHasProducts } from '../order_has_products/order_has_products.entity';
import { hash } from 'bcrypt';
import * as dotenv from 'dotenv';

dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'Programador27',
  database: process.env.DB_NAME || 'gledj',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
});

async function run() {
  console.log('Inicializando conexión a DB...');
  await AppDataSource.initialize();
  console.log('Conectado.');

  // ---------- Roles ----------
  const rolRepo = AppDataSource.getRepository(Rol);
  const rolesToCreate = [
    { id: 1, name: 'SUPERADMIN', image: 'superAdmin.png', route: '/superAdmin' },
    { id: 2, name: 'ADMIN', image: 'admin.png', route: '/admin' },
    { id: 3, name: 'CLIENT', image: 'client.png', route: '/client' },
  ];
  for (const r of rolesToCreate) {
    const existing = await rolRepo.findOneBy({ id: r.id });
    if (!existing) {
      await rolRepo.insert(r);
      console.log(`Rol ${r.id} creado`);
    } else {
      console.log(`Rol ${r.id} ya existe`);
    }
  }

  // ---------- Admin User ----------
  const userRepo = AppDataSource.getRepository(User);
  const adminEmail = 'adminDos@gmail.com';
  const existingAdmin = await userRepo.findOne({ where: { email: adminEmail } });
  if (existingAdmin) {
    console.log('Usuario admin ya existe:', existingAdmin.email);
  } else {
    const plainPassword = 'Admin1234!';
    const hashed = await hash(plainPassword, 10);
    const insertResult = await userRepo
      .createQueryBuilder()
      .insert()
      .into(User)
      .values({
        name: 'ADMIN',
        lastname: 'User',
        email: adminEmail,
        phone: '0000000011',
        password: hashed,
        image: null,
        notification_token: null,
      })
      .execute();
    const adminId = insertResult.identifiers[0].id;
    console.log('Usuario admin creado con id', adminId);

    // Assign all roles to admin
    for (const r of rolesToCreate) {
      await AppDataSource.createQueryBuilder()
        .insert()
        .into('user_has_roles')
        .values({ id_user: adminId, id_rol: r.id })
        .execute();
      console.log(`Asignado rol ${r.id} al usuario ${adminId}`);
    }

    // ---------- Category ----------
    const categoryRepo = AppDataSource.getRepository(Category);
    const category = await categoryRepo.save({ name: 'Electrónicos', description: 'Productos electrónicos', image: 'electronics.png' });
    console.log('Categoría creada con id', category.id);

    // ---------- Product ----------
    const productRepo = AppDataSource.getRepository(Product);
    const product = await productRepo.save({
      name: 'Smartphone Test',
      description: 'Smartphone de prueba para pagos',
      price: 1500,
      id_category: category.id,
    });
    console.log('Producto creado con id', product.id);

    // ---------- Address ----------
    const addressRepo = AppDataSource.getRepository(Address);
    const address = await addressRepo.save({
      address: 'Calle Falsa 123',
      neighborhood: 'Centro',
      id_user: adminId,
    });
    console.log('Dirección creada con id', address.id);

    // ---------- Order ----------
    const orderRepo = AppDataSource.getRepository(Order);
    const order = await orderRepo.save({
      id_client: adminId,
      id_address: address.id,
      status: 'PAGADO',
    });
    console.log('Orden creada con id', order.id);

    // ---------- OrderHasProducts (link product to order) ----------
    const ohpRepo = AppDataSource.getRepository(OrderHasProducts);
    await ohpRepo.save({
      id_order: order.id,
      id_product: product.id,
      quantity: 1,
    });
    console.log('Producto asociado a la orden');
  }

  console.log('Seed completado.');
  await AppDataSource.destroy();
  process.exit(0);
}

run().catch((err) => {
  console.error('Error en seed:', err);
  process.exit(1);
});
