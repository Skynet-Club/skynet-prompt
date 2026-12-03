# 发布成通用 DSH 插件

`adapters/dsh-plugin` 就是可发布的插件包（`dsh-skynet-prompt`），内容随包分发；`scripts/build_market.py` 负责把它补齐成可发布状态并校验。

## 一次性准备

```sh
python scripts/build_market.py --repository https://github.com/<owner>/skynet-prompt
```

它会：

- 从 `data/prompts.json` 生成 `adapters/dsh-plugin/NOTICE`（逐条作者/日期/许可/链接 + 数据 sha256）；
- 生成 `dist/market/index.json`（format-1 插件市场索引条目，单插件）；
- 校验包：清单字段、`engines.dsh`、bundle patch、`lib/index.js`、`lib/client.js`、`locale/*.json`、详情文档、图标大小、`NOTICE` 与数据 sha 是否一致；`--check` 只校验不写。

## 发布

npm：

```sh
cd adapters/dsh-plugin
npm publish
```

Git（不必发 npm，安装时可指定子目录）：

```sh
git tag v0.2.0 && git push --tags
# 用户安装：
# dsh plugin --profile desktop add "git+https://github.com/<owner>/skynet-prompt.git#<commit>&path:/adapters/dsh-plugin"
```

## 进市场索引（已上线）

索引随包发布，托管在仓库里，用户可直接添加：

```text
https://raw.githubusercontent.com/Skynet-Club/skynet-prompt/main/adapters/dsh-plugin/market/index.json
```

用户在 DSH 里：Plugins → 实验性插件 → 打开 **Custom plugin indexes** → Discover → **Add index source** → 填上面的地址 → 卡片 **Install**。

索引里的版本条目用 Git 来源，不依赖 npm：

```json
{ "type": "git", "url": "https://github.com/Skynet-Club/skynet-prompt", "commit": "<40 位提交>", "path": "adapters/dsh-plugin" }
```

`source.path` 必须是相对目录（`adapters/dsh-plugin`，不能带前导 `/`）；`source.url` 是仓库网页地址，DSH 会拼成 `git+<url>.git#<commit>&path:/<path>` 再安装。

## 发版流程

1. 改适配器版本号，必要时重新构建 `lib/`；
2. `python scripts/build_market.py` 刷新 `NOTICE` 与 `dist/market/index.json`；
3. 把 `adapters/dsh-plugin/market/index.json` 的 `source.commit` 改成本次插件内容所在的提交，`publishTimestamp` 改成真实发布时间；
4. 提交并推送；`main` 上的索引立即生效，用户重开 **Manage index sources…** 即可看到新版本。

> 现状说明：`scripts/build_market.py` 仍只产出 npm 源的 `dist/market/index.json`，包内的 `market/index.json` 是手改成 git 源的版本。下一步应让脚本直接产出包内 git 源索引，消掉这两份文件的差异。

## 发版检查清单

1. `python scripts/build_market.py --check` 无 PROBLEM；
2. `NOTICE` 里的条数、sha256 与 `data/meta.json` 一致；
3. `pnpm exec tsdown` 重新产出过 `lib/client.js`（改了数据或界面才需要）；
4. 版本号递增，`publishTimestamp` 更新；
5. 装一遍验证：插入正文与 `psup print <id>` 逐字一致。
