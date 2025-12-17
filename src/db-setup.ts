import { Client } from 'pg';
import * as dotenv from 'dotenv';
import * as fs from 'node:fs';

export async function createDatabaseIfNotExists() {
  const envFile = '.env.development';
  if (fs.existsSync(envFile)) {
    dotenv.config({ path: envFile });
  }

  const dbName = process.env.DB_NAME || 'productos_db';
  
  const client = new Client({
    
    host: process.env.DB_HOST,
    port: Number.parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: 'postgres', 
  });

  try {
    await client.connect();
    const res = await client.query(`SELECT datname FROM pg_catalog.pg_database WHERE datname = '${dbName}'`);
    
    if (res.rowCount === 0) {
      console.log(`La base de datos "${dbName}" no existe. Creándola...`);
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log(`Base de datos "${dbName}" creada exitosamente.`);
    } else {
      console.log(`La base de datos "${dbName}" ya existe.`);
    }
  } catch (error) {
    console.error('Error al verificar/crear la base de datos:', error);
   
  } finally {
    await client.end();
  }
}
