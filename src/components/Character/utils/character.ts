import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

// Piezas de la boca: son mallas muy delgadas y pegadas entre sí.
// Con sombras activas se ven bordes dentados y manchas oscuras, así que las
// desactivamos y damos un orden de dibujo fijo para que no se solapen mal.
const MOUTH_LAYERS: Record<string, number> = {
  lip_band: 0,
  mouth_dark: 1,
  grin_plate: 2,
  grin_divider: 3,
  lip_shadow: 4,
  gold_tooth: 5,
};
// Mueve la boca hacia adelante para que no quede hundida en la piel.
const MOUTH_FORWARD = 0.08;

const fixMouth = (root: THREE.Object3D) => {
  root.traverse((child: any) => {
    const layer = MOUTH_LAYERS[child.name];
    if (layer === undefined || !child.isMesh) return;
    child.position.z += MOUTH_FORWARD;
    child.castShadow = false;
    child.receiveShadow = false;
    child.renderOrder = layer;
    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material];
    materials.forEach((mat: THREE.Material) => {
      mat.polygonOffset = true;
      mat.polygonOffsetFactor = -layer;
      mat.polygonOffsetUnits = -layer;
      mat.side = THREE.FrontSide;
      mat.needsUpdate = true;
    });
  });
};

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;
              }
            });
            fixMouth(character);
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            character!.getObjectByName("footR")!.position.y = 3.36;
            character!.getObjectByName("footL")!.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
