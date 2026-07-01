let cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(function(button){

    button.addEventListener("click", function(){

        let productName = button.getAttribute("data-name");

        let productPrice = button.getAttribute("data-price");

        let product = {

            name: productName,
            price: Number(productPrice),
            quantity: 1

        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        let existingProduct = cart.find(function(item){

            return item.name === product.name;

        });

        if(existingProduct){

            existingProduct.quantity += 1;

        }

        else{

            cart.push(product);

        }

        localStorage.setItem("cart", JSON.stringify(cart));

        alert(productName + " Added To Cart 🛒");

    });

});
let searchInput = document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener("keyup", function(){

        let searchValue =
        searchInput.value.toLowerCase();

        let products =
        document.querySelectorAll(".product-card");

        products.forEach(function(product){

            let text =
            product.innerText.toLowerCase();

            if(text.includes(searchValue)){

                product.style.display = "block";

            }

            else{

                product.style.display = "none";

            }

        });

    });

}
async function loginUser(){

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    if(email === "" || password === ""){

        alert("Please Fill All Fields");
        return;

    }

    try{

        let response = await fetch(
        "http://localhost:3000/login",
        {
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                email:email,
                password:password
            })
        });

        let result = await response.text();

        if(result === "Login Successful ✅"){

            localStorage.setItem(
                "currentUser",
                email
            );

            alert(result);

            window.location.href =
            "products.html";

        }
        else{

            alert(result);

        }

    }
    catch(error){

        console.log(error);

        alert("Login Error ❌");

    }

}
async function signupUser() {

    try {

        let name = document.getElementById("name").value;
        let phone = document.getElementById("phone").value;
        let email = document.getElementById("signupEmail").value;
        let password = document.getElementById("signupPassword").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        if (name === "" || phone === "" || email === "" || password === "" || confirmPassword === "") {
            alert("Please Fill All Fields");
            return;
        }

        if (phone.length !== 10) {
            alert("Phone Number Must Be 10 Digits");
            return;
        }

        if (password.length < 6) {
            alert("Password Must Be At Least 6 Characters");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords Do Not Match");
            return;
        }

        let userData = {
            name,
            phone,
            email,
            password
        };

        let response = await fetch("http://localhost:3000/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        let result = await response.text();

        alert(result);

        window.location.href = "login.html";

    } catch (error) {

        console.error(error);

        alert("Error: " + error.message);

    }
}