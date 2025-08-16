//var kuchbhi = document.querySelector('button');


//var firstimg = document.querySelector("#abcd");
//var secimg = document.querySelector(".abcd");

//var firsth3 = document.querySelector("#defg");
//var sech3 = document.querySelector(".defg");

//var kuch = document.querySelector('button');
//kuch.textContent="starting in 3 seconds";
//var h1 = document.querySelector("h1");
//h1.innerHTML += '<i>hello</i>';
//var h1 = documnet.querySelector("h1");
//h1.classList.add('makeitred');
//var h1 = document.createElement('h1');
//h1.textContent ="hey";
//h1.classList.add("makeitred")
//document.querySelector("body").appendChild(h1)
//var img = document.createElement("img");
//img.src='https://media.defense.gov/2019/Apr/16/2002117218/1280/1280/0/081014-D-FW736-001C.JPG';
//document.querySelector("body").appendChild(img);
//document.querySelector("body").removeChild(img);
//var btn = document.querySelector("button");
//btn.addEventListener(mouseover, function(){
  //  btn.textContent ="starting...";
    //btn.style.backgroundColor ="red";
//});
/*var tl = gsap.timeline()
tl.to("#box1",{
    x:1200,
    rotate:360,
    backgroundColor:"blue",
    duration:2,
    scale:0.5
})
tl.to("#box2",{
    x:1200,
    rotate:360,
    backgroundColor:"green",
    duration:2,
    scale:0.5
})
tl.to("#box3",{
    x:1200,
    rotate:360,
    backgroundColor:"yellow",
    duration:2,
    scale:0.5
})*/
var tl = gsap.timeline()
tl.from("#nav h3",{
    y:-50,
    opacity:0,
    delay:0.4,
    duration:1,
    stagger:0.4
})
tl.from("#main h1",{
    x:-500,
    opacity:0,
    duration:0.8,
    stagger:0.4
})
tl.from("img",{
    x:100,
    rotate:45,
    opacity:0,
    duration:0.5
})