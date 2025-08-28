class Bingo {
    
    private size: number = 5; // Considering a 5x5 Bingo card 
    private rows: Set<number>[] = []; //Array of sets for the rows of the bingo card
    private cols: Set<number>[] = []; //Array of sets for the columns of the bingo card
    private diagonal1: Set<number> = new Set(); //Sets for the diagonals: 1 is the main diagonal (starts from index [0][0])
    private diagonal2: Set<number> = new Set();// diagonal2 is the secondary diagonal of the bingo card

    private card: number[][];

    constructor(card: number[][]) {
        this.card = card;
        
        // Starts with empty sets for both rows and columns arrays
        for (let i = 0; i < this.size; i++) {
            this.rows.push(new Set());
            this.cols.push(new Set());
        }
 
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                const num = card[i][j];

                // Does not add Free Spaces to the sets (here designated as number 0)
                if (num !== 0) { // Fills rows, cols, and diagonals with numbers from the bingo card
                    this.rows[i].add(num);
                    this.cols[j].add(num);
                    if (i === j) this.diagonal1.add(num);
                    if (i + j === this.size - 1) this.diagonal2.add(num);
                }
            }
        }

        console.log("Rows:", this.rows.map(r => Array.from(r)));
        console.log("Cols:", this.cols.map(c => Array.from(c)));
        console.log("Diag1:", Array.from(this.diagonal1));
        console.log("Diag2:", Array.from(this.diagonal2));

    }

    // Removes the drawn numbers from the sets
    markNumber(num: number): boolean {
        this.rows.forEach(row => row.delete(num));
        this.cols.forEach(col => col.delete(num));
        this.diagonal1.delete(num);
        this.diagonal2.delete(num);

        // If any of the sets is empty, then we have a Bingo!
        for (let i = 0; i < this.size; i++) {
            if (this.rows[i].size === 0) {
                console.log(`🎉 Bingo on row ${i + 1}!`);
                return true;
            }
            if (this.cols[i].size === 0) {
                console.log(`🎉 Bingo on column ${i + 1}!`);
                return true;
            }
        }

        if (this.diagonal1.size === 0) {
            console.log("🎉 Bingo on main diagonal (↘)!");
            return true;
        }
        if (this.diagonal2.size === 0) {
            console.log("🎉 Bingo on secondary diagonal (↙)!");
            return true;
        }

        return false;
    }
}

// Bingo sample grid of 5x5 with Free Space (0 at the center)
const card: number[][] = [
    [5, 18, 42, 60, 75],
    [8, 22, 34, 55, 70],
    [3, 19, 0, 52, 71],
    [12, 29, 33, 58, 66],
    [7, 25, 41, 53, 68]
];

const bingo = new Bingo(card);
const drawnNumbers = [5, 22, 0, 58, 68, 19, 52, 71];

for (const num of drawnNumbers) {
    console.log(`Drawn number: ${num}`);
    if (bingo.markNumber(num)) break; // Bingo!
}
