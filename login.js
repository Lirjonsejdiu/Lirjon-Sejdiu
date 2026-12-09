const fusha = document.getElementById("password");
const butoni = document.getElementById("shfaq-fshih");

butoni.addEventListener("click", function () { 
    if (fusha.type === "password") { 
        fusha.type = "text";
        butoni.textContent = "🙈";
    } else { 
        fusha.type = "password";
        butoni.textContent = "👁";
    } 
});    

const kyçuButton = document.getElementById("kyçu");

kyçuButton.addEventListener("submit", function(e) {
    e.preventDefault();
    window.location.href = "Autosallon.Home.html";
});