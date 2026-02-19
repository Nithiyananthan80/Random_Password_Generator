const passwordBox = document.getElementById("password");
// const length = document.getElementById("length").value;
const length = 12;
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
const allCharacters = uppercase + lowercase + numbers + symbols;

function generate() {
    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allCharacters.length);
        password += allCharacters[randomIndex];
    }   
    passwordBox.value = password;
} 
function copy() {
    passwordBox.select();
    document.execCommand("copy");
}