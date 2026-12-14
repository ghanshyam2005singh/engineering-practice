
const API_URL = "http://localhost:3000/api";

// Unlock vault
const unlockForm = document.getElementById("unlockForm");

unlockForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const masterPassword =
        document.getElementById("masterPassword").value;

    try {
        const response = await fetch(`${API_URL}/vault/unlock`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ masterPassword })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        document.querySelector(".unlock-section").classList.add("hidden");
        document.getElementById("dashboard").classList.remove("hidden");

        await loadCredentials();

    } catch (error) {
        alert(error.message || "Unable to unlock vault");
    }
});


// Load credentials
async function loadCredentials() {

    const response = await fetch(`${API_URL}/credentials`);

    if (!response.ok) {
        throw new Error("Could not load credentials");
    }

    const credentials = await response.json();

    const list = document.getElementById("credentialList");

    list.replaceChildren();

    credentials.forEach((credential) => {

        const card = document.createElement("div");
        card.className = "credential-card";

        const website = document.createElement("h3");
        website.textContent = credential.website;

        const username = document.createElement("p");
        username.textContent = credential.username;

        card.append(website, username);
        list.appendChild(card);
    });
}


// Open add credential form
document.getElementById("addBtn").addEventListener("click", () => {
    document.getElementById("credentialModal").classList.remove("hidden");
});


// Close form
document.getElementById("cancelBtn").addEventListener("click", () => {
    document.getElementById("credentialModal").classList.add("hidden");
});


// Add credential
document.getElementById("credentialForm").addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();

        const credential = {
            website: document.getElementById("website").value,
            username: document.getElementById("username").value,
            password: document.getElementById("password").value,
            notes: document.getElementById("notes").value
        };

        try {
            const response = await fetch(`${API_URL}/credentials`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(credential)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            document.getElementById("credentialForm").reset();
            document.getElementById("credentialModal").classList.add("hidden");

            await loadCredentials();

        } catch (error) {
            alert(error.message || "Could not save credential");
        }
    }
);
