# 吳湘・彩墨花鳥 — 舞韻生機

國畫家吳湘（竹坡居士）個人作品集網站。彩墨花鳥、飛禽專題。

## 專案結構

```
index.html        首頁（作品集、最新消息、招生入口）
admission.html    彩墨花鳥班招生辦法頁
css/style.css     全站樣式
js/main.js        互動（導覽、分頁、作品燈箱）
images/           作品圖與招生海報
```

## 本機預覽

因採多檔案結構，請以本機伺服器開啟（不要直接用 file:// 開）：

```
python3 -m http.server 8000
# 瀏覽器開 http://localhost:8000
```

## 部署

純靜態網站，可部署於 GitHub Pages、Cloudflare Pages、Netlify 等任一靜態托管。
