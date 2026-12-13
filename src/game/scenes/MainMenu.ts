import { GameObjects, Scale, Scene, Scenes } from 'phaser';

export class MainMenu extends Scene {
  private bg!: GameObjects.Image;
  private logo!: GameObjects.Image;
  private startBtn!: GameObjects.Text;
  private settingsBtn!: GameObjects.Text;

  constructor() {
    super('MainMenu');
  }

  preload() {
    this.load.setPath('assets');

    this.load.image('background', 'bg.png');
    this.load.image('logo', 'logo.png');
  }

  create() {
    this.bg = this.add.image(0, 0, 'background');
    this.logo = this.add.image(0, 0, 'logo').setDepth(100);
    this.startBtn = this.add
      .text(0, 0, 'Start Game', {
        fontFamily: 'Arial Black',
        fontSize: 38,
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 8,
        align: 'center',
      })
      .setDepth(100);
    this.settingsBtn = this.add
      .text(0, 0, 'Settings', {
        fontFamily: 'Arial Black',
        fontSize: 38,
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 8,
        align: 'center',
      })
      .setDepth(100);
    this.startBtn.setInteractive({ useHandCursor: true });
    this.settingsBtn.setInteractive({ useHandCursor: true });

    this.resize();
    this.scale.on(Scale.Events.RESIZE, this.resize, this);
    this.startBtn.on('pointerdown', () => { });
    this.settingsBtn.on('pointerdown', () => {
      this.scene.start('SettingsMenu');
    });

    this.events.once(Scenes.Events.SHUTDOWN, () => {
      this.scale.off(Scale.Events.RESIZE, this.resize, this);
      this.settingsBtn.off('pointerdown', () => {
        this.scene.start('SettingsMenu');
      });
    });
  }

  private resize() {
    const { width, height } = this.scale;
    const potrait = height > width;

    this.bg.setPosition(width, height / 1.5);
    this.bg.setScale(3, 1);

    this.logo.setPosition(width / 2, height * 0.4);
    this.logo.setScale(potrait ? 0.6 : 1);

    this.startBtn
      .setPosition(width / 2, height * (potrait ? 0.43 : 0.5))
      .setOrigin(0.5, 0);
    this.startBtn.setScale(potrait ? 0.6 : 1);

    this.settingsBtn
      .setPosition(width / 2, height * (potrait ? 0.47 : 0.6))
      .setOrigin(0.5, 0);
    this.settingsBtn.setScale(potrait ? 0.6 : 1);
  }
}
