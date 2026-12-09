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

### **🏠 Portada**

Titular, buscador de razas (lleva a la lista ya filtrada), accesos a la lista y al test, cifras (razas, grupos y
favoritos guardados) y un collage con tres fotos al azar de razas populares.

### **💡 ¿Qué puedes hacer aquí?**

Cuatro tarjetas que enlazan a la lista de razas, los filtros, el test y los favoritos.

### **⭐ Raza del día**

Cada día se destaca una raza distinta (la misma para todos los visitantes durante ese día), con su foto, grupo,
rasgos de personalidad, medidas, algunas puntuaciones, un enlace a su ficha y un botón para añadirla a favoritos.

### **🗂️ Explora por grupo**

Una tarjeta por grupo de razas, con la foto de su raza más popular, que abre la lista filtrada por ese grupo.

## **🐾 Razas**

### **📝 Descripción:**

- **Página**: `ListaRazas`
- **Descripción**: Lista de razas disponibles.
- **Información**: Se muestra una lista interactiva generada dinámicamente desde los datos proporcionados por la API.
  Los usuarios pueden buscar y navegar por razas específicas.
- **Paginacion**: Para manejar eficientemente un gran volumen de datos, se han implementado paginaciones que organizan
  los registros de manera ordenada y visualmente atractiva.
- **Buscador**: Caja de búsqueda por nombre siempre visible encima de la lista, con el número de resultados.
- **Filtros**: Panel lateral con grupo, tamaño, energía, largo, tipo y textura del pelo, rasgo de personalidad,
  características (ideal con niños, ladra poco, suelta poco pelo, fácil de entrenar, etc.), popularidad mínima,
  altura, peso y esperanza de vida máximas, y orden (nombre, popularidad o tamaño).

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
