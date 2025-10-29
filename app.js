document.getElementById("getJoke").addEventListener("click", () => {
    fetch("https://api.chucknorris.io/jokes/random")
        .then(response => response.json())
        .then(data => {
            document.getElementById("joke").textContent = data.value;
        })
        .catch(error => {
            document.getElementById("joke").textContent = "Erreur : " + error.message;
        });
});