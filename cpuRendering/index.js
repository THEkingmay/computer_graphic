// ทำบน CPU

const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
const imageData = ctx.createImageData(canvas.width, canvas.height); // สำหรับเก็บข้อมูลพิกเซล
const data = imageData.data; // array ที่เก็บข้อมูลสีของพิกเซล (RGBA)


const putPixel = (x,y,r,g,b,a) =>{
    if(x<0 || x>=canvas.width || y<0 || y>=canvas.height)
        return
    const index = (y*canvas.width+x) * 4 
    data[index] = r
    data[index+1] = g
    data[index+2] = b
    data[index+3] = a

ctx.putImageData(imageData, 0, 0);
}

function drawLine(x1, y1, x2, y2, r, g, b, a) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    if (Math.abs(dx) > Math.abs(dy)) { // Iterate along x
        const m = dy / dx;
        const c = y1 - m * x1;
        for (let x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) {
            const y = Math.round(m * x + c);
            putPixel(x, y, r, g, b, a);
        }
    } else { // Iterate along y
        const m = dx / dy; // Reciprocal slope for y-iteration
        const c = x1 - m * y1;
        for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
            const x = Math.round(m * y + c);
            putPixel(x, y, r, g, b, a);
        }
    }
    ctx.putImageData(imageData, 0, 0); // อัปเดตหลังจากวาดเสร็จ
}

drawLine(10,10,190,190,255,0,0,255)
drawLine(10,190,190,10,255,0,0,255)

function drawLRect(x1, y1, x2, y2){
    drawLine(x1,y1,x2 , y1 , 255,0,0,255)
    drawLine(x1,y1,x1,y2 , 0 ,255,0,255)
    drawLine(x2,y2, x2 , y1 , 0,0,255,255)
    drawLine(x2,y2 , x1 , y2 , 0,255,255,255)
}

drawLRect(10,10,190,190)


function drawCircle(xc, yc, radius, r, g, b, a) {
    for (let angle = 0; angle < 360; angle++) {
        const rad = angle * Math.PI / 180;
        const x = Math.round(xc + radius * Math.cos(rad));
        const y = Math.round(yc + radius * Math.sin(rad));
        putPixel(x, y, r, g, b, a);
    }
    ctx.putImageData(imageData, 0, 0);
}

// ตัวอย่างการเรียกใช้งาน:
// drawCircle(100,100, 80, 255, 0, 255, 255); // วงกลมสีชมพู

let posX=0
let dir=1;
function animate(){
    console.log(posX)
    if(posX>200){
        dir=-1
    }else if(posX<0) {
        dir=1
    }
    posX+=dir
    drawCircle(posX , 100, 21, 255, 255, 255, 255);
    drawCircle(posX , 100, 20, 255, 0, 255, 255);
    requestAnimationFrame(animate) // เป็นการเรียกใช้ฟังก์ชันตลอดเวลา
}
animate()