document.addEventListener(
"DOMContentLoaded",
() => {

const dark =
window.matchMedia(
"(prefers-color-scheme: dark)"
).matches;

if(!dark){

document.body.classList.add(
"light"
);

}

});