const note = document.getElementById("note");
const save = document.getElementById("save");
const clear = document.getElementById("clear");

note.value = localStorage.getItem("note") || "";

save.addEventListener("click", () => {
    localStorage.setItem("note", note.value);
    alert("Note Saved");
});

clear.addEventListener("click", () => {
    note.value = "";
    localStorage.removeItem("note");
});