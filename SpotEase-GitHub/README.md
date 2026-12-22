# ◖≋◗  SpotEase

**让喜欢的歌，多一行读得懂的词。**

[English](README.en.md) · [版本记录](CHANGELOG.md) · [反馈问题](https://github.com/Excurs1on/SpotEase/issues)

Windows 桌面版 Spotify 的中文增强工具集 · 1.0 Beta · 免费使用

我常听外语歌，想看懂歌词，又不想每次都切出去查翻译。后来我也想让每日歌单少放些听过的歌，给搜索栏旁的空白留个自己的签名。这些小改动慢慢变成了 SpotEase。希望你能在这里找到一两样每天都用得上的功能。  
— Excurs1on

## 第一次用，选哪一个？

- **想看中文歌词**　安装 Spicy Lyrics 后选 5。网易云有匹配译文时，原文下方会显示繁体中文。
- **想发现新歌**　选 4。用自己的歌单作参考，还可在本机导入播放历史，减少重复。历史覆盖不全时仍可能遇到听过的歌。
- **想装饰顶部**　选 23。可以只留一个名字，也可以把渐变短字和手写签名并排放。
- **只想看看效果**　解压后打开 `Preview.html`，无需登录。演示数据与实际推荐无关。

[下载发布版](https://github.com/Excurs1on/SpotEase/releases) · 暂无发布版时，可从仓库主页选择 **Code → Download ZIP**。请先阅读下面的依赖与自动歌单说明。


## 开始

先安装 Windows 桌面版 Spotify、Spicetify 和 Node.js 18+，使用默认配置目录。网易云歌词需另装 Spicy Lyrics。请使用普通用户权限，完整解压到新目录，保留目录结构。打开 Preview.html 可以离线试用签名、Duo 和 Orbit 示例，预览设置不会写入 Spotify。

双击根目录 Install.cmd，输入编号后回车。安装会刷新 Spotify。输入 1 安装下表全部模块，输入 23 只装顶部组件。已安装的模块不会因为这次没有选择而被删除。安装中断时已完成的模块保留，解决提示的问题后可重新运行。

| 编号 | 模块 | 使用方式 |
| --- | --- | --- |
| 2 | 签名 | Spotify 头像菜单 → 个性签名，或 Alt + Shift + S。文字、渐变、字色、字号、字体均可调。仅保存在当前客户端。窄窗口可能隐藏。 |
| 3 | Duo | 右上角卡萨布兰卡与青岛时钟、音量、接下来三首和氛围光。详见 Duo/README.txt。 |
| 4 | Orbit | 点星球图标，填歌单 A、可选 B。旧设置沿用。每天本机 09:00 自动更新，晚开机当天补做。仅完整 20 首写入私人歌单，新建验证后可能移除昨天未改动的自动歌单。只想保留昨天的歌单请另存副本。 |
| 5 | 网易云歌词 | 将歌曲信息发送到网易云音乐匹配译文。繁体转换在本地进行。登录 Windows 后后台启动，使用 127.0.0.1:11440。Alt + Shift + N 切换译文。没有对应译文时可能只显示原文。 |

## 可选本机翻译

与网易云方案二选一，避免双份译文。需要 Ollama、Spicy Lyrics、Spicy Lyric Translator，按 Local/README.txt 配置。Local/Start.cmd 为 1.5B 轻量版，Local/Warm.cmd 为同模型闲置 10 分钟卸载，Local3B/Start.cmd 使用 3B，详见 Local3B/README.txt。只运行一个，首次使用需下载模型，运行中保留窗口。安装选项 1 不下载模型。

## 管理和恢复

- 已有网易云后台服务可直接选 2 更换旧签名。旧签名原图不会自动转成文字，需手动输入。
- Signature、Duo、Orbit、Lyrics 子目录各有 Remove.cmd，移除对应扩展。移除网易云前先用 Background/Disable.cmd 停止服务并取消登录启动，保留服务文件。Status.cmd 可检查状态。
- 识别到原版升级时可运行 Signature/Rollback.cmd 或 Orbit/Rollback.cmd 恢复升级前脚本。Duo 从 1.0 升级后可用 Restore-v1.cmd。回退不还原云端歌单。保留安装包用于卸载。
- 本包不附带 Spotify、Spicetify、Spicy Lyrics 或模型。OpenCC 许可见 Lyrics/opencc 与 Background/Service/opencc。公开分发前请核对第三方组件和服务条款，勿随包上传本机配置、历史或凭据。

## 数据与反馈

Orbit 通过 Spotify 接口读取歌单及可用的收听记录，推荐和历史数据保存在客户端。歌词模块会向网易云请求匹配结果，曲库、网络和接口变动都可能影响可用性。只有本机翻译模式使用 Ollama。请勿把自己的账号凭据、完整播放历史或私人歌单随问题报告上传。

反馈时请注明 Windows、Spotify 和 Spicetify 版本、所选模块及复现步骤。Beta 版仍需在不同电脑上验证。欢迎提交改进建议。

本项目由社区独立开发，与 Spotify 或网易云音乐无官方关系。第三方组件说明见 [NOTICES.md](NOTICES.md)。
