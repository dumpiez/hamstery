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
    const { width, height } = this.scale;

    const bg = this.add.image(width, height * 0.5, 'background');
    bg.setScale(3, 1);

    this.add.image(width * 0.5, height * 0.35, 'logo').setDepth(100);
    this.add
      .text(
        width * 0.5,
        height * 0.5,
        'Make something fun!\nand share it with us:\nsupport@phaser.io',
        {
          fontFamily: 'Arial Black',
          fontSize: 38,
          color: '#ffffff',
          stroke: '#000000',
          strokeThickness: 8,
          align: 'center',
        },
      )
      .setDepth(100)
      .setOrigin(0.5, 0);
  }
}
