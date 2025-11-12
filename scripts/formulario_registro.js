const API_URL = "https://raw.githubusercontent.com/marcovega/colombia-json/master/colombia.min.json";

async function cargarDepartamentos() {
    const select = document.getElementById("departamento");
    select.innerHTML = '<option value="" disabled selected>Cargando departamentos...</option>';
    select.disabled = true;
    
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Error HTTP: " + res.status);
        const data = await res.json();
        select.innerHTML = '<option value="" disabled selected>Selecciona tu departamento</option>';
        data.forEach(dep => {
            const opt = document.createElement("option");
            opt.value = dep.departamento;
            opt.textContent = dep.departamento;
            select.appendChild(opt);
        });
    } 
    catch (err) {
        console.error("No fue posible cargar departamentos:", err);
        select.innerHTML = '<option value="" disabled selected>Error al cargar</option>';
    } 
    finally {
        select.disabled = false;
    }
}
document.addEventListener("DOMContentLoaded", cargarDepartamentos);



function togglePassword() {
    const passwordInput = document.getElementById("password");
    if (passwordInput.type === "password") {
        passwordInput.type = "text"; 
    } else {
        passwordInput.type = "password";
    }
}
