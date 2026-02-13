import * as THREE from "https://esm.sh/three";
import { OrbitControls } from "https://esm.sh/three/addons/controls/OrbitControls.js";
import { TrackballControls } from "https://esm.sh/three/addons/controls/TrackballControls.js";
import { HDRLoader } from "https://esm.sh/three/addons/loaders/HDRLoader.js";
import { GLTFLoader } from "https://esm.sh/three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "https://esm.sh/three/addons/loaders/DRACOLoader.js";
import { animate, spring, stagger } from "https://esm.sh/animejs";

//-----------------------Human Eye----------------------------

const canvas = document.getElementById("webgl");
const scene = new THREE.Scene();
const textureLoader = new THREE.TextureLoader();
const objectContainer = document.querySelector(".model-3d-container");
const annotations = document.querySelector("#annotations");
const annotationsBtn = document.querySelector("#annotations-btn");
const markers = document.querySelectorAll(".annotation");
const markerText = document.querySelectorAll(".annotationText");

const sizes = {
  width: objectContainer.offsetWidth,
  height: objectContainer.offsetHeight
};
const autoRotate = document.getElementById("rotate-btn");
const annotation_1 = document.querySelector("#circle-marker-1");
const annotation_1_text = document.querySelector("#annotation-text-1");
const annotation_2 = document.querySelector("#circle-marker-2");
const annotation_2_text = document.querySelector("#annotation-text-2");
const annotation_3 = document.querySelector("#circle-marker-3");
const annotation_3_text = document.querySelector("#annotation-text-3");
const annotation_4 = document.querySelector("#circle-marker-4");
const annotation_4_text = document.querySelector("#annotation-text-4");
const annotation_5 = document.querySelector("#circle-marker-5");
const annotation_5_text = document.querySelector("#annotation-text-5");
const annotation_6 = document.querySelector("#circle-marker-6");
const annotation_6_text = document.querySelector("#annotation-text-6");
const annotation_7 = document.querySelector("#circle-marker-7");
const annotation_7_text = document.querySelector("#annotation-text-7");
const annotation_8 = document.querySelector("#circle-marker-8");
const annotation_8_text = document.querySelector("#annotation-text-8");
let spriteBehindObject1,
  spriteBehindObject2,
  spriteBehindObject3,
  spriteBehindObject4,
  spriteBehindObject5,
  spriteBehindObject6,
  spriteBehindObject7,
  spriteBehindObject8;

const clock = new THREE.Clock();

const progressRing = document.getElementById("progress-ring");
const loading = document.getElementById("loader");
const loadingManager = new THREE.LoadingManager();

loadingManager.onProgress = function (url, loaded, total) {
  progressRing.value = Math.trunc((loaded / total) * 100);
  progressRing.textContent = Math.trunc((loaded / total) * 100) + "%";
};

const loader1 = new GLTFLoader(loadingManager);
const loader2 = new HDRLoader(loadingManager);
const dracoLoader1 = new DRACOLoader();

dracoLoader1.setDecoderPath("https://www.gstatic.com/draco/v1/decoders/");
loader1.setDRACOLoader(dracoLoader1);

const gltf_1 = await loader1.loadAsync(
  "https://assets.codepen.io/9400490/human_eye_2.glb"
);
scene.add(gltf_1.scene);

const envMap = await loader2.loadAsync(
  "https://assets.codepen.io/9400490/indoor-1.hdr"
);
envMap.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = envMap;

loadingManager.onLoad = function () {
  loading.style.display = "none";
};

let model = gltf_1.scene;
animate(model.rotation, {
  y: Math.PI * 2,
  duration: 1400,
  delay: 400,
  ease: "inOut(4)"
});
animate(model.scale, {
  x: [0, 1],
  y: [0, 1],
  z: [0, 1],
  duration: 1400,
  delay: 400,
  ease: "inOut(4)"
});
animate(".model-3d-controls", {
  top: "15px",
  delay: 1200,
  ease: spring({
    bounce: 0.6,
    duration: 500
  })
});

const vessels = gltf_1.scene.getObjectByName("blood-vessels");
const gland_1 = gltf_1.scene.getObjectByName("nasolacrimal-duct");
const gland_2a = gltf_1.scene.getObjectByName("lacrimal-gland");
const gland_2b = gltf_1.scene.getObjectByName("Lacrimal-gland-palpebral");
const choroid = gltf_1.scene.getObjectByName("choroid");
const sclera = gltf_1.scene.getObjectByName("sclera");
const fibers = gltf_1.scene.getObjectByName("zonular-fibers");
const muscle_1 = gltf_1.scene.getObjectByName("ciliary-processes");
const muscle_2 = gltf_1.scene.getObjectByName("ciliary-muscles");
const muscle_3 = gltf_1.scene.getObjectByName("inferior-oblique");
const muscle_4 = gltf_1.scene.getObjectByName("superior-oblique");
const muscle_5 = gltf_1.scene.getObjectByName("inferor-rectus");
const muscle_6 = gltf_1.scene.getObjectByName("medial-rectus");
const muscle_7 = gltf_1.scene.getObjectByName("superior-rectus");
const muscle_8 = gltf_1.scene.getObjectByName("common-tendinous-ring");
const iris = gltf_1.scene.getObjectByName("iris");
const cornea = gltf_1.scene.getObjectByName("cornea");
const pupil = gltf_1.scene.getObjectByName("pupil");
const pupil_2 = gltf_1.scene.getObjectByName("papillary-sphincteer");
const lens = gltf_1.scene.getObjectByName("lens");

const camera = new THREE.PerspectiveCamera(
  7,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.set(0, 0, 5);
scene.add(camera);

const light1 = new THREE.HemisphereLight(0xffffff, 0x000000, 3);
scene.add(light1);

const controls1 = new OrbitControls(camera, canvas);
controls1.autoRotateSpeed = 1.5;
controls1.enableDamping = true;
controls1.dampingFactor = 0.08;
controls1.enableZoom = false;
controls1.zoomSpeed = 0.25;
controls1.enablePan = false;
controls1.minDistance = 2;
controls1.maxDistance = 8;

const controls2 = new TrackballControls(camera, canvas);
controls2.noRotate = true;
controls2.noPan = true;
controls2.noZoom = false;
controls2.zoomSpeed = 1.5;

const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true,
  alpha: true
});

renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMappingExposure = 0.85;

const texture = textureLoader.load(
  "https://assets.codepen.io/9400490/crosshairs-black.svg"
);

const spriteMaterial = new THREE.SpriteMaterial({
  map: texture,
  alphaTest: 0.5,
  transparent: true,
  depthTest: false,
  depthWrite: false
});

const sprite1 = new THREE.Sprite(spriteMaterial);
sprite1.position.set(0.15, 0.15, 0.15);
sprite1.scale.set(0.05, 0.05, 0);
sprite1.material.opacity = 0;

const sprite2 = new THREE.Sprite(spriteMaterial);
sprite2.position.set(0.18, 0, 0.1);
sprite2.scale.set(0.05, 0.05, 0);

const sprite3 = new THREE.Sprite(spriteMaterial);
sprite3.position.set(-0.15, 0.16, 0.03);
sprite3.scale.set(0.05, 0.05, 0);

const sprite4 = new THREE.Sprite(spriteMaterial);
sprite4.position.set(-0.14, -0.08, 0.02);
sprite4.scale.set(0.05, 0.05, 0);

const sprite5 = new THREE.Sprite(spriteMaterial);
sprite5.position.set(0.05, 0.1, 0.1);
sprite5.scale.set(0.05, 0.05, 0);

const sprite6 = new THREE.Sprite(spriteMaterial);
sprite6.position.set(-0.08, 0, 0.12);
sprite6.scale.set(0.05, 0.05, 0);

const sprite7 = new THREE.Sprite(spriteMaterial);
sprite7.position.set(-0.06, 0.06, -0.12);
sprite7.scale.set(0.05, 0.05, 0);

const sprite8 = new THREE.Sprite(spriteMaterial);
sprite8.position.set(0.03, 0, -0.2);
sprite8.scale.set(0.05, 0.05, 0);

scene.add(sprite1);
scene.add(sprite2);
scene.add(sprite3);
scene.add(sprite4);
scene.add(sprite5);
scene.add(sprite6);
scene.add(sprite7);
scene.add(sprite8);

function updateAnnotationOpacity() {
  const meshDistance = camera.position.distanceTo(model.position);
  const spriteDistance1 = camera.position.distanceTo(sprite1.position);
  spriteBehindObject1 = spriteDistance1 > meshDistance;
  const spriteDistance2 = camera.position.distanceTo(sprite2.position);
  spriteBehindObject2 = spriteDistance2 > meshDistance;
  const spriteDistance3 = camera.position.distanceTo(sprite3.position);
  spriteBehindObject3 = spriteDistance3 > meshDistance;
  const spriteDistance4 = camera.position.distanceTo(sprite4.position);
  spriteBehindObject4 = spriteDistance4 > meshDistance;
  const spriteDistance5 = camera.position.distanceTo(sprite5.position);
  spriteBehindObject5 = spriteDistance5 > meshDistance;
  const spriteDistance6 = camera.position.distanceTo(sprite6.position);
  spriteBehindObject6 = spriteDistance6 > meshDistance;
  const spriteDistance7 = camera.position.distanceTo(sprite7.position);
  spriteBehindObject7 = spriteDistance7 > meshDistance;
  const spriteDistance8 = camera.position.distanceTo(sprite8.position);
  spriteBehindObject8 = spriteDistance8 > meshDistance;
}

function updateScreenPosition() {
  const annotation1 = document.querySelector("#annotation-1");
  const annotation2 = document.querySelector("#annotation-2");
  const annotation3 = document.querySelector("#annotation-3");
  const annotation4 = document.querySelector("#annotation-4");
  const annotation5 = document.querySelector("#annotation-5");
  const annotation6 = document.querySelector("#annotation-6");
  const annotation7 = document.querySelector("#annotation-7");
  const annotation8 = document.querySelector("#annotation-8");
  const canvas = document.getElementById("webgl");
  const vector1 = new THREE.Vector3(
    sprite1.position.x,
    sprite1.position.y,
    sprite1.position.z
  );
  const vector2 = new THREE.Vector3(
    sprite2.position.x,
    sprite2.position.y,
    sprite2.position.z
  );
  const vector3 = new THREE.Vector3(
    sprite3.position.x,
    sprite3.position.y,
    sprite3.position.z
  );
  const vector4 = new THREE.Vector3(
    sprite4.position.x,
    sprite4.position.y,
    sprite4.position.z
  );
  const vector5 = new THREE.Vector3(
    sprite5.position.x,
    sprite5.position.y,
    sprite5.position.z
  );
  const vector6 = new THREE.Vector3(
    sprite6.position.x,
    sprite6.position.y,
    sprite6.position.z
  );
  const vector7 = new THREE.Vector3(
    sprite7.position.x,
    sprite7.position.y,
    sprite7.position.z
  );
  const vector8 = new THREE.Vector3(
    sprite8.position.x,
    sprite8.position.y,
    sprite8.position.z
  );
  vector1.project(camera);
  vector1.x = Math.round(
    (0.5 + vector1.x / 2) * (canvas.width / window.devicePixelRatio)
  );
  vector1.y = Math.round(
    (0.5 - vector1.y / 2) * (canvas.height / window.devicePixelRatio)
  );
  annotation1.style.top = `${vector1.y}px`;
  annotation1.style.left = `${vector1.x}px`;
  annotation1.style.opacity = spriteBehindObject1 ? 0.3 : 1;

  vector2.project(camera);
  vector2.x = Math.round(
    (0.5 + vector2.x / 2) * (canvas.width / window.devicePixelRatio)
  );
  vector2.y = Math.round(
    (0.5 - vector2.y / 2) * (canvas.height / window.devicePixelRatio)
  );
  annotation2.style.top = `${vector2.y}px`;
  annotation2.style.left = `${vector2.x}px`;
  annotation2.style.opacity = spriteBehindObject2 ? 0.3 : 1;

  vector3.project(camera);
  vector3.x = Math.round(
    (0.5 + vector3.x / 2) * (canvas.width / window.devicePixelRatio)
  );
  vector3.y = Math.round(
    (0.5 - vector3.y / 2) * (canvas.height / window.devicePixelRatio)
  );
  annotation3.style.top = `${vector3.y}px`;
  annotation3.style.left = `${vector3.x}px`;
  annotation3.style.opacity = spriteBehindObject3 ? 0.3 : 1;

  vector4.project(camera);
  vector4.x = Math.round(
    (0.5 + vector4.x / 2) * (canvas.width / window.devicePixelRatio)
  );
  vector4.y = Math.round(
    (0.5 - vector4.y / 2) * (canvas.height / window.devicePixelRatio)
  );
  annotation4.style.top = `${vector4.y}px`;
  annotation4.style.left = `${vector4.x}px`;
  annotation4.style.opacity = spriteBehindObject4 ? 0.3 : 1;

  vector5.project(camera);
  vector5.x = Math.round(
    (0.5 + vector5.x / 2) * (canvas.width / window.devicePixelRatio)
  );
  vector5.y = Math.round(
    (0.5 - vector5.y / 2) * (canvas.height / window.devicePixelRatio)
  );
  annotation5.style.top = `${vector5.y}px`;
  annotation5.style.left = `${vector5.x}px`;
  annotation5.style.opacity = spriteBehindObject5 ? 0.3 : 1;

  vector6.project(camera);
  vector6.x = Math.round(
    (0.5 + vector6.x / 2) * (canvas.width / window.devicePixelRatio)
  );
  vector6.y = Math.round(
    (0.5 - vector6.y / 2) * (canvas.height / window.devicePixelRatio)
  );
  annotation6.style.top = `${vector6.y}px`;
  annotation6.style.left = `${vector6.x}px`;
  annotation6.style.opacity = spriteBehindObject6 ? 0.3 : 1;

  vector7.project(camera);
  vector7.x = Math.round(
    (0.5 + vector7.x / 2) * (canvas.width / window.devicePixelRatio)
  );
  vector7.y = Math.round(
    (0.5 - vector7.y / 2) * (canvas.height / window.devicePixelRatio)
  );
  annotation7.style.top = `${vector7.y}px`;
  annotation7.style.left = `${vector7.x}px`;
  annotation7.style.opacity = spriteBehindObject7 ? 0.3 : 1;

  vector8.project(camera);
  vector8.x = Math.round(
    (0.5 + vector8.x / 2) * (canvas.width / window.devicePixelRatio)
  );
  vector8.y = Math.round(
    (0.5 - vector8.y / 2) * (canvas.height / window.devicePixelRatio)
  );
  annotation8.style.top = `${vector8.y}px`;
  annotation8.style.left = `${vector8.x}px`;
  annotation8.style.opacity = spriteBehindObject8 ? 0.3 : 1;
}

annotation_1.addEventListener("click", () => {
  if (annotation_1_text.style.display == "block") {
    annotation_1_text.style.display = "none";
  } else {
    annotation_1_text.style.display = "block";
    animate(camera.position, {
      x: 1,
      y: 1,
      z: 2,
      ease: "inOut(4)",
      duration: 1800
    });
  }
});

annotation_2.addEventListener("click", () => {
  if (annotation_2_text.style.display == "block") {
    annotation_2_text.style.display = "none";
  } else {
    annotation_2_text.style.display = "block";
    animate(camera.position, {
      x: 2,
      y: -1,
      z: 2,
      ease: "inOut(4)",
      duration: 1800
    });
  }
});

annotation_3.addEventListener("click", () => {
  if (annotation_3_text.style.display == "block") {
    annotation_3_text.style.display = "none";
  } else {
    annotation_3_text.style.display = "block";
    animate(camera.position, {
      x: -1,
      y: 1,
      z: 1,
      ease: "inOut(4)",
      duration: 1800
    });
  }
});

annotation_4.addEventListener("click", () => {
  if (annotation_4_text.style.display == "block") {
    annotation_4_text.style.display = "none";
  } else {
    annotation_4_text.style.display = "block";
    animate(camera.position, {
      x: -1,
      y: -1.5,
      z: 2,
      ease: "inOut(4)",
      duration: 1800
    });
  }
});

annotation_5.addEventListener("click", () => {
  if (annotation_5_text.style.display == "block") {
    annotation_5_text.style.display = "none";
  } else {
    annotation_5_text.style.display = "block";
    animate(camera.position, {
      x: 0.5,
      y: 1,
      z: 1,
      ease: "inOut(4)",
      duration: 1800
    });
  }
});

annotation_6.addEventListener("click", () => {
  if (annotation_6_text.style.display == "block") {
    annotation_6_text.style.display = "none";
  } else {
    annotation_6_text.style.display = "block";
    animate(camera.position, {
      x: -1,
      y: -1,
      z: 1.5,
      ease: "inOut(4)",
      duration: 1800
    });
  }
});

annotation_7.addEventListener("click", () => {
  if (annotation_7_text.style.display == "block") {
    annotation_7_text.style.display = "none";
  } else {
    annotation_7_text.style.display = "block";
    animate(camera.position, {
      x: -1,
      y: 0.4,
      z: 0.2,
      ease: "inOut(4)",
      duration: 1800
    });
  }
});

annotation_8.addEventListener("click", () => {
  if (annotation_8_text.style.display == "block") {
    annotation_8_text.style.display = "none";
  } else {
    annotation_8_text.style.display = "block";
    animate(camera.position, {
      x: -1,
      y: 0.4,
      z: -2,
      ease: "inOut(4)",
      duration: 1800
    });
  }
});

window.addEventListener("resize", () => {
  sizes.width = objectContainer.offsetWidth;
  sizes.height = objectContainer.offsetHeight;
  camera.aspect = sizes.width / sizes.height;
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  camera.updateProjectionMatrix();
  updateScreenPosition();
  updateAnnotationOpacity();
});

function tick() {
  const delta = clock.getDelta();
  controls1.update(delta);
  const target = controls1.target;
  controls2.target.set(target.z, target.y, target.z);
  controls2.update();
  renderer.render(scene, camera);
  updateScreenPosition();
  updateAnnotationOpacity();
  window.requestAnimationFrame(tick);
}

tick();

autoRotate.addEventListener("change", () => {
  if (autoRotate.checked) {
    controls1.autoRotate = true;
  } else {
    controls1.autoRotate = false;
  }
});

annotations.addEventListener("change", () => {
  if (annotations.checked) {
    markers.forEach(function (node) {
      node.style.display = "flex";
    });
  } else {
    markers.forEach(function (node) {
      node.style.display = "none";
    });
    markerText.forEach(function (node) {
      node.style.display = "none";
    });
  }
});

const expandModel = document.getElementById("expand-model");
const btnIcon = document.getElementById("model-btn-icon");

expandModel.addEventListener("change", () => {
  if (expandModel.checked) {
    controls1.autoRotate = false;
    autoRotate.checked = false;
    annotations.checked = false;
    annotations.setAttribute("disabled", "");
    annotationsBtn.setAttribute("disabled", "");
    markers.forEach(function (node) {
      node.style.display = "none";
    });
    markerText.forEach(function (node) {
      node.style.display = "none";
    });
    animate(camera.position, {
      x: 4,
      y: 4,
      z: 4,
      ease: "inOut(4)",
      duration: 1600
    });
    let delayTime;
    if (camera.position.x >= 3.8 && camera.position.x <= 4.2) {
      delayTime = 0;
    } else {
      delayTime = 800;
    }
    animate(
      [
        vessels.position,
        muscle_3.position,
        muscle_4.position,
        muscle_5.position,
        muscle_6.position,
        muscle_7.position,
        muscle_8.position,
        gland_2a.position,
        gland_2b.position
      ],
      {
        x: -0.36,
        duration: 1200,
        delay: delayTime,
        ease: "inOut(4)"
      }
    );
    animate([gland_1.position, sclera.position], {
      x: 0.4,
      duration: 1200,
      delay: delayTime,
      ease: "inOut(4)"
    });
    animate(choroid.position, {
      x: 0.22,
      duration: 1200,
      delay: delayTime,
      ease: "inOut(4)"
    });
    animate(fibers.position, {
      z: 0.08,
      duration: 1200,
      delay: delayTime,
      ease: "inOut(4)"
    });
    animate(muscle_1.position, {
      z: 0.14,
      duration: 1200,
      delay: delayTime,
      ease: "inOut(4)"
    });
    animate(muscle_2.position, {
      z: 0.22,
      duration: 1200,
      delay: delayTime,
      ease: "inOut(4)"
    });
    animate([iris.position, pupil.position, pupil_2.position], {
      z: 0.26,
      duration: 1200,
      delay: delayTime,
      ease: "inOut(4)"
    });
    animate(lens.position, {
      z: 0.32,
      duration: 1200,
      delay: delayTime,
      ease: "inOut(4)"
    });
    animate(cornea.position, {
      z: 0.33,
      duration: 1200,
      delay: delayTime,
      ease: "inOut(4)"
    });
    btnIcon.classList.remove("fa-up-right-and-down-left-from-center");
    btnIcon.classList.add("fa-down-left-and-up-right-to-center");
  } else {
    animate(
      [
        vessels.position,
        muscle_3.position,
        muscle_4.position,
        muscle_5.position,
        muscle_6.position,
        muscle_7.position,
        muscle_8.position,
        gland_2a.position,
        gland_2b.position
      ],
      {
        x: 0,
        duration: 1200,
        ease: "inOut(4)"
      }
    );
    animate([gland_1.position, sclera.position], {
      x: 0,
      duration: 1200,
      ease: "inOut(4)"
    });
    animate(choroid.position, {
      x: 0,
      duration: 1200,
      ease: "inOut(4)"
    });
    animate(fibers.position, {
      z: 0,
      duration: 1200,
      ease: "inOut(4)"
    });
    animate(muscle_1.position, {
      z: 0,
      duration: 1200,
      ease: "inOut(4)"
    });
    animate(muscle_2.position, {
      z: 0,
      duration: 1200,
      ease: "inOut(4)"
    });
    animate([iris.position, pupil.position, pupil_2.position], {
      z: 0,
      duration: 1200,
      ease: "inOut(4)"
    });
    animate(lens.position, {
      z: 0,
      duration: 1200,
      ease: "inOut(4)"
    });
    animate(cornea.position, {
      z: 0,
      duration: 1200,
      ease: "inOut(4)"
    });
    btnIcon.classList.remove("fa-down-left-and-up-right-to-center");
    btnIcon.classList.add("fa-up-right-and-down-left-from-center");
    annotations.removeAttribute("disabled", "");
    annotationsBtn.removeAttribute("disabled", "");
  }
});

const fs_btn = document.getElementById("full-screen-btn");
const container = document.querySelector(".model-3d-container");

fs_btn.addEventListener("click", () => {
  if (!document.fullscreenElement && !document.webkitFullsceenElement) {
    if (annotations.checked) {
      markers.forEach(function (node) {
        node.style.display = "none";
      });
      setTimeout(function () {
        markers.forEach(function (node) {
          node.style.display = "flex";
        });
      }, 800);
    }
    if (container.requestFullscreen) {
      container.requestFullscreen();
      fs_btn.firstChild.classList.remove("fa-expand");
      fs_btn.firstChild.classList.add("fa-compress");
    } else if (container.webkitRequestFullscreen) {
      container.webkitRequestFullscreen;
      fs_btn.firstChild.classList.remove("fa-expand");
      fs_btn.firstChild.classList.add("fa-compress");
    }
  } else {
    if (document.exitFullscreen) {
      fs_btn.firstChild.classList.remove("fa-compress");
      fs_btn.firstChild.classList.add("fa-expand");
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      fs_btn.firstChild.classList.remove("fa-compress");
      fs_btn.firstChild.classList.add("fa-expand");
      document.webkitExitFullscreen();
    }
  }
});

document.addEventListener("fullscreenchange", exitHandler);
document.addEventListener("webkitfullscreenchange", exitHandler);

function exitHandler() {
  if (!document.fullscreenElement && !document.webkitIsFullScreen) {
    fs_btn.firstChild.classList.remove("fa-compress");
    fs_btn.firstChild.classList.add("fa-expand");
  }
}