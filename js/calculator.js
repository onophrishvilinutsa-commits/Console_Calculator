const firstText = prompt('პირველი რიცხვი:');
const secondText = prompt('მეორე რიცხვი:');
console.log('შეყვანილი:', firstText, secondText);
console.log('ტიპები:', typeof firstText, typeof secondText);

const first = Number(firstText);
const second = Number(secondText);
console.log('ტიპები:', typeof first, typeof second);

const sum = first + second;
const difference = first - second;
const product = first * second;
const quotient = first / second;
console.log(first + ' + ' + second + ' = ' + sum);
console.log(first + ' - ' + second + ' = ' + difference);
console.log(first + ' * ' + second + ' = ' + product);
console.log(first + ' / ' + second + ' = ' + quotient);

alert('ჯამი: ' + sum + ', ნამრავლი: ' + product);