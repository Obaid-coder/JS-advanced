
const inc = document.getElementById('incrBut');
const dec = document.getElementById('decrBut');
const reset = document.getElementById('resetBut');
const display = document.getElementById('label1');

let counter = 0;

inc.onclick = function(){
    counter++;
    display.textContent = counter;
    
}
dec.onclick = function(){
    counter--;
    display.textContent = counter;
}
reset.onclick = function(){
    counter = 0;
    display.textContent = counter;

}
