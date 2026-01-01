// Simple probability test
const iterations = 10000;
let tea = 0;
let fruit = 0;
let cake = 0;
let none = 0;

for (let i = 0; i < iterations; i++) {
    const rand = Math.random();
    if (rand < 0.1) {
        tea++;
    } else if (rand < 0.2) {
        fruit++;
    } else if (rand < 0.3) {
        cake++;
    } else {
        none++;
    }
}

console.log('Results after', iterations, 'iterations:');
console.log('Tea (Exp ~10%):', (tea / iterations * 100).toFixed(2) + '%');
console.log('Fruit (Exp ~10%):', (fruit / iterations * 100).toFixed(2) + '%');
console.log('Cake (Exp ~10%):', (cake / iterations * 100).toFixed(2) + '%');
console.log('None (Exp ~70%):', (none / iterations * 100).toFixed(2) + '%');
