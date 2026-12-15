# 🐱 猫咪澡堂 🫧

[Русский](README.ru.md) · [Беларуская](README.be.md) · [Українська](README.uk.md) · [Башҡортса](README.ba.md) · [Татарча](README.tt.md) · [Қазақша](README.kk.md) · [English](README.en.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

谁又去踩水坑了？看看小爪子就知道，**一个都没少**！ 😹

[选择游戏](https://gruven.github.io/catty/)

| 😺 [泡泡浴](https://gruven.github.io/catty/classic/) | 🐈 [夏日淋浴](https://gruven.github.io/catty/garden/) |
| :---: | :---: |
| [![橘色小猫和黄色小鸭一起洗泡泡浴](src/classic.webp)](https://gruven.github.io/catty/classic/) | [![花园里的虎斑猫正在淋水](src/garden.webp)](https://gruven.github.io/catty/garden/) |
| 涂上泡沫，冲洗、吹干、梳毛 | 用水管从各个角度冲掉泥巴 |

两款 3D 游戏都能在支持 WebGL 2 的浏览器里运行，无需服务器端程序。点小房子返回首页。**离开游戏页面后，进度会重置。**

🌐 **语言** · 默认使用浏览器偏好列表中第一个受支持的语言。如果没有匹配项，就会使用英语。点击首页的旗帜或游戏中帮助按钮旁的旗帜即可切换。浏览器会为两款游戏记住你的选择，切换语言不会打断洗澡。

## 😺 [泡泡浴](https://gruven.github.io/catty/classic/)

**海绵 → 花洒 → 吹风机 → 毛刷** 🐾

- 任选一处污渍，用海绵涂上泡沫，用花洒冲洗，再用吹风机吹干水滴，最后用毛刷梳理星星所在的位置。随时可以更换工具或清洗其他污渍。
- 用鼠标或手指拖动，也可以按住不动。每处污渍都有自己的清洗顺序。可以先彻底洗净一处，也可以连续给几处涂上泡沫。工具下方的进度条显示所有污渍的处理进度。
- 点击按钮或按 1–4 切换工具。点击名字旁的箭头或按 ← 和 → 切换猫咪。点问号查看帮助。

😸 洗完后，粉色箭头会带你找到最近一只还没洗完的猫咪。洗净全部 20 只猫咪后就能看到庆祝画面。点击“再玩一次”即可重新开始。

## 🐈 [夏日淋浴](https://gruven.github.io/catty/garden/)

花园里住着 12 个品种的猫咪，脸型、耳朵、尾巴和毛发各不相同。切斯特喜欢眯着眼睛享受淋浴，小烟可能会扭过头去。哪怕是最勇敢的猫咪，脸上被喷到水时也会闭上眼睛、皱起鼻子。 😽

### 🐾 认识一下猫咪们

| 😻 喜欢洗澡 | 😾 更喜欢保持干爽 |
| --- | --- |
| **切斯特** · 缅因猫 | **小烟** · 英国短毛猫 |
| **托夏** · 千岛短尾猫 | **辛巴** · 暹罗猫 |
| **绒绒** · 苏格兰折耳猫 | **棉花糖** · 波斯猫 |
| **里奥** · 孟加拉豹猫 | **椰枣** · 阿比西尼亚猫 |
| **露娜** · 土耳其安哥拉猫 | **黑玛瑙** · 孟买猫 |
| **珠珠** · 曼基康猫 |  |
| **斯凯** · 布偶猫 |  |

### 🙀 连尾巴尖也要洗干净

每次洗澡前，泥巴覆盖的面积都会随机变化，最多占全身毛发的 **95%**。

- 点击猫咪的名字，选择其他猫咪的头像。之后可以回来接着洗。 对勾表示已经洗净并吹干。洗澡顺序随你选，游戏会分别记住每只猫咪的毛发状态和所选喷头。
- 先给猫咪涂上泡沫，洗泥巴的速度能快 10 倍！用「水柱」清洗小块污渍，用「花洒」冲洗整个侧面。冲掉所有泡沫，再用吹风机吹干湿毛。 按住即可清洗局部或全身。两种水流都能冲掉泥巴和泡沫。湿毛会变深并贴在身上。顶部显示泡沫量、洁净度和湿度。
- 选择「旋转」并拖动屏幕，就能看到猫咪的背面。也可以用双指或按住鼠标右键拖动来旋转。双指捏合、张开或滚动鼠标滚轮即可缩放。
- 点击两侧的箭头或按 ← 和 → 可让猫咪旋转 60°。按 1–4 选择喷头，按 5 切换到旋转模式。
- 名字旁的箭头可以切换猫咪。吹干后，箭头会跳到下一只还没洗完的猫咪。全部 12 只都洗好后可以重新开始。

从各个角度冲洗的玩法灵感来自 [Mud Pig Wash](https://keifurukawafunnych.com/games/mud-pig-wash/)。模型、场景和游戏逻辑均为本游戏专门制作。

## 🐈‍⬛ 在本地运行

Node.js 22.12+ · npm

```sh
npm ci
npm run dev
```

运行 `npm run build` 生成 `dist`。将其中的全部内容上传到静态托管服务，保留 `classic/`、`garden/` 和 `assets/` 目录结构。相对链接支持部署在子目录中。运行 `npm run preview` 在本地预览。

`npm test` 测试两款游戏的逻辑，包括从多个角度清洗实际的 3D 模型。

## 🐱 游戏原理

Three.js 在浏览器中构建模型。在泡泡浴中，`src/cat.js` 定义毛发、脸部和污渍遮罩，`src/bath.js` 负责浴缸和光照，`src/tools.js` 和 `src/fx.js` 负责工具和特效，`src/game.js` 管理回合和操作。

静态场景在加载和调整窗口大小时渲染。使用 WebGL 软件渲染时还会缓存毛发的颜色和深度。

夏日淋浴中的 `src/garden/cat.js` 使用 `src/garden/cats.js` 中的参数构建模型。头像位于 `src/garden/portraits.webp`。three-mesh-bvh 用于确定水流的落点。`src/garden/mud.js` 在模型坐标系中更新泥巴、泡沫和水分的三维分布，`src/garden/coat.js` 渲染毛发。因此，旋转或缩放时洗净的区域不会错位。花园和水管分别在 `src/garden/garden.js` 和 `src/garden/hose.js` 中定义。

翻译位于 `src/locales/`。语言菜单使用 [flag-icons](https://github.com/lipis/flag-icons) ([MIT](public/flag-icons-LICENSE.txt)) 和 `src/flags/` 中的两面地区旗帜。

## 😽 喵喵声、呼噜声与振动

每种工具都有对应的录音。点击扬声器可关闭所有声音。在支持 Vibration API 的触控设备上，泡泡浴里的手机按钮可以开关短振动。振动还受设备设置影响。iPhone 上的 Safari 不支持此功能。

### 🫧 洗澡音效

构建包内含 `src/sounds` 中的 Freesound 录音，采用 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 许可。片段已剪辑、滤波并统一音量。工具音效循环播放。

- 海绵 — [cabled_mess](https://freesound.org/people/cabled_mess/sounds/571471/) · [Kuvainraastaja](https://freesound.org/people/Kuvainraastaja/sounds/337769/)
- 花洒 — [Zigzag20705](https://freesound.org/people/Zigzag20705/sounds/134984/) · [sofiamadeira](https://freesound.org/people/sofiamadeira/sounds/508689/)
- 吹风机 — [Q.K.](https://freesound.org/people/Q.K./sounds/56248/)
- 毛刷 — [ryanharding95](https://freesound.org/people/ryanharding95/sounds/272423/)

### 😸 谁在给猫咪配音

夏日淋浴用四段录音制作了 12 种声音。每只猫咪都有固定的录音和音高组合。两声短喵、两声长喵和两段呼噜声交替播放，同一只猫咪的六个片段使用相同的播放速度。嘴巴随音量开合，反应取决于性格、喷头和水流落点。

- 小烟, 露娜, 黑玛瑙 — [JKata](https://freesound.org/people/JKata/sounds/632414/)
- 切斯特, 棉花糖, 斯凯 — [mukuh](https://freesound.org/people/mukuh/sounds/150099/)
- 辛巴, 里奥, 椰枣 — [TRP](https://freesound.org/people/TRP/sounds/571216/)
- 托夏, 绒绒, 珠珠 — [mcroce](https://freesound.org/people/mcroce/sounds/234333/)
