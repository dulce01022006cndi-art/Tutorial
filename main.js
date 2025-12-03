// Registro
if (document.getElementById("registerForm")) {
    document.getElementById("registerForm").addEventListener("submit", (e)=>{
        e.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let pass = document.getElementById("password").value;
        let confirm = document.getElementById("confirm").value;

        if(pass !== confirm){
            alert("Las contraseñas no coinciden");
            return;
        }

        localStorage.setItem("user", JSON.stringify({name,email,pass}));
        alert("Registro exitoso");
        window.location.href="login.html";
    });
}

// Login
if (document.getElementById("loginForm")) {
    document.getElementById("loginForm").addEventListener("submit",(e)=>{
        e.preventDefault();

        let email = document.getElementById("email").value;
        let pass = document.getElementById("password").value;

        let user = JSON.parse(localStorage.getItem("user"));

        if (!user){
            alert("No hay usuarios registrados");
            return;
        }

        if(email === user.email && pass === user.pass){
            alert("Bienvenido " + user.name);
            window.location.href="menu.html";
        }else{
            alert("Datos incorrectos");
        }
    });
}
