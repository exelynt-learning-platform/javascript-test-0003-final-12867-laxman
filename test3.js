let n = 6;

for (let i = 1; i <= n; i++) {
    let row = "";

    // Starting number for the row
    let num = i % 2 === 1 ? 1 : 0;

    for (let j = 1; j <= i; j++) {
        row += num + " ";
        num = num === 1 ? 0 : 1; // alternate
    }

    console.log(row.trim());
}
