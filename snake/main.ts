// Get the canvas element
const canvas = document.getElementById('myCanvas') as HTMLCanvasElement;

// Get the start button element
const startButton = document.getElementById('startButton') as HTMLButtonElement;

// Check if the elements are found
if (canvas && startButton) {
    console.log('Canvas and Start Button found');
} else {
    console.error('Canvas or Start Button not found');
}

const unitLength = 4;

const rows = Math.floor(canvas.height / unitLength);
const columns = Math.floor(canvas.width / unitLength);

if(rows <5 || columns < 5){
    console.error('Canvas is too small');
}

const matrix: number[][] = Array.from({ length: rows },
    () => Array.from({ length: columns }, () => 0));





class SnakeBoard {
    private matrixMap: Map<number, boolean> = new Map<number, boolean>();
    private emptySet: Set<number> = new Set<number>();
    private snake: Main;
    private convert2DTo1D(x: number, y: number): number {
        return x * columns + y;
    }
    private convert1DTo2D(num: number): {x: number, y: number} {
        return {x: Math.floor(num / columns), y: num % columns};
    }
    constructor(rows: number, columns: number, snake: Main) {
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < columns; j++) {
                this.matrixMap.set(this.convert2DTo1D(i, j), false);
                this.emptySet.add(this.convert2DTo1D(i, j));
            }
        }
        this.snake = snake;

    }

    private drawSnake(): void {
        if(this.snake.getSnakeState() === SnakeState.Dead){
            // 动画闪烁效果
            return;
        }

    }
    private drawFood(): void {
        let food= Math.floor(this.emptySet.size * Math.random());
        this.emptySet.delete(food);
        this.matrixMap.set(food, true);
    }


}

