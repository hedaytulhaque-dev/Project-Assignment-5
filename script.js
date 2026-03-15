function loginUser() {

    const user = document.getElementById("username").value
    const pass = document.getElementById("password").value

    const msg = document.getElementById("msg")
    const btnText = document.getElementById("btnText")
    const loader = document.getElementById("loader")

    msg.classList.add("hidden")

    if (user === "admin" && pass === "admin123") {

        msg.innerText = "Login successful"
        msg.className = "text-green-600 text-center mb-3"

        msg.classList.remove("hidden")

        btnText.classList.add("hidden")
        loader.classList.remove("hidden")

        setTimeout(() => {

            window.location.href = "dashboard.html"

        }, 1000)

    }

    else {

        msg.innerText = "Invalid username or password"
        msg.className = "text-red-500 text-center mb-3"

        msg.classList.remove("hidden")

    }

}