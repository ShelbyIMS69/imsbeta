import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAN40qJ73AxN_vmcv6R91FJJbldx68sv0k",
  authDomain: "shelbyims-4d121.firebaseapp.com",
  projectId: "shelbyims-4d121",
  storageBucket: "shelbyims-4d121.firebasestorage.app",
  messagingSenderId: "485269373681",
  appId: "1:485269373681:web:afdc601f42b313bf7fdf50",
  measurementId: "G-P4RLTXY185"
};

const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export { app, analytics };
