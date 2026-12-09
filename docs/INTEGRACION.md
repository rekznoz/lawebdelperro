---

## ℹ️ **Nota Importante**

Si llegaste aquí, te recomendamos visitar esta sección directamente en el repositorio de **GitHub**, ya que los enlaces
de **Codigo** no se muestran correctamente en **GitHub Pages**. 😊

------

### **🌐 Integración de la API en el Sitio Web de Razas de Perros 🐶**

La API de [Open Dog Registry](https://open-dog-registry.web.app/) (`https://v1-3k26ucvzka-uc.a.run.app`) permite que nuestra aplicación acceda en tiempo real a información
sobre razas de perros, enriquecida por la colaboración de una comunidad de usuarios. A continuación, se describen los
pasos clave para integrar esta API de manera efectiva.

---

## **1️⃣ Conexión a la API 🔗**

Para interactuar con la API, utilizamos el endpoint principal: `https://v1-3k26ucvzka-uc.a.run.app`.
Se puede cambiar con la variable de entorno `VITE_RAZAS_API_URL` (ver `.env.example`).
La lista se descarga una sola vez por visita y se comparte entre todas las páginas (`src/hooks/GetRazas.jsx`).

Hemos implementado solicitudes usando la función `fetch` para obtener datos dinámicos desde la API.

https://github.com/rekznoz/lawebdelperro/blob/39c308b7c7e70e28241fffd284351a908fbc9083/src/config/GetRazas.jsx#L1-L23

---

## **2️⃣ Procesamiento de Datos 📊**

Los datos en formato JSON recuperados de la API se procesan dentro de nuestra aplicación para presentarlos en una
interfaz atractiva.
https://github.com/rekznoz/lawebdelperro/blob/39c308b7c7e70e28241fffd284351a908fbc9083/src/pages/Raza.jsx#L35-L134

---

## **3️⃣ Diseño de la Interfaz 💻**

### **🐾 Lista de Razas**

Una lista interactiva generada dinámicamente desde los datos proporcionados por la API. Los usuarios pueden buscar y
navegar por razas específicas.

![Lista de Razas](utiles/lista_razas_1.png)

https://github.com/rekznoz/lawebdelperro/blob/39c308b7c7e70e28241fffd284351a908fbc9083/src/components/Bloque.jsx#L8-L58
---

### **📚 Paginaciones**

Para manejar eficientemente un gran volumen de datos, se han implementado paginaciones que organizan los registros de
manera ordenada y visualmente atractiva.

![Paginaciones](utiles/lista_razas_2.png)

https://github.com/rekznoz/lawebdelperro/blob/39c308b7c7e70e28241fffd284351a908fbc9083/src/components/Galeria.jsx#L4-L58

---

### **📋 Detalles de Cada Raza**

Proporcionamos información detallada de cada raza, incluyendo:

- 🐕 Descripción de características.
- 📷 Imágenes de alta calidad.
- 📊 Datos específicos sobre tamaño, temperamento, entre otros.

![Detalles de Raza](utiles/raza_1.png)

---

## **4️⃣ Gestión de Errores 🚨**

Para garantizar una experiencia fluida, se implementaron sistemas de manejo de errores que notifican a los usuarios y
registran problemas para los administradores.

### **❌ Errores en Páginas No Encontradas**

Se muestra un mensaje claro al usuario si intenta acceder a una página inexistente:

![Error 404](utiles/error_1.png)

### **⚠️ Errores en la API**

Si ocurre un problema con la conexión a la API, se despliega un mensaje amigable con la opción de intentar nuevamente.

![Error API](utiles/error_2.png)

---

## **5️⃣ Protección de Rutas 🔒**

Las rutas sensibles de la aplicación están protegidas mediante un sistema de autenticación basado en la ID del usuario.
Esto asegura que las secciones privadas, como **favoritos**, sean accesibles solo para usuarios registrados.

https://github.com/rekznoz/lawebdelperro/blob/39c308b7c7e70e28241fffd284351a908fbc9083/src/layouts/PrivadoFavoritos.jsx#L5-L16

---
