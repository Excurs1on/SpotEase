﻿繁體雙語歌詞｜Windows 輕量版
保留現有的 Spicy Lyrics + Spicy Lyric Translator。此工具提供本機翻譯服務，不修改 Orbit、Spotify 或主題。

已使用 3B 版時
先在舊視窗按 Ctrl+C，請勿同時開啟兩版。若舊模型仍在執行，可在終端輸入 ollama stop qwen2.5:3b。啟動本版後，外掛只需更換 Model 欄位，其他設定不變。兩個模型的檔案獨立，不會刪除舊版。

輕量模式
每次只翻譯一批，4096 token 上下文，CPU 執行緒參數為 4，GPU 由 Ollama 自動選擇。每次實際推理後要求 Ollama 閒置 45 秒卸載模型，之後首次翻譯需要重新載入。可在終端輸入 ollama ps 查看載入狀態。較長的歌詞建議分小批，若有漏譯或混入簡體，可切回 3B 版。
打遊戲前先按 Ctrl+C 關閉轉接程式，再雙擊 Unload.cmd 卸載本機 1.5B 模型。此操作也會影響其他使用同一模型的程式，不會刪除模型檔。

出發前完成
1. 解壓整個資料夾。安裝並開啟 Windows 版 Ollama：https://ollama.com/download/windows
2. 需要 Node.js 18 以上，建議使用 LTS 版。若已有新版 Node.js 可跳過。https://nodejs.org/
3. 用一般使用者雙擊 Start.cmd。第一次會以 Ollama 下載 qwen2.5:1.5b（約 986 MB），之後若模型仍在本機便直接使用。等畫面出現測試譯文和「本機服務已啟動」。
4. 保留命令視窗，在 Spotify 的設定中找 Spicy Lyric Translator。以下欄位可直接複製。

Translation API             Custom
Custom API Format           OpenAI Compatible
URL                         http://127.0.0.1:11439/v1/chat/completions
Model                       qwen2.5:1.5b
API Key                     留空。若介面強制輸入，填 local 即可，不填任何真實金鑰。
Target Language             Chinese (Traditional)
Translation Display         Below each line
Parallel Translation Requests   1
Auto-Translate on Song Change   開啟

測試與日常使用
開一首未翻譯過的外語歌，進入 Spicy Lyrics，若翻譯未開啟按一次 Alt+T。命令視窗出現「已完成一批本機翻譯」表示翻譯請求已抵達並完成。舊歌可能使用先前快取。啟動測試只有測試模型，未測試 Spotify。出發前可先斷網再重開 Start.cmd，查看是否仍然產生中文例句。
之後先開啟 Ollama，再雙擊 Start.cmd，將視窗最小化。按 Ctrl+C 可停止轉接程式。若要釋放模型記憶體，可以在終端輸入 ollama stop qwen2.5:1.5b。需要切回原本的服務時將 Translation API 改回 Google Translate。

排查
• 看不到中文時先確認原文歌詞能載入。若提示 Spicy Lyrics 未就緒，本工具無法代替歌詞來源。
• 本工具只支援非串流 OpenAI Chat Completions。若有測試譯文、換新歌仍沒有批次訊息，檢查 URL、API 格式及擴充套件的連線提示。若 Spotify 詢問本機網路權限，只有在信任已安裝的擴充套件時才允許。不要關閉防火牆。
• 本機 429 表示已有一批在處理，請將並行數設為 1。若顯示連接埠 11439 被占用，先確認是否重複啟動。
• 模型翻譯可能有誤、混入簡體或漏行。大型歌詞與僅用 CPU 的電腦可能較慢。打遊戲時可先停止服務及模型。

範圍
僅翻譯在本機進行。Spotify 播放、Spicy Lyrics 原文、外掛載入和更新可能仍需網路。轉接程式在記憶體中保留最近 32 筆不同請求的譯文，關閉後釋放，不寫入磁碟，翻譯外掛可能保留快取。轉接程式只監聽 127.0.0.1:11439，只向 127.0.0.1:11434 上的 Ollama 發送翻譯，固定使用本機模型。允許 Spotify 桌面介面來源與本機無 Origin 的程式，無密碼認證，請勿對外公開或轉發連接埠。首次下載模型需連網。移除時關閉視窗並刪除本資料夾即可，Ollama、模型和 Node.js 會保留。
