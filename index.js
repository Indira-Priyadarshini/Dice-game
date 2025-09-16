let per=0;
let r=0;

function ran(){
    
        per=Math.floor(Math.random() * 6) + 1;
        console.log(per);

var diceImage = "images/dice" + per + ".jpg";

document.getElementById("left").src = diceImage;
document.getElementById("p1").style.backgroundColor="yellow";
check();
}
function ran2(){
    
        r=Math.floor(Math.random() * 6) + 1;
        console.log(r);

var diceImage = "images/dice" + r + ".jpg";

document.getElementById("right").src = diceImage;
document.getElementById("p2").style.backgroundColor = "green";
check();
}
function check(){
    if(per>0 && r>0){
        if (per>r){
            document.querySelector("h2").innerHTML="player 1 wins !";
        }
        else if(per<r){
            document.querySelector("h2").innerHTML="Player 2 wins !";
        }
        else{
            document.querySelector("h2").innerHTML="Draw!";
        }
    }
}

