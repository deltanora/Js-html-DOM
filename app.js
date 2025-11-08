//1.uzdevums
//Izveidojiet primitīvu HTML un JS aplikāciju, kas lietotājam ļauj aprēķināt rīņķa līnijas garumu vai laukumu pēc lietotāja ievadītā riņķa rādiusa.
//!! Izmantojiet tikai devdocs.io !!
//devdocs.io nepieciešams iepējot (enable) sadaļu "Web APIs", jo ar Javascript sadaļu vien nepietiks.
//Atslēgas vārdi: document, addEventListener, value, getElementById, innerHTML

const calcButton = document.getElementById("calc-button");
const radiusInput = document.getElementById("radiusInput");
const outputContainer = document.getElementById("output");

console.log(radiusInput);

calcButton.addEventListener('click', handleClick);

function handleClick() {
    outputContainer.innerText = 2 * 3.14 * radiusInput.value;
}

