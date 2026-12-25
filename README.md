# 硅基视野 · 声音实验室

[**打开六组实战**](https://jamieashcombe.github.io/sound-lab/)　·　[下载完整 ZIP](https://github.com/jamieashcombe/sound-lab/archive/refs/heads/main.zip)　·　[本期视频](https://youtu.be/V6KhVVqFrV0)　·　[提示词](prompts.md)　·　[MIT 许可](LICENSE)

戴上耳机，比较同一次闪电的两种雷声，再试试给赛车加上隧道混响。页面里的动画使用节目实战代码，音轨是制作时保存的 WAV。所有试听都在浏览器本地播放，不调用模型或付费 API。

| 正片时间 | 在线试听 | 可以试什么 | 项目代码 |
| --- | --- | --- | --- |
| 02:09 | [雨夜拾金](https://jamieashcombe.github.io/sound-lab/#play3) | 在同一条路线切换三层混音。金币出现在 1.5、3.5、5.5 秒 | [动画](scenes/runner.js) · [动作对时](work/game/edit.py) |
| 03:06 | [星陨竞技场](https://jamieashcombe.github.io/sound-lab/#cast2) | 按 1–4 施法，V 切换版本。前三种技能修改过，星爆保留原声 | [动画](scenes/arc.js) · [分层](work/arena/master.py) · [调整](work/arena-v2/edit.py) |
| 03:59 | [乐器独奏](https://jamieashcombe.github.io/sound-lab/#keys) | 五段各 8 秒。名称表示指定乐器，音色还原度请自己判断 | [唱片动画](scenes/viz.js) |
| 05:09 | [中西合奏与爵士](https://jamieashcombe.github.io/sound-lab/#east) | 听 20 秒中西合奏和 15 秒爵士。画面是混音频谱，不代表分离出了乐器 | [频谱计算](work/spectrum.py) |
| 05:59 | [霓虹夜驰](https://jamieashcombe.github.io/sound-lab/#drive1) | 对比赛车扫过左右耳和第 6–9 秒的混响 | [动画](scenes/race.js) · [原混音](work/race/mix.py) · [隧道后期](work/tunnel/post.py) |
| 07:02 | [咖啡馆](https://jamieashcombe.github.io/sound-lab/#full-clean) | 从店内环境、咖啡机、倒奶、对白到配乐。对白干声前 18 秒留空以便对时 | [时间轴](scenes/cafe.js) · [对白](work/cafe/dialog.py) · [实拍重建](work/cafe/preview.sh) |

## 下载与复用

- [audio](audio) 内有 33 条可直接试听的 WAV，保留本期的单声源、分层、版本对照与混音。选中音轨后，地址栏里的链接可以直接分享给别人。点击向下箭头下载单条。
- [work](work) 里另有 16 条用作处理输入的原始声音与配套代码。素材包括游戏脚步和雷雨、四项技能、赛车和英文对白，未附任何个人声音模型。音频为 48 kHz、16 位、双声道 PCM。[文件校验表](SHA256SUMS)
- [scenes](scenes) 是录制时使用的 Canvas 绘制代码和频谱数据。[player.js](player.js) 将六个场景接到同一个播放器。咖啡馆在线版是独立制作的音轨时间轴。
- 下载完整 ZIP 并解压后，可直接打开 index.html。也可以在项目根目录执行 `python3 -m http.server 8000 --bind 127.0.0.1`，打开 http://127.0.0.1:8000/ 。
- 本项目按 [MIT](LICENSE) 授权，适用于仓库内作者有权许可的代码、图形、文档和全部随附音频。个人与商业项目均可免费使用、修改及再分发，请一并保留版权及许可声明。单独取用音频时，也请在项目许可文件或素材说明中附上 LICENSE 全文。

## 重做后期

需要 Python 3.10+、NumPy 和 PATH 中的 FFmpeg。建议在小端电脑上执行。试听和下载无需安装这些依赖。

```sh
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install -r requirements.txt
python3 rebuild.py
python3 work/spectrum.py
```

[rebuild.py](rebuild.py) 在临时目录执行原始脚本，将 20 条重做后的 WAV 写入 outputs，并与随附版本逐样本比较。频谱脚本在 outputs 另存 spectra.js。不同的 FFmpeg 版本可能有微小数值差异。乐器演奏、最终咖啡馆配乐混音等直接提供录制时的文件，脚本不会重新生成这些内容。

## 咖啡馆画面

正片选用 Mixkit 的 [店内全景 4385](https://mixkit.co/free-stock-video/customers-in-a-minimalist-style-restaurant-4385/)、[咖啡机 3578](https://mixkit.co/free-stock-video/coffee-maker-making-coffee-3578/) 和 [拿铁拉花 810](https://mixkit.co/free-stock-video/latte-art-810/)。实拍原片不随下载包分发，请按 [Mixkit 素材许可](https://mixkit.co/license/) 从原站取得所需版本。将它们命名为 4385.mp4、3578.mp4 和 810.mp4 放到 work/cafe 下，运行 `sh work/cafe/preview.sh`，再打开 work/cafe/cafe.html。脚本会在 shots 中重新生成四个本地预览片段，不含节目字幕包装。

## 出处

本期使用 [ChatGPT 与 Codex 的 Sound](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex) 制作音频，含内置合成音色的英文对白。脚步、技能、声像和混响等另有剪辑和处理。参考 [OpenAI 公告及演示](https://community.openai.com/t/sound-generation-in-chatgpt-and-codex/1447015)。第三方原片、官方演示、商标、主持人素材和整个节目不属于本仓库的 MIT 授权范围。
