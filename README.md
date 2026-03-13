Animal Four-Leg Counter
Overview
This project solves a coding interview style problem where we analyze a list of animals and count how many of them have exactly four legs.
The program receives an array of animal names and returns the number of animals in that list that have four legs.
This project also includes:
Unit tests for normal and edge cases
Time and space complexity analysis
A simple algorithm explanation
A visual diagram of the solution logic

Problem Statement:

Given an array animals representing animals in a forest, return the number of animals that have exactly four legs.
Example
Input
['lion', 'monkey', 'deer', 'snake', 'elephant']
Output
3
Explanation
Lion, deer, and elephant have four legs.

Approach:

The solution uses a Set to store animals that have four legs.
Four-legged animals used in this problem:
lion
deer
elephant
horse
dog
cat
Algorithm steps:

Create a set containing all four-legged animals.
Initialize a counter variable.
Loop through the input array.
Convert each animal name to lowercase.
Check if the animal exists in the set.
If it exists, increase the counter.
Return the final count.
Using a set allows constant time lookup, which keeps the algorithm efficient.

Example Code:

function countFourLeggedAnimals(animals) {
  const fourLegged = new Set(['lion','deer','elephant','horse','dog','cat'])

  let count = 0

  for (let animal of animals) {
    if (fourLegged.has(animal.toLowerCase())) {
      count++
    }
  }

  return count
}

module.exports = countFourLeggedAnimals

Running the Tests:

Install dependencies:
npm install
Run tests:
npm test
The project uses Jest for unit testing.

Test Cases:

Normal Cases

Mixed animals with multiple four-legged animals
Only one four-legged animal
All animals have four legs

Edge Cases

Empty array
No four-legged animals
Case-insensitive inputs

Time Complexity:

The algorithm loops through the list once.
If n is the number of animals:
Time Complexity: O(n)
Set lookups take constant time.
Space Complexity
The set of four-legged animals is a fixed size.
Space Complexity: O(1)
This means the memory usage does not grow with input size.
