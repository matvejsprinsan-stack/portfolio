const roles = ["Frontend разработчик", "UI дизайнер", "Студент"];
let index = 0;

function changeText() {
    document.querySelector(".animated-text").textContent = roles[index];
    index = (index + 1) % roles.length;
}

setInterval(changeText, 2000);
changeText();

document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Сообщение отправлено!");
});