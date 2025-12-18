import { auth, googleProvider } from '../config/firebase';
import { useState } from 'react';
import { createUserWithEmailAndPassword, signOut, signInWithPopup } from 'firebase/auth';
import { Routes, Route, useNavigate } from 'react-router-dom';

const Auth = () => {
  const navigate = useNavigate();
  const signInGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
    }
    navigate('/App');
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
      <button id="logout" onClick={logout}>
        Logout
      </button>
    </>
  );
};

export default Auth;
