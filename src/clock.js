import * as THREE from 'three';
import { useBakedLight } from './materials.js';

const HEARD_WITHIN = 3.2;
const FACE = { radius: 0.139, lift: 0.0272 };
const HANDS = {
  hour: { reach: 0.076, tail: 0.020, width: 0.0095, lift: 0.0284, colour: 0x111214 },
  minute: { reach: 0.114, tail: 0.022, width: 0.0070, lift: 0.0290, colour: 0x111214 },
  second: { reach: 0.120, tail: 0.034, width: 0.0028, lift: 0.0298, colour: 0xc2181d },
};

function paintDial() {
  const side = 1024;
  const canvas = Object.assign(document.createElement('canvas'), { width: side, height: side });
  const pen = canvas.getContext('2d');
  pen.fillStyle = '#e9e6dc';
  pen.fillRect(0, 0, side, side);
  pen.translate(side / 2, side / 2);
  pen.fillStyle = '#17181a';
  for (let minute = 0; minute < 60; minute++) {
    const hour = minute % 5 === 0;
    pen.save();
    pen.rotate((minute / 60) * Math.PI * 2);
    pen.fillRect(hour ? -9 : -3.5, -484, hour ? 18 : 7, hour ? 62 : 30);
    pen.restore();
  }
  pen.font = '600 104px "Helvetica Neue", Arial, sans-serif';
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  for (let hour = 1; hour <= 12; hour++) {
    const angle = (hour / 12) * Math.PI * 2;
    pen.fillText(hour, Math.sin(angle) * 356, -Math.cos(angle) * 356 + 6);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  return texture;
}

function lit(settings) {
  const material = new THREE.MeshStandardMaterial({ roughness: 0.6, ...settings });
  useBakedLight(material, 'volume');
  return material;
}

/** A quartz wall clock on local time: the second hand jumps, quivers and stops, once a second. */
export class Clock {
  constructor(model, name, ambience) {
    this.ambience = ambience;
    const printed = Object.keys(HANDS).map((hand) => model.getObjectByName(`${name}${hand}`));
    printed.forEach((node) => (node.visible = false));
    this.position = printed[0].getWorldPosition(new THREE.Vector3());
    const clock = new THREE.Group();
    clock.position.copy(printed[0].position);
    clock.quaternion.copy(printed[0].quaternion);
    printed[0].parent.add(clock);
    const dial = new THREE.Mesh(new THREE.CircleGeometry(FACE.radius, 72), lit({ map: paintDial() }));
    dial.position.z = FACE.lift;
    clock.add(dial);
    this.hands = Object.values(HANDS).map(({ reach, tail, width, lift, colour }) => {
      const hand = new THREE.Mesh(new THREE.BoxGeometry(width, reach + tail, 0.0005).translate(0, (reach - tail) / 2, lift), lit({ color: colour }));
      clock.add(hand);
      return hand;
    });
    const cap = new THREE.Mesh(new THREE.CircleGeometry(0.0066, 24), lit({ color: HANDS.second.colour }));
    cap.position.z = 0.0303;
    clock.add(cap);
    this.last = -1;
  }

  update(listener) {
    const now = new Date();
    const second = now.getSeconds();
    const since = now.getMilliseconds() / 1000;
    const settled = 1 - Math.exp(-since * 26) * Math.cos(since * 62);
    const minutes = now.getMinutes() + second / 60;
    const turns = [((now.getHours() % 12) + minutes / 60) / 12, minutes / 60, (second - 1 + settled) / 60];
    this.hands.forEach((hand, i) => (hand.rotation.z = -turns[i] * Math.PI * 2));
    if (second !== this.last && listener.distanceTo(this.position) < HEARD_WITHIN) this.ambience.tick(this.position);
    this.last = second;
  }
}
