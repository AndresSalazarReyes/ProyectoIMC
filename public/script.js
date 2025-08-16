const form = document.getElementById("formPaciente");
const tabla = document.getElementById("tablaPacientes");


form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const paciente = {
        cedula: document.getElementById("cedula").value,
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        edad: parseInt(document.getElementById("edad").value),
        peso: parseFloat(document.getElementById("peso").value),
        altura: parseFloat(document.getElementById("altura").value),
        genero: document.getElementById("genero").value
    };

    await fetch("http://localhost:3000/pacientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paciente)
    });

   // form.reset();
    cargarPacientes();
});

async function cargarPacientes() {
    const res = await fetch("http://localhost:3000/pacientes");
    const pacientes = await res.json();

    console.log(pacientes);
    if (!Array.isArray(pacientes)) {
        console.error("Error: La respuesta no es un arreglo");
        return;
    }
    
    tabla.innerHTML = "";
    pacientes.forEach(p => {
        tabla.innerHTML += `
            <tr>
                <td>${p.cedula}</td>
                <td>${p.nombre}</td>
                <td>${p.apellido}</td>
                <td>${p.edad}</td>
                <td>${p.peso}</td>
                <td>${p.altura}</td>
                <td>${p.genero}</td>
                <td>${p.imc}</td>
                <td>${p.categoria_imc}</td>
            </tr>
        `;
    });
}

cargarPacientes();
