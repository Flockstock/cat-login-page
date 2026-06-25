let button = document.querySelector("#loginBtn");

button.addEventListener("click", function(){
    let email = document.querySelector("#email").value;
    let password = document.querySelector("#password").value;

    let message = document.querySelector("#message");

    if (
        email === "sky@gmail.com"
        
        &&
        password.length > 0
        &&
        password.length <=6 
    ){
        message.textContent = "login successful";
    }
    else if(password.length > 6)
    {

        message.textContent = "Password length must be less than or equal to 6 characters only.";
    }

    else{
        message.textContent = "Wrong Details";
        
    }
    
    // button.disabled = !(email && password);
    

});

// const emailInput = document.getElementById("email");
// const passwordInput = document.getElementById("password");

// // listen for the click event to submit the form
// document.getElementById("loginBtn").addEventListener("loginBtn" , function(event) {
//     event.preventDefault(); // prevent the page from refreshing automatically

    
//     const emailValue = emailInput.value;
//     const passwordValue = passwordInput.value;

//     if ( emailValue && passwordValue === ""){
//         alert("Please fill all the fields");
//     }
//     else{
//         alert("Form Submitted!");
//     }

// })
// console.log("JS connected")
// alert("working")