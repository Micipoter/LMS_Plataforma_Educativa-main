let cursos = JSON.parse(localStorage.getItem("cursos")) || []
let docentes = JSON.parse(localStorage.getItem("docentes")) || []
let admins = JSON.parse(localStorage.getItem("administrativos")) || []

document.getElementById("totalCursos").textContent = cursos.length
document.getElementById("totalDocentes").textContent = docentes.length
document.getElementById("totalAdmins").textContent = admins.length

const usuario = sessionStorage.getItem("usuarioActivo")

if (!usuario) {

    window.location = "index.html"

}

const container = document.getElementById("courseContainer")

if(container){

container.innerHTML = ""

cursos.slice(0,3).forEach(c=>{

container.innerHTML += `

<div class="courseCard">

<img class="courseImage" src="https://images.unsplash.com/photo-1633356122544-f134324a6cee">

<div class="courseBody">

<div class="courseTitle">${c.nombre}</div>

<div class="courseTeacher">${c.docente}</div>

<div class="progressBar">
<div class="progressFill" style="width:50%"></div>
</div>

<div class="progressText">
<span>Curso activo</span>
<span>${c.modulos.length} módulos</span>
</div>

</div>

</div>

`

})

}