const app = document.getElementById("app");
const API_URL = "https://jsonplaceholder.typicode.com/users/1";
function startFetch(type, element) {
 
    document.querySelectorAll(".method-card")
        .forEach(card => card.classList.remove("active"));

    
    element.classList.add("active");

    showLoader();

    if (type === "async") {
        fetchWithAsync();
    } else {
        fetchWithoutAsync();
    }
}

function showLoader() {
    app.innerHTML = `
        <div class="loader-container">
            <div class="spinner"></div>
            <p>Loading Profile...</p>
        </div>
    `;
}

async function fetchWithAsync() {
    console.clear();
    console.log("1 Start (Async)");

    try {
        const response = await fetch(API_URL);
        console.log("2 Fetch Done (Waited)");

        const data = await response.json();
        console.log("3 Data Received");
        console.log(data);

        console.log("4 End (Runs AFTER data)");

        renderUser(data);

    } catch (error) {
        showError(error.message);
    }
}

function fetchWithoutAsync() {
    console.clear();
    console.log("1 Start (Promise)");

    fetch(API_URL)
        .then(res => {
            console.log("2 Fetch Done (But JS already moved ahead)");
            return res.json();
        })
        .then(data => {
            console.log("3 Data Received");
            console.log(data);
            renderUser(data);
        })
        .catch(error => {
            showError(error.message);
        });

    console.log("4 End (Runs BEFORE data)");
}

function renderUser(user) {
    app.innerHTML = "";

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <div class="avatar">${user.name.charAt(0)}</div>
        <h2>${user.name} (@${user.username})</h2>

        <div class="info"><strong>Email:</strong> ${user.email}</div>
        <div class="info"><strong>Phone:</strong> ${user.phone}</div>
        <div class="info"><strong>Website:</strong> ${user.website}</div>

        <div class="info">
            <strong>Address:</strong><br>
            ${user.address.street}, ${user.address.suite}<br>
            ${user.address.city} - ${user.address.zipcode}
        </div>

        <div class="company">
            <strong>${user.company.name}</strong><br>
            <em>${user.company.catchPhrase}</em><br>
            ${user.company.bs}
        </div>
    `;

    app.appendChild(card);
}

function showError(message) {
    app.innerHTML = `
        <div class="loader-container">
            <p style="color:#dc2626;">⚠ ${message}</p>
        </div>
    `;
}