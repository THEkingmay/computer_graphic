const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

let X_len = 0.05;           // ความเร็วเริ่มต้น
let TIME_GAME = 0;

const score = document.getElementById('score');
const timeGame = document.getElementById('time_game');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
);
camera.position.set(5, 2, 5);

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshNormalMaterial()
);
scene.add(cube);

const cubeAnemy = new THREE.Mesh(
  new THREE.BoxGeometry(1, 5, 1),
  new THREE.MeshNormalMaterial()
);
cubeAnemy.position.x = 10;
scene.add(cubeAnemy);

let velocityY = 0;
let isJumping = false;

window.addEventListener('keydown', (e) => {
  if (e.key === "1" && !isJumping) {
    velocityY = 0.3;
    isJumping = true;
  }
});

let count = 0;
let last_time = 0;

const animate = (t) => {
  const delta = t - last_time;
  last_time = t;

  // เพิ่มเวลาเกม
  TIME_GAME += delta;

  // ทุก ๆ 700 ms เพิ่มความเร็วขึ้นเล็กน้อย
  if (TIME_GAME >=20) {
    TIME_GAME = 0;
    X_len += 1;
  }

  timeGame.innerText = `time: ${(t / 1000).toFixed(2)}s`;

  // แรงโน้มถ่วง
  if (isJumping) {
    cube.position.y += velocityY;
    velocityY -= 0.01;

    if (cube.position.y <= 0) {
      cube.position.y = 0;
      velocityY = 0;
      isJumping = false;
    }
  }

  // ขยับกล้องและผู้เล่น
  camera.position.x += X_len;
  cube.position.x += X_len;

  // ศัตรูวิ่งสวนมา
  cubeAnemy.position.x -= X_len;

  // ตรวจสอบการชน
  const dx = Math.abs(cube.position.x - cubeAnemy.position.x);
  const dy = Math.abs(cube.position.y - cubeAnemy.position.y);

  if (dx < 1 && dy < 2.5) {
    alert("Game Over");
    return;
  }

  // ถ้าศัตรูพ้นหน้าจอแล้ว ให้เกิดใหม่ และบวกคะแนน
  if (cubeAnemy.position.x < cube.position.x - 5) {
    cubeAnemy.position.x = cube.position.x + 14;
    score.innerText = `score: ${++count}`;
  }
   requestAnimationFrame(animate);
  renderer.render(scene, camera);
};

animate();
