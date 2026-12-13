import { Scene } from 'phaser';

export class Game extends Scene {
  constructor() {
    super('Game');
  }

  preload() {
    this.load.setPath('assets');

    this.load.image('background', 'bg.png');
    this.load.image('logo', 'logo.png');
  }

  create() {
    const { centerX, centerY } = this.cameras.main;

    const bg = this.add.image(centerX, centerY, 'background');
    bg.setScale(3, 1);

    this.add.image(centerX, centerY, 'logo').setDepth(100).setOrigin(0.5, 1.3);
    this.add
      .text(centerX, centerY, 'Make something fun!\nand share it with us:\nsupport@phaser.io', {
        fontFamily: 'Arial Black',
        fontSize: 38,
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 8,
        align: 'center',
      })
      .setOrigin(0.5, 0.1)
      .setDepth(100);
  }
}
