import { Scene } from 'phaser';

export class SettingsMenu extends Scene {
  constructor() {
    super('SettingsMenu');
  }

  create() {
    const { width, height } = this.scale;

    this.add
      .rectangle(width / 2, height / 2, width, height, 0x000000, 0.5)
      .setOrigin(0.5);

    const graphics = this.add.graphics();
    graphics.fillStyle(0xffffff, 1);
    graphics.lineStyle(5, 0x000000, 1);
    graphics.fillRoundedRect(
      width / 6,
      height / 8,
      width / 1.5,
      height / 1.3,
      32,
    );

    this.add
      .text(width / 2, 80, 'Settings', {
        fontFamily: 'Arial Black',
        fontSize: 38,
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 8,
        align: 'center',
      })
      .setOrigin(0.5, 0)
      .setDepth(100);

    const closeBtn = this.add.text(width / 1.28, 80, 'X', {
      fontFamily: 'Arial Black',
      fontSize: 38,
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 8,
      align: 'center',
    });

    closeBtn.setInteractive({ useHandCursor: true });
    closeBtn.on('pointerdown', () => {
      this.scene.start('MainMenu');
    });
  }
}
