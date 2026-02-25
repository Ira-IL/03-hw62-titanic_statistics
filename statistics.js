import fs from 'node:fs'

fs.readFile('./train.csv', 'utf8', (err, data) => {
    if (err) {
        console.error(err)
    } else {
        const arr = data.split('\n');
        arr.shift();
        let totalFares = 0;
        let totalFare1 = 0, count1 = 0;
        let totalFare2 = 0, count2 = 0;
        let totalFare3 = 0, count3 = 0;
        let countSur = 0, countNonSur = 0;
        let countSurM = 0, countNonSurM = 0;
        let countSurW = 0, countNonSurW = 0;
        let countSurCh = 0, countNonSurCh = 0;
        for (const line of arr) {
            const cells = line.split(',');
            if (cells[10] !== undefined && cells[10].trim() !== '') {
            totalFares += +cells[10]}
            if (cells[2] == 1) {
                count1++;
                totalFare1 += +cells[10];
            }
            if (cells[2] == 2) {
                count2++;
                totalFare2 += +cells[10];
            }
            if (cells[2] == 3) {
                count3++;
                totalFare3 += +cells[10];
            }
            if (cells[1] == 1) {
                countSur++;
            }
            if (cells[1] == 0) {
                countNonSur++;
            }
            if (cells[5] == 'male' && cells[6] >= 18 && cells[1] == 1) {
                countSurM++;
            }
            if (cells[5] == 'male' && cells[6] >= 18 && cells[1] == 0) {
                countNonSurM++;
            }
            if (cells[5] == 'female' && cells[6] >= 18 && cells[1] == 1) {
                countSurW++;
            }
            if (cells[5] == 'female' && cells[6] >= 18 && cells[1] == 0) {
                countNonSurW++;
            }
            if (cells[6] < 18 && cells[1] == 1) {
                countSurCh++;
            }
            if (cells[6] < 18 && cells[1] == 0) {
                countNonSurCh++;
            }

        }
        const avFare1 = totalFare1/count1;
        const avFare2 = totalFare2/count2;
        const avFare3 = totalFare3/count3;

        console.log(`Total fares: ${totalFares} `)
        console.log(`average fare for 1 class: ${avFare1}`)
        console.log(`average fare for 2 class: ${avFare2}`)
        console.log(`average fare for 3 class: ${avFare3}`)
        console.log(`total quantity of survived passengers: ${countSur}`)
        console.log(`total quantity of non survived passengers: ${countNonSur}`)
        console.log(`total quantity of survived men: ${countSurM}, non survived men: ${countNonSurM}`)
        console.log(`total quantity of survived women: ${countSurW}, non survived women: ${countNonSurW}`)
        console.log(`total quantity of survived children: ${countSurCh}, non survived children: ${countNonSurCh}`)


    }
})