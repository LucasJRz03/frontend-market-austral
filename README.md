# Market Austral - Panel Administrativo

## 📌 Descripción del Proyecto
Market Austral es el panel de administración para un e-commerce regional. Este proyecto está enfocado 100% en el Frontend.

## Tecnologías Utilizadas
* **Core:** React + TypeScript
* **Build Tool:** Vite
* **Enrutamiento:** React Router DOM
* **Estilos:** Tailwind CSS 
* **Iconografía:** Lucide React

## Sistema de Diseño y Estilos
La configuración visual de la aplicación se maneja íntegramente a través de Tailwind CSS de forma centralizada. Las variables personalizadas están definidas en el archivo `src/index.css` utilizando la directiva `@theme`.
* **Tipografías:** Implementación de *Besley* para encabezados/etiquetas y *ABeeZee* para párrafos e inputs.
* **Paleta de Colores Custom:** Definición de variables CSS para manejo coherente de interfaz, incluyendo colores principales (`--color-primario: #040C12`), fondos (`--color-fondo: #DFE0E2`), complementarios para alertas (`--color-complementario: #EB5160`) y estados de error en inputs.

## Estructura del Proyecto
El código fuente (`/src`) está organizado de forma modular para maximizar la escalabilidad y la reutilización de código:

* `/assets`: Recursos estáticos (imágenes de fondo, logotipos).
* `/componentes`: Elementos de interfaz reutilizables (`header.tsx`, `footer.tsx`, y modales específicos como `ModalExito.tsx`, `ModalEditar.tsx`, `ModalRecuperar.tsx`).
* `/data`: Archivos de simulación (`productosMock.ts`, `usuarioMock.ts`) y recursos gráficos de prueba que actúan como sustitutos temporales de una base de datos.
* `/vistas`: Pantallas principales de la aplicación (`Login.tsx`, `TablaProductos.tsx`, `FormularioProducto.tsx`).

## Funcionalidades Principales
* **Autenticación Simulada:** Pantalla de acceso con validación de campos obligatorios y formato de correo. Implementación de diseño libre de "Layout Shift" para los mensajes de error.
* **Gestión de Productos (CRUD Local):**
    * **Lectura:** Tabla interactiva con buscador integrado en tiempo real.
    * **Alta:** Formulario detallado con validación de campos requeridos.
    * **Edición:** Modal superpuesto que permite modificar la información de un producto sin perder el contexto visual de la tabla.
    * **Eliminación:** Control directo desde cada fila del listado.
* **Persistencia de Datos:** Implementación de `localStorage` para emular persistencia. Los cambios (altas, bajas y modificaciones) se mantienen vivos tras recargar la página (F5) o cambiar de pestaña.
* **Diseño "Mobile First":** Interfaz totalmente responsiva adaptada a dispositivos móviles, tablets y escritorio.

### Inmersión y Contexto

* **Modales Contextuales:** Las confirmaciones y las ediciones de productos se realizan en modales propios (`ModalEditar`, `ModalExito`).
* **Backdrop Blur:** Fondo oscurecido y desenfocado al abrir un modal para reducir la carga cognitiva y mantener al usuario enfocado en la tarea sin perder el contexto de la tabla.

### Prevención de Errores

* **Feedback en Tiempo Real:** Los errores se muestran mientras el usuario tipea, evaluando campo por campo.
* **Doble Validación:** Bloqueo nativo en HTML (`min="0"`) combinado con lógica en React para evitar precios o stock negativos.
* **Cero "Layout Shift":** Uso de alturas mínimas (`min-h-[36px]`) para que la aparición de mensajes de error no rompa la estructura ni empuje los botones de forma brusca.

##  Casos Borde y Estados Vacíos

* **Diseño de Empty States:** Pantallas estéticas y descriptivas cuando una búsqueda no arroja resultados o la base de datos está vacía, guiando al usuario.
* **Buscador Integral:** Capacidad de filtrar en tiempo real tanto por coincidencia de "Nombre" como de "Categoría".
* **Fallbacks Visuales:** Eventos `onError` que detectan imágenes rotas o campos vacíos.


## ⚙️ Instalación y Ejecución Local
1. Clonar el repositorio.
2. Instalar las dependencias ejecutando:
   ```bash
   npm install

----
