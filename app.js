const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let genEl = document.getElementById("genEl")
let genEl1 = document.getElementById('genEl1')
function genrateRandom() {
    genEl.textContent = " ";
    genEl1.textContent = " ";

    
    for(i=0; i<17 ; i++) {
        let m = Math.floor(Math.random()*characters.length)
        let j = Math.floor(Math.random()*characters.length)
        genEl.textContent += characters[m]
        genEl1.textContent += characters[j]

    }
    

}
genEl.addEventListener("click", () => {
    if (genEl.textContent.trim() !== "") {
        navigator.clipboard.writeText(genEl.textContent);
        alert("Password 1 copied!");
    }
});

genEl1.addEventListener("click", () => {
    if (genEl1.textContent.trim() !== "") {
        navigator.clipboard.writeText(genEl1.textContent);
        alert("Password 2 copied!");
    }
});