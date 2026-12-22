網易雲繁體歌詞  |  Windows 登入自動啟動版

已有 Spotify 及 Netease-TW 1.0 或 1.1 歌詞擴充時使用。本包只管理本機服務。
保留原有 Spicy Lyrics、netease-tw.js 和 XLG，無需重裝 Spicy Lyric Translator 或開啟 Ollama。

第一次使用
1. 關閉原來顯示「網易雲繁體歌詞 · 已啟動」的 CMD 視窗。若尚未開啟可直接繼續。
2. 完整解壓縮。用平常登入 Spotify 的 Windows 使用者雙擊 Install.cmd，不需要系統管理員權限。
3. 看到「已啟用登入自動啟動，背景歌詞服務運行中」後，按任意鍵關閉安裝視窗。
   服務立即運作，不必重新啟動電腦。之後登入這個 Windows 帳戶時會自動在背景執行。
   請勿再開舊版的 Start.cmd。舊版如果還在執行，關掉舊視窗後回到安裝視窗按任意鍵即可重試。

管理方式
• Status.cmd   檢查本機服務與登入捷徑，完全不查詢歌曲。
• Stop.cmd     暫停背景服務，保留原來的登入設定。
• Start.cmd    立即啟動已安裝的背景服務，不改變登入設定。
• Disable.cmd  取消登入啟動並停止背景服務，保留檔案及 Spotify 擴充。
• Install.cmd  首次安裝或再次啟用登入自動啟動。
以上工具會顯示結果，操作結束後均可關閉。登入自動啟動不會開啟 CMD。

安裝位置和移除
• 服務及管理工具會複製到 %LOCALAPPDATA%\NetEase-TW-Auto。安裝成功後可移動解壓縮資料夾。
• 按 Win + R，輸入 shell:startup，可看見目前帳戶的 NetEase TW Lyrics 捷徑。
• 若要完全移除本背景版，先執行 Disable.cmd，確認已取消及停止，再關閉視窗並刪除上述安裝資料夾。
  原版的服務程式仍可透過舊資料夾中的 Start.cmd 手動執行。要恢復自動啟動，請先關閉舊視窗。
• 若另行移除 Spotify 的網易雲歌詞擴充，請記得先執行本包的 Disable.cmd。

如有問題
• 需要 Node.js 18 以上、啟用的 Windows Script Host 與標準 Windows 使用者啟動資料夾。
• 若 11440 被其他程式占用，工具會停止，不會終止其他 Node.js 程式。請檢查舊版服務視窗。
• 若登入後未啟動，用 Status.cmd 檢查。捷徑存在不代表 Windows 一定允許執行，可在工作管理員的「啟動應用程式」檢查。
  若 Node.js 的位置已變更，重新執行 Install.cmd。若系統限制指令碼執行，仍可沿用原版手動模式。
• 若看到「背景版運行中」但沒有譯文，在 Spotify 切換到下一首歌，開啟 Spicy Lyrics，確認 Alt + Shift + N 的翻譯開關。
  本工具不會測試每首歌的網易雲可用性。沒有對應版本、沒有譯文或網路受限時仍可能只顯示原文。

運作方式
• 使用當前使用者的可見登入捷徑啟動 Windows Script Host，再由本機 Node.js 執行固定的歌詞服務。
  不設系統服務或排程工作，不改登錄檔，不修改 Spotify 或 Spicetify。停止時只通知本背景服務退出。
• 和 1.1 一樣，只監聽 127.0.0.1:11440。開啟翻譯時用歌名和歌手向 music.163.com 搜尋，依歌曲 ID 取得已有譯文。
  本機按時長選擇相符版本，透過 OpenCC 轉換為繁體中文。需連網，無須提供 Spotify 或網易雲密碼。
  快取只存在記憶體，最多 48 首，退出即清除。OpenCC 授權文件位於 Service\opencc。
