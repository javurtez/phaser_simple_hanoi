import Phaser from "phaser";
import Constants from "../../Constants";
import Utilities from "../../Utilities";
import AudioManager from "../Managers/AudioManager";
import SplashScreen from "./SplashScreen";

import button from "../../assets/UI/Button.png";
import buttonRound from "../../assets/UI/ButtonRound.png";
import innerWindow from "../../assets/UI/InnerWindow.png";
import input from "../../assets/UI/Input.png";
import outerWindow from "../../assets/UI/OuterWindow.png";
import pill from "../../assets/UI/Pill.png";
import replay from "../../assets/UI/Replay.png";
import sky from "../../assets/UI/Sky.png";
import sliderBackground from "../../assets/UI/SliderBackground.png";
import star from "../../assets/UI/Star.png";
import thumb from "../../assets/UI/Thumb.png";

import fantasyToon from "../../assets/Font/FantasyToonSolid.ttf";
import lato from "../../assets/Font/Lato-Regular.ttf";

import click from "../../assets/Audio/click.wav";
import errorSfx from "../../assets/Audio/Clank_4.mp3";
import exceedSfx from "../../assets/Audio/Bells1.mp3";
import placeSfx from "../../assets/Audio/UI_Quirky22.mp3";
import completeSfx from "../../assets/Audio/PowerUp19.mp3";
import moveSfx from "../../assets/Audio/UI_Quirky19.mp3";
import bgm from "../../assets/Audio/Building-Stuff.mp3";

export default class Preloader extends Phaser.Scene {
	/**
	 * Unique name of the scene.
	 */
	public static Name = "Preloader";

	public preload(): void {
		this.addProgressBar();

		this.cameras.main.backgroundColor = Phaser.Display.Color.HexStringToColor(Constants.BackgroundHex);

		this.load.image("button", button);
		this.load.image("buttonRound", buttonRound);
		this.load.image("innerWindow", innerWindow);
		this.load.image("input", input);
		this.load.image("outerWindow", outerWindow);
		this.load.image("pill", pill);
		this.load.image("replay", replay);
		this.load.image("sky", sky);
		this.load.image("sliderBackground", sliderBackground);
		this.load.image("star", star);
		this.load.image("thumb", thumb);

		this.load.font(Constants.FontFamily, fantasyToon);
		this.load.font(Constants.FontLabelFamily, lato);

		this.load.audio("bgm", bgm);
		this.load.audio("click", click);
		this.load.audio("errorSfx", errorSfx);
		this.load.audio("exceedSfx", exceedSfx);
		this.load.audio("placeSfx", placeSfx);
		this.load.audio("completeSfx", completeSfx);
		this.load.audio("moveSfx", moveSfx);
	}

	public create(): void {
		Utilities.LogSceneMethodEntry("Preloader", "create");

		AudioManager.Init(this);
		AudioManager.Instance.SetVolume(.5);
	}

	/**
	 * Adds a progress bar to the display, showing the percentage of assets loaded and their name.
	 */
	private addProgressBar(): void {
		const width = this.cameras.main.width;
		const height = this.cameras.main.height;
		/** Customizable. This text color will be used around the progress bar. */
		const outerTextColor = '#ffffff';

		const progressBar = this.add.graphics();
		const progressBox = this.add.graphics();
		progressBox.fillStyle(0x222222, 0.8);
		progressBox.fillRect(width / 4, height / 2 - 30, width / 2, 50);

		const loadingText = this.make.text({
			x: width / 2,
			y: height / 2 - 50,
			//text: "Loading...",
			style: {
				font: "20px monospace",
				color: outerTextColor
			}
		});
		loadingText.setOrigin(0.5, 0.5);

		const percentText = this.make.text({
			x: width / 2,
			y: height / 2 - 5,
			text: "0%",
			style: {
				font: "18px monospace",
				color: "#ffffff"
			}
		});
		percentText.setOrigin(0.5, 0.5);

		const assetText = this.make.text({
			x: width / 2,
			y: height / 2 + 50,
			text: "",
			style: {
				font: "18px monospace",
				color: outerTextColor
			}
		});

		assetText.setOrigin(0.5, 0.5);

		this.load.on("progress", (value: number) => {
			percentText.setText(parseInt(value * 100 + "", 10) + "%");
			progressBar.clear();
			progressBar.fillStyle(0xffffff, 1);
			progressBar.fillRect((width / 4) + 10, (height / 2) - 30 + 10, (width / 2 - 10 - 10) * value, 30);
		});

		this.load.on("fileprogress", (file: Phaser.Loader.File) => {
			assetText.setText("Loading asset: " + file.key);
		});

		this.load.on("complete", () => {
			this.scene.start(SplashScreen.Name);

			progressBar.destroy();
			progressBox.destroy();
			loadingText.destroy();
			percentText.destroy();
			assetText.destroy();
		});
	}
}