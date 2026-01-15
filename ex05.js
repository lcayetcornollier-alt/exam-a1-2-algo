// ex05.js

function dernierElement(tab) {
	let a = tab.length - 1;
	if (tab[a] == undefined) {
		return null;
	}
	return tab[a];
}

console.log(dernierElement([10, 20, 30])); // Résultat attendu: 30
console.log(dernierElement(["JS", "HTML"])); // Résultat attendu: "HTML"
console.log(dernierElement([])); // Résultat attendu: null
