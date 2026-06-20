// -------------Login Form------------------



function lPass() {
    let passwordInput = document.getElementById('lPass');
    let showBtn = document.getElementById('lShowPass');

    passwordInput.type = passwordInput.type === "password"
        ? "text"
        : "password";

    showBtn.innerHTML = passwordInput.type === "password"
        ? '<i class="fa-solid fa-eye"></i>'
        : '<i class="fa-regular fa-eye-slash"></i>';
}


// -------------checkForm-------------------



function checkformLogin() {
    event.preventDefault();

    let UserName = document.getElementById('lUserName');
    let passwordInput = document.getElementById('lPass');
    let errorUL = document.getElementById('errorUL');
    let errorPL = document.getElementById('errorPL');
    let resetForm = document.getElementById("myFormLogin")

    let passL = "abdullah786";



    // if else



    if (UserName.value.trim() === "") {
        errorUL.innerHTML = "Plz enter user name!";
        errorPL.innerHTML = "";
        UserName.focus();
        return false;

    }
    else if (passwordInput.value.trim() === "") {
        errorUL.innerHTML = "";
        errorPL.innerHTML = "Plz enter password!";
        passwordInput.focus();
        return false;
    }

    else if (passwordInput.value.trim() !== passL) {
        errorPL.innerHTML = "Plz enter correct password!";
        passwordInput.focus();
        return false;
    }
    else {
        errorUL.innerHTML = "";
        errorPL.innerHTML = "";
        resetForm.reset();
        alert("You are login now. ✅");
        return true;
    }


    // Ternary operator

    // UserName.value.trim() === ""  ?  errorUL.innerHTML =  "Plz enter user name!" : errorUL.innerHTML = "";
    // passwordInput.value.trim() === ""  ?  errorPL.innerHTML =  "Plz enter password!" : errorPL.innerHTML = "";

}


// --------------Fade Section-------------------

const sections = document.querySelectorAll(".fade-section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

sections.forEach((section) => {
    observer.observe(section);
});


//---------------------- Forget passs---------------------


function verifyForg() {

    event.preventDefault();

    let fEmail = document.getElementById("fEmail");
    let otpInputs = document.querySelectorAll(".otp");
    let ferror = document.getElementById("ferror");

    let otpcode = "1234";
    let otp = "";

    const checkemail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{3,}$/;
    otpInputs.forEach(input => {
        otp += input.value;
    });

    if (!fEmail.value.trim()) {
        ferror.innerHTML = "Plz fill the email box!";
        fEmail.focus();
        return false;
    }

    else if (!fEmail.value.trim().match(checkemail)) {
        ferror.innerHTML = "Your email format is wrong ❌";
        fEmail.focus();
        return false;
    }

    else if (!otp.trim()) {
        ferror.innerHTML = "";
        alert("Plz enter your OTP!");
        otp.focus();
        return false;
    }

    else if (otp !== otpcode) {
        ferror.innerHTML = "";
        alert("Invalid OTP ❌");
        otp.focus();
        return false;
    }

    ferror.innerHTML = "";
    forgForm.reset();
    forgPass.classList.remove("forgPass-show")
    alert("OTP Verified ✅");
    return true;

}
function gobackff() {
    forgPass.classList.remove("forgPass-show")
}

function forgetpassword() {
    const forgPass = document.getElementById("forgPass");
    forgPass.classList.toggle("forgPass-show")
}




//-------------------- Sigin up Form----------------------------//




function shBtn() {
    event.preventDefault();
    let sPass1 = document.getElementById("sPass1");
    let sPass2 = document.getElementById("sPass2");
    let sHBtn = document.getElementById("sHBtn");


    sPass1.type = sPass1.type === "password" ? "text" : "password";
    sPass2.type = sPass2.type === "password" ? "text" : "password";
    sHBtn.innerHTML = sPass2.type === "password" ? "Show password <i class='fa-solid fa-eye'></i> " : "Hide password <i class='fa-regular fa-eye-slash'></i>";

}





// Form hanlde  

let formenquery = document.getElementById("regform");

formenquery.addEventListener("submit", function (e) {
    e.preventDefault();

    let formData = new FormData(formenquery);

    let formdata = {
        name: formData.get("name"),
        email: formData.get("email"),
        pass1: formData.get("pass1"),
        pass2: formData.get("pass2"),
        country: formData.get("country"),
        otp: formData.get("otp1") + formData.get("otp2") +formData.get("otp3") + formData.get("otp4")
    };


    let sName = document.getElementById("sName");
    let smail = document.getElementById("smail");
    let sPass1 = document.getElementById("sPass1");
    let sPass2 = document.getElementById("sPass2");
    let sCountry = document.getElementById("sCountry");
    let inputs = document.querySelectorAll(".sotp");
    let serror = document.getElementById("serror");
    let regform = document.getElementById("regform");
    let sOtp = document.getElementById("sOtp");

    let sOTPCode = "1234";
    let otp = "";

    // collect OTP
    inputs.forEach(input => {
        otp += input.value;
    });

    const checkemail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{3,}$/;
    const checkpass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!sName.value.trim()) {
        serror.innerHTML = "Plz enter your name!";
        serror.style.backgroundColor = "white";
        sName.focus();
        return false;
    }

    else if (!smail.value.trim()) {
        serror.innerHTML = "Plz enter your email!";
        serror.style.backgroundColor = "white";
        smail.focus();
        return false;
    }



    else if (!smail.value.match(checkemail)) {
        serror.innerHTML = "Given mail format is wrong ❌";
        serror.style.backgroundColor = "white";
        smail.focus();
        return false;
    }


    else if (!sPass1.value.trim()) {
        serror.innerHTML = "Create your password!";
        serror.style.backgroundColor = "white";
        sPass1.focus();
        return false;
    }

    else if (!sPass1.value.match(checkpass)) {
        serror.innerHTML = "Password must be 8+ chars with uppercase, lowercase, number & special character ❌";
        serror.style.backgroundColor = "white";
        sPass1.focus();
        return false;
    }

    else if (!sPass2.value.trim()) {
        serror.innerHTML = "Enter confirm password!";
        serror.style.backgroundColor = "white";
        sPass2.focus();
        return false;
    }

    else if (sPass1.value !== sPass2.value) {
        serror.innerHTML = "Your confirm password is not match. ❌ ";
        serror.style.backgroundColor = "white";
        sPass2.focus();
        return false;
    }

    else if (!sCountry.value.trim()) {
        serror.innerHTML = "Select your country";
        serror.style.backgroundColor = "white";
        sCountry.focus();
        return false;
    }

    else if (!otp.trim()) {
        serror.innerHTML = "";
        serror.style.backgroundColor = "transparent";
        alert("Plz enter your OTP!");
        sOtp.focus();
        return false;
    }

    else if (otp !== sOTPCode) {
        serror.innerHTML = "";
        serror.style.backgroundColor = "transparent";
        alert("Invalid OTP ❌");
        return false;
    }

    else {
        serror.innerHTML = "";
        serror.style.backgroundColor = "transparent";


        axios.post("http://localhost:8001/api/enquery/insert", formdata)
            .then((res) => {
                alert("Your information has been submitted successfully. We will contact you soon! ✅");

                console.log(res.data);

                formenquery.reset();
            })
            .catch((err) => {
                console.log(err);
                alert("Error saving data!");
            });

        return true;

    }
});

//<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
