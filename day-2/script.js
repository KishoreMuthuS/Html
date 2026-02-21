var a;

function add() {
    console.log(a + 30);
}
a=10;
add()
var b;
function sub(){
    console.log(b - 30);
}
b=50;
sub()
var titleH1 = document.getElementById('title');
setTimeout(function textColor(){
    titleH1.style.color = '#F0F';
}, 10000);