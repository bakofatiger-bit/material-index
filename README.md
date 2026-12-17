# 建材索引

直接用瀏覽器開啟 `index.html`。網站採靜態架構，可放在 GitHub Pages，並支援中英文與代碼搜尋、分類、自訂排序、卡片與列表、瀏覽器本機收藏，以及匯出目前查詢結果。

`taiwan.js` 是截至 2026 年 12 月 17 日查核的台灣資料快照，包含 21 筆臺南市政府工務局 12 月參考單價與 30 筆台灣建築中心綠建材標章，涵蓋 2026 年 10 至 12 月公布清單中的選錄項目。三筆在 12 月 17 日後才啟用的標章註明預定啟用。每筆保留原始資料連結與核定編號、工項代碼或報表項次。

- 臺南市政府工務局資料採 2026 年 12 月 1 日版，工程工項與分析表中的材料單價依各自計價範圍顯示。 [每月大宗資材參考價格](https://publicworks.tainan.gov.tw/News.aspx?n=47148&sms=27389)
- 台灣建築中心資料保留產品名稱、公司、原核定編號與標章起訖日期，同名案件按核定編號保留。 [綠建材採購指南](https://tabcmgr.hopto.org/mgr/SearchCaseAction.aspx)

`materials.js` 收錄 [EnergyPlus v25.2.0 的 ASHRAE 2005 建材資料檔](https://github.com/NatLabRockies/EnergyPlus/blob/v25.2.0/datasets/ASHRAE_2005_HOF_Materials.idf) 中的熱傳模擬參考值及原有圖片。中文名稱、英文短名稱及分類為網站索引欄位。實際產品應查閱製造商規格，生成材質圖片供辨識類別。

密度使用 kg/m³，導熱係數使用 W/(m·K)，比熱使用 J/(kg·K)，厚度原值使用 m，網站顯示為 mm。
