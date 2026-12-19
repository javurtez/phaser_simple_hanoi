import Phaser from "phaser";
import BasePanel from "./BasePanel";
import Slider from 'phaser4-rex-plugins/plugins/slider.js';
import BaseSlot from "./BaseSlot";
import GameScene from "../Scene/GameScene";
import Constants from "../../Constants";

export default class BoxCountPanel extends BasePanel {
    slider: Slider;
    min: number = 3;
    max: number = 10;

    constructor(scene: Phaser.Scene, x: number, y: number) {
        super(scene, x, y);

        var bg = scene.add.rectangle(0, 0, scene.cameras.main.width, scene.cameras.main.height, Constants.DimColor, .6).setInteractive();
        var panel = scene.add.nineslice(0, 0, "outerWindow", null, 520, 400, 100, 100, 60, 39);
        var countBg = scene.add.nineslice(0, -45, "innerWindow", null, 260, 180, 48, 48, 48, 48).setScale(.5);

        var setBoxTxt = scene.add.text(0, -130, "SET DISKS").setShadow(0, 4, Constants.FontShadowColor).setFontSize(52).setColor(Constants.FontColor).setFontFamily(Constants.FontFamily).setOrigin(.5);
        var boxCountTxt = scene.add.text(0, -45, this.min.toString()).setFontSize(54).setColor(Constants.FontColor).setFontFamily(Constants.FontFamily).setOrigin(.5);

        var okayBtn = new BaseSlot(scene, 0, 130, "button").setScale(.75);
        okayBtn.pointerUp = () => {
            GameScene.prototype.boxCount = this.slider.getValue(this.min, this.max);
            GameScene.prototype.setHanoiFunc();
            this.Close();
        }
        var okayTxt = scene.add.text(okayBtn.x, okayBtn.y, "SET").setFontSize(36).setColor(Constants.FontDarkColor).setFontFamily(Constants.FontFamily).setOrigin(.5);

        var track = scene.add.image(0, 40, "sliderBackground");
        var img = scene.add.image(0, 40, "thumb");
        var endPoints = {
            endPoints: [
                new Phaser.Math.Vector2(img.x - 180, img.y),
                new Phaser.Math.Vector2(img.x + 180, img.y)
            ],
            value: 0
        }

        this.slider = new Slider(img,
            {
                endPoints: [{
                    x: endPoints.endPoints[0].x,
                    y: endPoints.endPoints[0].y
                },
                {
                    x: endPoints.endPoints[1].x,
                    y: endPoints.endPoints[1].y
                }
                ],
                value: endPoints.value,
                valuechangeCallback: () => {
                    if (!this.slider) return;
                    var vals = this.slider.getValue(this.min, this.max);
                    vals = Phaser.Math.CeilTo(vals);
                    this.slider.value = (vals - this.min) / (this.max - this.min);
                    boxCountTxt.setText(vals.toString());
                    GameScene.prototype.boxCount = this.slider.getValue(this.min, this.max);
                    GameScene.prototype.setMovementFunc();
                    console.log("Disks: " + vals);
                }
            });

        this.add([bg, panel, countBg, setBoxTxt, boxCountTxt, track, img, okayBtn, okayTxt]);

        scene.add.existing(this);
    }
}