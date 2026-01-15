// ex09.js
let a = [];
function inverserTableau(tab) {
	a = [];
	for (let i = tab.length - 1; i >= 0; i -= 1) {
		a.push(tab[i]);
	}
	return a;
}

console.log(inverserTableau([1, 2, 3])); // Résultat attendu: [3, 2, 1]
console.log(inverserTableau(["a", "b", "c"])); // Résultat attendu: ["c", "b", "a"]
console.log(inverserTableau([])); // Résultat attendu: []
