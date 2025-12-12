// problem1.js

function findDistinctSum(set1, set2) {
    let sum = 0;

    // Part 1: Compare each element of set1 with set2
    for (let i = 0; i < set1.length; i++) {
        let isPresent = false;
        for (let j = 0; j < set2.length; j++) {
            if (set1[i] === set2[j]) {
                isPresent = true;
                break; 
            }
        }
        if (!isPresent) {
            sum += set1[i];
        }
    }

    // Part 2: Compare each element of set2 with set1
    for (let i = 0; i < set2.length; i++) {
        let isPresent = false;
        for (let j = 0; j < set1.length; j++) {
            if (set2[i] === set1[j]) {
                isPresent = true;
                break; 
            }
        }
        if (!isPresent) {
            sum += set2[i];
        }
    }

    return sum;
}

// Test the function
let set1 = [3, 1, 7, 9];
let set2 = [2, 4, 1, 9, 3];
console.log("Problem 1 Output:", findDistinctSum(set1, set2));