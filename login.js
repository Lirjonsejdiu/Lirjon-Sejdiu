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