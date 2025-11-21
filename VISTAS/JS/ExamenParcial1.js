document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("formRegistro");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let nombre = document.getElementById("nombre").value.trim();
        let correo = document.getElementById("correo").value.trim();
        let edad = document.getElementById("edad").value.trim();
        let lenguaje = document.getElementById("lenguaje").value;

        // limpiar errores
        document.getElementById("errorNombre").textContent = "";
        document.getElementById("errorCorreo").textContent = "";
        document.getElementById("errorEdad").textContent = "";
        document.getElementById("errorLenguaje").textContent = "";

        let valido = true;

        // Validar nombre
        if (nombre.length< 3) {
            document.getElementById("errorNombre").textContent = "El nombre es demasiado corto.";
            valido = false;
        }

        // Validar correo electrónico
        if (
            !correo.includes("@") ||
            !correo.includes(".") ||
            correo.indexOf("@") < 1 ||
            correo.lastIndexOf(".") < correo.indexOf("@") + 2
        ) {
            errorCorreo.textContent = "Correo no válido.";
            valido = false;
        }


        // Validar edad
        edad = parseInt(edad);
        if (isNaN(edad) || edad < 18 || edad > 99) {
            document.getElementById("errorEdad").textContent = "Edad entre 18 y 99.";
            valido = false;
        }

        // Validar lenguaje
        if (lenguaje === "") {
            document.getElementById("errorLenguaje").textContent = "Seleccione un lenguaje.";
            valido = false;
        }

        // Si todo está bien
        if (valido) {
            alert("Registro exitoso");
            form.reset();
        }
    });
});
