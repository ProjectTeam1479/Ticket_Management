function visable(){
    var un = document.getElementById("uname").Value;
    var unp = /^[a-z A-Z]+$/;
    if(un = " "){
        document.getElementById("msg1").innerText="Username cannot be the empty";
        return false;
    }
    if(un.match(unp))
        true;
    else {
        document.getElementById("msg1").innerText="The user name must be the upper letters";
        return false;
    }
    if(un.length > 3){
        document.getElementById("msg1").innerText="The username must be grater then 3";
        return false;
    }
    if(un.length < 8){
        document.getElementById("msg1").innerText="The username must be lessthan 8 char";
        return false;
        if(mail === " "){
            document.getElementById("msg1").innerText="The email cont be empty";
            return false;
        }
        if(email.match(email))
           return true;
        else{
            document.getElementById("msg1").innerText="The email must be @ char"
            return false;
        }
        
    }
    return true;
}