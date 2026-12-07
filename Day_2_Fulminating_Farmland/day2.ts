import { rankByOccurences } from "../Day_1_Dusty_Shed/day1";

const FARMLAND = ["r", "o", "y", "g", "b", "v"];

function fulminate (program: string) {
    
    let FARM_INDEX = 0;    
    let distance = 0;

    for (let i = 0; i < program.length; i++) {
        console.log("Distance: ", distance);
        const letter = program[i];
        
        const LETTER_INDEX = FARMLAND.indexOf(letter);
        
        if (LETTER_INDEX > FARM_INDEX) {
            // standard distance between letters
            distance = distance + (LETTER_INDEX - FARM_INDEX);
            FARM_INDEX = LETTER_INDEX;
        } else if (LETTER_INDEX == FARM_INDEX) {
            // full loop
            distance += 6; // go all the way around
        } else {
            // where letter is before - go to the end of the array then start from the beginning
            distance = distance + (FARMLAND.length - FARM_INDEX) + LETTER_INDEX
            FARM_INDEX = LETTER_INDEX
        }
    }

    return distance;
}
