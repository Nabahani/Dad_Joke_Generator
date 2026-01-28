const jokeEl = document.getElementById("joke");
const btnEL = document.getElementById("btn");
const apiKey = "KJbc89Zou1zpSdBtRgUs7Q==iLcmhyKxZrhJ978s";
const options = {
    methods: 'GET',
    headers: {
        "X-API-Key": apiKey
    }
}


async function getJoke() {
    try {
        jokeEl.innerText = "Updating...";
        btnEL.innerText = "Loading...";
        btnEL.disabled = true;

        await fetch("https://api.api-ninjas.com/v1/dadjokes", options).then(res => res.json()).then(data => {
            jokeEl.innerText = data[0].joke;
            btnEL.innerText = "Tell me a Joke";
            btnEL.disabled = false;
        })
    } catch (error) {
        jokeEl.innerText = "An error happened, try again later!";
        btnEL.innerText = "Tell me a Joke";
        btnEL.disabled = false;
    }
}

btnEL.addEventListener("click", getJoke);