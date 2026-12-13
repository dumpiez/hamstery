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
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    const bg = this.add.image(windowWidth, windowHeight, 'background');
    bg.setScale(3, 1);

    this.add.image(windowWidth / 2, windowHeight / 3, 'logo').setDepth(100);
    this.add
      .text(
        windowWidth / 2,
        windowHeight / 1.5,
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
      .setOrigin(0.5)
      .setDepth(100);
  }
}
