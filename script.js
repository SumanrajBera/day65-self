const svg = document.querySelector("svg")
const path1 = document.querySelector("path#line1")
const path2 = document.querySelector("path#text")
const path3 = document.querySelector("path#line2")

let path1Length = path1.getTotalLength();
let path2Length = path2.getTotalLength();
let path3Length = path3.getTotalLength();

console.log(path2.style.strokeDasharray);

path1.style.strokeDasharray = path1Length;
path1.style.strokeDashoffset = -path1Length;

path2.style.strokeDasharray = path2Length;
path2.style.strokeDashoffset = -path2Length;

path3.style.strokeDasharray = path3Length;
path3.style.strokeDashoffset = -path3Length;


let tl = gsap.timeline()


tl.to(path2, {
    strokeDashoffset: 0,
    duration: 1
}).to(path2, {
    fill: "black",
    strokeWidth: "0",
}).to(path1, {
    strokeDashoffset: 0,
    duration: 1
}).to(path3, {
    strokeDashoffset: 0,
    duration: 1,
}, "<")