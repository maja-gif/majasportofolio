function myFunction() {
    document.getElementById("demo").textContent = "hey girl!";
    if (document.getElementById("demo").style.display == "block") {
        document.getElementById("demo").style.display = "none";
    }
    else {document.getElementById("demo").style.display = "block";}
    
}

function background() {
    if (    document.body.style.backgroundColor == "pink"){
            document.body.style.backgroundColor = "white";
    }
    else {
        document.body.style.backgroundColor = "pink";
    }
}