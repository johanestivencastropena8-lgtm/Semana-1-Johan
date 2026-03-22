# 🧘 Proyecto Semanal: Sistema de Gestión - Centro de Yoga & Meditación

Este proyecto aplica los fundamentos de **TypeScript** para modelar la lógica de negocio de un centro de bienestar, gestionando instructores, clases de yoga y el proceso de inscripción de alumnos.

## 🎯 Dominio Seleccionado
**Centro de Yoga y Meditación**
- **Entidades:** Instructores, Clases (Yoga/Meditación) y Alumnos.
- **Reglas de negocio:** Control de cupos, validación de niveles de práctica y asignación de instructores.

## 🛠️ Decisiones de Diseño y Tipado

Para cumplir con los criterios de éxito, se implementaron las siguientes características de TypeScript:

1.  **Interfaces y Types:** Se definieron interfaces robustas para `Instructor` y `ClaseYoga` para asegurar que los datos sigan una estructura consistente en toda la aplicación.
2.  **Type Unions y Literals:** * `NivelPractica`: Restringe los niveles a `'Principiante' | 'Intermedio' | 'Avanzado'`. Esto evita errores de entrada y asegura que el centro solo ofrezca niveles oficiales.
3.  **Tipado Explícito:** Todas las funciones, como `inscribirAlumno`, tienen definidos sus parámetros y tipos de retorno para maximizar la seguridad del código.
4.  **Comentarios Qué/Para/Impacto:** El código está documentado siguiendo este estándar para facilitar la lectura y el mantenimiento por otros desarrolladores.

## ✅ Checklist de Requisitos

- [x] Definición de interfaces y types para entidades.
- [x] Funciones con tipos de retorno y parámetros explícitos.
- [x] Uso de Type Unions y Literals (Niveles de práctica).
- [x] Comentarios explicativos (Qué/Para/Impacto).
- [x] Código limpio, organizado y sin errores de compilación.

## 🚀 Ejecución

Para probar el proyecto, asegúrate de estar en la carpeta `3-proyecto` y ejecuta:

```bash
pnpm install
pnpm start