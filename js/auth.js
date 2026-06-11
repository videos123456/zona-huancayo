import { auth }
from "./firebase.js";

import {

createUserWithEmailAndPassword,
signInWithEmailAndPassword,
updateProfile

}

from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

/* REGISTRO */

window.register =
async function(){

const name =
document.getElementById(
"registerName"
).value.trim();

const email =
document.getElementById(
"registerEmail"
).value.trim();

const password =
document.getElementById(
"registerPassword"
).value.trim();

if(
!name ||
!email ||
!password
){

alert(
"Completa todos los campos"
);

return;
}

try{

const userCredential =
await
createUserWithEmailAndPassword(
auth,
email,
password
);

await updateProfile(
userCredential.user,
{
displayName:name
}
);

alert(
"Cuenta creada correctamente. Ahora inicia sesión."
);

/* LIMPIAR */

document.getElementById(
"registerName"
).value = "";

document.getElementById(
"registerEmail"
).value = "";

document.getElementById(
"registerPassword"
).value = "";

/* CAMBIAR A LOGIN */

document.getElementById(
"registerForm"
).style.display =
"none";

document.getElementById(
"loginForm"
).style.display =
"block";

document.getElementById(
"registerTab"
).classList.remove(
"active"
);

document.getElementById(
"loginTab"
).classList.add(
"active"
);

}catch(error){

alert(
error.message
);

}

};

/* LOGIN */

window.login =
async function(){

const email =
document.getElementById(
"loginEmail"
).value.trim();

const password =
document.getElementById(
"loginPassword"
).value.trim();

if(
!email ||
!password
){

alert(
"Completa todos los campos"
);

return;
}

try{

await
signInWithEmailAndPassword(
auth,
email,
password
);

window.location.href =
"pages/home.html";

}catch(error){

alert(
"Correo o contraseña incorrecta"
);

}

};