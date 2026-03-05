let cursos = JSON.parse(localStorage.getItem("cursos")) || []

const cont = document.getElementById("listaCursos")

cont.innerHTML = ""

cursos
.filter(c => c.estado === "Activo")
.forEach(c => {

cont.innerHTML += `

<div class="courseCard">

<img class="courseImage" src="https://images.unsplash.com/photo-1605379399642-870262d3d051"/>

<div class="courseBody">

<div class="courseTitle">${c.nombre}</div>

<div class="courseTeacher">Docente: ${c.docente}</div>

<p>${c.descripcion}</p>

<p><b>Duración:</b> ${c.duracion}</p>

<p><b>Etiquetas:</b> ${c.etiquetas}</p>

<p><b>Módulos:</b> ${c.modulos.length}</p>

</div>

</div>

`

})