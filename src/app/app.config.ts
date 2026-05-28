import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

// 📋 Reemplaza este objeto con tus datos reales de la consola de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBe8rH3biuTlaEZCOhLCz3bAF6iy62KkPo",
  authDomain: "mispaseadoresapp.firebaseapp.com",
  projectId: "mispaseadoresapp",
  storageBucket: "mispaseadoresapp.firebasestorage.app",
  messagingSenderId: "443377122481",
  appId: "1:443377122481:web:7e66421e82804df5287690",
  measurementId: "G-YW1E4H392M"
};


export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    // proveemos la conexión base a Firebase
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    // proveemos el acceso específico a la base de datos Firestore
    provideFirestore(() => getFirestore())
  ]
};