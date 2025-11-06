console.log("test.js")


 const firstNumInput = document.getElementById('firsNumber');
const secondNumInput = document.getElementById('secondNumber');
const outputContainer = document.getElementById('output');
const output1 = document.querySelector('#output')

const sumButton = document.getElementById('sum');



sumButton.addEventListener('click',handeClick)

function handeClick(){
    console.log("click works")
    let sum =parseInt(firstNumInput.value)+parseInt(secondNumInput.value)
    outputContainer.innerHTML=`<h3>${sum}</h3>`
}