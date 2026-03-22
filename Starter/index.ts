/**
 * ENTIDADES Y TIPOS
 */

// Qué: Type Literal y Union para niveles.
// Para: Restringir las opciones a valores válidos del negocio.
// Impacto: Evita que se creen clases con niveles inexistentes como "Experto".
type NivelPractica = 'Principiante' | 'Intermedio' | 'Avanzado';

// Qué: Interface para definir un Instructor.
// Para: Estandarizar la información de los profesores del centro.
// Impacto: Garantiza que siempre tengamos un nombre y una especialidad para mostrar.
interface Instructor {
    id: number;
    nombre: string;
    especialidad: string;
}

// Qué: Interface para las Clases de Yoga.
// Para: Modelar la oferta académica del centro.
// Impacto: Permite realizar validaciones de cupo y filtrar por niveles.
interface ClaseYoga {
    id: string;
    titulo: string;
    instructor: Instructor;
    nivel: NivelPractica;
    capacidadMax: number;
    inscritos: number;
}

/**
 * BASE DE DATOS FICTICIA
 */

const instructores: Instructor[] = [
    { id: 1, nombre: "Elena Yoga", especialidad: "Hatha" },
    { id: 2, nombre: "Marcos Zen", especialidad: "Meditación Guiada" }
];

const clases: ClaseYoga[] = [
    { 
        id: "YOG-01", 
        titulo: "Yoga para el Despertar", 
        instructor: instructores[0], 
        nivel: 'Principiante', 
        capacidadMax: 15, 
        inscritos: 10 
    },
    { 
        id: "MED-02", 
        titulo: "Silencio Profundo", 
        instructor: instructores[1], 
        nivel: 'Avanzado', 
        capacidadMax: 10, 
        inscritos: 10 // Clase llena
    }
];

/**
 * FUNCIONES Y LÓGICA
 */

// Qué: Función para inscribir alumnos con tipado explícito.
// Para: Validar si es posible realizar la inscripción según el cupo.
// Impacto: Previene el "overbooking" en las sesiones del centro.
function inscribirAlumno(claseId: string, nombreAlumno: string): string {
    const clase = clases.find(c => c.id === claseId);

    if (!clase) {
        return `❌ Error: La clase con ID ${claseId} no existe.`;
    }

    if (clase.inscritos >= clase.capacidadMax) {
        return `⚠️ Lo sentimos, ${nombreAlumno}. La clase "${clase.titulo}" ya está llena.`;
    }

    clase.inscritos++;
    return `✅ ¡Inscripción exitosa! Bienvenido/a ${nombreAlumno} a la clase de ${clase.nivel}.`;
}

/**
 * EJECUCIÓN DE PRUEBA
 */

console.log("--- 🧘 Sistema de Gestión del Centro de Yoga 🧘 ---");

// Intento de inscripción exitosa
console.log(inscribirAlumno("YOG-01", "Juan Pérez"));

// Intento de inscripción en clase llena
console.log(inscribirAlumno("MED-02", "Sofía García"));

// Mostrar estado actual de las clases
console.table(clases);