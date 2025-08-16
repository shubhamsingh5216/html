//function divide(a,b){
//    try{
//        if(b == 0){
//            throw Error("koi gadbad hui");
//        }
//        console.log(a/b);
//    }
//    catch(err){
//        console.log(err);
//    }
//}
//divide(12,0//);
const yourevent = new Event("gharjaao");
document.querySelector("button")
.addEventListener("gharjaao", function(){
    alert("jaa raha hu");
})
document.querySelector("button").dispatchEvent();