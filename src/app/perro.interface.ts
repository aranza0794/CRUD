export interface Perro {
  id?: string;       // El ID es opcional porque Firebase lo genera automáticamente al crear
  name: string;
  breed: string;
  age: number;
  size: 'Chico' | 'Mediano' | 'Grande';
  allergy?: string;
  ownerId: string;   // UID del usuario/dueño relacionado
}