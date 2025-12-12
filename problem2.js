// problem2.js

// --- PART 1: PROCEDURE ---
// Calculates dot product and modifies resultObj directly (Pass by reference simulation)
function dot_product_procedure(v1, v2, resultObj) {
    let ps = 0;
    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }
    resultObj.ps = ps; 
}

// --- PART 2: FUNCTION ---
// Calculates dot product and returns the value directly
function dot_product_function(v1, v2) {
    let ps = 0;
    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }
    return ps;
}

// --- TESTING BOTH ---
let v1 = [1, 0]; // Vector 1
let v2 = [0, 1]; // Vector 2 (Orthogonal to v1)
let v3 = [1, 2]; // Vector 3
let v4 = [3, 4]; // Vector 4 (Not Orthogonal to v3)

console.log("--- Testing Procedure ---");
let result1 = { ps: 0 };
dot_product_procedure(v1, v2, result1);
console.log(`Vectors [1,0] and [0,1] dot product: ${result1.ps} (Orthogonal? ${result1.ps === 0})`);

console.log("\n--- Testing Function ---");
let result2 = dot_product_function(v3, v4);
console.log(`Vectors [1,2] and [3,4] dot product: ${result2} (Orthogonal? ${result2 === 0})`);