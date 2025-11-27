let dogs = [];

function renderDogs() {
    const list = document.getElementById("dogs-list");
    list.innerHTML = "";

    dogs.forEach((dog, index) => {
        const card = document.createElement("div");
        card.className = "dog-card";

        card.innerHTML = `
            <h3>${dog.name}</h3>
            <p><strong>Возраст:</strong> ${dog.age}</p>
            <p><strong>Порода:</strong> ${dog.breed}</p>
            <button class="delete-btn" onclick="deleteDog(${index})">Удалить</button>
        `;

        list.appendChild(card);
    });
}

function addDog() {
    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const breed = document.getElementById("breed").value.trim();

    if (!name || !age || !breed) {
        alert("Заполните все поля!");
        return;
    }

    dogs.push({ name, age, breed });

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("breed").value = "";

    renderDogs();
}

function deleteDog(index) {
    dogs.splice(index, 1);
    renderDogs();
}

renderDogs();
