// ex07.js

function compterMots(chaine) {
	let a = 0;
	for (let i = 0; i <= chaine.length; i++) {
		if ((chaine[i] == " ")) {
			a++;
		}
	}
	return a + 1;
}

console.log(compterMots("bonjour")); // Résultat attendu: 1
console.log(compterMots("La vie est cool surtout quand on dev")); // Résultat attendu: 8
