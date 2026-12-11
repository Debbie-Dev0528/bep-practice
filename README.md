# BEP 跟读评分

网址：https://debbie-dev0528.github.io/bep-practice/

- `index.html`：跟读评分页面（录音 → 转文字 → 读对绿色、读错红色）。
- `lessons.json`：课程数据。页面每次打开都会读取它，所以更新课程只需更新这个文件。
- `tools/build_lessons.js`：从「BEP 英语原文点读」页面的 index.html 生成 lessons.json。

更新课程：

```
node tools/build_lessons.js <BEP点读页 index.html> lessons.json
git add lessons.json && git commit -m "更新课程" && git push
```

## 韩语跟读评分

网址：https://debbie-dev0528.github.io/bep-practice/korean/

- `korean/index.html`：韩语跟读页（按音节标红绿）。
- `korean/lessons.json`：韩语课程数据，由 `node tools/build_korean.js <韩语原文点读 index.html> korean/lessons.json` 生成。
