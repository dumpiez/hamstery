import { MainMenu } from './scenes/MainMenu.ts';
import { AUTO, Game, Scale, Types } from 'phaser';
import { SettingsMenu } from './scenes/Settings.ts';

// Find out more information about the Game Config at:
// https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Types.Core.GameConfig = {
  type: AUTO,
  parent: 'game-container',
  backgroundColor: '#028af8',
  scale: {
    mode: Scale.RESIZE,
    width: '100%',
    height: '100%',
  },
  scene: [MainMenu, SettingsMenu],
};

const StartGame = (parent: string) => {
  return new Game({ ...config, parent });
};

export default StartGame;
