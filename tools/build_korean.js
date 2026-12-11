// 用法: node tools/build_korean.js <韩语原文点读 index.html> <输出 korean/lessons.json>
const fs = require('fs');
const [src, out] = process.argv.slice(2);
const s = fs.readFileSync(src, 'utf8');
const a = s.indexOf('const L = [');
if (a < 0) { console.error('找不到课程数据段，韩语点读页结构可能变了'); process.exit(1); }
const line = s.slice(a, s.indexOf('\n', a));
const L = new Function(line + '\nreturn L;')();
L.sort((x, y) => (+String(y.k).slice(1)) - (+String(x.k).slice(1)));
const data = L.map(l => ({ k: l.k, title: l.title, sub: l.sub || '', secs: l.secs.map(x => ({ h: x.h, r: x.r.map(r => ({ n: r.n, p: r.p || '', t: r.t, c: r.z || r.c || '' })) })) }));
fs.writeFileSync(out, JSON.stringify({ updated: new Date().toISOString(), lessons: data }));
console.log('lessons:', data.length, 'rows:', data.reduce((t, l) => t + l.secs.reduce((u, x) => u + x.r.length, 0), 0));
