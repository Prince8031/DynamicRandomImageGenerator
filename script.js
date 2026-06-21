const img =
document.getElementById("image");


const btn =
document.getElementById("btn");



btn.onclick=()=>{


img.src=

`https://picsum.photos/600/400?random=${Math.random()}`;


}