let notes = [];
let editingNoteId = null;

function addNote(){

    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;


    if(title === "" || content === ""){
        alert("Please enter title and content");
        return;
    }


    let note = {
        title:title,
        content:content,
        folder: document.getElementById("folder").value,
         deleted:false
    };
    if (editingNoteId == null) {
    // POST request
       fetch("http://localhost:8080/notes",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(note)
    })
    .then(response => response.json())
    .then(data => {
        console.log("POST response:", data);
       getAllNotes();

    document.getElementById("title").value="";
    document.getElementById("content").value="";


    let modal = bootstrap.Modal.getInstance(
        document.getElementById("addNoteModal")
    );

    modal.hide();


    alert("Note added successfully");
})
.catch(error=>{
        console.log(error);
    });
} else {
    // PUT request
    fetch(`http://localhost:8080/notes/${editingNoteId}`, {

    method: "PUT",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(note)

})
.then(response => response.text())
.then(data => {

    alert(data);

    editingNoteId = null;

    getAllNotes();

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";

    bootstrap.Modal.getInstance(
        document.getElementById("addNoteModal")
    ).hide();

})
 .catch(error=>{
        console.log(error);
    });
}}
function displayNotes(){

    let container = document.getElementById("notesContainer");

    container.innerHTML="";


    notes.forEach(note=>{


        container.innerHTML += `

          <div class="card p-3 mb-3"
             onclick="showNote(${note.id})"
             style="cursor:pointer">

            <h4>${note.title}</h4>
              <small class="text-primary">
               📁 ${note.folder}
                </small>
            <p>${note.content}</p>

        </div>

        `;


    });

}
function showNote(id){

    let note = notes.find(n => n.id == id);


    let detail = document.querySelector(".detail");


    detail.innerHTML = `

    <div class="card mt-2 p-3 note-card">
    <div class="note-header">
    <h3>${note.title}</h3>
 <div class="icons">
        <button onclick="addToFavorites(${note.id})">
            <i class="bi bi-star"></i>
        </button>
        <button onclick="editNote(${note.id})">
          <i class="bi bi-pencil-fill"></i>
        </button>
         <button onclick="copyNote(${note.id})">
            <i class="bi bi-copy"></i>
        </button>
         <button  onclick="deleteNote(${note.id})">
            <i class="bi bi-trash3-fill"></i>
        </button>
</div>
</div>
        <hr>
        <p class="note-content">${note.content}
        </p>
</div>

    `;

}
window.onload = function(){
    getAllNotes();
};


function getAllNotes(){

    fetch("http://localhost:8080/notes")
    .then(response => response.json())
    .then(data => {
console.log("GET response:", data);
        notes = data;

        displayNotes();

    })
    .catch(error => console.log(error));

}
function deleteNote(id){
    fetch(`http://localhost:8080/notes/${id}`,{
        method:"DELETE"
    })
    .then(response=>response.text())
    .then(data=>{
        console.log(data);
         alert("Note moved to trash");
        getAllNotes(); 
    })
    .catch(err=>console.log(err));
}
function showTrash(){
    fetch("http://localhost:8080/notes/trash")
    .then(res=>res.json())
    .then(data=>{
        notes=data
         displayNotes();
    })
    .catch(err => console.log(err));

}
function copyNote(id){

    let note = notes.find(n => n.id == id);

    navigator.clipboard.writeText(
        note.title + "\n" + note.content
    );

    alert("Note copied");
}
function editNote(id){
          editingNoteId = id;
    let note = notes.find(n => n.id == id);

    document.getElementById("title").value = note.title;
    document.getElementById("content").value = note.content;
    document.getElementById("folder").value = note.folder;

    let modal = new bootstrap.Modal(
    document.getElementById("addNoteModal")
);

modal.show();
}
function addToFavorites(id){

    fetch(`http://localhost:8080/notes/favorite/${id}`,{
        method:"PUT"
    })
    .then(response => response.text())
    .then(data => {
        console.log(data);
        alert("Note Added to favorites");
         getAllNotes(); 
    })
    .catch(error => console.log(error));

}
function showFavorites(){

    fetch("http://localhost:8080/notes/getfavorites")
    .then(res=>res.json())
    .then(data=>{
        notes = data;
        displayNotes();
    });

}
function searchNotes() {
    let text = document.getElementById("searchInput").value.toLowerCase();

    let filtered = notes.filter(note =>
        note.title.toLowerCase().includes(text) ||
        note.content.toLowerCase().includes(text)
    );

    displayFilteredNotes(filtered);
}
function displayFilteredNotes(list) {

    let container = document.getElementById("notesContainer");

    container.innerHTML = "";

    list.forEach(note => {

        container.innerHTML += `
        <div class="card p-3 mb-3"
             onclick="showNote(${note.id})"
             style="cursor:pointer">

            <h4>${note.title}</h4>
            <p>${note.content}</p>

        </div>`;
    });
}
function showFolder(folder){

    let filtered = notes.filter(note => note.folder === folder);

    displayFilteredNotes(filtered);

}
function displayFilteredNotes(list){

    let container = document.getElementById("notesContainer");

    container.innerHTML = "";

    list.forEach(note => {

        container.innerHTML += `
        <div class="card p-3 mb-3"
             onclick="showNote(${note.id})"
             style="cursor:pointer">

            <h4>${note.title}</h4>

            <small class="text-primary">
            📁 ${note.folder}
            </small>

            <p>${note.content}</p>

        </div>
        `;
    });

}