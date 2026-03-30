//Question 1
//Task: Write a function that takes a positive integer and returns the next smaller positive integer containing the same digits.
//Example:
//next_smaller(21) == 12
//next_smaller(531) == 513
//next_smaller(2071) == 2017

function nextsmaller(n) {
  let digits = n.toString().split('');
  let i = digits.length - 1;

  while (i > 0 && digits[i - 1] <= digits[i]) {
    i--;
  }

  if (i === 0) {
    return -1; // No smaller number can be formed
  }

  let j = digits.length - 1;
  while (digits[j] >= digits[i - 1]) {
    j--;
  }

  [digits[i - 1], digits[j]] = [digits[j], digits[i - 1]]; // Swap

  let left = digits.slice(0, i);
  let right = digits.slice(i).reverse();

  return parseInt(left.concat(right).join(''), 10);
}

// Test cases
console.log(nextsmaller(21)); // Output: 12
console.log(nextsmaller(531)); // Output: 513
console.log(nextsmaller(2071)); // Output: 2017