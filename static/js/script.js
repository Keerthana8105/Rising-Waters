document.addEventListener("DOMContentLoaded", () => {

const button=document.querySelector("button");

const form=document.querySelector("form");

form.addEventListener("submit",()=>{

button.innerHTML="Predicting...";

button.disabled=true;

});

});