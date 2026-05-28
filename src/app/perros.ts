import { Injectable, inject, NgZone } from '@angular/core';
import { 
  Firestore, 
  collection, 
  onSnapshot, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc 
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Perro } from './perro.interface';

@Injectable({
  providedIn: 'root'
})
export class PerrosService {
  // Se define explícitamente la propiedad privada para solucionar el error TS2339
  private firestore = inject(Firestore);
  private zone = inject(NgZone);

  constructor() {}

  // Recupera la lista de perros en tiempo real y fuerza la ejecución dentro de Angular Zone
  getPerros(): Observable<Perro[]> {
    return new Observable<Perro[]>((subscriber) => {
      const perrosRef = collection(this.firestore, 'perros');
      
      const unsubscribe = onSnapshot(perrosRef, 
        (snapshot) => {
          this.zone.run(() => {
            const perros = snapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            })) as Perro[];
            subscriber.next(perros);
          });
        }, 
        (error) => {
          this.zone.run(() => subscriber.error(error));
        }
      );

      return () => unsubscribe();
    });
  }

  // Recupera la lista de usuarios en tiempo real mitigando problemas de hidratación asíncrona
  getUsuarios(): Observable<any[]> {
    return new Observable<any[]>((subscriber) => {
      const usuariosRef = collection(this.firestore, 'usuarios');

      const unsubscribe = onSnapshot(usuariosRef, 
        (snapshot) => {
          this.zone.run(() => {
            const usuarios = snapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            }));
            subscriber.next(usuarios);
          });
        }, 
        (error) => {
          this.zone.run(() => subscriber.error(error));
        }
      );

      return () => unsubscribe();
    });
  }

  // Registra un nuevo documento en la colección de perros
  addPerro(perro: Perro): Promise<any> {
    const perrosRef = collection(this.firestore, 'perros');
    const { id, ...datosSinId } = perro; 
    return addDoc(perrosRef, datosSinId);
  }

  // Actualiza los datos de un perro existente utilizando su ID único
  updatePerro(id: string, perro: Partial<Perro>): Promise<void> {
    const docRef = doc(this.firestore, 'perros', id);
    const { id: _, ...datosAEditar } = perro; 
    return updateDoc(docRef, datosAEditar);
  }

  // Elimina de forma permanente un perro de la base de datos
  deletePerro(id: string): Promise<void> {
    const docRef = doc(this.firestore, 'perros', id);
    return deleteDoc(docRef);
  }

  // Sincroniza las modificaciones sobre campos clave de un usuario determinado
  updateUsuario(id: string, usuarioData: any): Promise<void> {
    const docRef = doc(this.firestore, 'usuarios', id);
    
    const datosFiltrados: any = {};
    if (usuarioData.email) datosFiltrados.email = usuarioData.email;
    if (usuarioData.correo) datosFiltrados.correo = usuarioData.correo;
    if (usuarioData.phone) datosFiltrados.phone = usuarioData.phone;
    if (usuarioData.telefono) datosFiltrados.telefono = usuarioData.telefono;

    return updateDoc(docRef, datosFiltrados);
  }

  // Remueve un usuario del sistema mediante su identificador UID
  deleteUsuario(id: string): Promise<void> {
    const docRef = doc(this.firestore, 'usuarios', id);
    return deleteDoc(docRef);
  }
}