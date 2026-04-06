let canvas=document.getElementById("canvas")
let ctx=canvas.getContext("2d")
let color=document.querySelectorAll(".color")
let clear=document.querySelector("#del")
let undo=document.querySelector("#undo")
let redo=document.querySelector("#redo")
let randomcolor=document.querySelector("#colorpick")
let thick=document.querySelector("#volume")
let highlight=document.querySelector("#high")
let pen=document.querySelector("#pen")
let eraser=document.querySelector("#eraser")
let square=document.querySelector("#square")
let rectangle=document.querySelector("#rect")
let circle=document.querySelector("#circle")


let mode="pen"


let iserase=false;

let imagedata=[];
let redodata=[];
let linew=3

canvas.width=1400
canvas.height=650

let initial=ctx.getImageData(0,0,canvas.width,canvas.height)
imagedata.push(initial)
let starts={};
let isdraw=false;
let currentcolor='black';
//pc
canvas.addEventListener("mousedown",start)
canvas.addEventListener("mousemove",draw);
canvas.addEventListener("mouseup",stop);

//touchscreen
canvas.addEventListener("touchstart",start)
canvas.addEventListener("touchmove",draw);
canvas.addEventListener("touchend",stop);

function start(e){
    isdraw=true;
    ctx.beginPath();
    
    const rect=canvas.getBoundingClientRect();
    starts.x=e.clientX-rect.left
    starts.y=e.clientY-rect.top
    console.log(rect,rect.left,rect.right)
    ctx.moveTo(starts.x,starts.y);
}
function draw(e){
    if(!isdraw){
        return;
    }
    ctx.globalAlpha=1;
    ctx.lineWidth=linew
    ctx.lineCap="round"
    ctx.lineJoin="round"
    const rect=canvas.getBoundingClientRect();
    let x=e.clientY-rect.left
    let y=e.clientY-rect.top
    if (mode === "square" || mode === "rectangle" || mode === "circle") {
        ctx.putImageData(imagedata[imagedata.length - 1], 0, 0);
    }
    if(mode==="light" || mode ==="highlight"){
        ctx.lineTo(e.clientX-rect.left,e.clientY-rect.top)
        ctx.stroke()
    }
    if(mode==="highlight"){
        ctx.lineTo(e.clientX-rect.left,e.clientY-rect.top);
        ctx.globalAlpha=0.1
        ctx.lineWidth=linew*3;
        ctx.stroke();

    }
    else{
        ctx.globalAlpha = 1;
    }
    if(iserase){
        ctx.lineTo(e.clientX-rect.left,e.clientY-rect.top);
        ctx.globalCompositeOperation="destination-out"
        ctx.lineWidth=linew
         ctx.stroke();
    }
    else{
        ctx.globalCompositeOperation = "source-over";
    }

    if(mode==="pen"){
        // ctx.globalAlpha=1
        ctx.lineTo(e.clientX-rect.left,e.clientY-rect.top);
        ctx.stroke();
    } 

    else if(mode==="square"){
        let size=Math.min(Math.abs(x-starts.x),Math.abs(y-starts.y))

        ctx.strokeRect(starts.x,starts.y,size,size)
    }

    else if(mode==="rectangle"){
        ctx.strokeRect(starts.x,starts.y,x-starts.x,y-starts.y)

    }
    
    else if(mode==="circle"){
        let radius = Math.sqrt(
            Math.pow(x - starts.x, 2) + Math.pow(y - starts.y, 2)
        );

        ctx.beginPath();
        ctx.arc(starts.x, starts.y, radius, 0, Math.PI * 2);
        // ctx.stroke();
    }

    // ctx.lineTo(e.clientX-rect.left,e.clientY-rect.top);
    ctx.strokeStyle=currentcolor;
    ctx.stroke();
    
}
function stop(e){
    isdraw=false;
    mode="pen";
    // iserase=false;
    // imagedata.push(ctx.imagedata)
    ctx.globalAlpha=1;
    let image=ctx.getImageData(0,0,canvas.width,canvas.height)
    if(image!=undefined){
        imagedata.push(image)
    }
    redodata=[];

}
for(let i=0;i<color.length;i++){
    color[i].addEventListener('click',(e)=>{
        currentcolor=color[i].id

    })
}
clear.addEventListener("click",(e)=>{
    ctx.clearRect(0,0,canvas.width,canvas.height)
})
undo.addEventListener("click",(e)=>{
    let image;
    if(imagedata.length>1){
        let last=imagedata.pop()
        redodata.push(last)
        image=imagedata[imagedata.length-1]
    }
    else{
        image=imagedata.pop();
    }
    ctx.putImageData(image,0,0)
})
redo.addEventListener("click",(e)=>{
    if(redodata.length>0){
        let image=redodata.pop()
        imagedata.push(image)
        ctx.putImageData(image,0,0)
    }
})
thick.addEventListener("change",(e)=>{
    console.log(e.target.value)
    linew=e.target.value
})
highlight.addEventListener("click",(e)=>{
    mode="highlight";
})
pen.addEventListener("click",(e)=>{
    mode="pen";
    console.log(mode)
    iserase=false;

})
randomcolor.addEventListener("input",(e)=>{
    currentcolor=e.target.value;
})
eraser.addEventListener("click",(e)=>{
    iserase=true;
    
})
square.addEventListener("click",(e)=>{
    mode="square"
    iserase=false;
})
rectangle.addEventListener("click",(e)=>{
    mode="rectangle"
    iserase=false;
})
circle.addEventListener("click",(e)=>{
    mode="circle"
    iserase=false;
})