enum Direction {
    Up = 'UP',
    Down = 'DOWN',
    Left = 'LEFT',
    Right = 'RIGHT'
}
// 双端队列的数据结构
class Deque{

}

class Snake {
    private path: {x: number, y: number}[];
    private direction: Direction;
    private hasCollidedWithSelf: boolean;

    constructor(start: {x: number, y: number}, length: number, direction: Direction) {
        // 获取蛇的尾节点的位置
        let end;
        switch (direction) {
            case Direction.Right:
                end = {x: start.x - length, y: start.y};
                break;
            case Direction.Left:
                end = {x: start.x + length, y: start.y};
                break;
            case Direction.Down:
                end = {x: start.x, y: start.y - length};
                break;
            case Direction.Up:
                end = {x: start.x, y: start.y + length};
                break;
        }
        this.path = [start, end];
        this.direction = Direction.Right;
        this.hasCollidedWithSelf = false;
    }
    public setDirection(direction: Direction): void {
        this.direction = direction;
    }
    public move(): void {
        let head = this.path[0];
        let newHead;
        switch (this.direction) {
            case Direction.Right:
                newHead = {x: head.x + 1, y: head.y};
                break;
            case Direction.Left:
                newHead = {x: head.x - 1, y: head.y};
                break;
            case Direction.Down:
                newHead = {x: head.x, y: head.y + 1};
                break;
            case Direction.Up:
                newHead = {x: head.x, y: head.y - 1};
                break;
        }

        let tail = this.path.pop();
        if(this.path.indexOf(newHead) !== -1){
            this.hasCollidedWithSelf = true;
        }
    }
}
