if(localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}

let list = document.getElementById("list");
let historyList = document.getElementById("history");

let editIndex = -1;

window.onload = function() {
    loadItems();
    loadHistory();
};

// Add item
function addItem() {
    let type = document.getElementById("type").value;
    let item = document.getElementById("item").value;
    let desc = document.getElementById("desc").value;
    let contact = document.getElementById("contact").value;
    let imageFile = document.getElementById("image").files[0];

    if(item === "" || contact === "") {
        alert("Fill required fields");
        return;
    }

    let reader = new FileReader();

    reader.onload = function() {
        let data = JSON.parse(localStorage.getItem("items")) || [];

        data.push({
            type, item, desc, contact,
            image: reader.result
        });

        localStorage.setItem("items", JSON.stringify(data));
        loadItems();
    };

    if(imageFile) {
        reader.readAsDataURL(imageFile);
    } else {
        reader.onload();
    }
}

// Load items
function loadItems() {
    let data = JSON.parse(localStorage.getItem("items")) || [];
    list.innerHTML = "";

    data.forEach((item, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <b>${item.type}</b>: ${item.item}<br>
            ${item.desc}<br>
            📞 ${item.contact}<br>
            ${item.image ? `<img src="${item.image}" width="100">` : ""}
            <br>
            <button onclick="editItem(${index})">Edit</button>
            <button onclick="deleteItem(${index})">Delete</button>
        `;

        list.appendChild(li);
    });
}

// Edit item
function editItem(index) {
    let data = JSON.parse(localStorage.getItem("items")) || [];
    let item = data[index];

    document.getElementById("type").value = item.type;
    document.getElementById("item").value = item.item;
    document.getElementById("desc").value = item.desc;
    document.getElementById("contact").value = item.contact;

    editIndex = index;
}

// Update item
function updateItem() {
    if(editIndex === -1) {
        alert("Select item to edit");
        return;
    }

    let data = JSON.parse(localStorage.getItem("items")) || [];

    data[editIndex].type = document.getElementById("type").value;
    data[editIndex].item = document.getElementById("item").value;
    data[editIndex].desc = document.getElementById("desc").value;
    data[editIndex].contact = document.getElementById("contact").value;

    localStorage.setItem("items", JSON.stringify(data));

    editIndex = -1;
    loadItems();
}

// Delete
function deleteItem(index) {
    let data = JSON.parse(localStorage.getItem("items")) || [];
    data.splice(index, 1);
    localStorage.setItem("items", JSON.stringify(data));
    loadItems();
}

// Search
function searchItem() {
    let input = document.getElementById("search").value.toLowerCase();
    let data = JSON.parse(localStorage.getItem("items")) || [];

    list.innerHTML = "";

    let filtered = data.filter(item =>
        item.item.toLowerCase().includes(input) ||
        item.desc.toLowerCase().includes(input)
    );

    filtered.forEach(item => {
        let li = document.createElement("li");

        li.innerHTML = `
            <b>${item.type}</b>: ${item.item}<br>
            ${item.desc}<br>
            📞 ${item.contact}
        `;

        list.appendChild(li);
    });

    saveHistory(input);
}

// History
function saveHistory(term) {
    if(term === "") return;

    let history = JSON.parse(localStorage.getItem("history")) || [];

    if(!history.includes(term)) {
        history.push(term);
        localStorage.setItem("history", JSON.stringify(history));
    }

    loadHistory();
}

function loadHistory() {
    let history = JSON.parse(localStorage.getItem("history")) || [];
    historyList.innerHTML = "";

    history.forEach(h => {
        let li = document.createElement("li");
        li.textContent = h;
        historyList.appendChild(li);
    });
}

// Clear all
function clearAll() {
    localStorage.clear();
    location.reload();
}

// Logout
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}