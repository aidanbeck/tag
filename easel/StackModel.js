export default class StackModel {
    constructor(texture, layerCount) {
        this.texture = texture;
        this.layerCount = layerCount;
    }

    draw(x, y, rotationDegrees, ctx) {
        
        for (let layer = 0; layer < this.layerCount; layer++) {

            ctx.save();
            ctx.translate(x, y - layer);
            ctx.rotate(rotationDegrees * Math.PI / 180);

            this.texture.draw(0, 0, layer, ctx); // can change 0's to alter rotation origin.

            ctx.restore();
        }

    }
}