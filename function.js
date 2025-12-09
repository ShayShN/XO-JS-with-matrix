import {question as input} from "readline-sync";




export function addSign(table) {
    while (true) {
        let x = input("enter a x index: ")
        let y = input("enter a y index: ")

        if (x in table) {
            if (y in table[x]) { 
                if (table[x][y] === "*") {
                    table[x][y] = input("enter X/O: ") 
                    return table 
                }else {
                    console.log("this place is full");
                    continue}
                  
            }else {continue}    
    }
        else{
            continue
        }
    }
}

export function checkWin(table) {
    const size = table.length;

    // row  
    for (let i = 0; i < size; i++) {
        if (
            table[i][0] !== "*" &&
            table[i][0] === table[i][1] &&
            table[i][1] === table[i][2]
        ) {
            return table[i][0]; 
        }
    }

    // colomn
    for (let j = 0; j < size; j++) {
        if (
            table[0][j] !== "*" &&
            table[0][j] === table[1][j] &&
            table[1][j] === table[2][j]
        ) {
            return table[0][j];
        }
    }

    //  slant
    if (
        table[0][0] !== "*" &&
        table[0][0] === table[1][1] &&
        table[1][1] === table[2][2]
    ) {
        return table[0][0];
    }

    //  2 slant
    if (
        table[0][2] !== "*" &&
        table[0][2] === table[1][1] &&
        table[1][1] === table[2][0]
    ) {
        return table[0][2];
    }
    return null;
}


