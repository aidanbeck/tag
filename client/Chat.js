export default class Chat {
    
    constructor() {
        this.messages = [];
        this.timeOfLastMessage = 0; 
    }
    
    addMessage(message) {
        this.messages.push(message);
        this.timeOfLastMessage = Date.now();
    }

    draw(ctx, x, y) {
        const timeSinceLastMessage = (Date.now() - this.timeOfLastMessage);
        const fadeOut = 1000 / timeSinceLastMessage;
        ctx.fillStyle = `rgba(0,0,0,${fadeOut})`;
        
        for (let i = 0; i < this.messages.length; i++) {
            ctx.fillText(this.messages[i], x, y + i * 10);
        }
        
        if (fadeOut < 0.2) {
            this.messages = [];
        }
    }
}
