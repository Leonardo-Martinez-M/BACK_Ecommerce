import 'reflect-metadata';
import { DataSource } from 'typeorm';

/**
 * Script para sincronizar el esquema de la base de datos.
 * Uso: npx ts-node -r tsconfig-paths/register src/scripts/init-db.ts
 * 
 * Este script crea las tablas basadas en las entidades sin ejecutar
 * el seed. Ejecuta esto una sola vez antes de correr el seed.
 */

const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'Programador27',
  database: 'gledj',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: true,
  logging: true,
});

async function initDB() {
  console.log('Inicializando base de datos...');
  try {
    await AppDataSource.initialize();
    console.log('✓ Sincronización completada. Tablas creadas/actualizadas.');
    await AppDataSource.destroy();
    process.exit(0);
  } catch (err) {
    console.error('✗ Error al sincronizar BD:', err);
    process.exit(1);
  }
}

initDB();
