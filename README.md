# Entregable Exámen - Priscila Sanchez
# Proyecto Sistema de Productos

## Descripción

Este proyecto corresponde a una aplicación web desarrollada en React y Firebase como parte de la evaluación de Programación de Componentes.

La aplicación permite registrar usuarios, iniciar sesión, completar un formulario de contacto y gestionar un carrito de compras mediante una lista de productos (no persiste el carrito).

## Tecnologías Utilizadas

- React
- Firebase Authentication
- Firebase Firestore Database
- Firebase Storage (Implementado-no funcional por tema de licencia (blazer))
- Bootstrap 5
- React Hooks (useState)
- JavaScript
- HTML5
- CSS3

## Funcionalidades Implementadas

### Ejercicio 1: Lista de Productos y Carrito

- Componente padre: ProductList.
- Componente hijo: ProductCard.
- Listado de productos utilizando map().
- Comunicación entre componentes mediante props.
- Comunicación hijo-padre mediante callbacks.
- Carrito de compras utilizando useState.

### Ejercicio 2: Formulario y Firestore

- Formulario de contacto desarrollado en React.
- Validación de campos.
- Conexión a Firebase.
- Almacenamiento de datos en Firestore Database.

### Ejercicio 3: Firebase Auth y Upload

- Registro de usuarios mediante Firebase Authentication.
- Inicio de sesión mediante Firebase Authentication.
- Componente para selección y carga de archivos. (implementación limitada a la versión blazer de firebase storage)
- Interfaz desarrollada utilizando Bootstrap.
- Navegación entre pantallas mediante componentes React.

## Estructura del Proyecto

src/

|-- components/

|   |-- Login.jsx

|   |-- Register.jsx

|   |-- ContactForm.jsx

|   |-- ProductList.jsx

|   |-- ProductCard.jsx

|   |-- Cart.jsx

|   |-- UploadFile.jsx

|

|-- firebase/

|   |-- firebaseConfig.js

|

|-- services/

|   |-- authService.js

|   |-- firestoreService.js

|   |-- storageService.js

|

|-- App.jsx

|-- index.js

## Instalación

1. Clonar el repositorio:

git clone [URL_DEL_REPOSITORIO](https://github.com/priscilasanchez25/examen-producto)

2. Ingresar a la carpeta:

cd examen-producto

3. Instalar dependencias:

npm install

4. Ejecutar la aplicación:

npm start

## Configuración Firebase

Crear un proyecto en Firebase y configurar:

- Authentication
- Firestore Database
- Storage (opcional)

Posteriormente reemplazar los valores del archivo firebaseConfig.js por los entregados por Firebase Console.

## Autor

Priscila Sanchez

## Conclusión

Durante el desarrollo de este proyecto se aplicaron conceptos de React, componentes reutilizables, manejo de estado, props, callbacks, Bootstrap y servicios de Firebase para construir una aplicación funcional orientada a la gestión de usuarios y productos.
