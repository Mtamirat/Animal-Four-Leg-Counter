function countFourLeggedAnimals(animals) {
    const fourLegged = new Set(['lion', 'deer', 'elephant', 'horse', 'dog', 'cat']);

    let count = 0;

    for (let animal of animals) {
        if (fourLegged.has(animal.toLowerCase())) {
            count++;
        }
    }

    return count;
}

module.exports = countFourLeggedAnimals;