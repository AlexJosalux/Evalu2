import { initializeApp } from 'firebase/app';
// Importamos todo el módulo de auth para manejar el problema de tipado
import * as firebaseAuth from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';

// Configuración de tu aplicación Firebase
const firebaseConfig = {
  apiKey: "AIzaSyD67SQ-KcUtSTZvr2BtC8AdD_HLJOp7t_0",
  authDomain: "eva-1-bcc1c.firebaseapp.com",
  databaseURL: "https://eva-1-bcc1c-default-rtdb.firebaseio.com",
  projectId: "eva-1-bcc1c",
  storageBucket: "eva-1-bcc1c.firebasestorage.app",
  messagingSenderId: "18894948298",
  appId: "1:18894948298:web:2fcc2136f565c7a66ef133"
};

// Inicializar Firebase
const firebase = initializeApp(firebaseConfig);

/**
 * SOLUCIÓN AL ERROR DE TIPADO:
 * Extraemos las funciones necesarias tratando el módulo como 'any' 
 * para que TypeScript no reclame por la falta del export explícito.
 */
const { initializeAuth, getReactNativePersistence } = firebaseAuth as any;

// Inicializar Auth con la persistencia de React Native
export const auth = initializeAuth(firebase, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

// Conexión a la base de datos en tiempo real
export const dbRealtime = getDatabase(firebase);

// Conexión al almacenamiento de archivos
export const storage = getStorage(firebase);