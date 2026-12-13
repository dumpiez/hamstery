import { GameObjects, Scale, Scene, Scenes } from 'phaser';

export class SettingsMenu extends Scene {
  private graphics!: GameObjects.Graphics;
  private overlay!: GameObjects.Rectangle;
  private menuTitle!: GameObjects.Text;
  private closeBtn!: GameObjects.Text;

  constructor() {
    super('SettingsMenu');
  }

  create() {
    this.overlay = this.add.rectangle(0, 0, 0, 0, 0x000000, 0.5);

    this.graphics = this.add.graphics();

    this.menuTitle = this.add
      .text(0, 0, 'Settings', {
        fontFamily: 'Arial Black',
        fontSize: 38,
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 8,
        align: 'center',
      })
      .setDepth(100);

    this.closeBtn = this.add.text(0, 0, 'X', {
      fontFamily: 'Arial Black',
      fontSize: 38,
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 8,
      align: 'center',
    });

    this.closeBtn.setInteractive({ useHandCursor: true });

    this.resize();
    this.closeBtn.on('pointerdown', () => {
      this.scene.start('MainMenu');
    });

    this.scale.on(Scale.Events.RESIZE, this.resize, this);
    this.events.once(Scenes.Events.SHUTDOWN, () => {
      this.scale.off(Scale.Events.RESIZE, this.resize, this);
      this.closeBtn.off('pointerdown', () => {
        this.scene.start('MainMenu');
      });
    });
  }

  private resize() {
    const { width, height } = this.scale;
    const potrait = height > width;

    this.overlay
      .setPosition(width / 2, height / 2)
      .setSize(width, height)
      .setOrigin(0.5);

    this.graphics.clear();
    const boxWidth = width / 1.5;
    this.graphics.fillStyle(0xffffff, 1);
    this.graphics.fillRoundedRect(
      width / 6,
      height / 8,
      boxWidth,
      height / 1.3,
      32,
    );

    this.closeBtn.setPosition(
      width * (potrait ? 0.72 : 0.79),
      potrait ? 120 : 90,
    );
    this.menuTitle.setPosition(width / 2, potrait ? 120 : 90).setOrigin(0.5, 0);
  }
}
