import '../Auth.css';
import { auth, googleProvider } from '../config/firebase';
import { useState } from 'react';
import { createUserWithEmailAndPassword, signOut, signInWithPopup } from 'firebase/auth';
import { Routes, Route, useNavigate } from 'react-router-dom';

const Auth = () => {
  const navigate = useNavigate();
  const signInGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider).then((result) => {
        navigate('/App');
      });
    } catch (err) {
      console.error(err);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    }
    navigate('/Login');
  };

  return (
    <>
      <button onClick={signInGoogle}>Sign in with Google</button>
      <button onClick={logout}>Logout</button>
    </>
  );
};

export default Auth;
