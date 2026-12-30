import * as THREE from 'three';

const WIDTH = 960;
const HEIGHT = 540;

export class FootballBroadcast {
  constructor(still) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = WIDTH;
    this.canvas.height = HEIGHT;
    this.context = this.canvas.getContext('2d');
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.flipY = still.flipY;
    this.crowd = still.image;
    this.players = Array.from({ length: 16 }, (_, i) => ({
      home: i % 2 === 0, x: 80 + ((i * 197) % 1100), y: 140 + ((i * 83) % 340), phase: i * 1.7, drift: 20 + ((i * 13) % 26),
    }));
    this.clock = 0;
    this.nextFrame = 0;
  }

  update(time) {
    if (time < this.nextFrame) return;
    this.nextFrame = time + 1 / 25;
    const { context } = this;
    const pan = Math.sin(time * 0.23) * 130 + Math.sin(time * 0.61) * 40;

    context.drawImage(this.crowd, 0, 0, 1920, 205, -170 - pan * 0.8, 0, 1300, 103);
    for (let i = -4; i < 14; i++) {
      context.fillStyle = i % 2 ? '#2f7d35' : '#2a7030';
      const top = i * 110 - pan;
      const bottom = (i * 110 - 480) * 1.45 + 480 - pan * 1.45;
      context.beginPath();
      context.moveTo(top, 103);
      context.lineTo(top + 111, 103);
      context.lineTo(bottom + 161, HEIGHT);
      context.lineTo(bottom, HEIGHT);
      context.fill();
    }
    context.strokeStyle = '#dfeadb';
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(480 - pan, 103);
    context.lineTo(480 - pan * 1.45, HEIGHT);
    context.moveTo(-20, 150);
    context.lineTo(WIDTH + 20, 150);
    context.stroke();
    context.beginPath();
    context.ellipse(480 - pan * 1.2, 300, 150, 62, 0, 0, Math.PI * 2);
    context.stroke();

    const ball = { x: 480 + Math.sin(time * 0.5) * 300, y: 300 + Math.sin(time * 0.83 + 1) * 110 };
    for (const player of [...this.players].sort((a, b) => a.y - b.y)) this.drawPlayer(player, ball, time, pan);
    context.fillStyle = '#ffffff';
    context.beginPath();
    context.arc(ball.x - pan * 1.2, ball.y - Math.abs(Math.sin(time * 2.1)) * 14, 4, 0, Math.PI * 2);
    context.fill();
    this.drawScore(time);
    this.texture.needsUpdate = true;
  }

  drawPlayer(player, ball, time, pan) {
    const { context } = this;
    const chase = 0.28;
    const baseX = player.x + Math.sin(time * 0.4 + player.phase) * player.drift * 2;
    const baseY = player.y + Math.cos(time * 0.33 + player.phase) * player.drift;
    const x = baseX + (ball.x - baseX) * chase - pan * 1.2;
    const y = baseY + (ball.y - baseY) * chase;
    const size = 0.5 + y / 620;
    const stride = Math.sin(time * 9 + player.phase) * 7 * size;
    context.fillStyle = 'rgba(12,40,16,0.45)';
    context.beginPath();
    context.ellipse(x + 8 * size, y + 1, 15 * size, 4 * size, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#b07d5e';
    context.lineWidth = 5 * size;
    context.beginPath();
    context.moveTo(x - 2, y - 18 * size);
    context.lineTo(x - stride, y);
    context.moveTo(x + 2, y - 18 * size);
    context.lineTo(x + stride, y);
    context.stroke();
    context.fillStyle = player.home ? '#f2f2f2' : '#17181c';
    context.fillRect(x - 7 * size, y - 25 * size, 14 * size, 10 * size);
    context.fillStyle = player.home ? '#c8201c' : '#f0f0ee';
    context.fillRect(x - 8 * size, y - 44 * size, 16 * size, 21 * size);
    context.fillStyle = '#a8744f';
    context.beginPath();
    context.arc(x, y - 49 * size, 5 * size, 0, Math.PI * 2);
    context.fill();
  }

  drawScore(time) {
    const { context } = this;
    const seconds = 73 * 60 + 42 + Math.floor(time);
    context.fillStyle = '#10131c';
    context.fillRect(40, 28, 300, 38);
    context.fillStyle = '#c8201c';
    context.fillRect(40, 28, 6, 38);
    context.font = 'bold 24px "DIN Condensed", "Arial Narrow", sans-serif';
    context.textBaseline = 'middle';
    context.fillStyle = '#ffffff';
    context.fillText('IST  2 : 1  BER', 60, 49);
    context.fillStyle = '#ffc82e';
    context.fillText(`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`, 262, 49);
  }
}
