const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const newList= input.value.trim(); 

    if (newList === "") {
        errorMessage.textContent = "Field tidak boleh kosong.";
        input.classList.add('invalid');
        input.classList.remove('valid');
        return;

    } else {
        errorMessage.textContent = "";
        input.classList.add('valid');
        const listItem = document.createElement("li");
        listItem.textContent = newList; 
        list.append(listItem);
        input.value = "";
    }
});