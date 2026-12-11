import Texture from './Texture.js';

export default class StackModel extends Texture {
    constructor(src, frameWidth, offsetX, offsetY) {
        super(src, frameWidth, offsetX, offsetY);
        this.image.onload = () => {
            this.layerCount = Math.floor(this.image.width / this.frameWidth);
        }
    }

    draw(x, y, rotationDegrees, ctx) {
        for (let layer = 0; layer < this.layerCount; layer++) {

            ctx.save();
            ctx.translate(x, y - layer);
            ctx.rotate(rotationDegrees * Math.PI / 180);
            
            ctx.drawImage(
                this.image,
                this.frameWidth * layer, // sample x
                0, // sample y
                this.frameWidth,
                this.image.height,
                this.offsetX,
                this.offsetY,
                this.frameWidth,
                this.image.height
            );

            ctx.restore();
        }

    }
}
