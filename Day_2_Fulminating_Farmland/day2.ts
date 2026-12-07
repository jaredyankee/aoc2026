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

function optimizeProgram (program: string) {
    // takes an array, must split program
    const ORDER = ["r", "v", "b", "g", "y", "o"];

    // borrowed from day1 puzzle
    const rankedProgram = rankByOccurences(program.split(""));

    let lastCode: string | null = null;
    let code: string | null = null;

    let distance = 0;

    for (let i = 0; i < ORDER.length; i++) {
        let count = rankedProgram.get(ORDER[i]);
        if (count) {
            if (code !== null) 
                lastCode = code;
            code = ORDER[i];    
            distance = distance + (count * FARMLAND.length);
            console.log("Distance: ", distance);
            if (lastCode !== null) {
                distance = distance - Math.abs(ORDER.indexOf(code) - ORDER.indexOf(lastCode));
            }
            console.log("Corrected: ", distance)
        }
    }
    return distance;
}

export function day2 (data: any): any {
    if (!data?.program) {
        throw new Error("Required parameters 'program' is not defined for day2 solution");
    }

    return {
        distancePartOne: fulminate(data.program),
        distancePartTwo: optimizeProgram(data.program)
    };
    

}