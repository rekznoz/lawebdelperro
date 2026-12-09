# Funcionalidades actuales

---

## ℹ️ **Nota Importante**

Si llegaste aquí, te recomendamos visitar esta sección directamente en el repositorio de **GitHub**, ya que los videos
no se muestran correctamente en **GitHub Pages**. 😊

---

## **📊 Inicio**

### **📝 Descripción:**

- **Página**: `Inicio`
- **Descripción**: Página principal.

### **📷 Carrusel de Imágenes**

https://github.com/user-attachments/assets/b37f6b90-efd3-4077-9fbb-ac6a199f1f3d

### **💡 Presentación de Características**

https://github.com/user-attachments/assets/234c2fab-9a30-4a0c-a049-a0ff8794c8a6

### **👥 Presentación de Desarrolladores**

https://github.com/user-attachments/assets/bcf8f59f-67c7-4726-89c9-1466651ace45

## **🐾 Razas**

### **📝 Descripción:**

- **Página**: `ListaRazas`
- **Descripción**: Lista de razas disponibles.
- **Información**: Se muestra una lista interactiva generada dinámicamente desde los datos proporcionados por la API.
  Los usuarios pueden buscar y navegar por razas específicas.
- **Paginacion**: Para manejar eficientemente un gran volumen de datos, se han implementado paginaciones que organizan
  los registros de manera ordenada y visualmente atractiva.
- **Filtros**: Los usuarios pueden filtrar las razas por grupo y popularidad entre otros.

### **🐾 Filtro de Razas**

https://github.com/user-attachments/assets/5c655476-ff1e-4632-aa10-25892dbf811a

### **📄 Paginaciones**

https://github.com/user-attachments/assets/699e5071-514b-4362-862a-f8e453fe37f0

## **🐕 Raza**

### **📝 Descripción:**

- **Página**: `Raza`
- **Descripción**: Detalles de una raza específica.
- **Información**: Proporcionamos información detallada de cada raza, incluyendo:
    - 🐕 Descripción de características.
    - 📷 Imágenes de alta calidad.
    - 📊 Datos específicos sobre tamaño, temperamento, entre otros.

### **🐕 Detalles de Raza**

https://github.com/user-attachments/assets/b2865bdb-7b26-4863-89de-ea50ccdd3e36

## **👥 Personalidad**

### **📝 Descripción:**

- **Página**: `Personalidad`
- **Descripción**: Test de personalidad para seleccionar la raza ideal.
- **Información**: Los usuarios pueden realizar un test de personalidad para conocer qué raza de perro se adapta mejor a
  sus características y preferencias.
- **Resultados**: Se muestran los resultados del test con la raza recomendada y una descripción detallada de las
  características de la raza.

### **🧠 Test de Personalidad**

https://github.com/user-attachments/assets/a3b0b080-4f09-4190-8113-a6406e11af38

## **📚 Formulario de Contacto**

### **📝 Descripción:**

- **Página**: `Contacto`
- **Descripción**: Formulario de contacto para enviar consultas y comentarios.
- **Validación**: Se implementa una validación de formularios para garantizar la integridad de los datos ingresados por
  los usuarios.
- **Envío de Mensajes**: Los usuarios pueden enviar mensajes a través del formulario de contacto.
- **Errores Visuales**: En caso de datos incorrectos, se muestran errores visuales para indicar al usuario los campos
  que requieren corrección.
- **Notificación de Envío**: Se muestra una notificación al usuario cuando el mensaje se envía correctamente.

### **📩 Formulario de Contacto**

https://github.com/user-attachments/assets/7997c59a-0191-4f4b-ad33-3a1a9dd8a0ec

## **⭐ Favoritos**

### **📝 Descripción:**

- **Página**: `Favoritos`
- **Descripción**: Razas guardadas por el usuario, sin necesidad de cuenta.
- **Funcionalidades**:
    - **`Agregar a Favoritos`**: La estrella de cada raza la añade o la quita.
    - **`Almacenamiento local`**: Los favoritos se guardan en el navegador (`localStorage`) y se sincronizan entre
      pestañas abiertas.
    - **`Filtros y paginación`**: Los mismos que en la lista de razas.

> La versión anterior usaba Firebase (login, perfiles y favoritos en Firestore). Se eliminó al dejar de funcionar la
> base de datos.
