function chain(str) {
  let step = 0
  let stock = ""
  let results = ""
  for (let y of str) {
    if (step%2 === 0) {
      stock = y
    } else {
        results += strmult(stock,y)
    }
    step += 1
  }
  const obj = {
    decompressed : results,
    mostFrequent : maxxx(results),
    uniqueLetter : diff(results)
  }
  return obj
}
function strmult(st,y) { // multiplie le string selon y
    let result = ""
    for (let i = 0; i < y ; i += 1) {
        result += st
    }
    return result
}
function maxxx(chaine) {
    let alpha = {
        a : 0
    }
    for (let x of chaine) { //nbr de lettre
        if (x in alpha) {
            alpha[x] += 1
        } else {
            alpha[x] = 1
        }
    }
    let maxx = 0
    let id = 0
    let maxid = [0]
    for (let y of Object.values(alpha)) { // calcul du max
      if (y > maxx) {
            maxid = [id]
        		maxx = y
        } else if (y === maxx) {
            maxid += [id]
        }
        id += 1
    }
    key = Object.keys(alpha) // prends les clées de alpha
    let result = key[maxid[0]]
    if (maxid.length > 1) { // si il y a plusieus lettres qui sont à égalité en max de fréquences les deux s'affichent
        for (z = 1; z< maxid.length;z += 1) {
            result += " "+ key[maxid[z]]
        }
    }
    return result

}
function diff(str) {
    let alpha = {
    }
    let diff = 0
    for (let x of str) { //nbr de lettre
        if (x in alpha) {
        } else {
            diff += 1
            alpha[x] = 1
        }
    }
    return diff
}
const inpu = "a3b2c4a1";

console.log(chain(inpu))