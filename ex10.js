// ex10.js
let a = [];

function filtrerDoublon(tab) {
	for (let i = 0; i <= tab.length; i++) {
		let a = tab[i] * 2;
		for (let z = 0; z <= tab.length; z++) {
			if (a == tab[z] && false == a.includes(tab[z])) {
				a.push(tab[z]);
			}
		}
	}
	return a;
}

console.log(filtrerDoublon([1, 2, 3])); // Résultat attendu: [1]
console.log(filtrerDoublon([1, 1, 2, 2, 3])); // Résultat attendu: [1, 2]
console.log(filtrerDoublon([1, 1, 4, 3, 4, 2])); // Résultat attendu: [1, 4]
console.log(filtrerDoublon([0, 0, 16, 25, 24, 16, 24, 2, 16, 4])); // Résultat attendu: [0, 16, 24]
