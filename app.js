const get = id => document.getElementById(id);
const codes = new Map(Object.entries(big5Aliases));
big5Rows.forEach((row, r) => Array.from(row).forEach((char, t) => {
  if (char !== '\uffff') codes.set(char, (161 + r) * 256 + t + (t < 63 ? 64 : 98));
}));
const entry = get('entry');
const size = 60;
let results = [], page = 0;
function draw() {
  const start = page * size;
  const cards = results.slice(start, start + size).map(({char, code}) => {
    const card = document.createElement('div');
    card.className = code == null ? 'card missing' : 'card';
    const glyph = document.createElement('strong');
    glyph.textContent = ({' ':'空格','\n':'換行','\t':'Tab'})[char] || char;
    const value = document.createElement('code');
    value.textContent = code ?? '無對應碼';
    card.append(glyph, value);
    return card;
  });
  get('cards').replaceChildren(...cards);
  get('cards').scrollTop = 0;
  get('pages').hidden = results.length <= size;
  get('page').textContent = (page + 1) + ' / ' + Math.ceil(results.length / size);
  get('prev').disabled = !page;
  get('next').disabled = start + size >= results.length;
}
function convert() {
  results = Array.from(entry.value, char => ({char, code: char.codePointAt(0) < 128 ? char.codePointAt(0) : codes.get(char)}));
  page = 0;
  const missing = results.filter(item => item.code == null).length;
  get('summary').textContent = results.length ? '共 ' + results.length + ' 字元' + (missing ? ' · ' + missing + ' 個無對應碼' : ' · Big5 十進位碼') : '輸入文字後，字碼會顯示在這裡。';
  get('copy').disabled = !results.length;
  get('copy').textContent = '▢ 複製全部';
  draw();
}
function count() { get('count').textContent = Array.from(entry.value).length + ' 字元'; }
entry.oninput = count;
get('convert').onclick = convert;
get('clear').onclick = () => { entry.value = ''; count(); convert(); entry.focus(); };
get('prev').onclick = () => { page--; draw(); };
get('next').onclick = () => { page++; draw(); };
get('copy').onclick = async () => {
  const text = '[' + results.map(item => item.code ?? 'None').join(', ') + ']';
  try {
    await navigator.clipboard.writeText(text);
    get('copy').textContent = '✓ 已複製';
  } catch {
    window.prompt('複製全部字碼', text);
  }
};
entry.value = '大家好';
count();
convert();

// Paint a low-resolution handheld console and floating pixel stars.
const ctx = get('art').getContext('2d');
function rect(x,y,w,h,color) { ctx.fillStyle=color;ctx.fillRect(x,y,w,h); }
[[13,19],[145,10],[151,60],[39,62],[119,31]].forEach(([x,y])=>{
  rect(x-3,y,7,1,'#c7a9fb');rect(x,y-3,1,7,'#c7a9fb');
});
ctx.translate(80,38);ctx.rotate(-0.12);
rect(-39,-24,79,52,'#17131e');rect(-42,-21,82,44,'#685183');
rect(-40,-24,77,45,'#ad8dcf');rect(-37,-21,71,39,'#cfb5ec');
rect(-32,-17,44,31,'#594967');rect(-29,-14,38,25,'#9ebc78');
rect(-22,-8,5,6,'#364837');rect(-5,-8,5,6,'#364837');
rect(-18,2,15,2,'#364837');rect(-16,4,11,2,'#364837');
rect(17,-2,6,6,'#725781');rect(26,-8,6,6,'#725781');rect(17,10,12,2,'#927ba6');
