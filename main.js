function HandleForm() {
    var input1 = document.getElementById("input1").value.trim();
    var input2 = document.getElementById("input2").value.trim();
    var password1 = document.getElementById("password1").value.trim();
    var password2 = document.getElementById("password2").value.trim();
    var resultDiv = document.getElementById("result");

        resultDiv.setAttribute("class", "text-center alert alert-danger mb-3");
        document.getElementById("btn").setAttribute("class" , "btn btn-danger btn-block")

    if (input1 === "" || input2 === "" || password1 === "" || password2 === "") {
        resultDiv.innerHTML = "<p style='color:red;'>Enter data in all fields</p>";
        return false;
    }

    if (input1.length < 5 || input1.length > 15) {
        resultDiv.innerHTML = "<p style='color:red;'>Name must be between 5 and 15 characters</p>";
        return false;
    }

    if (input2.indexOf("@", 2) === -1) {
        resultDiv.innerHTML = "<p style='color:red;'>Please enter a valid email</p>";
        return false;
    }

    if (password1.length < 8) {
        resultDiv.innerHTML = "<p style='color:red;'>Password is too weak (minimum 8 characters)</p>";
        return false;
    }

    if (password1 !== password2) {
        resultDiv.innerHTML = "<p style='color:red;'>Passwords do not match</p>";
        return false;
    }

else
    {
   return true;
    }    

}