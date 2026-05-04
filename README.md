# Sistema de Gestión de Estudiantes

## Descripción

Aplicación web que gestiona estudiantes utilizando listas enlazadas simples y dobles.

## Tecnologías

* Node.js
* Express
* Angular

## Instalación

### Backend

cd backend
npm install
npx nodemon src/server.js

### Frontend

cd frontend/citas-app
ng serve

## Uso

http://localhost:4200

## Endpoints

POST /estudiantes/agregar
GET /estudiantes/listar
DELETE /estudiantes/eliminar/:carnet

POST /estudiantes/historial/agregar/:carnet
GET /estudiantes/historial/:carnet

## Estructuras

* Lista enlazada simple
* Lista doblemente enlazada

## Video demostrativo
https://youtu.be/bUpI95didzI