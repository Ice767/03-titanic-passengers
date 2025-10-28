import fs from "node:fs";

fs.readFile('../train.csv', 'utf8', (err, data) => {
    if (err) {
        console.log(err);
    } else {
        const arr = data.split('\n');
        for (let i = 0; i < arr.length; i++) {
            const cells = arr[i].split(',');

            if (cells[1] === '1') {
                cells[1] = 'Survived';
            } else {
                cells[1] = 'Not';
            }

            console.log(cells.join(','));
        }
    }
})