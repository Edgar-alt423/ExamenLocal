
document.getElementById("nombreGuardado").innerHTML = localStorage.getItem("nombreUsuario") || "";
document.getElementById("emailGuardado").innerHTML = localStorage.getItem("emailUsuario") || "";
document.getElementById("edadGuardado").innerHTML = localStorage.getItem("edadUsuario") || "";
document.getElementById("paisGuardado").innerHTML = localStorage.getItem("paisUsuario") || "";

var guardarBtn = document.getElementById("guardarBtn");

guardarBtn.addEventListener("click", function() {
  var nombre = document.getElementById("nombre").value;
  var email = document.getElementById("email").value;
  var edad = document.getElementById("edad").value;
  var pais = document.getElementById("pais").value;


  if (nombre == "" && email == "" && edad == "" && pais == "") {
    mensaje.innerHTML = "Por favor complete todos los campos.";
  } else {

    localStorage.setItem("nombreUsuario", nombre);
    localStorage.setItem("emailUsuario", email);
    localStorage.setItem("edadUsuario", edad);
    localStorage.setItem("paisUsuario", pais);

    document.getElementById("nombreGuardado").innerHTML = nombre;
    document.getElementById("emailGuardado").innerHTML = email;
    document.getElementById("edadGuardado").innerHTML = edad;
    document.getElementById("paisGuardado").innerHTML = pais;
  }
});
