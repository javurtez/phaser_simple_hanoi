import Phaser from "phaser";
import Constants from "../../Constants";
import AudioManager from "../Managers/AudioManager";
import BasePanel from "./BasePanel";
import BaseSlot from "./BaseSlot";

export default class CompletePanel extends BasePanel {

    moveCountTxt: Phaser.GameObjects.Text;
    constructor(scene: Phaser.Scene, x: number, y: number) {
        super(scene, x, y);

        var bg = scene.add.rectangle(0, 0, scene.cameras.main.width, scene.cameras.main.height, Constants.DimColor, .6).setInteractive();
        var panel = scene.add.nineslice(0, 0, "outerWindow", null, 520, 400, 100, 100, 60, 39);
        var countBg = scene.add.nineslice(0, 0, "innerWindow", null, 600, 220, 48, 48, 48, 48).setScale(.5);

        var okayBtn = new BaseSlot(scene, 0, 120, "button").setScale(.75);
        okayBtn.pointerUp = () => {
            this.Close();

            scene.scene.stop(scene.scene.key);
            scene.scene.start(scene.scene.key);
        }
        var okayTxt = scene.add.text(okayBtn.x, okayBtn.y, "RETRY").setFontSize(36).setColor(Constants.FontDarkColor).setFontFamily(Constants.FontFamily).setOrigin(.5);

        var moveTxt = scene.add.text(0, -115, "MOVE COUNT").setShadow(0, 4, Constants.FontShadowColor).setFontSize(52).setColor(Constants.FontColor).setFontFamily(Constants.FontFamily).setOrigin(.5);
        this.moveCountTxt = scene.add.text(moveTxt.x, 0, "0").setFontSize(54).setColor(Constants.FontColor).setFontFamily(Constants.FontFamily).setOrigin(.5);

        this.add([bg, panel, countBg, okayBtn, okayTxt, moveTxt, this.moveCountTxt]);

        scene.add.existing(this);

        this.Close();
    }

    public OpenComplete(count: number, max: number) {
        AudioManager.Instance.PlaySFXOneShot(count > max ? "exceedSfx" : "completeSfx", .5);
        super.Open();
        this.moveCountTxt.setColor(count > max ? Constants.FontExceedColor : Constants.FontColor);
        this.moveCountTxt.setText(count + " / " + max);
    }
}