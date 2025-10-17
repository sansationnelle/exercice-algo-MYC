function calculateAverage(scores) {
  if (scores.length === 0) return 0;
  return scores.reduce((acc, val) => acc + val) / scores.length;
}

function evaluate(players) {
  const result = [];

  for (let player of players) {
    if (player.isActive === true) {
      const avg = calculateAverage(player.levelScores);
      if (avg != 0) {
        result.push({ name: player.name, avg });
      }
    }
  }

  result.sort((a, b) => b.avg - a.avg);

  for (let i = 0; i < result.length; i++) {
    result[i].rank = i + 1;
  }

  return players.map((p) => {
    const found = result.find((r) => r.name === p.name);
    return {
      name: p.name,
      avg: found ? found.avg : null,
      rank: found ? found.rank : null,
    };
  });
}

const players = [
  { name: "Alice", isActive: true, levelScores: [50, 60, 80] },
  { name: "Bob", isActive: false, levelScores: [90, 95, 100] },
  { name: "Charlie", isActive: true, levelScores: [100] },
  { name: "Dylan", isActive: true, levelScores: [] },,
];

console.log(evaluate(players));