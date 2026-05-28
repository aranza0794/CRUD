import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app'; // Ajusta la ruta si tu archivo se llama app.component.ts
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

// 🔑 REEMPLAZA ESTOS VALORES CON LAS CREDENCIALES REALES DE TU CONSOLA DE FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyBe8rH3biuTlaEZCOhLCz3bAF6iy62KkPo",
  authDomain: "mispaseadoresapp.firebaseapp.com",
  projectId: "mispaseadoresapp",
  storageBucket: "mispaseadoresapp.firebasestorage.app",
  messagingSenderId: "443377122481",
  appId: "1:443377122481:web:7e66421e82804df5287690",
  measurementId: "G-YW1E4H392M"
};

bootstrapApplication(AppComponent, {
  providers: [
    // Liga la aplicación a Firebase usando tus credenciales
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    // Habilita el módulo de Firestore en tiempo real
    provideFirestore(() => getFirestore())
  ]
}).catch(err => console.error(err));