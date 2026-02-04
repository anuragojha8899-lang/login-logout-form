//REGISTER

function register(){
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword=document.getElementById("confirmPassword").value;

    if(name===""|| email===""||password===""||confirmPassword===""){
       alert("All fields are Required");
        return;
    }
    if(name.length<3){
        alert("Name must be at least 3 characters");
        return;
    }
    
    if(password.length<6){
        alert("Password must be at least 6 characters");
        return;
    }
    

    if(password!==confirmPassword){
        alert("Password do not match");
        return;
    }
    let user={
        name:name,
        email:email,
        password:password
        
    };
   localStorage.setItem("user",JSON.stringify(user));
   alert("Registration successfull");
   window.location.href="index.html"; 

}
//LOGIN
function login(){
    let email=document.getElementById("loginEmail").value;
    let password=document.getElementById("loginPassword").value;
    
    let user= JSON.parse(localStorage.getItem("user"));

    if(user && user.email=== email &&
        user.password===password
    ){
        localStorage.setItem("loggedIn","true");
        window.location.href="dashboard.html";
    }
    else {
        alert("Invalid Email or Password");
    }
    
}
//CHECK LOGIN
function checkLogin(){
    if(localStorage.getItem("loggedIn") !== "true"){
        window.location.href="index.html";
    }
    let user=JSON.parse(localStorage.getItem("user"));
    document.getElementById("welcome").innerText="Welcome,"+user.name;
}
//LOG OUT
function logout(){
    localStorage.removeItem("loggedIn");
    window.location.href="index.html";
}
