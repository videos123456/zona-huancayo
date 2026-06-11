import { auth, db } from "./firebase.js";

import {
doc,
setDoc,
collection,
query,
onSnapshot,
orderBy
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

auth.onAuthStateChanged(user => {
if (user) {
document.getElementById("nombre").value =
user.displayName || user.email;
}
});

window.publicarPerfil = async function () {

const user = auth.currentUser;
if (!user) return alert("Debes iniciar sesión");

const genero = document.getElementById("genero").value;
const edad = document.getElementById("edad").value;
const descripcion = document.getElementById("descripcion").value;

await setDoc(doc(db, "amistades", user.uid), {
uid: user.uid,
nombre: user.displayName || user.email,
genero,
edad,
descripcion,
fecha: Date.now()
});

};

const q = query(collection(db, "amistades"), orderBy("fecha", "desc"));

onSnapshot(q, (snapshot) => {

const cont = document.getElementById("listaPerfiles");
cont.innerHTML = "";

snapshot.forEach(d => {

const data = d.data();

cont.innerHTML += `
<div class="profile-card">
<h3>${data.nombre}</h3>
<p>${data.genero}</p>
<p>${data.edad}</p>
<p>${data.descripcion}</p>
</div>
`;
});

});