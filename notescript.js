/*
//https://www.w3schools.com/js/js_random.asp
function random() {
  return Math.floor(Math.random() * 11);
}
//http://medium.com/swlh/the-difference-of-var-vs-let-vs-const-in-javascript-abe37e214d66 const forklaring, spørg pænt
const vLikes = 0.005;
const vKommentarer = 0.08;
const vDelinger = 0.08;
const vkategori = 10;
//https://www.tutorialspoint.com/javascript/array_tosorted.htm
//brugt til at opstille arrays med videoer
//www.w3schools.com/js/js_object_intro.asp
const video = [
  {
    video: 1,
    kategori: "mode",
    likes: 3470,
    kommentarer: 18,
    delinger: 132,
    visninger: 712000,
  },
  {
    video: 2,
    kategori: "mad",
    likes: 1500,
    kommentarer: 6,
    delinger: 203,
    visninger: 1300000,
  },
  {
    video: 3,
    kategori: "skønhed",
    likes: 429,
    kommentarer: 8,
    delinger: 14,
    visninger: 682000,
  },
  {
    video: 4,
    kategori: "mode",
    likes: 1445,
    kommentarer: 34,
    delinger: 78,
    visninger: 1900000,
  },
  {
    video: 5,
    kategori: "husartikler",
    likes: 2468,
    kommentarer: 101,
    delinger: 450,
    visninger: 4700000,
  },
  {
    video: 6,
    kategori: "skønhed",
    likes: 387,
    kommentarer: 15,
    delinger: 11,
    visninger: 126400,
  },
  {
    video: 7,
    kategori: "tech",
    likes: 231,
    kommentarer: 14,
    delinger: 32,
    visninger: 278700,
  },
  {
    video: 8,
    kategori: "mad",
    likes: 149,
    kommentarer: 0,
    delinger: 1,
    visninger: 82300,
  },
];
//https://p5js.org/reference/p5/Object/

const profile = {
  p1: {
    mode: random(),
    mad: random(),
    skønhed: random(),
    tech: random(),
    husartikler: random(),
  },
  p2: {
    mode: random(),
    mad: random(),
    skønhed: random(),
    tech: random(),
    husartikler: random(),
  },
};

//s("p2","mode",10) how to justere preference

//beregning af score med vægtning,vDIMS=Vægtning
function score(video, profile) {
  return (
    vkategori * profile[video.kategori] +
    vLikes * video.likes +
    vDelinger * video.delinger +
    vKommentarer * video.kommentarer
  );
}
//https://www.youtube.com/watch?v=Zi-Q0t4gMC8 2.53 gennemgang af map
function vis(navn) {
  const videoræk = video
    .map((x) => ({
      video: x.video,
      kategori: x.kategori,
      score: score(x, profile[navn]),
      // video: x.kategori.toUpperCase(),
    }))
    //https://www.youtube.com/watch?v=CTHhlx25X-U sorting af array med score bobsvamp forklaring, her sorterer vi efter score, så høj->lav
    .sort((a, b) => b.score - a.score);
  console.log(navn, profile[navn]);
  //https://www.w3schools.com/jsref/met_console_table.asp
  console.table(videoræk);
}
//https://www.youtube.com/watch?v=Zi-Q0t4gMC8 27min inde
function s(navn, kategori, værdi) {
  //https://www.w3schools.com/js/js_logical.asp logisk eller
  if (værdi < 0 || værdi > 10) {
    return;
  }
  profile[navn][kategori] = værdi;
  vis(navn);
}
function forskel() {
  const fortab = [];
  for (const x of video) {
    fortab.push({
      video: x.video,
      kategori: x.kategori,
      //https://www.w3schools.com/jsref/jsref_abs.asp
      //tager den absolutte værdi af forskellene mellem p1 og p2, også displayer vi kun den med laveste forskel
      //sørge også for vi ingen minus tal har
      forskel: Math.abs(score(x, profile.p1) - score(x, profile.p2)),
    });
  }
  fortab.sort((a, b) => a.forskel - b.forskel);
  console.table(fortab);
}
//nedenfor står der vis så man kan se profilerne i konsollen, men det er ikke nødvendigt for at scriptet virker,
// hvis ikke det var her skulle man selv skrive det ind
vis("p1");
vis("p2");
forskel();