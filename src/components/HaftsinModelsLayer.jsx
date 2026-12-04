import React, { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping,
  Box3,
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Plane,
  Raycaster,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer
} from "three";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";

const modelUrls = {
  samanu: new URL("../assets/haftsin/bowl-soup.fbx", import.meta.url).href,
  senjed: new URL("../assets/haftsin/grapes.fbx", import.meta.url).href,
  sir: new URL("../assets/haftsin/onion.fbx", import.meta.url).href,
  sib: new URL("../assets/haftsin/apple.fbx", import.meta.url).href,
  somaq: new URL("../assets/haftsin/bowl-cereal.fbx", import.meta.url).href,
  serkeh: new URL("../assets/haftsin/bottle-oil.fbx", import.meta.url).href,
  eggs: new URL("../assets/haftsin/egg.fbx", import.meta.url).href,
  goldfish: new URL("../assets/haftsin/fish.fbx", import.meta.url).href
};

const modelColors = {
  samanu: "#b77936",
  senjed: "#83504c",
  sir: "#f4ead2",
  sib: "#c64637",
  somaq: "#863b3c",
  serkeh: "#927343",
  eggs: "#e7d5bc",
  goldfish: "#e58d3f"
};

function makeMaterial(color, options = {}) {
  return new MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.04, ...options });
}

function addMesh(group, geometry, material, position, rotation = [0, 0, 0]) {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  group.add(mesh);
  return mesh;
}

function makeCustomObject(id) {
  const object = new Group();
  const terracotta = makeMaterial("#b86c4b");
  const green = makeMaterial("#4d873f");
  const leaf = makeMaterial("#82a84d");
  const brass = makeMaterial("#d0a44c", { metalness: 0.62, roughness: 0.28 });
  const ivory = makeMaterial("#fff6dc");
  const red = makeMaterial("#b8473c");

  if (id === "sabzeh") {
    addMesh(object, new CylinderGeometry(.62, .5, .42, 24), terracotta, [0, -.38, 0]);
    addMesh(object, new TorusGeometry(.57, .07, 8, 24), brass, [0, -.16, 0]);
    for (let index = 0; index < 18; index += 1) {
      const angle = index * Math.PI * 2 / 18;
      const height = .55 + (index % 4) * .12;
      const blade = addMesh(object, new ConeGeometry(.09, height, 7), index % 3 ? green : leaf, [Math.cos(angle) * .25, height / 2 - .1, Math.sin(angle) * .25]);
      blade.rotation.z = Math.cos(angle) * .24;
      blade.rotation.x = Math.sin(angle) * .24;
    }
  } else if (id === "sir") {
    for (let index = 0; index < 5; index += 1) {
      const angle = index * Math.PI * 2 / 5;
      addMesh(object, new SphereGeometry(.28, 16, 12), ivory, [Math.cos(angle) * .18, -.03 + (index % 2) * .06, Math.sin(angle) * .18], [0, angle, .25]);
    }
    addMesh(object, new ConeGeometry(.1, .34, 8), green, [0, .34, 0]);
  } else if (id === "mirror") {
    addMesh(object, new BoxGeometry(.8, 1.1, .12), brass, [0, .12, 0]);
    addMesh(object, new BoxGeometry(.61, .83, .035), makeMaterial("#8fc5c3", { metalness: .8, roughness: .12 }), [0, .12, .08]);
    addMesh(object, new BoxGeometry(.28, .12, .24), brass, [0, -.52, 0]);
  } else if (id === "candles") {
    for (const x of [-.3, .3]) {
      addMesh(object, new CylinderGeometry(.08, .1, .72, 12), ivory, [x, -.02, 0]);
      addMesh(object, new ConeGeometry(.13, .3, 10), makeMaterial("#e59d39", { emissive: "#6d2d0b", emissiveIntensity: .16 }), [x, .48, 0]);
      addMesh(object, new CylinderGeometry(.22, .25, .08, 16), brass, [x, -.42, 0]);
    }
  } else if (id === "coins") {
    for (let index = 0; index < 5; index += 1) {
      addMesh(object, new CylinderGeometry(.27, .27, .09, 24), brass, [((index % 3) - 1) * .22, -.2 + Math.floor(index / 3) * .12, (index % 2) * .18], [Math.PI / 2, 0, 0]);
    }
  } else if (id === "hyacinth") {
    addMesh(object, new CylinderGeometry(.34, .27, .32, 18), terracotta, [0, -.39, 0]);
    addMesh(object, new CylinderGeometry(.045, .05, .75, 8), green, [0, .08, 0]);
    for (let index = 0; index < 8; index += 1) {
      const angle = index * Math.PI * 2 / 8;
      addMesh(object, new SphereGeometry(.13, 12, 10), index % 2 ? makeMaterial("#9474b1") : makeMaterial("#b493cf"), [Math.cos(angle) * .16, .43 + (index % 3) * .1, Math.sin(angle) * .16]);
    }
    for (const side of [-1, 1]) addMesh(object, new ConeGeometry(.11, .55, 8), leaf, [side * .2, -.03, 0], [0, 0, side * .65]);
  } else if (id === "poetry") {
    addMesh(object, new BoxGeometry(.9, .16, .68), red, [0, -.3, 0]);
    addMesh(object, new BoxGeometry(.82, .13, .62), ivory, [0, -.15, 0]);
    addMesh(object, new BoxGeometry(.9, .15, .68), makeMaterial("#276c68"), [0, -.02, 0]);
    addMesh(object, new BoxGeometry(.04, .34, .04), brass, [0, -.12, .34]);
  } else if (id === "eggs") {
    [-.28, 0, .28].forEach((x, index) => addMesh(object, new SphereGeometry(.24, 16, 12), [ivory, red, makeMaterial("#6b9b66")][index], [x, 0, 0], [0, 0, .18]));
  } else if (id === "goldfish") {
    addMesh(object, new SphereGeometry(.42, 20, 14), makeMaterial("#6ca8a3", { transparent: true, opacity: .24, metalness: .1 }), [0, -.22, 0]);
    addMesh(object, new SphereGeometry(.18, 14, 12), makeMaterial("#e58d3f"), [0, -.2, 0]);
    addMesh(object, new ConeGeometry(.16, .3, 3), makeMaterial("#e58d3f"), [-.25, -.2, 0], [0, 0, Math.PI / 2]);
  } else {
    addMesh(object, new SphereGeometry(.36, 20, 16), red, [0, 0, 0]);
  }
  return object;
}

function normalizeModel(model, itemId) {
  model.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      if (child.material) {
        const hasMultipleMaterials = Array.isArray(child.material);
        const materials = hasMultipleMaterials ? child.material : [child.material];
        const coloredMaterials = materials.map((material) => {
          const colored = material.clone();
          colored.map = null;
          colored.color?.set(modelColors[itemId]);
          colored.roughness = 0.58;
          colored.metalness = 0.03;
          colored.needsUpdate = true;
          return colored;
        });
        child.material = hasMultipleMaterials ? coloredMaterials : coloredMaterials[0];
      }
    }
  });
  const bounds = new Box3().setFromObject(model);
  const size = bounds.getSize(new Vector3());
  const maxDimension = Math.max(size.x, size.y, size.z) || 1;
  model.scale.setScalar(1.65 / maxDimension);
  model.updateMatrixWorld(true);
  const normalizedBounds = new Box3().setFromObject(model);
  model.position.sub(normalizedBounds.getCenter(new Vector3()));
  return model;
}

export default function HaftsinModelsLayer({ placed, onReady, onFailure }) {
  const canvasRef = useRef(null);
  const placedRef = useRef(placed);
  const rebuildRef = useRef(null);
  const callbacksRef = useRef({ onReady, onFailure });
  placedRef.current = placed;
  callbacksRef.current = { onReady, onFailure };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    let renderer;
    let observer;
    let disposed = false;

    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = SRGBColorSpace;
      renderer.toneMapping = ACESFilmicToneMapping;
      const scene = new Scene();
      const camera = new PerspectiveCamera(36, 1, .1, 100);
      camera.position.set(0, 8.5, 10);
      camera.lookAt(0, 0, 0);
      scene.add(new HemisphereLight("#fff5db", "#5a4634", 2.2));
      const keyLight = new DirectionalLight("#fff8e9", 3);
      keyLight.position.set(-4, 8, 5);
      scene.add(keyLight);
      const fillLight = new DirectionalLight("#97d8d1", 1.1);
      fillLight.position.set(5, 4, -4);
      scene.add(fillLight);
      const objects = new Group();
      scene.add(objects);
      const raycaster = new Raycaster();
      const tablePlane = new Plane(new Vector3(0, 1, 0), 0);
      const cache = new Map();
      const pendingModels = new Map();
      const failedModels = new Set();
      const loader = new FBXLoader();
      let isReady = false;

      function disposeModel(model) {
        model.traverse((child) => {
          if (!child.isMesh) return;
          child.geometry.dispose();
          if (Array.isArray(child.material)) child.material.forEach((material) => material.dispose());
          else child.material.dispose();
        });
      }

      function loadModel(itemId) {
        if (!modelUrls[itemId] || cache.has(itemId) || pendingModels.has(itemId) || failedModels.has(itemId)) return;
        const request = loader.loadAsync(modelUrls[itemId])
          .then((source) => {
            const model = normalizeModel(source, itemId);
            if (disposed) {
              disposeModel(model);
              return;
            }
            cache.set(itemId, model);
            drawPlacedItems();
          })
          .catch((error) => {
            failedModels.add(itemId);
            console.error(`Could not load the licensed Haft-Sin model for ${itemId}.`, error);
            callbacksRef.current.onFailure();
          })
          .finally(() => pendingModels.delete(itemId));
        pendingModels.set(itemId, request);
      }

      function drawPlacedItems() {
        if (!isReady || disposed) return;
        objects.children.forEach((object) => {
          if (!object.userData.procedural) return;
          object.traverse((child) => {
            if (!child.isMesh) return;
            child.geometry.dispose();
            if (Array.isArray(child.material)) child.material.forEach((material) => material.dispose());
            else child.material.dispose();
          });
        });
        objects.clear();
        Object.entries(placedRef.current).forEach(([slot, itemId]) => {
          if (!cache.has(itemId) && !failedModels.has(itemId)) loadModel(itemId);
          const object = cache.has(itemId)
            ? cache.get(itemId).clone(true)
            : makeCustomObject(itemId);
          if (!cache.has(itemId)) object.userData.procedural = true;
          const slotElement = Array.from(canvas.parentElement.querySelectorAll("[data-position-id]"))
            .find((element) => element.dataset.positionId === slot);
          if (slotElement) {
            const slotBounds = slotElement.getBoundingClientRect();
            const canvasBounds = canvas.getBoundingClientRect();
            const point = new Vector2(
              ((slotBounds.left + slotBounds.width / 2 - canvasBounds.left) / canvasBounds.width) * 2 - 1,
              -((slotBounds.top + slotBounds.height / 2 - canvasBounds.top) / canvasBounds.height) * 2 + 1
            );
            raycaster.setFromCamera(point, camera);
            const groundPosition = raycaster.ray.intersectPlane(tablePlane, new Vector3());
            if (groundPosition) object.position.set(groundPosition.x, .55, groundPosition.z);
          }
          if (itemId === "sib") object.rotation.y = Math.PI / 5;
          objects.add(object);
        });
        renderer.render(scene, camera);
      }
      rebuildRef.current = drawPlacedItems;

      function resize() {
        if (disposed) return;
        const { width, height } = canvas.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        drawPlacedItems();
      }

      if ("ResizeObserver" in window) {
        observer = new ResizeObserver(resize);
        observer.observe(canvas);
      } else {
        window.addEventListener("resize", resize);
      }
      isReady = true;
      resize();
      callbacksRef.current.onReady();
      return () => {
        disposed = true;
        rebuildRef.current = null;
        observer?.disconnect();
        window.removeEventListener("resize", resize);
        objects.children.forEach((object) => {
          if (!object.userData.procedural) return;
          disposeModel(object);
        });
        cache.forEach(disposeModel);
        renderer.dispose();
      };
    } catch (error) {
      console.error("Could not initialize the Haft-Sin 3D scene.", error);
      onFailure();
      return undefined;
    }
  }, []);

  useEffect(() => {
    rebuildRef.current?.();
  }, [placed]);

  return <canvas className="haftsin-models-canvas" ref={canvasRef} aria-hidden="true" />;
}
