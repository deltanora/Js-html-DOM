//1.uzdevums
//Izveidojiet primitīvu HTML un JS aplikāciju, kas lietotājam ļauj aprēķināt rīņķa līnijas garumu vai laukumu pēc lietotāja ievadītā riņķa rādiusa.
//!! Izmantojiet tikai devdocs.io !!
//devdocs.io nepieciešams iepējot (enable) sadaļu "Web APIs", jo ar Javascript sadaļu vien nepietiks.
//Atslēgas vārdi: document, addEventListener, value, getElementById, innerHTML

const calcButton = document.getElementById("calcButton");
const radiusInput = document.getElementById("inputField");
const outputContainer = document.getElementById("result-container");

console.log(calcButton, inputField);

calcButton.addEventListener('click', listenerFunction);

function listenerFunction() {
    let radius =  inputField.value;
    let area = PI * radius * radius;
    let circumfierence = 2 * PI * radius;
    resultContainer.innerHTML = `Laukums: ${area}; R.L garums: ${circumfierence}`;

}

