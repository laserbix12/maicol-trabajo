// 1. Capturar Elementos
const form = document.getElementById("formulario");
const descripcionInput = document.getElementById("descripcion");
const contadorSpan = document.getElementById("contador");
const btnEnviar = document.getElementById("btnEnviar");
const btnBorrar = document.getElementById("btnBorrar");

// 2. Contador de Caracteres
contadorSpan.textContent = descripcionInput.value.length; 
descripcionInput.addEventListener("input", () => {
    contadorSpan.textContent = descripcionInput.value.length;
});


// 3. Función Principal de Validación y Descarga
function validarYDescargar() {
    let valido = true;

    // A. Limpiar errores previos
    document.querySelectorAll(".error").forEach((e) => (e.textContent = ""));

    // B. VALIDACIONES DE CAMPOS

    // Nombre y Apellido
    if (document.getElementById("nombre").value.trim() === "") {
        document.getElementById("error-nombre").textContent = "El nombre es obligatorio.";
        valido = false;
    }
    if (document.getElementById("apellido").value.trim() === "") {
        document.getElementById("error-apellido").textContent = "El apellido es obligatorio.";
        valido = false;
    }

    // Email
    const emailValue = document.getElementById("email").value.trim();
    if (emailValue === "" || !emailValue.includes("@")) {
        document.getElementById("error-email").textContent = "Ingrese un correo electrónico válido.";
        valido = false;
    }

    // Edad
    const edadValue = parseInt(document.getElementById("edad").value, 10);
    if (isNaN(edadValue) || edadValue < 1 || edadValue > 120) {
        document.getElementById("error-edad").textContent = "Ingrese una edad válida (entre 1 y 120 años).";
        valido = false;
    }
    
    // Fecha de Nacimiento
    if (document.getElementById("nacimiento").value === "") {
        document.getElementById("error-nacimiento").textContent = "Seleccione su fecha de nacimiento.";
        valido = false;
    }

    // Género
    if (document.getElementById("genero").value === "") {
        document.getElementById("error-genero").textContent = "Seleccione su género.";
        valido = false;
    }

    // País
    if (document.getElementById("pais").value.trim() === "") {
        document.getElementById("error-pais").textContent = "Ingrese su país de residencia.";
        valido = false;
    }

    // Descripción (la longitud está controlada por el HTML, esto es una doble verificación)
    if (document.getElementById("descripcion").value.length > 255) {
        document.getElementById("error-descripcion").textContent = "La descripción no debe exceder los 255 caracteres.";
        valido = false;
    }
    
    // Términos y Condiciones
    if (!document.getElementById("terminos").checked) {
        document.getElementById("error-terminos").textContent = "Debe aceptar los términos y condiciones para continuar.";
        valido = false;
    }


    // C. GENERAR Y DESCARGAR JSON (Si la validación fue exitosa)
    if (valido) {
        
        // Recolección de datos en el objeto JavaScript
        const datos = {
            nombre: document.getElementById("nombre").value.trim(),
            apellido: document.getElementById("apellido").value.trim(),
            email: emailValue,
            edad: edadValue,
            nacimiento: document.getElementById("nacimiento").value,
            genero: document.getElementById("genero").value,
            pais: document.getElementById("pais").value.trim(),
            descripcion: document.getElementById("descripcion").value,
            terminos: document.getElementById("terminos").checked,
        };

        // Serializar a JSON y descargarlo (equivalente funcional a Jackson)
        const blob = new Blob([JSON.stringify(datos, null, 2)], {
            type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a"); 
        a.href = url;
        a.download = "datos_formulario.json"; 
        a.click(); 
        URL.revokeObjectURL(url); 

        // Mostrar el recuadro de alerta nativo
        alert("✅ Formulario enviado y datos descargados exitosamente en 'datos_formulario.json'.");
        
        // Limpiar el formulario y el contador
        form.reset();
        contadorSpan.textContent = "0"; 
    }
}


// 4. Eventos Principales
btnEnviar.addEventListener("click", (event) => {
    event.preventDefault(); 
    validarYDescargar();
});

// Evento para limpiar
btnBorrar.addEventListener("click", () => {
    form.reset();
    contadorSpan.textContent = "0";
    document.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
});
// La función que crea y descarga el archivo JSON
function crearYDescargarJSON() {
    // 1. Datos a convertir: Reemplaza esto con los datos que necesites (ej. datos de un formulario)
    const datosDePrueba = {
        nombre: "Usuario de Prueba",
        id: 1024,
        fecha: new Date().toLocaleDateString('es-ES'),
        items: [
            { producto: "Laptop", cantidad: 1, precio: 1200 },
            { producto: "Mouse", cantidad: 2, precio: 25 }
        ],
        valido: true
    };

    // 2. Convertir el objeto a una cadena JSON formateada
    // El 'null' y el '2' dan formato legible al JSON (indentación de 2 espacios)
    const jsonString = JSON.stringify(datosDePrueba, null, 2);

    // 3. Crear un Blob (objeto binario) con el contenido JSON
    const blob = new Blob([jsonString], {
        type: "application/json"
    });

    // 4. Crear una URL temporal y un elemento 'a' invisible
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    
    // 5. Configurar el enlace para la descarga
    a.href = url;
    a.download = "datos_generados.json"; // Nombre del archivo que se va a descargar

    // 6. Simular un clic para iniciar la descarga
    a.click();

    // 7. Liberar la URL temporal de la memoria (buena práctica)
    URL.revokeObjectURL(url);
    
    console.log("Archivo JSON generado y descarga iniciada.");
    alert("¡Descarga completada! Busca 'datos_generados.json' en tu carpeta de descargas.");
}

// Asociar la función al evento de clic del botón
document.getElementById('downloadButton').addEventListener('click', crearYDescargarJSON);