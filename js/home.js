import { auth } from "./firebase.js";

import {
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

/* PROTEGER HOME */
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "../index.html";
  }
});

/* NAVEGACIÓN */
window.goTo = function(page) {
  window.location.href = "../" + page + ".html";
};

/* LOGOUT */
window.logout = async function() {
  try {
    await signOut(auth);
    window.location.href = "../index.html";
  } catch (error) {
    alert("Error al cerrar sesión");
  }
};