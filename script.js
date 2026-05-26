function checkPassword(){

    let password = document.getElementById("password").value;

    let strength = 0;

    let suggestions = [];

    // Length Check
    if(password.length >= 8){
        strength++;
    }
    else{
        suggestions.push("Use at least 8 characters");
    }

    // Uppercase Check
    if(/[A-Z]/.test(password)){
        strength++;
    }
    else{
        suggestions.push("Add uppercase letters");
    }

    // Lowercase Check
    if(/[a-z]/.test(password)){
        strength++;
    }
    else{
        suggestions.push("Add lowercase letters");
    }

    // Number Check
    if(/[0-9]/.test(password)){
        strength++;
    }
    else{
        suggestions.push("Add numbers");
    }

    // Special Character Check
    if(/[!@#$%^&*]/.test(password)){
        strength++;
    }
    else{
        suggestions.push("Add special characters");
    }

    let result = document.getElementById("result");

    if(strength <= 2){
        result.innerHTML = "Weak Password";
        result.style.color = "red";
    }
    else if(strength <= 4){
        result.innerHTML = "Medium Password";
        result.style.color = "orange";
    }
    else{
        result.innerHTML = "Strong Password";
        result.style.color = "green";
    }

    let suggestionList = document.getElementById("suggestions");

    suggestionList.innerHTML = "";

    suggestions.forEach(function(item){
        let li = document.createElement("li");
        li.textContent = item;
        suggestionList.appendChild(li);
    });
}