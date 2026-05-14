function rollDice(){
const randomNumber1 = Math.floor(Math.random() * 6) + 1;
const randomDice1 = "dice" + randomNumber1 + ".png";
const randomImage1 = "/images/" + randomDice1;
document.querySelectorAll("img")[0].setAttribute("src",randomImage1);

const randomNumber2 = Math.floor(Math.random() * 6) + 1;
const randomDice2 = "dice" + randomNumber2 + ".png";
const randomImage2 = "/images/" + randomDice2;
document.querySelectorAll("img")[1].setAttribute("src",randomImage2);

if(randomNumber1 > randomNumber2){
    document.querySelector("h1").innerHTML = " 🚩 Player 1 Wins";
    document.querySelector("h1").style.color = "#ffddd2"; // Change h1 color
    document.body.style.backgroundColor = "#39463b"; 
    document.querySelectorAll("p")[0].style.color = "#fefae0"; // Change the paragraph color like h1
    document.querySelectorAll("p")[0].style.textShadow = '0 0 30px #ffddd2';

}
else if(randomNumber1 < randomNumber2) {
    document.querySelector("h1").innerHTML = " 🚩 Player 2 Wins";
    document.querySelector("h1").style.color = "#fefae0";
    document.body.style.backgroundColor = "#3d405b";
    document.querySelectorAll("p")[1].style.color = "#ffddd2";
    document.querySelectorAll("p")[1].style.textShadow = '0 0 30px #ffddd2'
   
}
else {
    document.querySelector("h1").innerHTML = "Draw! 🤝 ";
    document.body.style.backgroundColor = "#443946";
    document.querySelectorAll("p")[0].style.color = "#fefae0";
    document.querySelectorAll("p")[1].style.color = "#fefae0";
}
}
const button = document.querySelector("button"); 
button.addEventListener("click", rollDice);