-- Script de creación de base de datos y tablas

CREATE TABLE IF NOT EXISTS producto (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion VARCHAR(255) DEFAULT '', 
    precio DECIMAL(10, 2) NOT NULL
);


INSERT INTO producto (nombre, descripcion, precio) VALUES 
('Camiseta', 'Camiseta de algodón 100%', 19.99),
('Zapatillas', 'Zapatillas deportivas', 59.90),
('Gorra', 'Gorra ajustable', 12.50);
