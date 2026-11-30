# Getting Started with Create React App
# Proyecto React + Firebase

## Descripción

Este proyecto corresponde a una aplicación web desarrollada en React y Firebase como parte de la evaluación de Programación de Componentes.

La aplicación permite registrar usuarios, iniciar sesión, completar un formulario de contacto y gestionar un carrito de compras mediante una lista de productos.

## Tecnologías Utilizadas

- React
- Firebase Authentication
- Firebase Firestore Database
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
- Componente para selección y carga de archivos.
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

git clone URL_DEL_REPOSITORIO

2. Ingresar a la carpeta:

cd nombre-proyecto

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

Priscila

## Conclusión

Durante el desarrollo de este proyecto se aplicaron conceptos de React, componentes reutilizables, manejo de estado, props, callbacks, Bootstrap y servicios de Firebase para construir una aplicación funcional orientada a la gestión de usuarios y productos.
This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
