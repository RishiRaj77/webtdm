import { Group, Matrix4, Vector3 } from 'three';
import { GLTFLoader } from './vendor/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from './vendor/addons/libs/meshopt_decoder.module.js';

// Barrel direction, muzzle center, and grip depth in each source model's coordinates.
const weapons = new Map([
  ['M416', {
    file: 'm416.glb', forward: [0, 0, -1], muzzle: [0, 0.088, -0.498], gripZ: 0.16, scale: 1.12
  }],
  ['AKM', {
    file: 'akm.glb', forward: [-0.58, 0.47, 1], muzzle: [-0.284, 0.224, 0.484], gripZ: -0.13, scale: 0.94
  }],
  ['AWM', {
    file: 'awm.glb', forward: [0, 0.06, -1], muzzle: [0, 0.075, -0.498], gripZ: 0.29, scale: 1.25
  }]
]);

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const modelRequests = new Map();

function loadWeaponModel(weaponId) {
  if (!modelRequests.has(weaponId)) {
    const { file, forward, muzzle, gripZ, scale } = weapons.get(weaponId);
    const url = new URL(`./models/${file}`, import.meta.url);
    const request = loader.loadAsync(url.href).then(({ scene }) => {
      const direction = new Vector3(...forward).normalize();
      const muzzlePoint = new Vector3(...muzzle);
      const pivot = muzzlePoint.clone().addScaledVector(direction, (gripZ - muzzlePoint.z) / direction.z);
      const right = direction.clone().cross(new Vector3(0, 1, 0)).normalize();
      const up = right.clone().cross(direction);
      const orientation = new Matrix4().makeBasis(right, up, direction.clone().negate()).invert();

      const alignedModel = new Group();
      alignedModel.setRotationFromMatrix(orientation);
      alignedModel.scale.setScalar(scale);
      alignedModel.position.copy(pivot).applyMatrix4(orientation).multiplyScalar(-scale);
      alignedModel.add(scene);

      return { model: alignedModel, muzzle: alignedModel.localToWorld(muzzlePoint) };
    }).catch((error) => {
      console.warn(`Could not load the ${weaponId} model`, error);
      return null;
    });
    modelRequests.set(weaponId, request);
  }
  return modelRequests.get(weaponId);
}

export function equipWeaponModel(mount, fallback, weaponId, onLoaded) {
  const id = weapons.has(weaponId) ? weaponId : 'M416';
  if (mount.userData.weaponId === id) return;

  mount.userData.weaponId = id;
  mount.clear();
  fallback.visible = true;

  loadWeaponModel(id).then((asset) => {
    if (!asset || mount.userData.weaponId !== id) return;
    mount.clear().add(asset.model.clone(true));
    fallback.visible = false;
    onLoaded?.(asset.muzzle);
  });
}
