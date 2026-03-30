//Question 2
//Implement a function that takes as input three variables, and returns the largest of the three. Do this without using the Python max() function!
function largestOfThree(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}

// Test cases
console.log(largestOfThree(3, 7, 5)); // Output: 7
console.log(largestOfThree(-1, -5, -3)); // Output: -1
console.log(largestOfThree(10, 10, 10)); // Output: 10