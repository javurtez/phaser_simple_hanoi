import Phaser from "phaser";
import Constants from "../../Constants";
import Utilities from "../../Utilities";
import AudioManager from "../Managers/AudioManager";
import GameScene from "../Scene/GameScene";
import BoxPrefab from "./BoxPrefab";

export default class ColumnPrefab extends Phaser.GameObjects.Container {

    public moveY: number = 0;
    public boxList: BoxPrefab[] = [];

    private isFinish: boolean = false;
    private peg: Phaser.GameObjects.NineSlice;
    private pegFace: Phaser.GameObjects.NineSlice;

    get BoxListLength() {
        return this.boxList.length;
    }
    get LastBox() {
        if (this.BoxListLength > 0) {
            return this.boxList[this.BoxListLength - 1];
        }
        else {
            return null;
        }
    }

    constructor(scene: Phaser.Scene, x: number, width: number, isFinish: boolean = false) {
        super(scene, x, Constants.StackY);

        this.isFinish = isFinish;

        var pad = scene.add.ellipse(0, 2, 120, 14, isFinish ? Constants.GoalColor : Constants.WoodOutlineColor, isFinish ? 1 : .4);
        this.peg = Utilities.AddPill(scene, 0, 2, 18, 18, Constants.WoodOutlineColor).setOrigin(.5, 1);
        this.pegFace = Utilities.AddPill(scene, 0, -1, 12, 12, Constants.WoodColor).setOrigin(.5, 1);
        this.add([pad, this.peg, this.pegFace]);

        if (isFinish) {
            this.add(scene.add.image(0, 18, "star").setDisplaySize(40, 40));
        }

        this.setInteractive(new Phaser.Geom.Rectangle(-width / 2, -388, width, 420), Phaser.Geom.Rectangle.Contains);
        this.on("pointerup", this.OnClick, this);

        scene.add.existing(this);
    }

    public SetPegHeight(boxCount: number) {
        var height = Math.max(4, boxCount) * Constants.SpaceY + 40;
        this.peg.setSize(60, height / this.peg.scaleY);
        this.pegFace.setSize(60, (height - 6) / this.pegFace.scaleY);

        // Lifted disks float above the peg, but never over the move counter.
        this.moveY = Math.max(this.y - height - 34, 128);
    }

    public AddInColumn(box: BoxPrefab) {
        this.boxList.push(box);

        if (this.isFinish && GameScene.prototype.boxCount == this.BoxListLength) {
            console.log("FINISHED!");

            GameScene.prototype.setCompleteFunc();
        }
    }
    public RemoveInColumn(box: BoxPrefab) {
        const index = this.boxList.indexOf(box, 0);
        this.boxList.splice(index, 1);
    }

    public OnClick() {
        if (!GameScene.prototype.currentBox) {
            if (this.BoxListLength == 0) return;
            var box = this.boxList[this.BoxListLength - 1];
            box.Move(box.x, this.moveY);
            this.RemoveInColumn(box);
            box.SetLifted(true);
            GameScene.prototype.currentBox = box;

            GameScene.prototype.moveBarFunc();
        }
        else {
            var box = GameScene.prototype.currentBox;
            if (this.LastBox && box.width > this.LastBox.width) {
                box.Shake();
                return;
            }
            box.Move(this.x, this.moveY, () => {
                box.Move(this.x, this.y - (this.BoxListLength * Constants.SpaceY), () => {
                    box.SetLifted(false);
                    this.AddInColumn(box);
                    AudioManager.Instance.PlaySFXOneShot("placeSfx", .5);
                    GameScene.prototype.currentBox = null;
                });
            });
        }
    }
}