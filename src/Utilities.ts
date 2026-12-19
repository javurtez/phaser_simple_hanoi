export default class Utilities {
	/**
	 * Logs a particular message to the console.
	 * @param message Message to log.
	 */
	public static Log(message: string): void {
		console.log((new Date()).toISOString() + " : " + message);
	}

	/**
	 * Logs the start of a method in a scene.
	 * @param sceneName Name of the scene.
	 * @param method Method called within the scene.
	 */
	public static LogSceneMethodEntry(sceneName: string, method: string): void {
		this.Log("Entered " + sceneName + " " + method + "()");
	}

	/**
	 * Adds a tinted pill shape. The short side is always fully rounded.
	 */
	public static AddPill(scene: Phaser.Scene, x: number, y: number, width: number, height: number, color: number, alpha: number = 1): Phaser.GameObjects.NineSlice {
		// The slice corners are 30px, so draw the short side at 60px and scale down.
		const scale = Math.min(width, height) / 60;
		return scene.add.nineslice(x, y, "pill", null, width / scale, height / scale, 30, 30, 30, 30)
			.setScale(scale).setTint(color).setAlpha(alpha);
	}
}
