// 鈴木真海子 ソロ楽曲カタログ（2026年12月時点）
// dur は秒。リミックス音源は除外。客演・コラボ曲は rel:'feat' にまとめています。
window.MMK_RELEASES = [
  { id: 'dg',   name: 'DEEP GREEN',      year: 2017, color: '#4f7a5a' },
  { id: 'ms',   name: 'ms',              year: 2021, color: '#5b7aa6' },
  { id: 'cg',   name: 'Single 2022',     year: 2022, color: '#8a78a8' },
  { id: 'mk',   name: 'mukuge',          year: 2024, color: '#c0637d' },
  { id: 's25',  name: 'Single 2025',     year: 2025, color: '#5f9a9c' },
  { id: 's26',  name: 'Single 2026',     year: 2026, color: '#c99a3e' },
  { id: 'feat', name: '客演・コラボ',     year: 0,    color: '#8a8f86' },
  { id: 'custom', name: 'カスタム',       year: 0,    color: '#a0525e' },
];

window.MMK_SONGS = [
  // DEEP GREEN (EP, 2017)
  { id: 'blue',      title: 'Blue',                   rel: 'dg', dur: 178 },
  { id: 'lily',      title: 'Lily',                   rel: 'dg', dur: 148, sub: 'feat. Rachel' },
  { id: 'contact',   title: 'Contact',                rel: 'dg', dur: 190 },
  { id: 'nineteen',  title: '19',                     rel: 'dg', dur: 192 },
  // ms (1st album, 2021)
  { id: 'lazyriver', title: 'Lazy river',             rel: 'ms', dur: 240 },
  { id: 'judenchu',  title: 'judenchu',               rel: 'ms', dur: 200 },
  { id: 'jam',       title: 'じゃむ',                  rel: 'ms', dur: 290, sub: 'feat. iri' },
  { id: 'mani',      title: 'mani',                   rel: 'ms', dur: 171 },
  { id: 'soramimi',  title: '空耳',                    rel: 'ms', dur: 199 },
  { id: 'dokkano',   title: 'どっかの土曜日',           rel: 'ms', dur: 213 },
  { id: 'yamashaku', title: '山芍薬',                  rel: 'ms', dur: 234 },
  { id: 'r',         title: 'R',                      rel: 'ms', dur: 209 },
  { id: 'untitled',  title: 'untitled',               rel: 'ms', dur: 250 },
  // Single 2022
  { id: 'comeandgo', title: 'Come and Go',            rel: 'cg', dur: 236 },
  // mukuge (2nd album, 2024)
  { id: 'utsutsu',   title: 'うつつ',                  rel: 'mk', dur: 220 },
  { id: 'karakara',  title: 'からから',                rel: 'mk', dur: 192 },
  { id: 'gogatsu',   title: '5月のうみ',               rel: 'mk', dur: 211 },
  { id: 'osake',     title: 'お酒を飲んだ夜',           rel: 'mk', dur: 255, sub: 'feat. Mei Semones' },
  { id: 'kioi',      title: '紀尾井茶房',              rel: 'mk', dur: 109 },
  { id: 'himitsu',   title: '秘密の楽園',              rel: 'mk', dur: 214 },
  { id: 'bubble',    title: 'in a bubble with u',     rel: 'mk', dur: 260 },
  { id: 'kimochi',   title: 'kimochi',                rel: 'mk', dur: 256 },
  { id: 'eo',        title: 'EO',                     rel: 'mk', dur: 110 },
  // Single 2025
  { id: 'ameto',     title: '雨と',                    rel: 's25', dur: 162, sub: 'TVアニメ『雨と君と』OP' },
  { id: 'ametobolso',title: '雨と (versão de bolso)',  rel: 's25', dur: 137 },
  // Single 2026
  { id: 'toritome',  title: 'とりとめのないこと',       rel: 's26', dur: 297 },
  { id: 'parmesan',  title: 'Parmesan',               rel: 's26', dur: 113 },
  { id: 'fune',      title: '船',                      rel: 's26', dur: 254 },
  { id: 'ifyouwant', title: 'if you want my love',    rel: 's26', dur: 234 },
  { id: 'recipe',    title: 'recipe',                 rel: 's26', dur: 199, sub: 'feat. CBS' },
  // 客演・コラボ（時間は目安。曲情報から編集可）
  { id: 'aiwo',      title: '愛をさわれたら',           rel: 'feat', dur: null, sub: 'STUTS × SIKK-O × 鈴木真海子' },
  { id: 'kinmokusei',title: '金木犀',                  rel: 'feat', dur: null, sub: 'TOSHIKI HAYASHI(%C)' },
  { id: 'tokyo',     title: 'tokyo',                  rel: 'feat', dur: null, sub: 'yonawo feat. 鈴木真海子, Skaai' },
  { id: 'focus',     title: 'Focus',                  rel: 'feat', dur: null, sub: '荒谷翔大' },
  { id: 'wagamama',  title: 'わがまま',                rel: 'feat', dur: null, sub: 'Joe Cupertino' },
  { id: 'secure',    title: 'Secure',                 rel: 'feat', dur: null, sub: 'Daichi Yamamoto' },
  { id: 'goodpop',   title: 'GOOD POP',               rel: 'feat', dur: null, sub: 'PAS TASTA' },
  { id: 'partyoh',   title: 'Party oh! my mind',      rel: 'feat', dur: null, sub: 'CBS' },
  { id: 'sudori',    title: 'sudori',                 rel: 'feat', dur: null, sub: 'CBS' },
  { id: 'tobikomu',  title: 'TOBIKOMU YORU',          rel: 'feat', dur: null, sub: 'Sam is Ohm feat. 鎮座DOPENESS' },
];
