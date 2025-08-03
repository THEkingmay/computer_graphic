// Three js ทำงานที่ GPU พวก 3D

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight); // กำหนดขนาดของ Renderer ให้เท่ากับขนาดหน้าจอเบราว์เซอร์
document.body.appendChild(renderer.domElement); // เพิ่ม Canvas ของ Renderer เข้าไปใน body ของ HTML

const scene = new THREE.Scene(); // สร้างตาราง 
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000); // สร้างกล้อง


camera.position.z =7; // ถอยหลังจากกล้องมา 5 เมตร
camera.position.y=2 

camera.position.x=0// !!ออกสอบ จำไว้ กล้องขยับแต่กล่องอยู่ที่เดิม

const geometry = new THREE.BoxGeometry(1, 1, 1); // สร้างกล่องขนาด 1x1x1 หน่วย ได้ vertec 8 จุด
const cube = new THREE.Mesh(geometry); // โยน geometry 8 จุด เข้าไปสร้างเป็น mesh
scene.add(cube); // เพิ่ม cute เข้าไปใน scene

const cube2 = new THREE.Mesh(geometry); // โยน geometry 8 จุด เข้าไปสร้างเป็น mesh
cube2.position.x=2
cube2.position.z=-5
scene.add(cube2); // เพิ่ม cute เข้าไปใน scene

const circleGeo =new THREE.SphereGeometry(0.5 ,32,10)
const circle = new THREE.Mesh(circleGeo)
circle.position.y=2
scene.add(circle)

renderer.render(scene, camera); // แปลง data ให้ตามองเห็น 

function animate(t) {
    cube.rotation.x = t * 0.005; // หมุนกล่องตามแกน x
    cube.rotation.y = t * 0.005; // หมุนกล่องตามแกน y
    renderer.render(scene, camera);
    requestAnimationFrame(animate); // เรียกใช้ฟังก์ชัน animate ต่อไป
}
animate(0);