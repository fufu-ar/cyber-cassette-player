class ResponsiveCassette {
    constructor() {
        this.container = document.querySelector('.vc-container');
        this.init();
    }
    
    init() {
        this.handleResize();
        window.addEventListener('resize', () => this.handleResize());
        window.addEventListener('orientationchange', () => {
            setTimeout(() => this.handleResize(), 500);
        });
    }
    
    handleResize() {
        if (!this.container) return;
        
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        
        let scale = Math.min(1, Math.max(0.45, vw / 620));
        
        if (vw > vh && vh < 500) {
            scale = Math.min(1, Math.max(0.7, vh / 420));
        }
        
        this.container.style.transform = `scale(${scale})`;
        this.checkTouchTargets(scale);
    }
    
    checkTouchTargets(scale) {
        const buttons = document.querySelectorAll('ul.vc-controls li');
        buttons.forEach(btn => {
            const size = btn.getBoundingClientRect().width * scale;
            if (size < 44) {
                btn.classList.add('vc-small-touch-target');
            } else {
                btn.classList.remove('vc-small-touch-target');
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ResponsiveCassette();
});
