// 用法: node tools/build_lessons.js <BEP点读页 index.html> <输出 lessons.json>
// 从「BEP 英语原文点读」页面里取出课程数据（含实战必背、单词词组的整理规则），写成 lessons.json
const fs = require('fs');
const [src, out] = process.argv.slice(2);
const s = fs.readFileSync(src, 'utf8');
const a = s.indexOf('<script>\n{\n'), b = s.indexOf('const $ = s =>');
if (a < 0 || b < 0) { console.error('找不到课程数据段，BEP 点读页结构可能变了'); process.exit(1); }
const L = new Function(s.slice(a + 11, b) + '\nreturn L;')();
const data = L.map(l => ({ k: l.k, title: l.title, sub: l.sub || '', secs: l.secs.map(x => ({ h: x.h, r: x.r.map(r => ({ n: r.n, p: r.p || '', t: r.t, c: r.c || '' })) })) }));
fs.writeFileSync(out, JSON.stringify({ updated: new Date().toISOString(), lessons: data }));
console.log('lessons:', data.length, 'rows:', data.reduce((t, l) => t + l.secs.reduce((u, x) => u + x.r.length, 0), 0));
