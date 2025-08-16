var form = document.querySelector("form");
var inps = document.querySelectorAll('input[type="text"]');
var h4=document.querySelector("h4");
form.addEventListener("submit",function(ev){
    ev.preventDefault();
    inps.forEach(function (inp){
        if(inp.value===''){
        h4.textContent ="error some fields are blank";
        h4.style.color = "Red";
        }
        else{
            h4.textContent ='';
            h4.style.color="black";
        }
    })
})