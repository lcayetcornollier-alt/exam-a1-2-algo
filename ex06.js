// ex06.js

function sommePositifs(tab) {
	let a = 0;
	for (let i = 0; i <= tab.length; i++) {
		if (tab[i] >= 0) {
			a += tab[i];
		}
	}
	return a;
}

console.log(sommePositifs([1, -2, 3, 4])); // Résultat attendu: 8
console.log(sommePositifs([-1, -5])); // Résultat attendu: 0
console.log(sommePositifs([0, 2, 10])); // Résultat attendu: 12
