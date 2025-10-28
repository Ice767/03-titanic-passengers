import fs from "node:fs";


fs.readFile('../train.csv', 'utf8', (err, data) => {
    if (err) {
        console.log(err);
    } else {
        const arr = data.trim().split('\n');
        arr.shift();
        let fare = 0;
        let firstClassFares = 0;
        let secondClassFares = 0;
        let thirdClassFares = 0;
        let savedTotal = 0;
        let savedTotalUnder18 = 0;
        let notSavedTotal = 0;
        let notSavedTotalUnder18 = 0;
        for (let i = 0; i < arr.length; i++) {
            const cells = arr[i].split(',');
            fare += +cells[10];
            if (cells[2] === '1') {
                firstClassFares += +cells[10];
            }
            if (cells[2] === '2') {
                secondClassFares += +cells[10];
            }
            if (cells[2] === '3') {
                thirdClassFares += +cells[10];
            }
            if (cells[1] === '1') {
                savedTotal++;
            }
            if (cells[1] === '0') {
                notSavedTotal++;
            }
            if (cells[1] === '1' && cells[6] < 18) {
                savedTotalUnder18++;
            }
            if (cells[1] === '0' && cells[6] < 18) {
                notSavedTotalUnder18++;
            }

        }
        console.log(fare);
        console.log(firstClassFares / arr.length);
        console.log(secondClassFares / arr.length);
        console.log(thirdClassFares / arr.length);
        console.log(savedTotal);
        console.log(notSavedTotal);
        console.log(savedTotalUnder18);
        console.log(notSavedTotalUnder18);
    }
})