import Phaser from "phaser";
import Constants from "../../Constants";
import BasePanel from "./BasePanel";
import BaseSlot from "./BaseSlot";

export default class GamePanel extends BasePanel {
    moveCountTxt: Phaser.GameObjects.Text;
    maxMoveCountTxt: Phaser.GameObjects.Text;

    constructor(scene: Phaser.Scene, x: number, y: number) {
        super(scene, x, y);

        var bg = scene.add.nineslice(0, 0, "input", null, 450, 114, 36, 36, 30, 30).setScale(1 / 1.5);
        var moveTxt = scene.add.text(-57, -24, "MOVES").setFontSize(22).setColor(Constants.FontColor).setFontFamily(Constants.FontLabelFamily).setOrigin(.5).setFontStyle("Bold").setAlpha(.7);
        this.moveCountTxt = scene.add.text(-57, 10, "0").setFontSize(48).setColor(Constants.FontColor).setFontFamily(Constants.FontFamily).setOrigin(.5);
        this.maxMoveCountTxt = scene.add.text(87, 0, "/ 0").setFontSize(30).setColor(Constants.FontColor).setFontFamily(Constants.FontFamily).setOrigin(.5).setAlpha(.7);

        var replyBtn = new BaseSlot(scene, 60 - x, 10, "buttonRound").setDisplaySize(88, 88);
        replyBtn.pointerUp = () => {
            this.Close();

            scene.scene.stop(scene.scene.key);
            scene.scene.start(scene.scene.key);
        }
        var replyIcon = scene.add.image(replyBtn.x, replyBtn.y, "replay").setScale(.75);

        this.add([bg, moveTxt, this.moveCountTxt, this.maxMoveCountTxt, replyBtn, replyIcon]);

        scene.add.existing(this);
    }

    public SetUpdateMoveCount(count: number, max: number) {
        this.moveCountTxt.setColor(count > max ? Constants.FontExceedColor : Constants.FontColor);
        this.moveCountTxt.setText(count.toString());
        this.maxMoveCountTxt.setText("/ " + max);
    }
}
