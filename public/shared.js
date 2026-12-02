export const ARENA = {
  width: 84,
  depth: 116,
  wallHeight: 9,
  gravity: 26,
  jumpSpeed: 9.8,
  moveSpeed: 8.6,
  sprintMult: 1.32,
  crouchMult: 0.58,
  playerRadius: 0.55,
  standHeight: 1.75,
  crouchHeight: 1.15,
  standEye: 1.62,
  crouchEye: 1.08
};

export const WEAPONS = {
  M416: {
    id: 'M416',
    slot: 1,
    name: 'M416',
    desc: '5.56mm Auto Rifle',
    damage: 25,
    headMult: 2.0,
    fireRateMs: 92,
    magSize: 30,
    reloadMs: 1750,
    spread: 0.0015,
    adsSpread: 0,
    recoilPitch: 0.0032,
    recoilYaw: 0.001,
    adsFov: 48,
    range: 500,
    pellets: 1,
    auto: true,
    color: 0x383e46,
    barrelLen: 0.62
  },
  AKM: {
    id: 'AKM',
    slot: 2,
    name: 'AKM',
    desc: '7.62mm Heavy AR',
    damage: 35,
    headMult: 2.1,
    fireRateMs: 122,
    magSize: 30,
    reloadMs: 1950,
    spread: 0.0022,
    adsSpread: 0,
    recoilPitch: 0.0052,
    recoilYaw: 0.0018,
    adsFov: 52,
    range: 500,
    pellets: 1,
    auto: true,
    color: 0x724729,
    barrelLen: 0.65
  },
  AWM: {
    id: 'AWM',
    slot: 3,
    name: 'AWM',
    desc: '.300 Magnum Sniper',
    damage: 55,
    headMult: 2.0,
    fireRateMs: 1050,
    magSize: 5,
    reloadMs: 2400,
    spread: 0.005,
    adsSpread: 0,
    recoilPitch: 0.016,
    recoilYaw: 0.002,
    adsFov: 18,
    range: 600,
    pellets: 1,
    auto: false,
    sniper: true,
    color: 0x3b5338,
    barrelLen: 0.88
  }
};

// PUBG Warehouse style symmetrical TDM arena boxes (center x, bottom y, center z, width w, height h, depth d)
export const MAP_BOXES = [
  // Perimeter walls
  { x: 0, y: 0, z: -58, w: 84, h: 9, d: 1.5, color: 0x4a5058, tag: 'wall' },
  { x: 0, y: 0, z: 58, w: 84, h: 9, d: 1.5, color: 0x4a5058, tag: 'wall' },
  { x: -42, y: 0, z: 0, w: 1.5, h: 9, d: 116, color: 0x4a5058, tag: 'wall' },
  { x: 42, y: 0, z: 0, w: 1.5, h: 9, d: 116, color: 0x4a5058, tag: 'wall' },

  // Spawn Shield Walls (Blue North z=-45, Red South z=+45)
  { x: 0, y: 0, z: -43, w: 22, h: 4.2, d: 1.4, color: 0x2b4c7e, tag: 'cover' },
  { x: -22, y: 0, z: -46, w: 10, h: 3.6, d: 1.4, color: 0x2b4c7e, tag: 'cover' },
  { x: 22, y: 0, z: -46, w: 10, h: 3.6, d: 1.4, color: 0x2b4c7e, tag: 'cover' },

  { x: 0, y: 0, z: 43, w: 22, h: 4.2, d: 1.4, color: 0x7e2b2b, tag: 'cover' },
  { x: -22, y: 0, z: 46, w: 10, h: 3.6, d: 1.4, color: 0x7e2b2b, tag: 'cover' },
  { x: 22, y: 0, z: 46, w: 10, h: 3.6, d: 1.4, color: 0x7e2b2b, tag: 'cover' },

  // Elevated Sniper Decks in Spawn Bases + Step Crates
  { x: -32, y: 0, z: -51, w: 12, h: 2.2, d: 8, color: 0x5c6470, tag: 'deck' },
  { x: -24, y: 0, z: -51, w: 4, h: 1.1, d: 4, color: 0x8b6b4a, tag: 'crate' },
  { x: 32, y: 0, z: -51, w: 12, h: 2.2, d: 8, color: 0x5c6470, tag: 'deck' },
  { x: 24, y: 0, z: -51, w: 4, h: 1.1, d: 4, color: 0x8b6b4a, tag: 'crate' },

  { x: -32, y: 0, z: 51, w: 12, h: 2.2, d: 8, color: 0x5c6470, tag: 'deck' },
  { x: -24, y: 0, z: 51, w: 4, h: 1.1, d: 4, color: 0x8b6b4a, tag: 'crate' },
  { x: 32, y: 0, z: 51, w: 12, h: 2.2, d: 8, color: 0x5c6470, tag: 'deck' },
  { x: 24, y: 0, z: 51, w: 4, h: 1.1, d: 4, color: 0x8b6b4a, tag: 'crate' },

  // Central Warehouse Walls (creating indoor combat zone + side lanes)
  { x: -22, y: 0, z: -14, w: 1.2, h: 7.5, d: 20, color: 0x626973, tag: 'warehouse' },
  { x: -22, y: 0, z: 14, w: 1.2, h: 7.5, d: 20, color: 0x626973, tag: 'warehouse' },
  { x: 22, y: 0, z: -14, w: 1.2, h: 7.5, d: 20, color: 0x626973, tag: 'warehouse' },
  { x: 22, y: 0, z: 14, w: 1.2, h: 7.5, d: 20, color: 0x626973, tag: 'warehouse' },

  // Central Warehouse Shipping Containers
  { x: -9, y: 0, z: -16, w: 4.2, h: 3.4, d: 11, color: 0xb8372d, tag: 'container' },
  { x: 9, y: 0, z: -16, w: 4.2, h: 3.4, d: 11, color: 0x285999, tag: 'container' },
  { x: -9, y: 0, z: 16, w: 4.2, h: 3.4, d: 11, color: 0x285999, tag: 'container' },
  { x: 9, y: 0, z: 16, w: 4.2, h: 3.4, d: 11, color: 0xb8372d, tag: 'container' },

  // Center Bridge / Crossroads Cover
  { x: 0, y: 0, z: 0, w: 5.2, h: 3.2, d: 5.2, color: 0xc9972c, tag: 'container' },
  { x: -13, y: 0, z: 0, w: 6, h: 1.35, d: 1.4, color: 0x7a8088, tag: 'barrier' },
  { x: 13, y: 0, z: 0, w: 6, h: 1.35, d: 1.4, color: 0x7a8088, tag: 'barrier' },
  { x: 0, y: 0, z: -8.5, w: 6, h: 1.35, d: 1.4, color: 0x7a8088, tag: 'barrier' },
  { x: 0, y: 0, z: 8.5, w: 6, h: 1.35, d: 1.4, color: 0x7a8088, tag: 'barrier' },

  // Mid-Map Wooden Crates (climbable)
  { x: -16, y: 0, z: -27, w: 3.2, h: 2.2, d: 3.2, color: 0x9b7649, tag: 'crate' },
  { x: -16, y: 0, z: -24.2, w: 2.4, h: 1.1, d: 2.2, color: 0xab8556, tag: 'crate' },
  { x: 16, y: 0, z: -27, w: 3.2, h: 2.2, d: 3.2, color: 0x9b7649, tag: 'crate' },
  { x: 16, y: 0, z: -24.2, w: 2.4, h: 1.1, d: 2.2, color: 0xab8556, tag: 'crate' },

  { x: -16, y: 0, z: 27, w: 3.2, h: 2.2, d: 3.2, color: 0x9b7649, tag: 'crate' },
  { x: -16, y: 0, z: 24.2, w: 2.4, h: 1.1, d: 2.2, color: 0xab8556, tag: 'crate' },
  { x: 16, y: 0, z: 27, w: 3.2, h: 2.2, d: 3.2, color: 0x9b7649, tag: 'crate' },
  { x: 16, y: 0, z: 24.2, w: 2.4, h: 1.1, d: 2.2, color: 0xab8556, tag: 'crate' },

  // crouch-peek concrete barriers near approaches
  { x: -5, y: 0, z: -31, w: 5.5, h: 1.35, d: 1.2, color: 0x7a8088, tag: 'barrier' },
  { x: 5, y: 0, z: -31, w: 5.5, h: 1.35, d: 1.2, color: 0x7a8088, tag: 'barrier' },
  { x: -5, y: 0, z: 31, w: 5.5, h: 1.35, d: 1.2, color: 0x7a8088, tag: 'barrier' },
  { x: 5, y: 0, z: 31, w: 5.5, h: 1.35, d: 1.2, color: 0x7a8088, tag: 'barrier' },

  // Outer Side Lane Containers & Cover (West & East flanks)
  { x: -32, y: 0, z: -22, w: 4.2, h: 3.4, d: 10, color: 0x2f6f4e, tag: 'container' },
  { x: -32, y: 0, z: 22, w: 4.2, h: 3.4, d: 10, color: 0xc9972c, tag: 'container' },
  { x: -33, y: 0, z: 0, w: 5.5, h: 1.4, d: 1.5, color: 0x7a8088, tag: 'barrier' },

  { x: 32, y: 0, z: -22, w: 4.2, h: 3.4, d: 10, color: 0xc9972c, tag: 'container' },
  { x: 32, y: 0, z: 22, w: 4.2, h: 3.4, d: 10, color: 0x2f6f4e, tag: 'container' },
  { x: 33, y: 0, z: 0, w: 5.5, h: 1.4, d: 1.5, color: 0x7a8088, tag: 'barrier' }
];

export const SPAWN_POINTS = {
  BLUE: [
    { x: -14, y: 0, z: -51, yaw: Math.PI },
    { x: -5, y: 0, z: -51, yaw: Math.PI },
    { x: 5, y: 0, z: -51, yaw: Math.PI },
    { x: 14, y: 0, z: -51, yaw: Math.PI },
    { x: -28, y: 2.2, z: -51, yaw: Math.PI },
    { x: 28, y: 2.2, z: -51, yaw: Math.PI }
  ],
  RED: [
    { x: -14, y: 0, z: 51, yaw: 0 },
    { x: -5, y: 0, z: 51, yaw: 0 },
    { x: 5, y: 0, z: 51, yaw: 0 },
    { x: 14, y: 0, z: 51, yaw: 0 },
    { x: -28, y: 2.2, z: 51, yaw: 0 },
    { x: 28, y: 2.2, z: 51, yaw: 0 }
  ],
  FFA: [
    { x: -15, y: 0, z: -51, yaw: Math.PI },
    { x: 15, y: 0, z: -51, yaw: Math.PI },
    { x: -15, y: 0, z: 51, yaw: 0 },
    { x: 15, y: 0, z: 51, yaw: 0 },
    { x: -35, y: 0, z: -34, yaw: -Math.PI / 2 },
    { x: 35, y: 0, z: -34, yaw: Math.PI / 2 },
    { x: -35, y: 0, z: 34, yaw: -Math.PI / 2 },
    { x: 35, y: 0, z: 34, yaw: Math.PI / 2 },
    { x: -36, y: 0, z: 0, yaw: -Math.PI / 2 },
    { x: 36, y: 0, z: 0, yaw: Math.PI / 2 },
    { x: 0, y: 0, z: -36, yaw: Math.PI },
    { x: 0, y: 0, z: 36, yaw: 0 }
  ]
};

export const MAPS = {
  WAREHOUSE: {
    id: 'WAREHOUSE',
    name: 'Warehouse',
    desc: 'Industrial Hangar • CQB & Side Lanes',
    skyColor: 0x18222f,
    fogColor: 0x18222f,
    fogDensity: 0.0022,
    floorBase: '#252a32',
    floorGrid: '#2f3640',
    roofBeams: true,
    boxes: MAP_BOXES,
    spawns: SPAWN_POINTS
  },
  RUINS: {
    id: 'RUINS',
    name: 'Desert Ruins',
    desc: 'Ancient Temple • Open Sightlines & Pillars',
    skyColor: 0x2d2118,
    fogColor: 0x2d2118,
    fogDensity: 0.0018,
    floorBase: '#6b583e',
    floorGrid: '#594832',
    roofBeams: false,
    boxes: [
      // Perimeter sandstone walls
      { x: 0, y: 0, z: -58, w: 84, h: 9, d: 1.5, color: 0x8c7355, tag: 'wall' },
      { x: 0, y: 0, z: 58, w: 84, h: 9, d: 1.5, color: 0x8c7355, tag: 'wall' },
      { x: -42, y: 0, z: 0, w: 1.5, h: 9, d: 116, color: 0x8c7355, tag: 'wall' },
      { x: 42, y: 0, z: 0, w: 1.5, h: 9, d: 116, color: 0x8c7355, tag: 'wall' },

      // Spawn Shield Walls
      { x: 0, y: 0, z: -44, w: 20, h: 4.0, d: 1.5, color: 0x3b5978, tag: 'cover' },
      { x: -21, y: 0, z: -46, w: 9, h: 3.5, d: 1.5, color: 0x3b5978, tag: 'cover' },
      { x: 21, y: 0, z: -46, w: 9, h: 3.5, d: 1.5, color: 0x3b5978, tag: 'cover' },

      { x: 0, y: 0, z: 44, w: 20, h: 4.0, d: 1.5, color: 0x783b3b, tag: 'cover' },
      { x: -21, y: 0, z: 46, w: 9, h: 3.5, d: 1.5, color: 0x783b3b, tag: 'cover' },
      { x: 21, y: 0, z: 46, w: 9, h: 3.5, d: 1.5, color: 0x783b3b, tag: 'cover' },

      // Elevated Sandstone Balconies in Spawn + Steps
      { x: -32, y: 0, z: -50, w: 11, h: 2.2, d: 8, color: 0x9e8462, tag: 'deck' },
      { x: -24.5, y: 0, z: -50, w: 4, h: 1.1, d: 4, color: 0xb0946f, tag: 'crate' },
      { x: 32, y: 0, z: -50, w: 11, h: 2.2, d: 8, color: 0x9e8462, tag: 'deck' },
      { x: 24.5, y: 0, z: -50, w: 4, h: 1.1, d: 4, color: 0xb0946f, tag: 'crate' },

      { x: -32, y: 0, z: 50, w: 11, h: 2.2, d: 8, color: 0x9e8462, tag: 'deck' },
      { x: -24.5, y: 0, z: 50, w: 4, h: 1.1, d: 4, color: 0xb0946f, tag: 'crate' },
      { x: 32, y: 0, z: 50, w: 11, h: 2.2, d: 8, color: 0x9e8462, tag: 'deck' },
      { x: 24.5, y: 0, z: 50, w: 4, h: 1.1, d: 4, color: 0xb0946f, tag: 'crate' },

      // Central Raised Sanctuary Platform + Climb Steps + Obelisk
      { x: 0, y: 0, z: 0, w: 18, h: 1.6, d: 18, color: 0xa38968, tag: 'deck' },
      { x: 0, y: 0, z: -11, w: 6, h: 0.8, d: 4, color: 0xb59a76, tag: 'crate' },
      { x: 0, y: 0, z: 11, w: 6, h: 0.8, d: 4, color: 0xb59a76, tag: 'crate' },
      { x: -11, y: 0, z: 0, w: 4, h: 0.8, d: 6, color: 0xb59a76, tag: 'crate' },
      { x: 11, y: 0, z: 0, w: 4, h: 0.8, d: 6, color: 0xb59a76, tag: 'crate' },
      { x: 0, y: 1.6, z: 0, w: 3.2, h: 5.5, d: 3.2, color: 0xc9972c, tag: 'wall' },

      // Sanctuary Corner Pillars & Low Parapets
      { x: -7.5, y: 1.6, z: -7.5, w: 2.2, h: 4.4, d: 2.2, color: 0x8c7355, tag: 'wall' },
      { x: 7.5, y: 1.6, z: -7.5, w: 2.2, h: 4.4, d: 2.2, color: 0x8c7355, tag: 'wall' },
      { x: -7.5, y: 1.6, z: 7.5, w: 2.2, h: 4.4, d: 2.2, color: 0x8c7355, tag: 'wall' },
      { x: 7.5, y: 1.6, z: 7.5, w: 2.2, h: 4.4, d: 2.2, color: 0x8c7355, tag: 'wall' },

      // Mid-Map Ruined Arch Walls & Stone Blocks
      { x: -15, y: 0, z: -24, w: 8, h: 3.8, d: 2.0, color: 0x8f7758, tag: 'wall' },
      { x: 15, y: 0, z: -24, w: 8, h: 3.8, d: 2.0, color: 0x8f7758, tag: 'wall' },
      { x: -15, y: 0, z: 24, w: 8, h: 3.8, d: 2.0, color: 0x8f7758, tag: 'wall' },
      { x: 15, y: 0, z: 24, w: 8, h: 3.8, d: 2.0, color: 0x8f7758, tag: 'wall' },

      { x: 0, y: 0, z: -28, w: 7, h: 1.4, d: 1.5, color: 0xa68d6d, tag: 'barrier' },
      { x: 0, y: 0, z: 28, w: 7, h: 1.4, d: 1.5, color: 0xa68d6d, tag: 'barrier' },

      // Outer Colonnade Pillars (West & East Flanks)
      { x: -28, y: 0, z: -18, w: 3.4, h: 5.5, d: 3.4, color: 0x997f5e, tag: 'wall' },
      { x: -28, y: 0, z: 0, w: 3.4, h: 5.5, d: 3.4, color: 0x997f5e, tag: 'wall' },
      { x: -28, y: 0, z: 18, w: 3.4, h: 5.5, d: 3.4, color: 0x997f5e, tag: 'wall' },
      { x: -34, y: 0, z: -9, w: 5.5, h: 1.4, d: 1.5, color: 0xa68d6d, tag: 'barrier' },
      { x: -34, y: 0, z: 9, w: 5.5, h: 1.4, d: 1.5, color: 0xa68d6d, tag: 'barrier' },

      { x: 28, y: 0, z: -18, w: 3.4, h: 5.5, d: 3.4, color: 0x997f5e, tag: 'wall' },
      { x: 28, y: 0, z: 0, w: 3.4, h: 5.5, d: 3.4, color: 0x997f5e, tag: 'wall' },
      { x: 28, y: 0, z: 18, w: 3.4, h: 5.5, d: 3.4, color: 0x997f5e, tag: 'wall' },
      { x: 34, y: 0, z: -9, w: 5.5, h: 1.4, d: 1.5, color: 0xa68d6d, tag: 'barrier' },
      { x: 34, y: 0, z: 9, w: 5.5, h: 1.4, d: 1.5, color: 0xa68d6d, tag: 'barrier' }
    ],
    spawns: SPAWN_POINTS
  },
  SHIPYARD: {
    id: 'SHIPYARD',
    name: 'Cargo Dock',
    desc: 'Night Container Port • Tight Alleys & Catwalks',
    skyColor: 0x0b131e,
    fogColor: 0x0b131e,
    fogDensity: 0.0025,
    floorBase: '#1b222c',
    floorGrid: '#26303d',
    roofBeams: false,
    boxes: [
      // Perimeter walls
      { x: 0, y: 0, z: -58, w: 84, h: 9, d: 1.5, color: 0x3b424d, tag: 'wall' },
      { x: 0, y: 0, z: 58, w: 84, h: 9, d: 1.5, color: 0x3b424d, tag: 'wall' },
      { x: -42, y: 0, z: 0, w: 1.5, h: 9, d: 116, color: 0x3b424d, tag: 'wall' },
      { x: 42, y: 0, z: 0, w: 1.5, h: 9, d: 116, color: 0x3b424d, tag: 'wall' },

      // Spawn Container Shields
      { x: 0, y: 0, z: -43, w: 16, h: 3.6, d: 3.6, color: 0x1e4e8c, tag: 'container' },
      { x: -20, y: 0, z: -45, w: 9, h: 3.4, d: 3.2, color: 0x2b6cb0, tag: 'container' },
      { x: 20, y: 0, z: -45, w: 9, h: 3.4, d: 3.2, color: 0x2b6cb0, tag: 'container' },

      { x: 0, y: 0, z: 43, w: 16, h: 3.6, d: 3.6, color: 0x9b2c2c, tag: 'container' },
      { x: -20, y: 0, z: 45, w: 9, h: 3.4, d: 3.2, color: 0xc53030, tag: 'container' },
      { x: 20, y: 0, z: 45, w: 9, h: 3.4, d: 3.2, color: 0xc53030, tag: 'container' },

      // Spawn Overlook Decks
      { x: -32, y: 0, z: -51, w: 12, h: 2.2, d: 8, color: 0x4a5568, tag: 'deck' },
      { x: -24, y: 0, z: -51, w: 4, h: 1.1, d: 4, color: 0x8b6b4a, tag: 'crate' },
      { x: 32, y: 0, z: -51, w: 12, h: 2.2, d: 8, color: 0x4a5568, tag: 'deck' },
      { x: 24, y: 0, z: -51, w: 4, h: 1.1, d: 4, color: 0x8b6b4a, tag: 'crate' },

      { x: -32, y: 0, z: 51, w: 12, h: 2.2, d: 8, color: 0x4a5568, tag: 'deck' },
      { x: -24, y: 0, z: 51, w: 4, h: 1.1, d: 4, color: 0x8b6b4a, tag: 'crate' },
      { x: 32, y: 0, z: 51, w: 12, h: 2.2, d: 8, color: 0x4a5568, tag: 'deck' },
      { x: 24, y: 0, z: 51, w: 4, h: 1.1, d: 4, color: 0x8b6b4a, tag: 'crate' },

      // Center Elevated Cargo Loading Deck + Climb Crates
      { x: 0, y: 0, z: 0, w: 26, h: 2.0, d: 8, color: 0x475569, tag: 'deck' },
      { x: -15, y: 0, z: 0, w: 4, h: 1.0, d: 5, color: 0x9b7649, tag: 'crate' },
      { x: 15, y: 0, z: 0, w: 4, h: 1.0, d: 5, color: 0x9b7649, tag: 'crate' },
      { x: 0, y: 2.0, z: -3.2, w: 8, h: 1.3, d: 1.2, color: 0x7a8088, tag: 'barrier' },
      { x: 0, y: 2.0, z: 3.2, w: 8, h: 1.3, d: 1.2, color: 0x7a8088, tag: 'barrier' },

      // Double-Stacked Shipping Container Corridors
      { x: -12, y: 0, z: -18, w: 4.5, h: 6.4, d: 13, color: 0xd97706, tag: 'container' },
      { x: 12, y: 0, z: -18, w: 4.5, h: 6.4, d: 13, color: 0x2563eb, tag: 'container' },
      { x: -12, y: 0, z: 18, w: 4.5, h: 6.4, d: 13, color: 0x2563eb, tag: 'container' },
      { x: 12, y: 0, z: 18, w: 4.5, h: 6.4, d: 13, color: 0xd97706, tag: 'container' },

      // Mid-Lane Cross Containers & Climbable Stacks
      { x: 0, y: 0, z: -26, w: 10, h: 3.4, d: 4.2, color: 0x15803d, tag: 'container' },
      { x: 0, y: 0, z: 26, w: 10, h: 3.4, d: 4.2, color: 0x15803d, tag: 'container' },
      { x: -6.8, y: 0, z: -26, w: 3.2, h: 2.2, d: 3.2, color: 0x9b7649, tag: 'crate' },
      { x: -6.8, y: 0, z: -23, w: 2.4, h: 1.1, d: 2.2, color: 0xab8556, tag: 'crate' },
      { x: 6.8, y: 0, z: 26, w: 3.2, h: 2.2, d: 3.2, color: 0x9b7649, tag: 'crate' },
      { x: 6.8, y: 0, z: 23, w: 2.4, h: 1.1, d: 2.2, color: 0xab8556, tag: 'crate' },

      // Outer Flank Container Maze
      { x: -28, y: 0, z: -12, w: 4.4, h: 3.4, d: 12, color: 0xb91c1c, tag: 'container' },
      { x: -28, y: 0, z: 12, w: 4.4, h: 3.4, d: 12, color: 0x047857, tag: 'container' },
      { x: -28, y: 0, z: -32, w: 8, h: 1.4, d: 1.5, color: 0x7a8088, tag: 'barrier' },
      { x: -28, y: 0, z: 32, w: 8, h: 1.4, d: 1.5, color: 0x7a8088, tag: 'barrier' },

      { x: 28, y: 0, z: -12, w: 4.4, h: 3.4, d: 12, color: 0x047857, tag: 'container' },
      { x: 28, y: 0, z: 12, w: 4.4, h: 3.4, d: 12, color: 0xb91c1c, tag: 'container' },
      { x: 28, y: 0, z: -32, w: 8, h: 1.4, d: 1.5, color: 0x7a8088, tag: 'barrier' },
      { x: 28, y: 0, z: 32, w: 8, h: 1.4, d: 1.5, color: 0x7a8088, tag: 'barrier' }
    ],
    spawns: SPAWN_POINTS
  }
};

export function getMap(mapId) {
  return MAPS[mapId] || MAPS.WAREHOUSE;
}

export function rayBoxIntersect(origin, dir, box, maxDist = Infinity) {
  const minX = box.x - box.w / 2;
  const maxX = box.x + box.w / 2;
  const minY = box.y;
  const maxY = box.y + box.h;
  const minZ = box.z - box.d / 2;
  const maxZ = box.z + box.d / 2;

  let tmin = -Infinity;
  let tmax = Infinity;

  const axes = [
    [origin.x, dir.x, minX, maxX],
    [origin.y, dir.y, minY, maxY],
    [origin.z, dir.z, minZ, maxZ]
  ];

  for (let i = 0; i < 3; i++) {
    const [o, d, mn, mx] = axes[i];
    if (Math.abs(d) < 1e-8) {
      if (o < mn || o > mx) return null;
    } else {
      let t1 = (mn - o) / d;
      let t2 = (mx - o) / d;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) return null;
    }
  }

  if (tmax < 0) return null;
  const hitDist = tmin >= 0 ? tmin : 0;
  return hitDist <= maxDist ? hitDist : null;
}

export function raycastMap(origin, dir, maxDist = Infinity, boxes = MAP_BOXES) {
  let closest = maxDist;
  let hitBox = null;
  // Also check ground plane y=0
  if (dir.y < -1e-6 && origin.y > 0) {
    const tg = -origin.y / dir.y;
    if (tg > 0.05 && tg < closest) {
      closest = tg;
      hitBox = { tag: 'ground' };
    }
  }
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    const d = rayBoxIntersect(origin, dir, b, closest);
    if (d !== null && d > 0.05 && d < closest) {
      closest = d;
      hitBox = b;
    }
  }
  return hitBox ? { dist: closest, box: hitBox } : null;
}

function isOpponent(shooter, target, mode) {
  return target.id !== shooter.id && !target.dead && (mode !== 'TEAM' || target.team !== shooter.team);
}

export function tracePlayerShot(origin, dir, range, boxes, players, shooter, mode) {
  let dist = raycastMap(origin, dir, range, boxes)?.dist ?? range;
  let target = null;
  let headshot = false;

  for (const player of players.values()) {
    if (!isOpponent(shooter, player, mode)) continue;
    const { x, y, z } = player;
    const bodyHeight = player.crouch ? 0.85 : 1.36;
    const headDist = rayBoxIntersect(origin, dir, { x, y: y + bodyHeight, z, w: 0.64, h: 0.52, d: 0.64 }, dist);
    if (headDist !== null && headDist < dist) {
      dist = headDist;
      target = player;
      headshot = true;
    }
    const bodyDist = rayBoxIntersect(origin, dir, { x, y, z, w: 1.05, h: bodyHeight, d: 1.05 }, dist);
    if (bodyDist !== null && bodyDist < dist) {
      dist = bodyDist;
      target = player;
      headshot = false;
    }
  }

  return { dist, target, headshot };
}

export function findAssistedShot(origin, range, boxes, players, shooter, mode, now) {
  let closest = null;
  for (const player of players.values()) {
    if (!isOpponent(shooter, player, mode) || player.invulnUntil > now) continue;
    const bodyHeight = player.crouch ? 0.85 : 1.36;
    const dx = player.x - origin.x;
    const dz = player.z - origin.z;
    for (const height of [bodyHeight + 0.26, bodyHeight / 2]) {
      const dy = player.y + height - origin.y;
      const length = Math.hypot(dx, dy, dz);
      if (!length) continue;
      const dir = { x: dx / length, y: dy / length, z: dz / length };
      const hit = tracePlayerShot(origin, dir, closest?.dist ?? range, boxes, players, shooter, mode);
      if (hit.target === player) {
        closest = { ...hit, dir };
        break;
      }
    }
  }
  return closest;
}

export function resolvePlayerPhysics(state, dt, boxes = MAP_BOXES) {
  const r = ARENA.playerRadius;
  const h = state.crouch ? ARENA.crouchHeight : ARENA.standHeight;

  // Horizontal movement + collision
  state.x += state.vx * dt;
  state.z += state.vz * dt;

  // Clamp inside arena bounds
  const limX = ARENA.width / 2 - 0.8 - r;
  const limZ = ARENA.depth / 2 - 0.8 - r;
  if (state.x < -limX) state.x = -limX;
  if (state.x > limX) state.x = limX;
  if (state.z < -limZ) state.z = -limZ;
  if (state.z > limZ) state.z = limZ;

  // Resolve horizontal cylinder vs AABB
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    if (state.y + h <= b.y + 0.05 || state.y >= b.y + b.h - 0.08) continue;

    const minX = b.x - b.w / 2;
    const maxX = b.x + b.w / 2;
    const minZ = b.z - b.d / 2;
    const maxZ = b.z + b.d / 2;

    const cx = Math.max(minX, Math.min(state.x, maxX));
    const cz = Math.max(minZ, Math.min(state.z, maxZ));
    const dx = state.x - cx;
    const dz = state.z - cz;
    const distSq = dx * dx + dz * dz;

    if (distSq < r * r) {
      // Allow small step-up if box top is <= 0.45m above feet
      if (b.y + b.h - state.y <= 0.45 && state.vy <= 0) {
        state.y = b.y + b.h;
        continue;
      }
      if (distSq > 1e-8) {
        const dist = Math.sqrt(distSq);
        const overlap = r - dist;
        state.x += (dx / dist) * overlap;
        state.z += (dz / dist) * overlap;
      } else {
        // Inside box center fallback push out along shortest axis
        const penLeft = state.x - minX;
        const penRight = maxX - state.x;
        const penFront = state.z - minZ;
        const penBack = maxZ - state.z;
        const m = Math.min(penLeft, penRight, penFront, penBack);
        if (m === penLeft) state.x = minX - r;
        else if (m === penRight) state.x = maxX + r;
        else if (m === penFront) state.z = minZ - r;
        else state.z = maxZ + r;
      }
    }
  }

  // Vertical movement & floor/crate support
  state.vy -= ARENA.gravity * dt;
  const prevY = state.y;
  state.y += state.vy * dt;

  let supportY = 0;
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    const minX = b.x - b.w / 2 - r * 0.75;
    const maxX = b.x + b.w / 2 + r * 0.75;
    const minZ = b.z - b.d / 2 - r * 0.75;
    const maxZ = b.z + b.d / 2 + r * 0.75;
    if (state.x >= minX && state.x <= maxX && state.z >= minZ && state.z <= maxZ) {
      const top = b.y + b.h;
      if (prevY >= top - 0.15 && state.y <= top && top > supportY) {
        supportY = top;
      }
    }
  }

  if (state.y <= supportY) {
    state.y = supportY;
    state.vy = 0;
    state.grounded = true;
  } else {
    state.grounded = false;
  }
}

export const THROWABLES = {
  GRENADE: {
    id: 'GRENADE',
    name: 'Frag Grenade',
    maxCount: 2,
    fuseMs: 1750,
    speed: 19,
    upBoost: 3.6,
    radius: 12.5,
    maxDamage: 165
  },
  FLASH: {
    id: 'FLASH',
    name: 'Flashbang',
    maxCount: 2,
    fuseMs: 1300,
    speed: 21,
    upBoost: 3.0,
    radius: 20.0,
    maxDurationMs: 3400
  }
};

export function stepThrowablePhysics(proj, dt, boxes = MAP_BOXES) {
  const r = 0.16;
  const subSteps = 4;
  const subDt = dt / subSteps;
  const limX = ARENA.width / 2 - 0.95;
  const limZ = ARENA.depth / 2 - 0.95;

  for (let s = 0; s < subSteps; s++) {
    const prevX = proj.x;
    const prevY = proj.y;
    const prevZ = proj.z;

    proj.vy -= 21 * subDt;
    proj.x += proj.vx * subDt;
    proj.y += proj.vy * subDt;
    proj.z += proj.vz * subDt;

    if (proj.x < -limX) {
      proj.x = -limX;
      proj.vx = Math.abs(proj.vx) * 0.55;
    } else if (proj.x > limX) {
      proj.x = limX;
      proj.vx = -Math.abs(proj.vx) * 0.55;
    }

    if (proj.z < -limZ) {
      proj.z = -limZ;
      proj.vz = Math.abs(proj.vz) * 0.55;
    } else if (proj.z > limZ) {
      proj.z = limZ;
      proj.vz = -Math.abs(proj.vz) * 0.55;
    }

    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      const minX = b.x - b.w / 2 - r;
      const maxX = b.x + b.w / 2 + r;
      const minZ = b.z - b.d / 2 - r;
      const maxZ = b.z + b.d / 2 + r;
      const topY = b.y + b.h + r;

      if (proj.x >= minX && proj.x <= maxX && proj.z >= minZ && proj.z <= maxZ && proj.y <= topY && proj.y >= b.y) {
        // Crossed top surface downward (landed on crate / deck / container)
        if (prevY >= topY - 0.08 && proj.vy <= 0) {
          proj.y = topY;
          proj.vy = Math.abs(proj.vy) > 1.1 ? -proj.vy * 0.42 : 0;
          proj.vx *= Math.pow(0.75, 1 / subSteps);
          proj.vz *= Math.pow(0.75, 1 / subSteps);
          continue;
        }

        // Crossed side wall face from outside
        if (prevX <= minX) {
          proj.x = minX - 0.005;
          proj.vx = -Math.abs(proj.vx) * 0.55;
        } else if (prevX >= maxX) {
          proj.x = maxX + 0.005;
          proj.vx = Math.abs(proj.vx) * 0.55;
        } else if (prevZ <= minZ) {
          proj.z = minZ - 0.005;
          proj.vz = -Math.abs(proj.vz) * 0.55;
        } else if (prevZ >= maxZ) {
          proj.z = maxZ + 0.005;
          proj.vz = Math.abs(proj.vz) * 0.55;
        } else {
          // Already inside box bounds -> push out nearest horizontal face
          const dLeft = Math.abs(proj.x - minX);
          const dRight = Math.abs(maxX - proj.x);
          const dFront = Math.abs(proj.z - minZ);
          const dBack = Math.abs(maxZ - proj.z);
          const m = Math.min(dLeft, dRight, dFront, dBack);
          if (m === dLeft) {
            proj.x = minX - 0.01;
            proj.vx = -Math.abs(proj.vx) * 0.55;
          } else if (m === dRight) {
            proj.x = maxX + 0.01;
            proj.vx = Math.abs(proj.vx) * 0.55;
          } else if (m === dFront) {
            proj.z = minZ - 0.01;
            proj.vz = -Math.abs(proj.vz) * 0.55;
          } else {
            proj.z = maxZ + 0.01;
            proj.vz = Math.abs(proj.vz) * 0.55;
          }
        }
      }
    }

    if (proj.y <= r) {
      proj.y = r;
      proj.vy = Math.abs(proj.vy) > 1.1 ? -proj.vy * 0.42 : 0;
      proj.vx *= Math.pow(0.76, 1 / subSteps);
      proj.vz *= Math.pow(0.76, 1 / subSteps);
    }
  }
}
