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

## 进市场索引

`dist/market/index.json` 是一份合法的单条索引，可以直接托管；也可以把 `plugins[0]` 合并进你要投递的公开索引（如 awesome-dsh-plugin 一类），并给仓库加 `dsh-plugin` topic。

发布前把 `publishTimestamp` 改成真实发布时间，再提 PR。

## 发版检查清单

1. `python scripts/build_market.py --check` 无 PROBLEM；
2. `NOTICE` 里的条数、sha256 与 `data/meta.json` 一致；
3. `pnpm exec tsdown` 重新产出过 `lib/client.js`（改了数据或界面才需要）；
4. 版本号递增，`publishTimestamp` 更新；
5. 装一遍验证：插入正文与 `psup print <id>` 逐字一致。
