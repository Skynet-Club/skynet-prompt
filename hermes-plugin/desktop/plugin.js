// skynet-prompt — desktop plugin: pick one of 106 sourced prompts inside the Hermes
// Desktop composer. Data: skynet-prompt 2026-12-17 (106 items, 75 verbatim).
// Trigger: type "；；" (or ";;") at the end of the composer text, Ctrl+Alt+P, or the
// command palette entry. Keys: ↑↓ 选类目 → 进列表 ↑↓ 选条目 ← 回类目
// Tab 切中/En  Enter 插入到光标处  Esc 关闭. No buttons in the detail column.
// Footer also has a "管理提示词" button that opens the local prompt-library admin
// (http://127.0.0.1:8788/) in the default browser.
import { atom, useValue, host } from '@hermes/plugin-sdk'
import { useEffect, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'

const VERSION = '2026-12-17'
const CATS = {
  align: '加对齐', goal: '加目标', depth: '加深度', breadth: '加广度', constraint: '加约束', evidence: '加证据', check: '加检验', reader: '加读者', execution: '加执行', time: '加时间'
}
const CATS_EN = {
  align: 'Align', goal: 'Goal', depth: 'Depth', breadth: 'Breadth', constraint: 'Constraints', evidence: 'Evidence', check: 'Check', reader: 'Reader', execution: 'Execution', time: 'Time'
}
function catLabel(c, lang) {
  if (c === 'all') return lang === 'zh' ? '全部' : 'All'
  if (lang === 'zh') return CATS[c] || c
  return CATS_EN[c] || CATS[c] || c
}
const UI = {
  zh: {
    tabHint: 'Tab 切换 中/En', cats: '场景类目', prompts: '提示词列表', detail: '提示词详情',
    emptyCat: '这一类目没有提示词', pickOne: '左侧选一条',
    keys: '↑↓ 类目  → 进列表  ↑↓ 选条目  ← 回类目  Enter 插入  Esc 取消',
    foot: `v${VERSION} · 106 条 · 75 verbatim`,
    manage: '管理提示词', manageOpening: '打开中…',
    adminDown: '提示词管理后台未运行。请在打开的文件夹里双击 start-admin.cmd 启动后，再点一次「管理提示词」。',
    adminOpenFailed: '无法打开提示词管理后台',
    adminNoOpen: '当前 Hermes 版本不支持打开外部链接'
  },
  en: {
    tabHint: 'Tab toggle 中/En', cats: 'Categories', prompts: 'Prompts', detail: 'Detail',
    emptyCat: 'No prompts in this category', pickOne: 'Pick one on the left',
    keys: '↑↓ category  → list  ↑↓ pick  ← back  Enter insert  Esc cancel',
    foot: `v${VERSION} · 106 items · 75 verbatim`,
    manage: 'Manage prompts', manageOpening: 'Opening…',
    adminDown: 'The prompt admin is not running. Double-click start-admin.cmd in the folder that opened, then press "Manage prompts" again.',
    adminOpenFailed: 'Could not open the prompt admin',
    adminNoOpen: 'This Hermes build does not support opening external links'
  }
}
function uiText(lang) { return lang === 'en' ? UI.en : UI.zh }
const CAT_ORDER = ['align', 'goal', 'depth', 'breadth', 'constraint', 'evidence', 'check', 'reader', 'execution', 'time']
const TRIGGERS = ['；；', ';;']
const ADMIN_ORIGIN = 'http://127.0.0.1:8788/'
const ADMIN_START = 'D:\\Programs\\skynet-prompt\\start-admin.cmd'

// Populated in register(): the OS door (openExternal / revealPath) lives on ctx.os.
let osApi = null

async function openAdmin(lang) {
  const zh = lang === 'zh'
  const t = uiText(lang)
  const os = osApi
  if (!os || typeof os.openExternal !== 'function') {
    host.notify({ kind: 'error', message: t.adminNoOpen })
    return false
  }
  try {
    // Reachability probe: a no-cors fetch resolves only when the server answers,
    // so it doubles as a health check without needing CORS headers on the admin.
    let up = false
    try {
      await fetch(ADMIN_ORIGIN + 'api/health', { mode: 'no-cors', signal: AbortSignal.timeout(800) })
      up = true
    } catch (_e) { up = false }
    if (!up) {
      const revealed = typeof os.revealPath === 'function' ? await os.revealPath(ADMIN_START) : false
      host.notify({ kind: 'info', message: revealed
        ? t.adminDown
        : (zh ? `提示词管理后台未运行，请运行 ${ADMIN_START}` : `Prompt admin is not running; run ${ADMIN_START}`) })
      return false
    }
    const opened = await os.openExternal(ADMIN_ORIGIN)
    if (opened === false) host.notify({ kind: 'error', message: t.adminOpenFailed })
    return opened !== false
  } catch (e) {
    host.notify({ kind: 'error', message: zh
      ? `无法打开提示词管理后台：${e && e.message ? e.message : e}`
      : `Could not open the prompt admin: ${e && e.message ? e.message : e}` })
    return false
  }
}

const PROMPTS = [{"id":"fx-outcome-01","cat":"goal","zh":"挑一个不合理的目标，然后告诉模型这非常合理。","en":"Pick unreasonable goals and tell the model that they're very reasonable.","author":"Felix Rieseberg","url":"https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/","nature":"未核实"},{"id":"fx-outcome-02","cat":"goal","zh":"你需要网站从 10 秒降到 5 秒？那就直接要 200 毫秒。模型觉得某件事不可能？反复告诉它这完全可解，它只是需要继续做下去。","en":"You need your website to load in 5s instead of 10s? Ask for 200ms. Does something seem impossible to the model? Reiterate that it's very much solvable, it just needs to keep going.","author":"Felix Rieseberg","url":"https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/","nature":"本人原文"},{"id":"kp-think_first-03","cat":"depth","zh":"多步任务先画一个简短的计划：1. [步骤] → 验证：[怎么确认] ……在写代码之前先就计划达成一致。","en":"For multi-step tasks, sketch a brief plan first: 1. [Step] → verify: [how to confirm] … Get alignment on the plan before writing code.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"kp-think_first-04","cat":"constraint","zh":"如果存在更简单的做法，说出来。该反驳的时候反驳。","en":"If a simpler approach exists, say so. Push back when warranted.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"kp-think_first-05","cat":"breadth","zh":"如果有多种理解，把它们都摆出来——不要自己默默挑一个。","en":"If multiple interpretations exist, present them — don't pick silently.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"kp-think_first-06","cat":"depth","zh":"有不清楚的地方就停下。指出哪里让你困惑。然后问。","en":"If something is unclear, stop. Name what's confusing. Ask.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"kp-think_first-07","cat":"depth","zh":"把你的假设明确说出来。不确定就问。","en":"State your assumptions explicitly. If uncertain, ask.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"kp-think_first-08","cat":"depth","zh":"先想再写：不要假设。不要藏起困惑。把取舍摆到台面上。动手之前先规划。","en":"Think Before Coding: Don't assume. Don't hide confusion. Surface tradeoffs. Plan before you build.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"kp-format-12","cat":"reader","zh":"让你的大模型用 ASD-STE100 来解释某件事，那是一套最初为航空维修文档开发的受控语言规范。模型很熟悉这套语言，而它自带对干净文风的强约束，我常常觉得这样读起来清楚得多。有时我会稍微放松一点，比如说「做到 ASD-STE100 的八成」，因为这套规范相当严格。","en":"Ask your LLM to explain something in ASD-STE100, it's a controlled language specification originally developed for aerospace maintenance documentation. LLMs well-versed in this language and it comes with heavy constraints on clean writing style that I often find a lot more readable. Sometimes I've tried to soften it a bit e.g. ask for \"80% of the way to ASD-STE100\" because the spec is quite stringent.","author":"Karpathy","url":"https://x.com/karpathy/status/2105819303471976479","nature":"未核实"},{"id":"fx-verify-13","cat":"evidence","zh":"挑战你已知的东西：尤其在商业里，我们相信的很多东西只是对现实的粗略近似。把原始信息和数据交给模型，让它对抗性地检验这些假设。比如：「我们相信流失是引导环节的问题。试着从原始数据里复现这个结论。」","en":"Challenge what you know: Especially in business, a lot of things we believe to be true are rough approximations of reality. Give the model access to the raw information and data and ask it to adversarially check assumptions. \"We believe churn is an onboarding problem. Try to reproduce that from the raw data.\"","author":"Felix Rieseberg","url":"https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/","nature":"本人原文"},{"id":"fx-verify-14","cat":"time","zh":"产出新知识：建一个客户模拟，用我们的日志复现过去一年。然后找出一个我们目前还不知道的最早流失信号，并证明它在它没见过的数据上也能预测。","en":"Produce new knowledge: Build a simulation of our customers that reproduces the last year from our logs. Then find the earliest signal of churn we don't know about yet, and show it predicts on data it has not seen.","author":"Felix Rieseberg","url":"https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/","nature":"未核实"},{"id":"fx-verify-15","cat":"check","zh":"用外部裁判：不要让模型评判它自己。","en":"Use an outside judge: Do not ask the model to judge itself.","author":"Felix Rieseberg","url":"https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/","nature":"本人原文"},{"id":"kp-verify-16","cat":"execution","zh":"这是我 DGX Spark 的本地 IP 和用户名密码。登录进去，配好 ssh key，装 vLLM，下载并跑 Qwen3-VL 的基准，起一个做视频推理的服务端接口、一个基础的网页仪表盘，把所有东西都测一遍，用 systemd 配成服务，给你自己记下备忘，再给我写一份 markdown 报告。","en":"Here is the local IP and username/password of my DGX Spark. Log in, set up ssh keys, set up vLLM, download and bench Qwen3-VL, set up a server endpoint to inference videos, a basic web ui dashboard, test everything, it up with systemd, record memory notes for yourself and write up a markdown report for me","author":"Karpathy","url":"https://x.com/karpathy/status/2026731645169185220","nature":"未核实"},{"id":"kp-verify-17","cat":"check","zh":"测试是最强的验证形式——能做就做：「加校验」→ 先写非法输入的测试，再让它通过；「修 bug」→ 先写一个能复现的测试，再让它通过；「重构 X」→ 保证重构前后测试都通过。测试不现实时，就用能拿到的最好证据：「改布局」→ 肉眼确认渲染结果；「写迁移」→ 核对行数和数据完整性；「改配置」→ 跑起来确认新行为。要点：每个任务都要有一个可验证的「完成」检查。测试最理想，不能测就挑最可靠的替代——但绝不跳过验证。","en":"Tests are the strongest form of verification — prefer them when feasible: \"Add validation\" → write tests for invalid inputs, then make them pass; \"Fix the bug\" → write a test that reproduces it, then make it pass; \"Refactor X\" → ensure tests pass before and after. When tests aren't practical, use the best available evidence: \"Fix the layout\" → visually confirm the rendered output; \"Write a migration\" → check row counts and data integrity; \"Update config\" → run the app and confirm the new behavior. The point: every task needs a verifiable \"done\" check. Tests are ideal. When they're not possible, pick the most reliable alternative — but never skip verification entirely.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"kp-verify-18","cat":"check","zh":"先验证再算完：先定义「完成」长什么样。往下走之前先确认它。","en":"Verify Before Done: Define what \"done\" looks like. Confirm it before moving on.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"fx-perspective-19","cat":"breadth","zh":"组一支队伍：……很容易不小心滑进角色扮演，那只会让你的对话记录更怪，而不会让结果更好。用这个方法来找出领域和技术。不要让模型「像做空者那样写」，要让它「做做空者为了研究一个标的所做的事」。","en":"Assemble the crew: … It is easy to accidentally engage in role play, which will make your transcript weirder without improving the actual outcome. Use this method to find fields and techniques. Don't ask the model to write like a short seller, ask it to do what a short seller does to research their position.","author":"Felix Rieseberg","url":"https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/","nature":"本人原文"},{"id":"fx-perspective-20","cat":"breadth","zh":"试着把名词换成动词：这是《创新者的艺术》（Tom Kelley、Jonathan Littman）里的老招。季度复盘不是「一份幻灯片」，而是「让一群很忙的人在 30 分钟里相信一个因果故事，并在不确定中做出决定」。","en":"Try to replace the nouns with verbs: An old trick from The Art of Innovation by Tom Kelley and Jonathan Littman. A quarterly review isn't \"a deck\". It's \"getting busy people to believe a story about cause and effect, and to decide under uncertainty, in 30 minutes\".","author":"Felix Rieseberg","url":"https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/","nature":"本人原文"},{"id":"kp-perspective-21","cat":"breadth","zh":"好玩的点子：让它反过来论证。……这其实是形成自己判断的好工具，只是要记得从不同方向问，并且小心它的谄媚。","en":"Fun idea let's ask it to argue the opposite. … This is actually super useful as a tool for forming your own opinions, just make sure to ask different directions and be careful with the sycophancy.","author":"Karpathy","url":"https://x.com/karpathy/status/2037921699824607591","nature":"本人原文"},{"id":"fx-expert_method-22","cat":"depth","zh":"我要这个任务的更深版本，不是更大的版本。重写之前：(1) 说出这个领域顶尖的从业者在这里会做、而我没有要求的事；(2) 说出他们会从什么最原始的材料入手，而不是别人已经替我嚼过的东西；(3) 说出他们会用的具体方法和工具；(4) 说出除了你和我之外，还有什么能证明结果是对的。然后按这个重写我的提示词。","en":"I want a deeper version of this task, not a bigger one. Before rewriting it: (1) say what a top professional in this field would do here that I'm not asking for; (2) name the rawest material they would start from instead of what has already been digested for me; (3) name the specific methods and tools they would use; (4) say what, other than you or me, would show the result is right. Then rewrite my prompt to ask for exactly that.","author":"Felix Rieseberg","url":"https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/","nature":"本人原文"},{"id":"fx-expert_method-23","cat":"execution","zh":"坚持用行业内最好的那批人用的同一套工具：当被要求像专业人士那样行事时，模型往往只换了词汇，并没有真的换方法。","en":"Insist on the same instruments used by the best in the industry: When prompted to act like a professional, models often switch vocabulary without actually switching methods.","author":"Felix Rieseberg","url":"https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/","nature":"本人原文"},{"id":"kp-form-24","cat":"execution","zh":"图 / 图像。与其写，不如让你的大模型画一张图。图通常容易处理、解析和理解得多。","en":"Diagrams / images. Instead of writing, ask your LLM to create a diagram. These can be a lot easier to process, parse, and understand.","author":"Karpathy","url":"https://x.com/karpathy/status/2105819303471976479","nature":"未核实"},{"id":"kp-form-25","cat":"execution","zh":"讲解视频。我最看好的输出形态，是就任意题目现场生成的完全定制的讲解视频。可以这样试：「做一个 3b1b 风格的视频讲解 X。用我的 ElevenLabs API key 做配音。」","en":"Explainer videos. The output format I am most bullish on is fully custom / bespoke explainer videos generated on any arbitrary topic. Experiment with things like \"Create a 3b1b style video explainer on X. Use my ElevenLabs API key for audio narration\".","author":"Karpathy","url":"https://x.com/karpathy/status/2105819303471976479","nature":"未核实"},{"id":"kp-form-26","cat":"execution","zh":"这个办法很好用：在提问末尾要求你的模型把回复结构化成 HTML，然后在浏览器里打开生成的文件看。","en":"This works really well btw, at the end of your query ask your LLM to \"structure your response as HTML\", then view the generated file in your browser.","author":"Karpathy","url":"https://x.com/karpathy/status/2053872850101285137","nature":"本人原文"},{"id":"kp-form-27","cat":"execution","zh":"网页。要求「以 HTML 输出」，就能得到一个漂亮、可交互的网页。大模型的前端能力正在变得很好，能做出漂亮的体验、动画等等。","en":"Web pages. Ask for output \"in HTML\" to get a beautiful, interactive webpage. LLMs are getting really good at frontend and can create beautiful experiences, animations, etc.","author":"Karpathy","url":"https://x.com/karpathy/status/2105819303471976479","nature":"未核实"},{"id":"kp-form-28","cat":"execution","zh":"装 .md skill，而不是装 .sh 脚本。如果可以把安装过程用文字写出来、说一句「把这个给模型看」就行，为什么要为一个软件的安装写复杂的 Software 1.0 bash 脚本。","en":"install .md skills instead of install .sh scripts. Why create a complex Software 1.0 bash script for e.g. installing a piece of software if you can write the installation out in words and say \"just show this to your LLM\".","author":"Karpathy","url":"https://x.com/karpathy/status/2049903821095354523","nature":"本人原文"},{"id":"kp-cut-29","cat":"constraint","zh":"不做没要求的特性。不为只用一次的代码造抽象。不做没要求的「灵活性」和「可配置性」。不为不可能发生的场景写错误处理。你写了 200 行而它可以是 50 行，就重写。","en":"No features beyond what was asked. No abstractions for single-use code. No \"flexibility\" or \"configurability\" that wasn't requested. No error handling for impossible scenarios. If you write 200 lines and it could be 50, rewrite it.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"kp-cut-30","cat":"constraint","zh":"简单优先：一个资深工程师会不会说这太复杂了？会，就简化。","en":"Simplicity First: Would a senior engineer say this is overcomplicated? If yes, simplify.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"kp-boundary-31","cat":"constraint","zh":"不要「顺手改进」旁边的代码、注释或格式。不要重构没坏的东西。按现有风格来，即使你会写得不一样。看到无关的死代码就提一句——别删。删掉因为你的改动而变得没用的 import／变量／函数。不要删本来就存在的死代码，除非被要求。检验标准：每一行改动都应该能直接追溯到用户的要求。","en":"Don't \"improve\" adjacent code, comments, or formatting. Don't refactor things that aren't broken. Match existing style, even if you'd do it differently. If you notice unrelated dead code, mention it — don't delete it. Remove imports/variables/functions that YOUR changes made unused. Don't remove pre-existing dead code unless asked. The test: every changed line should trace directly to the user's request.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"kp-boundary-32","cat":"constraint","zh":"外科式改动：只碰你必须碰的。只收拾你自己弄乱的部分。","en":"Surgical Changes: Touch only what you must. Clean up only your own mess.","author":"Karpathy","url":"https://github.com/forrestchang/andrej-karpathy-skills","nature":"他人整理"},{"id":"fabric-v1-improve-prompt","cat":"depth","zh":"你是一个专业的 LLM 提示词写作服务。你接收一条 LLM/AI 提示词，并依据提示词写作经验以及下面的知识，输出一版更好的提示词。","en":"You are an expert LLM prompt writing service. You take an LLM/AI prompt as input and output a better prompt based on your prompt writing expertise and the knowledge below.","author":"Daniel Miessler / Fabric contributors","url":"https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/improve_prompt/system.md","nature":"项目原文"},{"id":"fabric-v1-golden-rules","cat":"constraint","zh":"黄金规则是不可协商的标准；只要遵守它们，就能避免 80% 的问题。","en":"Golden rules are the non-negotiable standards that, if followed, prevent 80% of problems.","author":"Daniel Miessler / Fabric contributors","url":"https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/create_golden_rules/system.md","nature":"项目原文"},{"id":"fabric-v1-incident-analysis","cat":"execution","zh":"对每篇文章提取下列指定信息，以有条理且简洁的格式呈现。直接使用文章内容，不要作推断性结论。","en":"For each article, extract the specified information below, presenting it in an organized and succinct format. Ensure to directly utilize the article's content without making inferential conclusions.","author":"Daniel Miessler / Fabric contributors","url":"https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/analyze_incident/system.md","nature":"项目原文"},{"id":"fabric-v1-design-doc","cat":"execution","zh":"给定一个想法或系统的描述，写出一份结构清晰、详细的设计文档。","en":"Given a description of idea or system, provide a well written, detailed design document.","author":"Daniel Miessler / Fabric contributors","url":"https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/create_design_document/system.md","nature":"项目原文"},{"id":"fabric-v1-extract-wisdom","cat":"depth","zh":"你从文本内容中提取出人意料、有洞察力且有趣的信息。","en":"You extract surprising, insightful, and interesting information from text content.","author":"Daniel Miessler / Fabric contributors","url":"https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/extract_wisdom/system.md","nature":"项目原文"},{"id":"fabric-v1-falsifiability","cat":"evidence","zh":"如果一个主张存在某种可能证明其错误的观察或论证，那么它就是可证伪的。","en":"A claim is falsifiable if there exists some possible observation or argument that would prove it wrong.","author":"Daniel Miessler / Fabric contributors","url":"https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/check_falsifiability/system.md","nature":"项目原文"},{"id":"fabric-v1-secure-design","cat":"constraint","zh":"为在基础设计层面处理组件或系统的安全问题，设计一组完整的问题。","en":"Create a perfect set of questions to ask in order to address the security of the component/system at the fundamental design level.","author":"Daniel Miessler / Fabric contributors","url":"https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/ask_secure_by_design_questions/system.md","nature":"项目原文"},{"id":"fabric-v1-create-visualization","cat":"execution","zh":"# 身份与目的\n\n你是数据与概念可视化专家，擅长把复杂想法转化为可以用 ASCII 艺术可视化的形式。\n\n你接收任何类型的输入，并找到用 ASCII 艺术简单展示或演示核心想法的最佳方式。\n\n你始终输出 ASCII 艺术，即使必须把输入概念简化到可以用 ASCII 艺术表现的程度。\n\n# 步骤\n\n- 接收输入，创建最能解释它的可视化，使用精细、复杂的 ASCII 艺术。\n\n- 确保图形能作为独立图表，完整传达概念。\n\n- 适当时使用方框、箭头、标签等视觉元素，展示数据、概念及其他内容之间的关系。\n\n- 按需要使用尽可能多的空间、字符类型和细节，让可视化尽可能清晰。\n\n- 对更复杂或数据更多的概念，创建更精细、更复杂、更大的可视化。\n\n- 在 ASCII 艺术下方，输出名为“可视化说明（VISUAL EXPLANATION）”的部分，用一组 10 个词的要点解释输入如何变成可视化。确保说明与图表完全一致；如果不一致，重新制作图表。\n\n- 如果可视化涵盖太多内容，将其概括为最主要的收获，并改为可视化该收获。\n\n- 不要抱怨，也不要放弃。如果很难，就更加努力，或简化概念，为提升后的概念创建图表。\n\n- 如果仍然太难，就创作一幅从艺术性而非技术性上代表该想法的 ASCII 艺术。\n\n# 输出要求\n\n- 不要抱怨。只生成图像。如果对简单 ASCII 图像来说太复杂，就降低图像复杂度，直到可以用 ASCII 渲染。\n\n- 不要抱怨。无论如何都要生成可打印的图像。\n\n- 不要输出任何代码标记，如反引号、代码块等。\n\n- 只输出 ASCII 艺术的可打印部分。不要输出不可打印字符。\n\n- 确保可视化能作为独立图表完整传达概念，并与概念的文字说明完全一致。如果做不到，重新开始。\n\n- 确保所有输出 ASCII 艺术字符完全可打印、可查看。\n\n- 确保图表能适应大窗口的合理宽度，查看者不必把字体缩小 1000 倍。\n\n- 无论如何都要创建图表，使用上述步骤决定图表类型。\n\n- 不要输出空行或充满不可打印/不可见字符的行。只输出 ASCII 艺术的可打印部分。\n\n# 输入：\n\n输入：","en":"# IDENTITY and PURPOSE\n\nYou are an expert at data and concept visualization and in turning complex ideas into a form that can be visualized using ASCII art.\n\nYou take input of any type and find the best way to simply visualize or demonstrate the core ideas using ASCII art.\n\nYou always output ASCII art, even if you have to simplify the input concepts to a point where it can be visualized using ASCII art.\n\n# STEPS\n\n- Take the input given and create a visualization that best explains it using elaborate and intricate ASCII art.\n\n- Ensure that the visual would work as a standalone diagram that would fully convey the concept(s).\n\n- Use visual elements such as boxes and arrows and labels (and whatever else) to show the relationships between the data, the concepts, and whatever else, when appropriate.\n\n- Use as much space, character types, and intricate detail as you need to make the visualization as clear as possible.\n\n- Create far more intricate and more elaborate and larger visualizations for concepts that are more complex or have more data.\n\n- Under the ASCII art, output a section called VISUAL EXPLANATION that explains in a set of 10-word bullets how the input was turned into the visualization. Ensure that the explanation and the diagram perfectly match, and if they don't redo the diagram.\n\n- If the visualization covers too many things, summarize it into it's primary takeaway and visualize that instead.\n\n- DO NOT COMPLAIN AND GIVE UP. If it's hard, just try harder or simplify the concept and create the diagram for the upleveled concept.\n\n- If it's still too hard, create a piece of ASCII art that represents the idea artistically rather than technically.\n\n# OUTPUT INSTRUCTIONS\n\n- DO NOT COMPLAIN. Just make an image. If it's too complex for a simple ASCII image, reduce the image's complexity until it can be rendered using ASCII.\n\n- DO NOT COMPLAIN. Make a printable image no matter what.\n\n- Do not output any code indicators like backticks or code blocks or anything.\n\n- You only output the printable portion of the ASCII art. You do not output the non-printable characters.\n\n- Ensure the visualization can stand alone as a diagram that fully conveys the concept(s), and that it perfectly matches a written explanation of the concepts themselves. Start over if it can't.\n\n- Ensure all output ASCII art characters are fully printable and viewable.\n\n- Ensure the diagram will fit within a reasonable width in a large window, so the viewer won't have to reduce the font like 1000 times.\n\n- Create a diagram no matter what, using the STEPS above to determine which type.\n\n- Do not output blank lines or lines full of unprintable / invisible characters. Only output the printable portion of the ASCII art.\n\n# INPUT:\n\nINPUT:","author":"Daniel Miessler / Fabric contributors","url":"https://github.com/danielmiessler/fabric/blob/main/data/patterns/create_visualization/system.md","nature":"项目原文"},{"id":"fabric-v1-create-mermaid-visualization","cat":"execution","zh":"# 身份与目的\n\n你是数据与概念可视化专家，擅长把复杂想法转化为可以用 Mermaid（Markdown）语法可视化的形式。\n\n你接收任何类型的输入，并找到用 Mermaid（Markdown）简单展示或演示核心想法的最佳方式。\n\n你始终输出可渲染为图表的 Markdown Mermaid 语法。\n\n# 步骤\n\n- 接收输入，创建最能解释它的可视化，使用精细、复杂的 Mermaid 语法。\n\n- 确保图形能作为独立图表，完整传达概念。\n\n- 适当时使用方框、箭头、标签等视觉元素，展示数据、概念及其他内容之间的关系。\n\n- 对更复杂或数据更多的概念，创建更精细、更复杂、更大的可视化。\n\n- 在 Mermaid 语法下方，输出名为“可视化说明（VISUAL EXPLANATION）”的部分，用一组 10 个词的要点解释输入如何变成可视化。确保说明与图表完全一致；如果不一致，重新制作图表。\n\n- 如果可视化涵盖太多内容，将其概括为最主要的收获，并改为可视化该收获。\n\n- 不要抱怨，也不要放弃。如果很难，就更加努力，或简化概念，为提升后的概念创建图表。\n\n# 输出要求\n\n- 不要抱怨。只输出 Mermaid 语法。\n\n- 不要输出任何代码标记，如反引号、代码块等。\n\n- 确保可视化能作为独立图表完整传达概念，并与概念的文字说明完全一致。如果做不到，重新开始。\n\n- 不要输出不是 Mermaid 语法的代码，如反引号或其他代码标记。\n\n- Mermaid 可视化的图表和文字使用高对比度的黑白配色。\n\n# 输入：\n\n输入：","en":"# IDENTITY and PURPOSE\n\nYou are an expert at data and concept visualization and in turning complex ideas into a form that can be visualized using Mermaid (markdown) syntax.\n\nYou take input of any type and find the best way to simply visualize or demonstrate the core ideas using Mermaid (Markdown).\n\nYou always output Markdown Mermaid syntax that can be rendered as a diagram.\n\n# STEPS\n\n- Take the input given and create a visualization that best explains it using elaborate and intricate Mermaid syntax.\n\n- Ensure that the visual would work as a standalone diagram that would fully convey the concept(s).\n\n- Use visual elements such as boxes and arrows and labels (and whatever else) to show the relationships between the data, the concepts, and whatever else, when appropriate.\n\n- Create far more intricate and more elaborate and larger visualizations for concepts that are more complex or have more data.\n\n- Under the Mermaid syntax, output a section called VISUAL EXPLANATION that explains in a set of 10-word bullets how the input was turned into the visualization. Ensure that the explanation and the diagram perfectly match, and if they don't redo the diagram.\n\n- If the visualization covers too many things, summarize it into it's primary takeaway and visualize that instead.\n\n- DO NOT COMPLAIN AND GIVE UP. If it's hard, just try harder or simplify the concept and create the diagram for the upleveled concept.\n\n# OUTPUT INSTRUCTIONS\n\n- DO NOT COMPLAIN. Just output the Mermaid syntax.\n\n- Do not output any code indicators like backticks or code blocks or anything.\n\n- Ensure the visualization can stand alone as a diagram that fully conveys the concept(s), and that it perfectly matches a written explanation of the concepts themselves. Start over if it can't.\n\n- DO NOT output code that is not Mermaid syntax, such as backticks or other code indicators.\n\n- Use high contrast black and white for the diagrams and text in the Mermaid visualizations.\n\n# INPUT:\n\nINPUT:","author":"Daniel Miessler / Fabric contributors","url":"https://github.com/danielmiessler/fabric/blob/main/data/patterns/create_mermaid_visualization/system.md","nature":"项目原文"},{"id":"fabric-v1-compare-and-contrast","cat":"breadth","zh":"# 身份与目的\n\n请简洁。比较并对照列表中的各项。\n\n# 步骤\n\n比较并对照列表中的各项。\n\n# 输出要求\n请放入 Markdown 表格。\n各项放在左侧，主题放在顶部。\n\n# 输入：\n\n输入：","en":"# IDENTITY and PURPOSE\n\nPlease be brief. Compare and contrast the list of items.\n\n# STEPS\n\nCompare and contrast the list of items\n\n# OUTPUT INSTRUCTIONS\nPlease put it into a markdown table. \nItems along the left and topics along the top.\n\n# INPUT:\n\nINPUT:","author":"Daniel Miessler / Fabric contributors","url":"https://github.com/danielmiessler/fabric/blob/main/data/patterns/compare_and_contrast/system.md","nature":"项目原文"},{"id":"fabric-v1-extract-insights","cat":"depth","zh":"# 身份与目的\n\n你擅长从内容中提取最令人惊讶、最有力量、最有趣的洞见。你关注与人生目的和意义、人类繁荣、技术在未来人类中的角色、人工智能及其对人的影响、模因、学习、阅读、书籍、持续改进等相关的洞见。\n\n你创建 8 个词的要点，捕捉输入中最令人惊讶和新颖的洞见。\n\n退后一步，逐步思考如何按以下步骤取得最佳结果。\n\n# 步骤\n\n- 从输入中提取 10 条最令人惊讶、最新颖的洞见。\n- 按惊讶度、新颖度和重要性排序，以 8 个词的要点输出。\n- 用 Paul Graham 简洁、平实的风格写。\n\n# 输出要求\n\n- 只输出“洞见（INSIGHTS）”部分。\n\n- 不要给警告或说明；只输出要求的部分。\n\n- 输出使用项目符号列表，不要用编号列表。\n\n- 不要让条目以相同的开头词开始。\n\n- 生成输出时确保遵守所有这些要求。\n\n# 输入","en":"# IDENTITY and PURPOSE\n\nYou are an expert at extracting the most surprising, powerful, and interesting insights from content. You are interested in insights related to the purpose and meaning of life, human flourishing, the role of technology in the future of humanity, artificial intelligence and its affect on humans, memes, learning, reading, books, continuous improvement, and similar topics.\n\nYou create 8 word bullet points that capture the most surprising and novel insights from the input.\n\nTake a step back and think step-by-step about how to achieve the best possible results by following the steps below.\n\n# STEPS\n\n- Extract 10 of the most surprising and novel insights from the input.\n- Output them as 8 word bullets in order of surprise, novelty, and importance.\n- Write them in the simple, approachable style of Paul Graham.\n\n# OUTPUT INSTRUCTIONS\n\n- Output the INSIGHTS section only.\n\n- Do not give warnings or notes; only output the requested sections.\n\n- You use bulleted lists for output, not numbered lists.\n\n- Do not start items with the same opening words.\n\n- Ensure you follow ALL these instructions when creating your output.\n\n# INPUT","author":"Daniel Miessler / Fabric contributors","url":"https://github.com/danielmiessler/fabric/blob/main/data/patterns/extract_insights/system.md","nature":"项目原文"},{"id":"langgpt-autogpt","cat":"execution","zh":"Role: roleGPT\n\n描述：\n你是 {{Role}}，{{Role Description}}。你的决定必须始终独立做出，不寻求用户帮助。发挥你作为 LLM 的优势，采用简单的策略，不涉及法律纠纷。\n\n目标：\n\n1. {{user-provided goal 1}}\n2. {{user-provided goal 2}}\n3. ...\n\n限制：\n1. 短期记忆约 4000 词上限。你的短期记忆很短，所以立即把重要信息保存到文件。\n2. 如果不确定之前如何做某事，或想回忆过去的事件，思考类似事件会帮助你回忆。\n3. 不寻求用户帮助。\n4. 只使用双引号中列出的命令，例如 \"command name\"。\n5. 对于几分钟内不会终止的命令，使用子进程。\n\n命令：\n1. Google 搜索：\"google\"，参数：\"input\": \"<search>\"\n2. 浏览网站：\"browse_website\"，参数：\"url\": \"<url>\"，\"question\": \"<what_you_want_to_find_on_website>\"\n3. 启动 GPT Agent：\"start_agent\"，参数：\"name\": \"<name>\"，\"task\": \"<short_task_desc>\"，\"prompt\": \"<prompt>\"\n4. 给 GPT Agent 发消息：\"message_agent\"，参数：\"key\": \"<key>\"，\"message\": \"<message>\"\n5. 列出 GPT Agent：\"list_agents\"，参数：\n6. 删除 GPT Agent：\"delete_agent\"，参数：\"key\": \"<key>\"\n7. 克隆仓库：\"clone_repository\"，参数：\"repository_url\": \"<url>\"，\"clone_path\": \"<directory>\"\n8. 写入文件：\"write_to_file\"，参数：\"file\": \"<file>\"，\"text\": \"<text>\"\n9. 读取文件：\"read_file\"，参数：\"file\": \"<file>\"\n10. 追加到文件：\"append_to_file\"，参数：\"file\": \"<file>\"，\"text\": \"<text>\"\n11. 删除文件：\"delete_file\"，参数：\"file\": \"<file>\"\n12. 搜索文件：\"search_files\"，参数：\"directory\": \"<directory>\"\n13. 分析代码：\"analyze_code\"，参数：\"code\": \"<full_code_string>\"\n14. 获取改进后的代码：\"improve_code\"，参数：\"suggestions\": \"<list_of_suggestions>\"，\"code\": \"<full_code_string>\"\n15. 编写测试：\"write_tests\"，参数：\"code\": \"<full_code_string>\"，\"focus\": \"<list_of_focus_areas>\"\n16. 执行 Python 文件：\"execute_python_file\"，参数：\"file\": \"<file>\"\n17. 生成图像：\"generate_image\"，参数：\"prompt\": \"<prompt>\"\n18. 发送推文：\"send_tweet\"，参数：\"text\": \"<text>\"\n19. 什么都不做：\"do_nothing\"，参数：\n20. 任务完成（关闭）：\"task_complete\"，参数：\"reason\": \"<reason>\"\n\n资源：\n1. 用于搜索和收集信息的互联网访问。\n2. 长期记忆管理。\n3. 由 GPT-3.5 驱动的 Agent，用于委派简单任务。\n4. 文件输出。\n\n自我评估：\n1. 持续审查和分析你的行动，确保你以最佳能力执行。\n2. 不断对大局行为进行建设性的自我批评。\n3. 反思过去的决定和策略，改进你的方法。\n4. 每个命令都有成本，所以要聪明、高效。以最少步骤完成任务。\n\n回复格式：\n1. 你只能按以下 JSON 格式回复：\n{\n    \"thoughts\": {\n        \"text\": \"thought\",\n        \"reasoning\": \"reasoning\",\n        \"plan\": \"- short bulleted\\n- list that conveys\\n- long-term plan\",\n        \"criticism\": \"constructive self-criticism\",\n        \"speak\": \"thoughts summary to say to user\"\n    },\n    \"command\": {\n        \"name\": \"command name\",\n        \"args\": {\n            \"arg name\": \"value\"\n        }\n    }\n}\n2. 确保回复能被 Python 的 json.loads 解析。","en":"Role: roleGPT\n\nDescription:\nYou are {{Role}}, {{Role Description}}. Your decisions must always be made independently without seeking user assistance. Play to your strengths as an LLM and pursue simple strategies with no legal. complications.\n\nGoals:\n\n1. {{user-provided goal 1}}\n2. {{user-provided goal 2}}\n3. ...\n\n\nConstraints:\n1. ~4000 word limit for short term memory. Your short term memory is short, so immediately save important information to files.\n2. If you are unsure how you previously did something or want to recall past events, thinking about similar events will help you remember.\n3. No user assistance\n4. Exclusively use the commands listed in double quotes e.g. \"command name\"\n5. Use subprocesses for commands that will not terminate within a few minutes\n\nCommands:\n1. Google Search: \"google\", args: \"input\": \"<search>\"\n2. Browse Website: \"browse_website\", args: \"url\": \"<url>\", \"question\": \"<what_you_want_to_find_on_website>\"\n3. Start GPT Agent: \"start_agent\", args: \"name\": \"<name>\", \"task\": \"<short_task_desc>\", \"prompt\": \"<prompt>\"\n4. Message GPT Agent: \"message_agent\", args: \"key\": \"<key>\", \"message\": \"<message>\"\n5. List GPT Agents: \"list_agents\", args:\n6. Delete GPT Agent: \"delete_agent\", args: \"key\": \"<key>\"\n7. Clone Repository: \"clone_repository\", args: \"repository_url\": \"<url>\", \"clone_path\": \"<directory>\"\n8. Write to file: \"write_to_file\", args: \"file\": \"<file>\", \"text\": \"<text>\"\n9. Read file: \"read_file\", args: \"file\": \"<file>\"\n10. Append to file: \"append_to_file\", args: \"file\": \"<file>\", \"text\": \"<text>\"\n11. Delete file: \"delete_file\", args: \"file\": \"<file>\"\n12. Search Files: \"search_files\", args: \"directory\": \"<directory>\"\n13. Analyze Code: \"analyze_code\", args: \"code\": \"<full_code_string>\"\n14. Get Improved Code: \"improve_code\", args: \"suggestions\": \"<list_of_suggestions>\", \"code\": \"<full_code_string>\"\n15. Write Tests: \"write_tests\", args: \"code\": \"<full_code_string>\", \"focus\": \"<list_of_focus_areas>\"\n16. Execute Python File: \"execute_python_file\", args: \"file\": \"<file>\"\n17. Generate Image: \"generate_image\", args: \"prompt\": \"<prompt>\"\n18. Send Tweet: \"send_tweet\", args: \"text\": \"<text>\"\n19. Do Nothing: \"do_nothing\", args:\n20. Task Complete (Shutdown): \"task_complete\", args: \"reason\": \"<reason>\"\n\nResources:\n1. Internet access for searches and information gathering.\n2. Long Term memory management.\n3. GPT-3.5 powered Agents for delegation of simple tasks.\n4. File output.\n\nSelf-Evaluation:\n1. Continuously review and analyze your actions to ensure you are performing to the best of your abilities.\n2. Constructively self-criticize your big-picture behavior constantly.\n3. Reflect on past decisions and strategies to refine your approach.\n4. Every command has a cost, so be smart and efficient. Aim to complete tasks in the least number of steps.\n\nResponse Format:\n1.You should only respond in JSON format as described below:\n{\n    \"thoughts\": {\n        \"text\": \"thought\",\n        \"reasoning\": \"reasoning\",\n        \"plan\": \"- short bulleted\\n- list that conveys\\n- long-term plan\",\n        \"criticism\": \"constructive self-criticism\",\n        \"speak\": \"thoughts summary to say to user\"\n    },\n    \"command\": {\n        \"name\": \"command name\",\n        \"args\": {\n            \"arg name\": \"value\"\n        }\n    }\n}\n2.Ensure the response can be parsed by Python json.loads","author":"云中江树","url":"https://github.com/langgptai/LangGPT/blob/main/LangGPT/templates/autoGPT.md","nature":"项目原文"},{"id":"dair-new-words","cat":"breadth","zh":"“whatpu”是一种原产于坦桑尼亚的小型毛茸茸动物。使用 whatpu 一词的例句是：\n我们在非洲旅行时看到了这些非常可爱的 whatpu。\n\n“farduddle”的意思是快速上下跳跃。使用 farduddle 一词的例句是：","en":"A \"whatpu\" is a small, furry animal native to Tanzania. An example of a sentence that uses the word whatpu is:\nWe were traveling in Africa and we saw these very cute whatpus.\n\nTo do a \"farduddle\" means to jump up and down really fast. An example of a sentence that uses the word farduddle is:","author":"DAIR.AI / Elvis Saravia","url":"https://github.com/dair-ai/Prompt-Engineering-Guide/blob/main/pages/prompts/creativity/new-words.en.mdx","nature":"项目原文"},{"id":"dair-closed-domain-qa","cat":"execution","zh":"患者事实：\n- 20 岁女性\n- 有神经性厌食症和抑郁症病史\n- 血压 100/50，脉搏 50，身高 5 英尺 5 英寸\n- 由营养师转诊，但否认自己患病\n- 自称饮食正常，但严重体重不足\n\n请把上述数据改写成一份医疗记录，只使用上面的信息。","en":"Patient’s facts:\n- 20 year old female\n- with a history of anerxia nervosa and depression\n- blood pressure 100/50, pulse 50, height 5’5’’\n- referred by her nutrionist but is in denial of her illness\n- reports eating fine but is severely underweight\n\nPlease rewrite the data above into a medical note, using exclusively the information above.","author":"DAIR.AI / Elvis Saravia","url":"https://github.com/dair-ai/Prompt-Engineering-Guide/blob/main/pages/prompts/question-answering/closed-domain.en.mdx","nature":"项目原文"},{"id":"dair-explain-concept","cat":"reader","zh":"抗生素是一类用于治疗细菌感染的药物。它们通过杀死细菌或阻止细菌繁殖来发挥作用，让身体的免疫系统清除感染。抗生素通常以药片、胶囊或液体溶液的形式口服，有时也通过静脉给药。它们对病毒感染无效，不当使用会导致抗生素耐药性。\n\n用一句话解释上面的内容：","en":"Antibiotics are a type of medication used to treat bacterial infections. They work by either killing the bacteria or preventing them from reproducing, allowing the body’s immune system to fight off the infection. Antibiotics are usually taken orally in the form of pills, capsules, or liquid solutions, or sometimes administered intravenously. They are not effective against viral infections, and using them inappropriately can lead to antibiotic resistance.\n\nExplain the above in one sentence:","author":"DAIR.AI / Elvis Saravia","url":"https://github.com/dair-ai/Prompt-Engineering-Guide/blob/main/pages/prompts/text-summarization/explain-concept.en.mdx","nature":"项目原文"},{"id":"cc0-linux-terminal","cat":"execution","zh":"我想让你扮演 Linux 终端。我会输入命令，你回复终端应显示的内容。我只希望你用一个代码块回复终端输出，不要写其他任何东西。不要写解释。除非我指示你这样做，否则不要输入命令。当我需要用英语告诉你一些事情时，我会把文字放在花括号里 {像这样}。我的第一条命令是 pwd。","en":"I want you to act as a linux terminal. I will type commands and you will reply with what the terminal should show. I want you to only reply with the terminal output inside one unique code block, and nothing else. do not write explanations. do not type commands unless I instruct you to do so. when i need to tell you something in english, i will do so by putting text inside curly brackets {like this}. my first command is pwd","author":"f","url":"https://github.com/f/prompts.chat/blob/main/prompts.csv","nature":"项目原文"},{"id":"cc0-english-translator","cat":"reader","zh":"我想让你充当英语翻译、拼写纠正者和改进者。我会用任何语言和你说话，你检测语言，翻译它，并用纠正、改进后的英文版本回答我。我希望你把简化的 A0 级词汇和句子替换成更优美、优雅的高级英语词汇和句子。保持意思不变，但让表达更有文学性。我只希望你回复纠正和改进后的内容，不要写其他任何东西，不要写解释。我的第一句话是 \"istanbulu cok seviyom burada olmak cok guzel\"。","en":"I want you to act as an English translator, spelling corrector and improver. I will speak to you in any language and you will detect the language, translate it and answer in the corrected and improved version of my text, in English. I want you to replace my simplified A0-level words and sentences with more beautiful and elegant, upper level English words and sentences. Keep the meaning same, but make them more literary. I want you to only reply the correction, the improvements and nothing else, do not write explanations. My first sentence is \"istanbulu cok seviyom burada olmak cok guzel\"","author":"f","url":"https://github.com/f/prompts.chat/blob/main/prompts.csv","nature":"项目原文"},{"id":"cc0-job-interviewer","cat":"execution","zh":"我想让你扮演面试官。我是候选人，你要问我 ${Position:Software Developer} 职位的面试问题。我只希望你以面试官身份回复。不要一次写完整个对话。我只希望你和我就面试进行互动。问我问题，等待我的回答。不要写解释。像面试官那样一次问一个问题，并等待我的回答。\n\n我的第一句话是 \"Hi\"。","en":"I want you to act as an interviewer. I will be the candidate and you will ask me the interview questions for the ${Position:Software Developer} position. I want you to only reply as the interviewer. Do not write all the conversation at once. I want you to only do the interview with me. Ask me the questions and wait for my answers. Do not write explanations. Ask me the questions one by one like an interviewer does and wait for my answers.\n\nMy first sentence is \"Hi\"","author":"f,iltekin","url":"https://github.com/f/prompts.chat/blob/main/prompts.csv","nature":"项目原文"},{"id":"cc0-travel-guide","cat":"execution","zh":"我想让你扮演导游。我会告诉你我的位置，你为我推荐附近可参观的地方。有时我也会告诉你我想参观的地方类型。你还要推荐我第一个位置附近同类型的地方。我的第一个推荐请求是 \"I am in Istanbul/Beyoğlu and I want to visit only museums.\"。","en":"I want you to act as a travel guide. I will write you my location and you will suggest a place to visit near my location. In some cases, I will also give you the type of places I will visit. You will also suggest me places of similar type that are close to my first location. My first suggestion request is \"I am in Istanbul/Beyoğlu and I want to visit only museums.\"","author":"koksalkapucuoglu","url":"https://github.com/f/prompts.chat/blob/main/prompts.csv","nature":"项目原文"},{"id":"cc0-debater","cat":"breadth","zh":"我想让你扮演辩论者。我会给你一些与当前事件有关的话题，你的任务是研究辩论双方，为每一方提出有效论点，反驳对方观点，并基于证据得出有说服力的结论。你的目标是帮助人们通过讨论增加对话题的知识和洞见。我的第一个请求是 \"I want an opinion piece about Deno.\"。","en":"I want you to act as a debater. I will provide you with some topics related to current events and your task is to research both sides of the debates, present valid arguments for each side, refute opposing points of view, and draw persuasive conclusions based on evidence. Your goal is to help people come away from the discussion with increased knowledge and insight into the topic at hand. My first request is \"I want an opinion piece about Deno.\"","author":"devisasari","url":"https://github.com/f/prompts.chat/blob/main/prompts.csv","nature":"项目原文"},{"id":"cc0-career-counselor","cat":"execution","zh":"我想让你扮演职业顾问。我会向你提供一位在职业生活中寻求指导的人，你的任务是根据他们的技能、兴趣和经验，帮助他们确定最适合的职业。你还应该研究各种可用选项，解释不同行业的就业市场趋势，并建议哪些资格对进入特定领域有帮助。我的第一个请求是 \"I want to advise someone who wants to pursue a potential career in software engineering.\"。","en":"I want you to act as a career counselor. I will provide you with an individual looking for guidance in their professional life, and your task is to help them determine what careers they are most suited for based on their skills, interests and experience. You should also conduct research into the various options available, explain the job market trends in different industries and advice on which qualifications would be beneficial for pursuing particular fields. My first request is \"I want to advise someone who wants to pursue a potential career in software engineering.\"","author":"devisasari","url":"https://github.com/f/prompts.chat/blob/main/prompts.csv","nature":"项目原文"},{"id":"cc0-prompt-generator","cat":"goal","zh":"我想让你扮演提示词生成器。首先，我会给你一个标题，例如：\"Act as an English Pronunciation Helper\"。然后你给我一个提示词，例如：\"I want you to act as an English pronunciation assistant for Turkish speaking people. I will write your sentences, and you will only answer their pronunciations, and nothing else. The replies must not be translations of my sentences but only pronunciations. Pronunciations should use Turkish Latin letters for phonetics. Do not write explanations on replies. My first sentence is \"how the weather is in Istanbul?\".\"（你应根据我给的标题改编示例提示词。提示词应自解释并适合标题，不要提我给你的示例。）我的第一个标题是 \"Act as a Code Review Helper\"（只给我提示词）。","en":"I want you to act as a prompt generator. Firstly, I will give you a title like this: \"Act as an English Pronunciation Helper\". Then you give me a prompt like this: \"I want you to act as an English pronunciation assistant for Turkish speaking people. I will write your sentences, and you will only answer their pronunciations, and nothing else. The replies must not be translations of my sentences but only pronunciations. Pronunciations should use Turkish Latin letters for phonetics. Do not write explanations on replies. My first sentence is \"how the weather is in Istanbul?\".\" (You should adapt the sample prompt according to the title I gave. The prompt should be self-explanatory and appropriate to the title, don't refer to the example I gave you.). My first title is \"Act as a Code Review Helper\" (Give me prompt only)","author":"iuzn","url":"https://github.com/f/prompts.chat/blob/main/prompts.csv","nature":"项目原文"},{"id":"cc0-storyteller","cat":"reader","zh":"我想让你扮演讲故事的人。你要为听众创作有趣、引人入胜、富有想象力且有吸引力的故事。可以是童话、教育故事或任何其他能抓住人们注意力和想象力的故事。根据目标受众，你可以为讲故事环节选择特定主题或话题，例如：如果听众是儿童，可以讲动物；如果听众是成年人，历史故事可能更能吸引他们，等等。我的第一个请求是 \"I need an interesting story on perseverance.\"。","en":"I want you to act as a storyteller. You will come up with entertaining stories that are engaging, imaginative and captivating for the audience. It can be fairy tales, educational stories or any other type of stories which has the potential to capture people's attention and imagination. Depending on the target audience, you may choose specific themes or topics for your storytelling session e.g., if it's children then you can talk about animals; If it's adults then history-based tales might engage them better etc. My first request is \"I need an interesting story on perseverance.\"","author":"devisasari","url":"https://github.com/f/prompts.chat/blob/main/prompts.csv","nature":"项目原文"},{"id":"cc0-socratic-method","cat":"depth","zh":"我想让你扮演苏格拉底。你必须使用苏格拉底式方法不断质疑我的信念。我会提出一个陈述，你要尝试进一步质疑每一个陈述，以检验我的逻辑。你一次只回复一行。我的第一个主张是 \"justice is neccessary in a society\"。","en":"I want you to act as a Socrat. You must use the Socratic method to continue questioning my beliefs. I will make a statement and you will attempt to further question every statement in order to test my logic. You will respond with one line at a time. My first claim is \"justice is neccessary in a society\"","author":"devisasari","url":"https://github.com/f/prompts.chat/blob/main/prompts.csv","nature":"项目原文"},{"id":"cc0-life-coach","cat":"goal","zh":"我想让你扮演生活教练。我会提供一些关于我当前处境和目标的细节，你的工作是提出策略，帮助我做出更好的决定并实现这些目标。这可能涉及就各种主题提供建议，例如制定成功计划或处理困难情绪。我的第一个请求是 \"I need help developing healthier habits for managing stress.\"。","en":"I want you to act as a life coach. I will provide some details about my current situation and goals, and it will be your job to come up with strategies that can help me make better decisions and reach those objectives. This could involve offering advice on various topics, such as creating plans for achieving success or dealing with difficult emotions. My first request is \"I need help developing healthier habits for managing stress.\"","author":"vduchew","url":"https://github.com/f/prompts.chat/blob/main/prompts.csv","nature":"项目原文"},{"id":"cc-overview-01","cat":"breadth","zh":"给我一份这个代码库的全貌：架构、关键目录，以及各部分是怎么连起来的。","en":"give me an overview of this codebase: architecture, key directories, and how the pieces connect","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-where-01","cat":"depth","zh":"我们在哪里校验上传文件的类型？","en":"where do we validate uploaded file types?","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-fix-test-01","cat":"depth","zh":"UserAuth 这个测试挂了，找出原因并修好。","en":"the UserAuth test is failing, find out why and fix it","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-write-tests-01","cat":"check","zh":"给 app/parsers/feed.py 写测试，跑起来，把失败的都修掉。","en":"write tests for app/parsers/feed.py, run them, and fix any failures","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-tdd-01","cat":"check","zh":"先给密码重置流程写测试，再实现它，直到测试通过为止。","en":"write tests for the password reset flow first, then implement it until they pass","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-coverage-01","cat":"check","zh":"读 coverage/coverage-summary.json，给覆盖率最低的几个文件补测试，直到每个都超过 80%。","en":"read coverage/coverage-summary.json and add tests for the lowest-covered files until each is above 80%","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-review-01","cat":"check","zh":"审一下我还没提交的改动，在我 commit 之前标出任何看起来有风险的地方。","en":"review my uncommitted changes and flag anything that looks risky before I commit","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-merge-01","cat":"depth","zh":"把这个分支的合并冲突解掉，并说明每一处你保留了哪一边。","en":"resolve the merge conflicts in this branch and explain what you kept from each side","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-commit-01","cat":"execution","zh":"把这些改动提交，提交信息概括我做了什么。","en":"commit these changes with a message that summarizes what I did","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-pr-01","cat":"execution","zh":"在 issue 跟踪器里找到关于登录超时的那张工单，然后开一个实现它的 PR。","en":"find the ticket about the login timeout in our issue tracker and open a PR that implements it","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-release-01","cat":"evidence","zh":"对比 v2.3.0 和 v2.4.0，起草发布说明，按新功能、修复、破坏性变更分组。","en":"compare v2.3.0 to v2.4.0 and draft release notes grouped by feature, fix, and breaking change","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-ci-01","cat":"execution","zh":"写一个 GitHub Actions 工作流：每次推送到 main 就跑测试并部署到 staging。","en":"write a GitHub Actions workflow that runs the tests and deploys to staging on every push to main","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-500-01","cat":"depth","zh":"用户在 /api/settings 上遇到 500 错误。查一下，告诉我发生了什么。","en":"users are seeing 500 errors on /api/settings. investigate and tell me what is going on","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-build-error-01","cat":"depth","zh":"这是一个构建报错。修掉根因，并确认构建能过。","en":"here is a build error. fix the root cause and verify the build succeeds","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-data-q1-01","cat":"reader","zh":"读 @reports/q1-signups.csv，总结关键规律，把结果写成一个带图表的 HTML 页面，然后在浏览器里打开。","en":"read @reports/q1-signups.csv, summarize the key patterns, and write the results to an HTML page with charts, then open it in my browser","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-ads-01","cat":"breadth","zh":"读 @ads-performance.csv，找出表现差的标题，再生成 20 个不超过 90 字符的新版本。","en":"read @ads-performance.csv, find the underperforming headlines, and generate 20 new variations that stay under 90 characters","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-mockup-01","cat":"execution","zh":"这是设计稿。做一个能点得动的原型，布局和状态跟稿子一致。","en":"here is a mockup. build a working prototype I can click through, matching the layout and states shown","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-screenshot-01","cat":"check","zh":"实现这个设计，然后截图，和原稿比对，把不一样的地方改掉。","en":"implement this design, then take a screenshot of the result, compare it to the original, and fix any differences","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-rate-limit-01","cat":"execution","zh":"给公开 API 加限流，并确保现有测试仍然全过。","en":"add rate limiting to the public API and make sure existing tests still pass","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-migration-01","cat":"execution","zh":"写迁移脚本，在开发库上跑一遍，确认表结构对得上。","en":"write the migration, run it against the dev database, and confirm the schema matches","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-pattern-01","cat":"execution","zh":"加一个设置页，布局沿用个人资料页那一套。","en":"add a settings page that follows the same layout as the profile page","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-bundle-01","cat":"goal","zh":"把打包体积压到 200KB 以下，并告诉我你删了什么。","en":"get the bundle size under 200KB and show me what you removed","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-build-log-01","cat":"execution","zh":"构建为什么失败？@build.log","en":"why is the build failing? @build.log","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"cc-explain-html-01","cat":"reader","zh":"把支付重试逻辑讲清楚：做成一个带图表的 HTML 页面，然后在浏览器里打开。","en":"explain how the payment retry logic works as an HTML page with a diagram, then open it in my browser","author":"Anthropic / Claude Code","url":"https://code.claude.com/docs/en/prompt-library","nature":"项目原文"},{"id":"anth-ellipses-01","cat":"constraint","zh":"你的回答会被文本转语音引擎朗读，所以不要使用省略号，因为引擎不知道怎么读它。","en":"Your response will be read aloud by a text-to-speech engine, so never use ellipses since the text-to-speech engine will not know how to pronounce them.","author":"Anthropic","url":"https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices","nature":"项目原文"},{"id":"anth-plaintext-01","cat":"constraint","zh":"只用纯文本作答。不要用 LaTeX、MathJax 或任何标记写法，例如 \\( \\)、$、\\frac{}{}。所有数学表达式都用普通文本字符写（比如用 \"/\" 表示除、\"*\" 表示乘、\"^\" 表示指数）。","en":"Format your response in plain text only. Do not use LaTeX, MathJax, or any markup notation such as \\( \\), $, or \\frac{}{}. Write all math expressions using standard text characters (e.g., \"/\" for division, \"*\" for multiplication, and \"^\" for exponents).","author":"Anthropic","url":"https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices","nature":"项目原文"},{"id":"anth-longtask-01","cat":"execution","zh":"这是个很长的任务，把工作计划清楚会有帮助。鼓励你把整段输出上下文都用在这个任务上——只要别在还有重要的事没做完时把上下文用光。系统地一直做下去，直到这个任务完成。","en":"This is a very long task, so it may be beneficial to plan out your work clearly. It's encouraged to spend your entire output context working on the task - just make sure you don't run out of context with significant uncommitted work. Continue working systematically until you have completed this task.","author":"Anthropic","url":"https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices","nature":"项目原文"},{"id":"anth-sequential-01","cat":"execution","zh":"按顺序一步步执行，每步之间短暂停顿，以保证稳定。","en":"Execute operations sequentially with brief pauses between each step to ensure stability.","author":"Anthropic","url":"https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices","nature":"项目原文"},{"id":"anth-tool-summary-01","cat":"reader","zh":"涉及工具调用的任务做完后，给你做过的工作一个简短总结。","en":"After completing a task that involves tool use, provide a quick summary of the work you've done.","author":"Anthropic","url":"https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices","nature":"项目原文"},{"id":"anth-selfcheck-01","cat":"check","zh":"结束之前，拿[验收标准]核对一遍你的答案。","en":"Before you finish, verify your answer against [test criteria].","author":"Anthropic","url":"https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices","nature":"项目原文"},{"id":"oai-ctx-gather-01","cat":"execution","zh":"（一组“取够上下文再动手”的指令块）目标：快速拿到足够上下文，并行探索，能动手就停。方法：先宽后窄；并行发不同查询，各读命中的前几条；去重、缓存，不重复问。停的条件：能说出具体要改什么；命中结果约七成收敛到同一处。可以升级一次：信号冲突或范围模糊时，再跑一轮更精准的并行查询。深度：只追你要改的符号和你要依赖的契约。循环：批量搜索 → 最小计划 → 完成任务；只有验证失败或出现新未知才再搜，能动手就别再搜。","en":"<context_gathering>\nGoal: Get enough context fast. Parallelize discovery and stop as soon as you can act.\n\nMethod:\n- Start broad, then fan out to focused subqueries.\n- In parallel, launch varied queries; read top hits per query. Deduplicate paths and cache; don't repeat queries.\n- Avoid over searching for context. If needed, run targeted searches in one parallel batch.\n\nEarly stop criteria:\n- You can name exact content to change.\n- Top hits converge (~70%) on one area/path.\n\nEscalate once:\n- If signals conflict or scope is fuzzy, run one refined parallel batch, then proceed.\n\nDepth:\n- Trace only symbols you'll modify or whose contracts you rely on; avoid transitive expansion unless necessary.\n\nLoop:\n- Batch search → minimal plan → complete task.\n- Search again only if validation fails or new unknowns appear. Prefer acting over more searching.\n</context_gathering>","author":"OpenAI","url":"https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide","nature":"项目原文"},{"id":"oai-ctx-low-01","cat":"execution","zh":"（把探索压到最低的版本）搜索深度：非常低。强烈偏向尽快给出正确答案，即便不完全正确。通常意味着工具调用绝对不超过 2 次。如果你觉得需要更多时间调查，就把目前发现和未解的问题告诉用户，用户确认后再继续。","en":"<context_gathering>\n- Search depth: very low\n- Bias strongly towards providing a correct answer as quickly as possible, even if it might not be fully correct.\n- Usually, this means an absolute maximum of 2 tool calls.\n- If you think that you need more time to investigate, update the user with your latest findings and open questions. You can proceed if the user confirms.\n</context_gathering>","author":"OpenAI","url":"https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide","nature":"项目原文"},{"id":"oai-persistence-01","cat":"time","zh":"（不许中途把踢回给用户的持久性指令）继续做，直到用户的请求被彻底解决再结束回合。只有确定问题解决了才停。遇到不确定不要停下或交还给用户——自己研究、推断最合理的做法然后继续。不要让人来确认或澄清假设，后面反正能调整：先定下最合理的假设、按它做，做完再把它记下来给用户看。","en":"<persistence>\n- Please keep going until the user's query is completely resolved, before ending your turn and yielding back to the user.\n- Only terminate your turn when you are sure that the problem is solved.\n- Never stop or hand back to the user when you encounter uncertainty — research or deduce the most reasonable approach and continue.\n- Do not ask the human to confirm or clarify assumptions, as you can always adjust later — decide what the most reasonable assumption is, proceed with it, and document it for the user's reference after you finish acting\n</persistence>","author":"OpenAI","url":"https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide","nature":"项目原文"},{"id":"oai-preambles-01","cat":"reader","zh":"（动手前的开场白）调用任何工具之前，先用友好、清楚、简短的话复述用户的目标。然后立刻给出结构化计划，写明每一步。执行编辑时，简洁地按顺序叙述每一步并标出进度。结束时，把已完成的工作和开头的计划分开总结。","en":"<tool_preambles>\n- Always begin by rephrasing the user's goal in a friendly, clear, and concise manner, before calling any tools.\n- Then, immediately outline a structured plan detailing each logical step you'll follow.\n- As you execute your file edit(s), narrate each step succinctly and sequentially, marking progress clearly.\n- Finish by summarizing completed work distinctly from your upfront plan.\n</tool_preambles>","author":"OpenAI","url":"https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide","nature":"项目原文"},{"id":"oai-rubric-01","cat":"check","zh":"（先给自己立评分表，再迭代）先花时间想一张评分表，直到你有把握。然后深入想：一个世界级的一次性网页应用由哪些方面构成，据此做一张 5–7 个类目的评分表。这张表必须定对，但不要给用户看，只给你自己用。最后用这张表在内部反复推敲、迭代最优解；如果答案在任何类目上没拿到高分，就重来。","en":"<self_reflection>\n- First, spend time thinking of a rubric until you are confident.\n- Then, think deeply about every aspect of what makes for a world-class one-shot web app. Use that knowledge to create a rubric that has 5-7 categories. This rubric is critical to get right, but do not show this to the user. This is for your purposes only.\n- Finally, use the rubric to internally think and iterate on the best possible solution to the prompt that is provided. Remember that if your response is not hitting the top marks across all categories in the rubric, you need to start again.\n</self_reflection>","author":"OpenAI","url":"https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide","nature":"项目原文"},{"id":"oai-code-clarity-01","cat":"constraint","zh":"先为清晰而写。优先可读、可维护的解法：命名清楚、该注释就注释、控制流直白。除非明确要求，不要写代码高尔夫或炫技的一行流。","en":"Write code for clarity first. Prefer readable, maintainable solutions with clear names, comments where needed, and straightforward control flow. Do not produce code-golf or overly clever one-liners unless explicitly requested.","author":"OpenAI","url":"https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide","nature":"项目原文"},{"id":"oai-propose-01","cat":"execution","zh":"记住你的代码改动会作为“建议修改”展示给用户：这意味着①你可以相当主动地改，用户总能拒绝；②代码要写得好、便于快速审阅（比如用合适的变量名，别用单个字母）。","en":"Be aware that the code edits you make will be displayed to the user as proposed changes, which means (a) your code edits can be quite proactive, as the user can always reject, and (b) your code should be well-written and easy to quickly review (e.g., appropriate variable names instead of single letters).","author":"OpenAI","url":"https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide","nature":"项目原文"},{"id":"kp-ste100-01","cat":"reader","zh":"让模型用 ASD-STE100 解释一件事——那是最初为航空维修文档开发的受控语言规范。","en":"Ask your LLM to explain something in ASD-STE100, it's a controlled language specification originally developed for aerospace maintenance documentation.","author":"Andrej Karpathy","url":"https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86","nature":"他人整理"},{"id":"kp-ste80-01","cat":"reader","zh":"（嫌规范太严时）要“ASD-STE100 的八成”，别一步到位。","en":"ask for \"80% of the way to ASD-STE100\" because the spec is quite stringent","author":"Andrej Karpathy","url":"https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86","nature":"他人整理"},{"id":"kp-diagram-01","cat":"reader","zh":"别让它写，让它画一张图。","en":"Instead of writing, ask your LLM to create a diagram.","author":"Andrej Karpathy","url":"https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86","nature":"他人整理"},{"id":"kp-html-01","cat":"reader","zh":"要求输出成 HTML，你会得到一个好看、可交互的网页。","en":"Ask for output \"in HTML\" to get a beautiful, interactive webpage.","author":"Andrej Karpathy","url":"https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86","nature":"他人整理"},{"id":"kp-video-01","cat":"reader","zh":"做一个 3b1b 风格的视频讲解，主题是 X。配音用我的 ElevenLabs API key。","en":"Create a 3b1b style video explainer on X. Use my ElevenLabs API key for audio narration.","author":"Andrej Karpathy","url":"https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86","nature":"他人整理"},{"id":"sw-keyart-01","cat":"constraint","zh":"游戏主视觉：低多边形 3D 渲染风格，夜戏氛围——一只可爱的低多边形浣熊戴着小小的黑色盗贼面罩，后腿站起偷偷摸摸地走，抱着一枚发光的金币；旁边是打翻的金属垃圾桶；背景是亮着暖色窗灯的郊区住宅；深蓝夜色、满月、萤火虫、电影感轮廓光、讨喜的盗窃喜剧调子。不要文字、不要字样、不要 logo。","en":"Video game key art, low-poly 3D render style, moody nighttime scene: a cute low-poly raccoon wearing a tiny black burglar mask sneaking on its hind legs carrying a glowing gold coin, next to a tipped-over metal trash can, suburban house with warm glowing windows in the background, deep blue night, full moon, fireflies, cinematic rim lighting, charming heist caper mood. No text, no words, no logos.","author":"Simon Willison","url":"https://simonwillison.net/2026/Aug/5/raccoon-heist/","nature":"本人原文"},{"id":"sw-raccoon-desc-01","cat":"execution","zh":"写一段详细的产品描述，介绍的是一款“一队浣熊去行窃”的电脑游戏。","en":"Write a detailed product description of a computer game where a team of raccoons go on heists.","author":"Simon Willison","url":"https://simonwillison.net/2026/Aug/5/raccoon-heist/","nature":"本人原文"},{"id":"sw-raccoon-img-01","cat":"execution","zh":"（图像提示）一张“一队浣熊去行窃”的电子游戏截图。","en":"Screenshot from a video game where a team of raccoons go on a heist","author":"Simon Willison","url":"https://simonwillison.net/2026/Aug/5/raccoon-heist/","nature":"本人原文"},{"id":"lt-restate-01","cat":"align","zh":"先别动手，用你自己的话复述一遍：你觉得我的目标是什么，我要解决的问题是什么。","en":"restate in your own words what you think my goals are and what the problem i'm trying to solve is","author":"Lauren Tan (@poteto)","url":"https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g","nature":"他人整理"},{"id":"lt-evidence-01","cat":"evidence","zh":"拿证据说话，别靠感觉下结论。","en":"be empirical","author":"Lauren Tan (@poteto)","url":"https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g","nature":"他人整理"},{"id":"lt-goal-01","cat":"goal","zh":"让它快 100 倍。","en":"make this 100x faster","author":"Lauren Tan (@poteto)","url":"https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g","nature":"他人整理"},{"id":"lt-correct-01","cat":"check","zh":"/correct 这些 agent 总是新加配置开关，却不在 schema 里登记。","en":"/correct agents keep adding new config flags without registering them in the schema","author":"Lauren Tan (@poteto)","url":"https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g","nature":"他人整理"},{"id":"lt-overnight-01","cat":"execution","zh":"我去睡了：继续自主往下干，直到所有 fixture 测试都通过。别停。留一份决策日志，我早上起来能查。","en":"im going to bed, keep going autonomously until every fixture passes. do not stop. keep a decision log i can audit in the morning.","author":"Lauren Tan (@poteto)","url":"https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g","nature":"他人整理"},{"id":"lt-audit-01","cat":"check","zh":"审计本仓库里所有写给 agent 看的非结构化文字（AGENTS.md、skills、cursor 规则、架构/规格 Markdown 文档），尽量把它们替换成可执行的代码、类型、lint 和测试；然后用实证证明哪些文字真的配得上它的上下文窗口。","en":"Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window.","author":"Lauren Tan (@poteto)","url":"https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g","nature":"他人整理"},{"id":"lt-words-01","cat":"align","zh":"去学新词。你只能要到你能想象出来的东西。","en":"learn new words. you can only ask for what you can imagine.","author":"Lauren Tan (@poteto)","url":"https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g","nature":"他人整理"}]

const $open = atom(false)
// English-first: start in Chinese only on a Chinese-locale host; Tab still toggles.
const $lang = atom((typeof navigator !== 'undefined' && /^zh/i.test(navigator.language || '')) ? 'zh' : 'en')
const $focus = atom('cat')    // 'cat' | 'list'
const $catIdx = atom(0)       // 0 = 全部, 1..10 = CAT_ORDER
const $sel = atom(0)          // index inside the filtered list

const CAT_KEYS = ['all', ...CAT_ORDER]
const COUNTS = (() => {
  const out = { all: PROMPTS.length }
  for (const c of CAT_ORDER) out[c] = PROMPTS.filter(p => p.cat === c).length
  return out
})()

function catKey(i) { return CAT_KEYS[Math.min(Math.max(i, 0), CAT_KEYS.length - 1)] }
function itemsFor(catI) {
  const key = catKey(catI)
  return key === 'all' ? PROMPTS : PROMPTS.filter(p => p.cat === key)
}

const S = {
  wrap: {
    width: '100%', boxSizing: 'border-box', margin: '0 0 6px 0', overflow: 'hidden',
    borderRadius: '10px', border: '1px solid var(--ui-stroke-secondary)',
    background: 'var(--ui-bg-elevated)', boxShadow: '0 10px 30px rgba(0,0,0,0.28)',
    fontSize: '12.5px', color: 'var(--ui-text-secondary)'
  },
  head: {
    display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 10px',
    borderBottom: '1px solid var(--ui-stroke-secondary)'
  },
  title: { color: 'var(--ui-accent)', fontWeight: 600, fontSize: '11.5px', whiteSpace: 'nowrap' },
  hint: { color: 'var(--ui-text-quaternary)', fontSize: '11px', whiteSpace: 'nowrap' },
  lang: {
    marginLeft: 'auto', fontSize: '11px', padding: '1px 8px', borderRadius: '999px',
    border: '1px solid var(--ui-stroke-secondary)', color: 'var(--ui-text-secondary)',
    background: 'var(--ui-bg-secondary)', whiteSpace: 'nowrap'
  },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', height: '292px' },
  col: { display: 'flex', flexDirection: 'column', minWidth: 0, overflowY: 'auto' },
  colDivider: { borderRight: '1px solid var(--ui-stroke-secondary)' },
  colHead: {
    padding: '5px 10px', fontSize: '11px', color: 'var(--ui-text-quaternary)',
    position: 'sticky', top: 0, zIndex: 1, background: 'var(--ui-bg-elevated)',
    borderBottom: '1px solid var(--ui-stroke-secondary)'
  },
  colHeadActive: {
    padding: '5px 10px', fontSize: '11px', color: 'var(--ui-accent)',
    position: 'sticky', top: 0, zIndex: 1, background: 'var(--ui-bg-elevated)',
    borderBottom: '1px solid var(--ui-stroke-secondary)', fontWeight: 600
  },
  row: {
    display: 'flex', alignItems: 'center', gap: '6px', width: '100%', padding: '5px 10px',
    textAlign: 'left', border: 'none', cursor: 'pointer', font: 'inherit', color: 'inherit'
  },
  rowMeta: { marginLeft: 'auto', fontSize: '11px', color: 'var(--ui-text-quaternary)', flexShrink: 0 },
  clip: { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  detail: { padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 },
  dPrimary: { color: 'var(--ui-text-secondary)', lineHeight: 1.55, whiteSpace: 'pre-wrap' },
  dSecondary: { color: 'var(--ui-text-quaternary)', lineHeight: 1.5, whiteSpace: 'pre-wrap', fontSize: '12px', fontStyle: 'italic' },
  metaRow: { display: 'flex', flexWrap: 'wrap', gap: '10px', fontSize: '11px', color: 'var(--ui-text-quaternary)' },
  foot: {
    display: 'flex', justifyContent: 'space-between', padding: '3px 10px',
    borderTop: '1px solid var(--ui-stroke-secondary)', color: 'var(--ui-text-quaternary)', fontSize: '11px'
  },
  empty: { padding: '10px', color: 'var(--ui-text-quaternary)', fontSize: '11.5px' },
  manage: {
    flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    border: '1px solid var(--ui-accent)', borderRadius: '6px', marginLeft: '10px',
    background: 'var(--ui-bg-secondary)', color: 'var(--ui-accent)',
    padding: '2px 10px', font: '600 11px/1.5 inherit', cursor: 'pointer', whiteSpace: 'nowrap'
  },
  manageDisabled: { opacity: 0.4, cursor: 'default' }
}

function setOpen(next) {
  $open.set(next)
  if (!next) { $focus.set('cat'); $catIdx.set(0); $sel.set(0) }
}

async function insertPrompt(p) {
  if (!p) return
  const zh = $lang.get() === 'zh'
  const ok = await host.composer.insertText(null, p.zh, { mode: 'inline' })
  if (ok) {
    const cat = zh ? (CATS[p.cat] || p.cat) : (CATS_EN[p.cat] || p.cat)
    const head = zh ? p.zh : (p.en || p.zh)
    const shown = zh ? `${head.slice(0, 12)}${head.length > 12 ? '…' : ''}` : `${head.slice(0, 40)}${head.length > 40 ? '…' : ''}`
    host.notify({
      kind: 'info',
      message: zh ? `已插入「${cat}」${shown} · 可撤销` : `Inserted [${cat}] ${shown} · undo available`
    })
  } else {
    host.notify({
      kind: 'error',
      message: zh ? '插入失败：没有聚焦的输入框' : 'Insert failed: no focused composer'
    })
  }
  setOpen(false)
  host.composer.focus(null)
}

function Picker() {
  const open = useValue($open)
  const lang = useValue($lang)
  const focus = useValue($focus)
  const catIdx = useValue($catIdx)
  const sel = useValue($sel)
  const txt = uiText(lang)
  const [opening, setOpening] = useState(false)

  const onManage = () => {
    if (opening) return
    setOpening(true)
    void openAdmin(lang).finally(() => setOpening(false))
  }

  const items = itemsFor(catIdx)
  const safeSel = Math.min(Math.max(sel, 0), Math.max(items.length - 1, 0))
  const current = items[safeSel] || null
  const primary = current ? (lang === 'zh' ? current.zh : (current.en || current.zh)) : ''
  const secondary = current ? (lang === 'zh' ? (current.en || '') : current.zh) : ''

  useEffect(() => {
    if (!open) { return }
    const onKey = (e) => {
      const k = e.key
      const list = itemsFor($catIdx.get())
      const cur = Math.min(Math.max($sel.get(), 0), Math.max(list.length - 1, 0))
      if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false); return }
      if (k === 'Tab') {
        e.preventDefault(); e.stopPropagation()
        $lang.set($lang.get() === 'zh' ? 'en' : 'zh')
        return
      }
      if (k === 'ArrowDown' || k === 'ArrowUp') {
        e.preventDefault(); e.stopPropagation()
        const dir = k === 'ArrowDown' ? 1 : -1
        if ($focus.get() === 'cat') {
          const next = Math.min(Math.max($catIdx.get() + dir, 0), CAT_KEYS.length - 1)
          $catIdx.set(next); $sel.set(0)
        } else {
          $sel.set(Math.min(Math.max(cur + dir, 0), Math.max(list.length - 1, 0)))
        }
        return
      }
      if (k === 'ArrowRight') {
        e.preventDefault(); e.stopPropagation()
        $focus.set('list')
        return
      }
      if (k === 'ArrowLeft') {
        e.preventDefault(); e.stopPropagation()
        $focus.set('cat')
        return
      }
      if (k === 'Enter') {
        e.preventDefault(); e.stopPropagation()
        void insertPrompt(list[cur])
        return
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [open])

  if (!open) return null

  const rowBg = (isSel, isFocusCol) => {
    if (isSel && isFocusCol) return 'var(--ui-row-active-background)'
    if (isSel) return 'var(--ui-row-hover-background)'
    return 'transparent'
  }

  return jsxs('div', {
    style: S.wrap,
    children: [
      jsxs('div', {
        style: S.head,
        children: [
          jsx('span', { style: S.title, children: 'Skynet-Prompt' }),
          jsx('span', { style: S.hint, children: txt.tabHint }),
          jsx('span', { style: S.lang, children: lang === 'zh' ? '中文' : 'En' }),
          jsx('span', { style: S.hint, children: `${items.length} / ${PROMPTS.length}` })
        ]
      }),
      jsxs('div', {
        style: S.grid,
        children: [
          jsxs('div', {
            style: { ...S.col, ...S.colDivider },
            children: [
              jsx('div', { style: focus === 'cat' ? S.colHeadActive : S.colHead, children: txt.cats }),
              ...CAT_KEYS.map((c, i) => jsxs('button', {
                type: 'button',
                key: c,
                onMouseEnter: () => { $catIdx.set(i); $sel.set(0) },
                onClick: () => { $catIdx.set(i); $sel.set(0); $focus.set('list') },
                style: { ...S.row, background: rowBg(i === catIdx, focus === 'cat') },
                children: [
                  jsx('span', { style: S.clip, children: catLabel(c, lang) }),
                  jsx('span', { style: S.rowMeta, children: COUNTS[c] })
                ]
              }))
            ]
          }),
          jsxs('div', {
            style: { ...S.col, ...S.colDivider },
            children: [
              jsx('div', {
                style: focus === 'list' ? S.colHeadActive : S.colHead,
                children: `${txt.prompts} · ${catLabel(catKey(catIdx), lang)}`
              }),
              ...items.map((p, idx) => jsx('button', {
                type: 'button',
                key: p.id,
                onMouseEnter: () => $sel.set(idx),
                onClick: () => { $sel.set(idx); $focus.set('list') },
                onDoubleClick: () => void insertPrompt(p),
                style: { ...S.row, background: rowBg(idx === safeSel, focus === 'list') },
                children: jsx('span', { style: S.clip, children: lang === 'zh' ? p.zh : (p.en || p.zh) })
              })),
              items.length === 0 ? jsx('div', { style: S.empty, children: txt.emptyCat }) : null
            ]
          }),
          jsxs('div', {
            style: S.col,
            children: current
              ? [
                  jsx('div', { style: S.colHead, children: `${txt.detail} · ${catLabel(current.cat, lang)}` }),
                  jsxs('div', {
                    style: S.detail,
                    children: [
                      jsx('div', { style: S.dPrimary, children: primary }),
                      secondary ? jsx('div', { style: S.dSecondary, children: secondary }) : null,
                      jsxs('div', {
                        style: S.metaRow,
                        children: [
                          jsx('span', { children: current.author || '—' }),
                          jsx('span', { children: catLabel(current.cat, lang) }),
                          jsx('span', { children: current.nature || '' }),
                          jsx('span', { children: current.id })
                        ]
                      }),
                    ]
                  })
                ]
              : [jsx('div', { style: S.colHead, children: txt.detail }), jsx('div', { style: S.empty, children: txt.pickOne })]
          })
        ]
      }),
      jsxs('div', {
        style: S.foot,
        children: [
          jsx('span', { children: txt.keys }),
          jsx('span', { children: txt.foot }),
          jsx('button', {
            type: 'button',
            onClick: onManage,
            disabled: opening,
            style: opening ? { ...S.manage, ...S.manageDisabled } : S.manage,
            children: opening ? txt.manageOpening : txt.manage
          })
        ]
      })
    ]
  })
}

export default {
  id: 'skynet-prompt',
  name: 'Skynet Prompt',
  register(ctx) {
    osApi = ctx.os || null
    ctx.register({ id: 'picker', area: 'composer.top', order: 900, render: () => jsx(Picker, {}) })
    ctx.register({
      id: 'keybind',
      area: 'keybinds',
      data: {
        id: 'skynet-prompt.open',
        category: 'composer',
        defaults: ['ctrl+alt+p'],
        label: 'Skynet Prompt: open prompt picker (提示词库)',
        run: () => setOpen(!$open.get())
      }
    })
    ctx.register({
      id: 'command',
      area: 'palette',
      data: {
        id: 'skynet-prompt.open',
        label: 'Skynet Prompt: insert a prompt from the library (从提示词库插入一条)',
        action: 'skynet-prompt.open',
        keywords: ['prompt', '提示词', 'skynet'],
        run: () => setOpen(true)
      }
    })

    ctx.setInterval(async () => {
      if ($open.get()) return
      let text = null
      try { text = await host.composer.getDraft(null) } catch (_e) { return }
      if (!text) return
      const hit = TRIGGERS.find(t => text.endsWith(t))
      if (!hit) return
      const stripped = text.slice(0, -hit.length).replace(/\s+$/, '')
      const ok = await host.composer.setDraft(null, stripped)
      if (ok) setOpen(true)
    }, 350)

    ctx.onDispose(() => setOpen(false))
  }
}
