function alea(Tab) {
    let l = Tab.length //init
    let truel = Tab.length
    let U = [...Tab] //copie du tab
    let randtab = []
    for (let i = 0; i < truel; i += 1) {
        l = U.length
        rand = Math.floor(Math.random() * l) // sort un numéro random selon la longueur ACTUELLE du tableau
      	if (i == 0 || i%2 == 0) { //met le personne choisis dans le nouveau tableau
            randtab.push([U[rand]]) // crée un nouveau tableau
        } else {
          randtab[(i-1)/2].push(U[rand]) // ajoute une case au tableau crée à l'étape d'avant (max length 2)
        }
         U = deletelist(U,rand) // suprimme la possibilité mise
    }
  	if (randtab[randtab.length-1].length === 1) { // Si une personne est toute seule elle est exempt du tableau
      randtab[randtab.length-1] = {exempt: randtab[randtab.length-1][0]}
    }
    return randtab
}

function deletelist(tab,n) {
    let list = []
    for (let z = 0; z < tab.length;z +=1) {
        if (z === n) {

        } else {
            list.push(tab[z])
        }
    }
    return list
}

const players = ["Alice", "Bob", "Charlie", "David", "Eve"];

x = alea(players)

console.log(x)