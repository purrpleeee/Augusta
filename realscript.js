function random() {
  return Math.floor(Math.random() * 11);
}

const vLikes = 0.005;
const vKommentarer = 0.08;
const vDelinger = 0.08;
const vkategori = 10;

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

function score(video, profile) {
  return (
    vkategori * profile[video.kategori] +
    vLikes * video.likes +
    vDelinger * video.delinger +
    vKommentarer * video.kommentarer
  );
}

function vis(navn) {
  const videoræk = video
    .map((x) => ({
      video: x.video,
      kategori: x.kategori,
      score: score(x, profile[navn]),
    }))
    .sort((a, b) => b.score - a.score);

  console.log(navn, profile[navn]);
  console.table(videoræk);
}

function s(navn, kategori, værdi) {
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
      forskel: Math.abs(score(x, profile.p1) - score(x, profile.p2)),
    });
  }
  fortab.sort((a, b) => a.forskel - b.forskel);
  console.table(fortab);
}

vis("p1");
vis("p2");
forskel();
