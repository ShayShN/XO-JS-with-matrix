import { addSign, checkWin } from "./function.js"

const table = [ ["*", "*", "*"],
                ["*", "*", "*"],
                ["*", "*", "*"],]


function main() {
    while (true) {
        const dd = checkWin(table)
        if (dd === 'x' || dd === "o") {
        console.log(`${dd} won!!!`);
        break
        } else if (dd == null) {
            console.log("no winner yet!");
        }
        for(let r of table){
            console.log(`${r.join(" ")}`);
        }   
        console.log("----player 1 turn----");
        
        const player1 = addSign(table)
        console.log("----player 2 turn----");
        const player2 = addSign(table)
        
       
    }


}
main()