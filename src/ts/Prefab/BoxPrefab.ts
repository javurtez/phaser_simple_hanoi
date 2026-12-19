import Phaser from "phaser";
import Constants from "../../Constants";
import Utilities from "../../Utilities";
import AudioManager from "../Managers/AudioManager";

export default class BoxPrefab extends Phaser.GameObjects.Container {

    private outline: Phaser.GameObjects.NineSlice;
    private shadow: Phaser.GameObjects.NineSlice;
    private outlineColor: number;

    constructor(scene: Phaser.Scene, x: number, y: number, width: number, color: number, hasStripe: boolean) {
        super(scene, x, y);

        this.setSize(width, 30);

        var darkColor = Phaser.Display.Color.IntegerToColor(color);
        darkColor.v *= .65;
        this.outlineColor = darkColor.color;

        this.shadow = Utilities.AddPill(scene, 0, -5, width * .9, 30, Constants.InkColor, .25).setVisible(false);
        this.outline = Utilities.AddPill(scene, 0, -15, width, 30, this.outlineColor);
        var face = Utilities.AddPill(scene, 0, -15, width - 6, 24, color);
        var shine = Utilities.AddPill(scene, 0, -20.7, width - 26, 6.6, 0xFFFFFF, .35);
        this.add([this.shadow, this.outline, face, shine]);

        // Marks the two largest disks, which reuse the first two colors.
        if (hasStripe) {
            this.add(scene.add.rectangle(0, -15, 6, 24, 0xFFFFFF, .6));
        }

        this.add([
            scene.add.circle(-7, -17, 3.5, Constants.InkColor),
            scene.add.circle(7, -17, 3.5, Constants.InkColor)
        ]);

        scene.add.existing(this);
    }

    SetLifted(isLifted: boolean) {
        this.shadow.setVisible(isLifted);
        this.outline.setTint(isLifted ? 0xFFFFFF : this.outlineColor);
    }
    Move(x: number, y: number, completeFunc: Function = null) {
        if (this.scene.tweens.isTweening(this)) return;
        AudioManager.Instance.PlaySFXOneShot("moveSfx", .5);
        this.scene.tweens.add({
            targets: this,
            y: { from: this.y, to: y },
            x: { from: this.x, to: x },
            duration: 200,
            ease: "Linear",
            onComplete: () => {
                if (completeFunc) {
                    completeFunc();
                }
            }
        })
    }
    Shake() {
        if (this.scene.tweens.isTweening(this)) return;
        AudioManager.Instance.PlaySFXOneShot("errorSfx", .5);
        var currentX = this.x;
        this.scene.tweens.add({
            targets: this,
            x: "+=1",
            duration: 35,
            ease: "PingPong",
            loop: 2,
            onComplete: () => {
                this.x = currentX;
            }
        })
    }
}