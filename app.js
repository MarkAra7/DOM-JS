console.log("test.js")


 const firstNumInput = document.getElementById('firsNumber');
const secondNumInput = document.getElementById('secondNumber');
const thirdInput = document.getElementById('thirdInput');
const outputContainer = document.getElementById('output');
const output1 = document.querySelector('#output')

const sumButton = document.getElementById('sum');



sumButton.addEventListener('click',handeClick)

function handeClick(){
    console.log("click works")
   let sum=0
   var type="null"
    if(thirdInput.value=="/"){
 sum =parseInt(firstNumInput.value)/parseInt(secondNumInput.value);
 type="Dalīšana"
    }else if(thirdInput.value=="+"){
 sum =parseInt(firstNumInput.value)+parseInt(secondNumInput.value);
 type="Saksaitīšana"
    }else if(thirdInput.value=="*"){
 sum =parseInt(firstNumInput.value)*parseInt(secondNumInput.value);
 type="Reizināšana"
    }
    
    outputContainer.innerHTML=`<h3>Rezultāts: ${sum}  Darbība ir ${type}</h3>`
    console.log(sum)
}