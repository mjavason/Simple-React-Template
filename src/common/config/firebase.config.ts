import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyAH0YegOcfvhGrSkcTmBiAB8wfW7oEuSco',
  authDomain: 'auth-demo-a4386.firebaseapp.com',
  projectId: 'auth-demo-a4386',
  appId: '1:216685549681:web:4ba2c813f8c9439fc0a3d0',
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

export const firebaseAuth = getAuth(app);
