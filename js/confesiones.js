import { auth, db } from "./firebase.js";

import {
collection,
addDoc,
query,
where,
getDocs,
orderBy,
onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

function getToday() {
const d = new Date();
return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

/* publicar con límite */
window.publicarConfesion = async function () {

const user = auth.currentUser;
if (!user) return alert("Debes iniciar sesión");

const texto = document.getElementById("confesionTexto").value;
if (!texto) return alert("Escribe algo");

const today = getToday();

/* verificar 2 por día */
const q = query(
collection(db, "confesiones"),
where("uid", "==", user.uid),
where("day", "==", today)
);

const snap = await getDocs(q);

if (snap.size >= 2) {
return alert("❌ Solo 2 confesiones por día");
}

await addDoc(collection(db, "confesiones"), {
uid: user.uid,
nombre: user.displayName || user.email,
texto,
fecha: Date.now(),
day: today
});

document.getElementById("confesionTexto").value = "";
};

/* feed */
const q = query(
collection(db, "confesiones"),
orderBy("fecha", "desc")
);

onSnapshot(q, (snapshot) => {

const cont = document.getElementById("listaConfesiones");
cont.innerHTML = "";

snapshot.forEach(docSnap => {

const d = docSnap.data();

cont.innerHTML += `
<div class="profile-card">
<h3>💌 ${d.nombre}</h3>
<p>${d.texto}</p>
</div>
`;
});

});