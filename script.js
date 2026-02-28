const API_URL = "https://dog.ceo/api/breeds/image/random";

const promiseBtn = document.getElementById("promiseBtn");
const asyncBtn = document.getElementById("asyncBtn");
const statusDiv = document.getElementById("status");
const coffeeImage = document.getElementById("coffeeImage");

/* -------------------------
   Using Promises (.then)
-------------------------- */


promiseBtn.addEventListener("click", function () {
    statusDiv.textContent = "Loading coffee (Promises)...";
    coffeeImage.style.display = "none";

    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not OK");
            }
            return response.json();
        })
        .then(data => {
            coffeeImage.src = data.message;
            coffeeImage.style.display = "block";
            statusDiv.textContent = "Coffee loaded successfully!";
        })
        .catch(error => {
            statusDiv.textContent = "Error: " + error.message;
        });
});


/* -------------------------
   Using Async/Await
-------------------------- */
asyncBtn.addEventListener("click", async function () {
    statusDiv.textContent = "Loading coffee (Async/Await)...";
    coffeeImage.style.display = "none";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Network response was not OK");
        }

        const data = await response.json();

        coffeeImage.src = data.file;
        coffeeImage.style.display = "block";
        statusDiv.textContent = "Coffee loaded successfully!";
    } catch (error) {
        statusDiv.textContent = "Error: " + error.message;
    }
});
