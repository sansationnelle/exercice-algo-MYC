function p(listarticle, maxi) {
  let somme = 0, nbart = 0, canbuy = {};
  for (let i = 0; i < listarticle.length; i++) {
    let article = listarticle[i];
    if (article.p > maxi) {
      somme += article.p;
      nbart++;
      if (!canbuy[article.c]) {
        canbuy[article.c] = 1;
      } else {
        canbuy[article.c]++;
      }
    }
  }
  let avg = somme / nbart;
  let maxart = null, maxval = 0;
  for (let k in canbuy) {
    if (canbuy[k] > maxval) {
      maxval = canbuy[k];
      maxart = k;
    }
  }
  console.log("avg:", avg, "top:", maxart);
}

p([
  { p: 50, c: "tech" },
  { p: 120, c: "clothes" },
  { p: 300, c: "tech" },
  { p: 90, c: "home" },
  { p: 500, c: "tech" },], 100);