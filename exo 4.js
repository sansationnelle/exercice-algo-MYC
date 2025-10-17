function ReturntopPlayer(users, goal) {
  let winner = [];
  for (let player of users) {
    winner = deterwinner(player,goal) // détermine les gagnants
  }
  return truewin(winner) //retourne la personne avec le plus de points
}

function WrittentopPlayer(users, goal) {
  let winner = [];
  for (let player of users) {
    winner = deterwinner(player,goal) // détermine les gagnants
  }
  console.log("Top 1: ", truewin(winner)); //écrit la personne avec le plus de points
}

function deterwinner(player,goal) { // détermine qui à gagner, sachant que pour gagner des points il faut atteindre le nbr de points fixé par le programme de base
    let win = []
    let sum = 0
    for (let j = 0; j < player.score.length; j++) {
        if (player.score[j] >= goal) {
            sum += player.score[j];
        }
    }
    if (sum > 0) {
        win.push({ name: player.name, score: sum });
    }
    return win
}

function truewin(winners) {
    winners.sort(function(a, b) { // trie la liste du plus grand au plus petit
    return b.score - a.score;
    });
    return winners[0] ? winners[0].name : null; // prend la personne avec le + grand score
}

console.log(ReturntopPlayer([
{ name: "alice", score: [10,20,5,40] },
{ name: "bob", score: [5,5,5,5] },
{ name: "charlie", score: [50,10,30] },
], 10))

WrittentopPlayer([
{ name: "alice", score: [10,20,5,40] },
{ name: "bob", score: [5,5,5,5] },
{ name: "charlie", score: [50,10,30] },
], 10)
