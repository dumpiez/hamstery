import { GameObjects, Scale, Scene, Scenes } from 'phaser';

export class Game extends Scene {
  private bg!: GameObjects.Image;
  private logo!: GameObjects.Image;
  private text!: GameObjects.Text;

  constructor() {
    super('Game');
  }

  preload() {
    this.load.setPath('assets');

    this.load.image('background', 'bg.png');
    this.load.image('logo', 'logo.png');
  }

  create() {
    this.bg = this.add.image(0, 0, 'background');
    this.logo = this.add.image(0, 0, 'logo').setDepth(100);
    this.text = this.add
      .text(
        0,
        0,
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
      .setDepth(100);

    this.menu();
    this.scale.on(Scale.Events.RESIZE, this.menu, this);
    this.events.once(Scenes.Events.SHUTDOWN, () => {
      this.scale.off(Scale.Events.RESIZE, this.menu, this);
    });
  }

  private menu() {
    const { width, height } = this.scale;
    const potrait = height > width;

    this.bg.setPosition(width, height / 1.5);
    this.bg.setScale(3, 1);

    this.logo.setPosition(width / 2, height * 0.4);
    this.logo.setScale(potrait ? 0.6 : 1);
    this.text
      .setPosition(width / 2, height * (potrait ? 0.43 : 0.5))
      .setOrigin(0.5, 0);
    this.text.setScale(potrait ? 0.6 : 1);
  }
}
