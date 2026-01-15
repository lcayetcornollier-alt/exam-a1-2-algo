// ex04.js

function premierElement(tab) {
    if (tab[0] == undefined){
        return null
    }
	return tab[0];
}

console.log(premierElement([1, 2, 3])); // Résultat attendu: 1
console.log(premierElement(["a", "b", "c"])); // Résultat attendu: "a"
console.log(premierElement([])); // Résultat attendu: null
