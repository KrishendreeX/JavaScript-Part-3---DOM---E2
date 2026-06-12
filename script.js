const profileCard = document.getElementById("profileCard");
const profileName = document.getElementById("profileName");
const profileRole = document.getElementById("profileRole");
const profileImage = document.getElementById("profileImage");

const updateNameBtn = document.getElementById("updateNameBtn");
const updateRoleBtn = document.getElementById("updateRoleBtn");
const toggleStatusBtn = document.getElementById("toggleStatusBtn");

updateNameBtn.addEventListener("click", function () {
    const newName = prompt("Enter a new name:");
    if (newName !== null && newName.trim() !== "") {
        profileName.textContent = newName.trim();
    }
});

updateRoleBtn.addEventListener("click", function () {
    const newRole = prompt("Enter a new role:");
    if (newRole !== null && newRole.trim() !== "") {
        profileRole.textContent = newRole.trim();
    }
});

toggleStatusBtn.addEventListener("click", function () {
    profileCard.classList.toggle("active-status");
});


const changeImageBtn = document.getElementById('changeImageBtn');
changeImageBtn.addEventListener('click', function () {
    const newImageURL = prompt('Enter the new image URL:');
    if (newImageURL !== null && newImageURL.trim() !== '') {
        profileImage.src = newImageURL.trim();
    }
});

