import Phaser from "phaser";
import Constants from "../../Constants";
import Utilities from "../../Utilities";
import BoxPrefab from "../Prefab/BoxPrefab";
import ColumnPrefab from "../Prefab/ColumnPrefab";
import BoxCountPanel from "../UI/BoxCountPanel";
import CompletePanel from "../UI/CompletePanel";
import GamePanel from "../UI/GamePanel";

export default class GameScene extends Phaser.Scene {
    /**
     * Unique name of the scene.
     */
    public static Name = "MainGame";

    public boxCountPanel: BoxCountPanel;
    public completePanel: CompletePanel;
    public gamePanel: GamePanel;

    public boxCount: number = 3;
    public boxPrefabList: BoxPrefab[] = [];
    public columnPrefabList: ColumnPrefab[] = [];

    public currentBox: BoxPrefab;

    public setHanoiFunc: Function;
    public setCompleteFunc: Function;
    public setMovementFunc: Function;
    public moveBarFunc: Function;

    private moveCount = 0;
    public totalMoveCount: number = 0;

    private columnSpaceX = 339;
    public columnStartY = 0;

    public create(): void {
        Utilities.LogSceneMethodEntry("MainGame", "create");

        this.cameras.main.backgroundColor = Phaser.Display.Color.HexStringToColor(Constants.BackgroundHex);

        let centerX = this.cameras.main.centerX;
        let centerY = this.cameras.main.centerY;
        let width = this.cameras.main.width;
        let height = this.cameras.main.height;

        this.add.image(centerX, centerY, "sky").setDisplaySize(width, height);
        this.add.rectangle(centerX, 490, width, 110, 0x6CC24A).setOrigin(.5, 0);
        this.add.rectangle(centerX, 490, width, 12, 0x9BE07A).setOrigin(.5, 0);
        Utilities.AddPill(this, centerX, 476, width - 64, 36, Constants.WoodOutlineColor);
        Utilities.AddPill(this, centerX, 476, width - 72, 28, Constants.WoodColor);

        this.boxCountPanel = new BoxCountPanel(this, centerX, centerY);
        this.completePanel = new CompletePanel(this, centerX, centerY);
        this.gamePanel = new GamePanel(this, centerX, 50);
        this.gamePanel.setDepth(1);
        this.completePanel.setDepth(2);
        this.boxCountPanel.setDepth(3);

        this.columnPrefabList.push(new ColumnPrefab(this, centerX - this.columnSpaceX, this.columnSpaceX));
        this.columnPrefabList.push(new ColumnPrefab(this, centerX, this.columnSpaceX));
        this.columnPrefabList.push(new ColumnPrefab(this, centerX + this.columnSpaceX, this.columnSpaceX, true));

        this.events.on('shutdown', this.shutdownScene, this);

        GameScene.prototype.currentBox = null;
        GameScene.prototype.moveBarFunc = this.MoveBar.bind(this);
        GameScene.prototype.setMovementFunc = this.SetMovement.bind(this);
        GameScene.prototype.setCompleteFunc = this.SetComplete.bind(this);
        GameScene.prototype.setHanoiFunc = this.SetHanoi.bind(this);
        GameScene.prototype.boxCount = this.boxCountPanel.min;

        this.SetMovement();
    }

    private shutdownScene() {
        this.moveCount = 0;
        this.columnPrefabList.length = 0;
        this.boxPrefabList.length = 0;
        this.boxCountPanel.destroy();
        this.completePanel.destroy();
        this.gamePanel.destroy();

        this.events.off('shutdown', this.shutdownScene, this);
    }

    private MoveBar() {
        this.moveCount++;
        this.gamePanel.SetUpdateMoveCount(this.moveCount, this.totalMoveCount);
    }

    private SetMovement() {
        this.boxCount = GameScene.prototype.boxCount;
        this.totalMoveCount = (Math.pow(2, this.boxCount) - 1);
        this.gamePanel.SetUpdateMoveCount(0, this.totalMoveCount);
        this.columnPrefabList.forEach((value) => {
            value.SetPegHeight(this.boxCount);
        })
    }
    private SetComplete() {
        this.gamePanel.Close();
        this.completePanel.OpenComplete(this.moveCount, this.totalMoveCount);
        this.columnPrefabList.forEach((value) => {
            value.disableInteractive();
        })
    }
    public SetHanoi() {
        this.boxCount = GameScene.prototype.boxCount;
        this.totalMoveCount = (Math.pow(2, this.boxCount) - 1);

        GameScene.prototype.totalMoveCount = this.totalMoveCount;

        let centerX = this.cameras.main.centerX;

        this.columnStartY = Constants.StackY - ((this.boxCount - 1) * Constants.SpaceY);
        for (var i = this.boxCount - 1; i >= 0; i--) {
            var box = new BoxPrefab(this, centerX - this.columnSpaceX, this.columnStartY + (i) * Constants.SpaceY, 72 + i * 18, Constants.Color[i], i >= 8);
            this.boxPrefabList.push(box);
            this.columnPrefabList[0].AddInColumn(box);
        }
    }
}