# 建材索引

直接用瀏覽器開啟 `index.html`。網站採靜態架構，可放在 GitHub Pages，並支援中英文與代碼搜尋、分類、自訂排序、卡片與列表、瀏覽器本機收藏，以及匯出目前查詢結果。

`materials.js` 是網站資料表。資料取自 [EnergyPlus v25.2.0 的 ASHRAE 2005 建材資料檔](https://github.com/NatLabRockies/EnergyPlus/blob/v25.2.0/datasets/ASHRAE_2005_HOF_Materials.idf)。中文名稱、英文短名稱及分類為網站索引欄位。原始值是熱傳模擬參考，實際產品應查閱製造商規格。生成材質圖片供辨識類別。

密度使用 kg/m³，導熱係數使用 W/(m·K)，比熱使用 J/(kg·K)，厚度原值使用 m，網站顯示為 mm。
