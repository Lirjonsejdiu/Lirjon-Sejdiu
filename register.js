const butonat = document.querySelectorAll(".shfaq-fshih");

butonat.forEach(function (butoni) {
    butoni.addEventListener("click", function () {
        const fusha = document.getElementById(butoni.dataset.target);

        if (fusha.type === "password") {
            fusha.type = "text";
            butoni.textContent = "🙈";
        } else {
            fusha.type = "password";
            butoni.textContent = "👁";
        }
    });
});