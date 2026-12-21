window.__ModuleLoader__.load({
	id: "dsh-skynet-prompt",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_dom = require("react-dom");
		let react_jsx_runtime = require("react/jsx-runtime");
		// ../../data/prompts.json
		var items = [
			{
				"id": "fx-outcome-01",
				"cat": "goal",
				"author": "Felix Rieseberg",
				"date": "2026-10-13",
				"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
				"en": "Pick unreasonable goals and tell the model that they're very reasonable.",
				"zh": "挑一个不合理的目标，然后告诉模型这非常合理。",
				"nature": "未核实",
				"excerpt": false,
				"source": {
					"quote": "Pick unreasonable goals and tell the model that they're very reasonable.",
					"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
					"author": "Felix Rieseberg",
					"published_at": "2026-10-13",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "unverified",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "curl",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "fx-outcome-02",
				"cat": "goal",
				"author": "Felix Rieseberg",
				"date": "2026-10-13",
				"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
				"en": "You need your website to load in 5s instead of 10s? Ask for 200ms. Does something seem impossible to the model? Reiterate that it's very much solvable, it just needs to keep going.",
				"zh": "你需要网站从 10 秒降到 5 秒？那就直接要 200 毫秒。模型觉得某件事不可能？反复告诉它这完全可解，它只是需要继续做下去。",
				"nature": "本人原文",
				"excerpt": false,
				"source": {
					"quote": "You need your website to load in 5s instead of 10s? Ask for 200ms. Does something seem impossible to the model? Reiterate that it's very much solvable, it just needs to keep going.",
					"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
					"author": "Felix Rieseberg",
					"published_at": "2026-10-13",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "curl",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-think_first-03",
				"cat": "depth",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "For multi-step tasks, sketch a brief plan first: 1. [Step] → verify: [how to confirm] … Get alignment on the plan before writing code.",
				"zh": "多步任务先画一个简短的计划：1. [步骤] → 验证：[怎么确认] ……在写代码之前先就计划达成一致。",
				"nature": "他人整理",
				"excerpt": false,
				"source": {
					"quote": "For multi-step tasks, sketch a brief plan first: 1. [Step] → verify: [how to confirm] … Get alignment on the plan before writing code.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-think_first-04",
				"cat": "constraint",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "If a simpler approach exists, say so. Push back when warranted.",
				"zh": "如果存在更简单的做法，说出来。该反驳的时候反驳。",
				"nature": "他人整理",
				"excerpt": false,
				"source": {
					"quote": "If a simpler approach exists, say so. Push back when warranted.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-think_first-05",
				"cat": "breadth",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "If multiple interpretations exist, present them — don't pick silently.",
				"zh": "如果有多种理解，把它们都摆出来——不要自己默默挑一个。",
				"nature": "他人整理",
				"excerpt": false,
				"source": {
					"quote": "If multiple interpretations exist, present them — don't pick silently.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-think_first-06",
				"cat": "depth",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "If something is unclear, stop. Name what's confusing. Ask.",
				"zh": "有不清楚的地方就停下。指出哪里让你困惑。然后问。",
				"nature": "他人整理",
				"excerpt": false,
				"source": {
					"quote": "If something is unclear, stop. Name what's confusing. Ask.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-think_first-07",
				"cat": "depth",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "State your assumptions explicitly. If uncertain, ask.",
				"zh": "把你的假设明确说出来。不确定就问。",
				"nature": "他人整理",
				"excerpt": false,
				"source": {
					"quote": "State your assumptions explicitly. If uncertain, ask.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-think_first-08",
				"cat": "depth",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "Think Before Coding: Don't assume. Don't hide confusion. Surface tradeoffs. Plan before you build.",
				"zh": "先想再写：不要假设。不要藏起困惑。把取舍摆到台面上。动手之前先规划。",
				"nature": "他人整理",
				"excerpt": false,
				"source": {
					"quote": "Think Before Coding: Don't assume. Don't hide confusion. Surface tradeoffs. Plan before you build.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-format-12",
				"cat": "reader",
				"author": "Karpathy",
				"date": "2026-10-02",
				"url": "https://x.com/karpathy/status/2105819303471976479",
				"en": "Ask your LLM to explain something in ASD-STE100, it's a controlled language specification originally developed for aerospace maintenance documentation. LLMs well-versed in this language and it comes with heavy constraints on clean writing style that I often find a lot more readable. Sometimes I've tried to soften it a bit e.g. ask for \"80% of the way to ASD-STE100\" because the spec is quite stringent.",
				"zh": "让你的大模型用 ASD-STE100 来解释某件事，那是一套最初为航空维修文档开发的受控语言规范。模型很熟悉这套语言，而它自带对干净文风的强约束，我常常觉得这样读起来清楚得多。有时我会稍微放松一点，比如说「做到 ASD-STE100 的八成」，因为这套规范相当严格。",
				"nature": "未核实",
				"excerpt": true,
				"source": {
					"quote": "Ask your LLM to explain something in ASD-STE100, it's a controlled language specification originally developed for aerospace maintenance documentation. LLMs well-versed in this language and it comes with heavy constraints on clean writing style that I often find a lot more readable. Sometimes I've tried to soften it a bit e.g. ask for \"80% of the way to ASD-STE100\" because the spec is quite stringent.",
					"url": "https://x.com/karpathy/status/2105819303471976479",
					"author": "Karpathy",
					"published_at": "2026-10-02",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "unverified",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "fx-verify-13",
				"cat": "evidence",
				"author": "Felix Rieseberg",
				"date": "2026-10-13",
				"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
				"en": "Challenge what you know: Especially in business, a lot of things we believe to be true are rough approximations of reality. Give the model access to the raw information and data and ask it to adversarially check assumptions. \"We believe churn is an onboarding problem. Try to reproduce that from the raw data.\"",
				"zh": "挑战你已知的东西：尤其在商业里，我们相信的很多东西只是对现实的粗略近似。把原始信息和数据交给模型，让它对抗性地检验这些假设。比如：「我们相信流失是引导环节的问题。试着从原始数据里复现这个结论。」",
				"nature": "本人原文",
				"excerpt": true,
				"source": {
					"quote": "Challenge what you know: Especially in business, a lot of things we believe to be true are rough approximations of reality. Give the model access to the raw information and data and ask it to adversarially check assumptions. \"We believe churn is an onboarding problem. Try to reproduce that from the raw data.\"",
					"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
					"author": "Felix Rieseberg",
					"published_at": "2026-10-13",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "curl",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "fx-verify-14",
				"cat": "time",
				"author": "Felix Rieseberg",
				"date": "2026-10-13",
				"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
				"en": "Produce new knowledge: Build a simulation of our customers that reproduces the last year from our logs. Then find the earliest signal of churn we don't know about yet, and show it predicts on data it has not seen.",
				"zh": "产出新知识：建一个客户模拟，用我们的日志复现过去一年。然后找出一个我们目前还不知道的最早流失信号，并证明它在它没见过的数据上也能预测。",
				"nature": "未核实",
				"excerpt": true,
				"source": {
					"quote": "Produce new knowledge: Build a simulation of our customers that reproduces the last year from our logs. Then find the earliest signal of churn we don't know about yet, and show it predicts on data it has not seen.",
					"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
					"author": "Felix Rieseberg",
					"published_at": "2026-10-13",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "unverified",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "curl",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "fx-verify-15",
				"cat": "check",
				"author": "Felix Rieseberg",
				"date": "2026-10-13",
				"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
				"en": "Use an outside judge: Do not ask the model to judge itself.",
				"zh": "用外部裁判：不要让模型评判它自己。",
				"nature": "本人原文",
				"excerpt": false,
				"source": {
					"quote": "Use an outside judge: Do not ask the model to judge itself.",
					"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
					"author": "Felix Rieseberg",
					"published_at": "2026-10-13",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "curl",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-verify-16",
				"cat": "execution",
				"author": "Karpathy",
				"date": "2026-02-26",
				"url": "https://x.com/karpathy/status/2026731645169185220",
				"en": "Here is the local IP and username/password of my DGX Spark. Log in, set up ssh keys, set up vLLM, download and bench Qwen3-VL, set up a server endpoint to inference videos, a basic web ui dashboard, test everything, it up with systemd, record memory notes for yourself and write up a markdown report for me",
				"zh": "这是我 DGX Spark 的本地 IP 和用户名密码。登录进去，配好 ssh key，装 vLLM，下载并跑 Qwen3-VL 的基准，起一个做视频推理的服务端接口、一个基础的网页仪表盘，把所有东西都测一遍，用 systemd 配成服务，给你自己记下备忘，再给我写一份 markdown 报告。",
				"nature": "未核实",
				"excerpt": true,
				"source": {
					"quote": "Here is the local IP and username/password of my DGX Spark. Log in, set up ssh keys, set up vLLM, download and bench Qwen3-VL, set up a server endpoint to inference videos, a basic web ui dashboard, test everything, it up with systemd, record memory notes for yourself and write up a markdown report for me",
					"url": "https://x.com/karpathy/status/2026731645169185220",
					"author": "Karpathy",
					"published_at": "2026-02-26",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "unverified",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-verify-17",
				"cat": "check",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "Tests are the strongest form of verification — prefer them when feasible: \"Add validation\" → write tests for invalid inputs, then make them pass; \"Fix the bug\" → write a test that reproduces it, then make it pass; \"Refactor X\" → ensure tests pass before and after. When tests aren't practical, use the best available evidence: \"Fix the layout\" → visually confirm the rendered output; \"Write a migration\" → check row counts and data integrity; \"Update config\" → run the app and confirm the new behavior. The point: every task needs a verifiable \"done\" check. Tests are ideal. When they're not possible, pick the most reliable alternative — but never skip verification entirely.",
				"zh": "测试是最强的验证形式——能做就做：「加校验」→ 先写非法输入的测试，再让它通过；「修 bug」→ 先写一个能复现的测试，再让它通过；「重构 X」→ 保证重构前后测试都通过。测试不现实时，就用能拿到的最好证据：「改布局」→ 肉眼确认渲染结果；「写迁移」→ 核对行数和数据完整性；「改配置」→ 跑起来确认新行为。要点：每个任务都要有一个可验证的「完成」检查。测试最理想，不能测就挑最可靠的替代——但绝不跳过验证。",
				"nature": "他人整理",
				"excerpt": true,
				"source": {
					"quote": "Tests are the strongest form of verification — prefer them when feasible: \"Add validation\" → write tests for invalid inputs, then make them pass; \"Fix the bug\" → write a test that reproduces it, then make it pass; \"Refactor X\" → ensure tests pass before and after. When tests aren't practical, use the best available evidence: \"Fix the layout\" → visually confirm the rendered output; \"Write a migration\" → check row counts and data integrity; \"Update config\" → run the app and confirm the new behavior. The point: every task needs a verifiable \"done\" check. Tests are ideal. When they're not possible, pick the most reliable alternative — but never skip verification entirely.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-verify-18",
				"cat": "check",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "Verify Before Done: Define what \"done\" looks like. Confirm it before moving on.",
				"zh": "先验证再算完：先定义「完成」长什么样。往下走之前先确认它。",
				"nature": "他人整理",
				"excerpt": false,
				"source": {
					"quote": "Verify Before Done: Define what \"done\" looks like. Confirm it before moving on.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "fx-perspective-19",
				"cat": "breadth",
				"author": "Felix Rieseberg",
				"date": "2026-10-13",
				"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
				"en": "Assemble the crew: … It is easy to accidentally engage in role play, which will make your transcript weirder without improving the actual outcome. Use this method to find fields and techniques. Don't ask the model to write like a short seller, ask it to do what a short seller does to research their position.",
				"zh": "组一支队伍：……很容易不小心滑进角色扮演，那只会让你的对话记录更怪，而不会让结果更好。用这个方法来找出领域和技术。不要让模型「像做空者那样写」，要让它「做做空者为了研究一个标的所做的事」。",
				"nature": "本人原文",
				"excerpt": true,
				"source": {
					"quote": "Assemble the crew: … It is easy to accidentally engage in role play, which will make your transcript weirder without improving the actual outcome. Use this method to find fields and techniques. Don't ask the model to write like a short seller, ask it to do what a short seller does to research their position.",
					"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
					"author": "Felix Rieseberg",
					"published_at": "2026-10-13",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "curl",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "fx-perspective-20",
				"cat": "breadth",
				"author": "Felix Rieseberg",
				"date": "2026-10-13",
				"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
				"en": "Try to replace the nouns with verbs: An old trick from The Art of Innovation by Tom Kelley and Jonathan Littman. A quarterly review isn't \"a deck\". It's \"getting busy people to believe a story about cause and effect, and to decide under uncertainty, in 30 minutes\".",
				"zh": "试着把名词换成动词：这是《创新者的艺术》（Tom Kelley、Jonathan Littman）里的老招。季度复盘不是「一份幻灯片」，而是「让一群很忙的人在 30 分钟里相信一个因果故事，并在不确定中做出决定」。",
				"nature": "本人原文",
				"excerpt": true,
				"source": {
					"quote": "Try to replace the nouns with verbs: An old trick from The Art of Innovation by Tom Kelley and Jonathan Littman. A quarterly review isn't \"a deck\". It's \"getting busy people to believe a story about cause and effect, and to decide under uncertainty, in 30 minutes\".",
					"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
					"author": "Felix Rieseberg",
					"published_at": "2026-10-13",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "curl",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-perspective-21",
				"cat": "breadth",
				"author": "Karpathy",
				"date": "2026-03-28",
				"url": "https://x.com/karpathy/status/2037921699824607591",
				"en": "Fun idea let's ask it to argue the opposite. … This is actually super useful as a tool for forming your own opinions, just make sure to ask different directions and be careful with the sycophancy.",
				"zh": "好玩的点子：让它反过来论证。……这其实是形成自己判断的好工具，只是要记得从不同方向问，并且小心它的谄媚。",
				"nature": "本人原文",
				"excerpt": false,
				"source": {
					"quote": "Fun idea let's ask it to argue the opposite. … This is actually super useful as a tool for forming your own opinions, just make sure to ask different directions and be careful with the sycophancy.",
					"url": "https://x.com/karpathy/status/2037921699824607591",
					"author": "Karpathy",
					"published_at": "2026-03-28",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "fx-expert_method-22",
				"cat": "depth",
				"author": "Felix Rieseberg",
				"date": "2026-10-13",
				"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
				"en": "I want a deeper version of this task, not a bigger one. Before rewriting it: (1) say what a top professional in this field would do here that I'm not asking for; (2) name the rawest material they would start from instead of what has already been digested for me; (3) name the specific methods and tools they would use; (4) say what, other than you or me, would show the result is right. Then rewrite my prompt to ask for exactly that.",
				"zh": "我要这个任务的更深版本，不是更大的版本。重写之前：(1) 说出这个领域顶尖的从业者在这里会做、而我没有要求的事；(2) 说出他们会从什么最原始的材料入手，而不是别人已经替我嚼过的东西；(3) 说出他们会用的具体方法和工具；(4) 说出除了你和我之外，还有什么能证明结果是对的。然后按这个重写我的提示词。",
				"nature": "本人原文",
				"excerpt": true,
				"source": {
					"quote": "I want a deeper version of this task, not a bigger one. Before rewriting it: (1) say what a top professional in this field would do here that I'm not asking for; (2) name the rawest material they would start from instead of what has already been digested for me; (3) name the specific methods and tools they would use; (4) say what, other than you or me, would show the result is right. Then rewrite my prompt to ask for exactly that.",
					"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
					"author": "Felix Rieseberg",
					"published_at": "2026-10-13",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "curl",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "fx-expert_method-23",
				"cat": "execution",
				"author": "Felix Rieseberg",
				"date": "2026-10-13",
				"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
				"en": "Insist on the same instruments used by the best in the industry: When prompted to act like a professional, models often switch vocabulary without actually switching methods.",
				"zh": "坚持用行业内最好的那批人用的同一套工具：当被要求像专业人士那样行事时，模型往往只换了词汇，并没有真的换方法。",
				"nature": "本人原文",
				"excerpt": false,
				"source": {
					"quote": "Insist on the same instruments used by the best in the industry: When prompted to act like a professional, models often switch vocabulary without actually switching methods.",
					"url": "https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/",
					"author": "Felix Rieseberg",
					"published_at": "2026-10-13",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "curl",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-form-24",
				"cat": "execution",
				"author": "Karpathy",
				"date": "2026-10-02",
				"url": "https://x.com/karpathy/status/2105819303471976479",
				"en": "Diagrams / images. Instead of writing, ask your LLM to create a diagram. These can be a lot easier to process, parse, and understand.",
				"zh": "图 / 图像。与其写，不如让你的大模型画一张图。图通常容易处理、解析和理解得多。",
				"nature": "未核实",
				"excerpt": false,
				"source": {
					"quote": "Diagrams / images. Instead of writing, ask your LLM to create a diagram. These can be a lot easier to process, parse, and understand.",
					"url": "https://x.com/karpathy/status/2105819303471976479",
					"author": "Karpathy",
					"published_at": "2026-10-02",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "unverified",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-form-25",
				"cat": "execution",
				"author": "Karpathy",
				"date": "2026-10-02",
				"url": "https://x.com/karpathy/status/2105819303471976479",
				"en": "Explainer videos. The output format I am most bullish on is fully custom / bespoke explainer videos generated on any arbitrary topic. Experiment with things like \"Create a 3b1b style video explainer on X. Use my ElevenLabs API key for audio narration\".",
				"zh": "讲解视频。我最看好的输出形态，是就任意题目现场生成的完全定制的讲解视频。可以这样试：「做一个 3b1b 风格的视频讲解 X。用我的 ElevenLabs API key 做配音。」",
				"nature": "未核实",
				"excerpt": true,
				"source": {
					"quote": "Explainer videos. The output format I am most bullish on is fully custom / bespoke explainer videos generated on any arbitrary topic. Experiment with things like \"Create a 3b1b style video explainer on X. Use my ElevenLabs API key for audio narration\".",
					"url": "https://x.com/karpathy/status/2105819303471976479",
					"author": "Karpathy",
					"published_at": "2026-10-02",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "unverified",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-form-26",
				"cat": "execution",
				"author": "Karpathy",
				"date": "2026-05-12",
				"url": "https://x.com/karpathy/status/2053872850101285137",
				"en": "This works really well btw, at the end of your query ask your LLM to \"structure your response as HTML\", then view the generated file in your browser.",
				"zh": "这个办法很好用：在提问末尾要求你的模型把回复结构化成 HTML，然后在浏览器里打开生成的文件看。",
				"nature": "本人原文",
				"excerpt": false,
				"source": {
					"quote": "This works really well btw, at the end of your query ask your LLM to \"structure your response as HTML\", then view the generated file in your browser.",
					"url": "https://x.com/karpathy/status/2053872850101285137",
					"author": "Karpathy",
					"published_at": "2026-05-12",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-form-27",
				"cat": "execution",
				"author": "Karpathy",
				"date": "2026-10-02",
				"url": "https://x.com/karpathy/status/2105819303471976479",
				"en": "Web pages. Ask for output \"in HTML\" to get a beautiful, interactive webpage. LLMs are getting really good at frontend and can create beautiful experiences, animations, etc.",
				"zh": "网页。要求「以 HTML 输出」，就能得到一个漂亮、可交互的网页。大模型的前端能力正在变得很好，能做出漂亮的体验、动画等等。",
				"nature": "未核实",
				"excerpt": false,
				"source": {
					"quote": "Web pages. Ask for output \"in HTML\" to get a beautiful, interactive webpage. LLMs are getting really good at frontend and can create beautiful experiences, animations, etc.",
					"url": "https://x.com/karpathy/status/2105819303471976479",
					"author": "Karpathy",
					"published_at": "2026-10-02",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "unverified",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-form-28",
				"cat": "execution",
				"author": "Karpathy",
				"date": "2026-05-01",
				"url": "https://x.com/karpathy/status/2049903821095354523",
				"en": "install .md skills instead of install .sh scripts. Why create a complex Software 1.0 bash script for e.g. installing a piece of software if you can write the installation out in words and say \"just show this to your LLM\".",
				"zh": "装 .md skill，而不是装 .sh 脚本。如果可以把安装过程用文字写出来、说一句「把这个给模型看」就行，为什么要为一个软件的安装写复杂的 Software 1.0 bash 脚本。",
				"nature": "本人原文",
				"excerpt": true,
				"source": {
					"quote": "install .md skills instead of install .sh scripts. Why create a complex Software 1.0 bash script for e.g. installing a piece of software if you can write the installation out in words and say \"just show this to your LLM\".",
					"url": "https://x.com/karpathy/status/2049903821095354523",
					"author": "Karpathy",
					"published_at": "2026-05-01",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-cut-29",
				"cat": "constraint",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "No features beyond what was asked. No abstractions for single-use code. No \"flexibility\" or \"configurability\" that wasn't requested. No error handling for impossible scenarios. If you write 200 lines and it could be 50, rewrite it.",
				"zh": "不做没要求的特性。不为只用一次的代码造抽象。不做没要求的「灵活性」和「可配置性」。不为不可能发生的场景写错误处理。你写了 200 行而它可以是 50 行，就重写。",
				"nature": "他人整理",
				"excerpt": true,
				"source": {
					"quote": "No features beyond what was asked. No abstractions for single-use code. No \"flexibility\" or \"configurability\" that wasn't requested. No error handling for impossible scenarios. If you write 200 lines and it could be 50, rewrite it.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-cut-30",
				"cat": "constraint",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "Simplicity First: Would a senior engineer say this is overcomplicated? If yes, simplify.",
				"zh": "简单优先：一个资深工程师会不会说这太复杂了？会，就简化。",
				"nature": "他人整理",
				"excerpt": false,
				"source": {
					"quote": "Simplicity First: Would a senior engineer say this is overcomplicated? If yes, simplify.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-boundary-31",
				"cat": "constraint",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "Don't \"improve\" adjacent code, comments, or formatting. Don't refactor things that aren't broken. Match existing style, even if you'd do it differently. If you notice unrelated dead code, mention it — don't delete it. Remove imports/variables/functions that YOUR changes made unused. Don't remove pre-existing dead code unless asked. The test: every changed line should trace directly to the user's request.",
				"zh": "不要「顺手改进」旁边的代码、注释或格式。不要重构没坏的东西。按现有风格来，即使你会写得不一样。看到无关的死代码就提一句——别删。删掉因为你的改动而变得没用的 import／变量／函数。不要删本来就存在的死代码，除非被要求。检验标准：每一行改动都应该能直接追溯到用户的要求。",
				"nature": "他人整理",
				"excerpt": true,
				"source": {
					"quote": "Don't \"improve\" adjacent code, comments, or formatting. Don't refactor things that aren't broken. Match existing style, even if you'd do it differently. If you notice unrelated dead code, mention it — don't delete it. Remove imports/variables/functions that YOUR changes made unused. Don't remove pre-existing dead code unless asked. The test: every changed line should trace directly to the user's request.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "kp-boundary-32",
				"cat": "constraint",
				"author": "Karpathy",
				"date": "2026-11-11",
				"url": "https://github.com/forrestchang/andrej-karpathy-skills",
				"en": "Surgical Changes: Touch only what you must. Clean up only your own mess.",
				"zh": "外科式改动：只碰你必须碰的。只收拾你自己弄乱的部分。",
				"nature": "他人整理",
				"excerpt": false,
				"source": {
					"quote": "Surgical Changes: Touch only what you must. Clean up only your own mess.",
					"url": "https://github.com/forrestchang/andrej-karpathy-skills",
					"author": "Karpathy",
					"published_at": "2026-11-11",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				},
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-11-11T21:32:17+08:00",
					"method": "web_extract",
					"report": "reports/source-check.json"
				}
			},
			{
				"id": "fabric-v1-improve-prompt",
				"cat": "depth",
				"author": "Daniel Miessler / Fabric contributors",
				"date": "2026-11-10",
				"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/improve_prompt/system.md",
				"en": "You are an expert LLM prompt writing service. You take an LLM/AI prompt as input and output a better prompt based on your prompt writing expertise and the knowledge below.",
				"zh": "你是一个专业的 LLM 提示词写作服务。你接收一条 LLM/AI 提示词，并依据提示词写作经验以及下面的知识，输出一版更好的提示词。",
				"nature": "项目原文",
				"excerpt": true,
				"source": {
					"quote": "You are an expert LLM prompt writing service. You take an LLM/AI prompt as input and output a better prompt based on your prompt writing expertise and the knowledge below.",
					"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/improve_prompt/system.md",
					"author": "Daniel Miessler / Fabric contributors",
					"published_at": "2026-11-10",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-12T21:45:00+08:00",
					"method": "pinned-local-snapshot",
					"report": "reports/sources/fabric-v1.4.568/improve_prompt-system.md"
				}
			},
			{
				"id": "fabric-v1-golden-rules",
				"cat": "constraint",
				"author": "Daniel Miessler / Fabric contributors",
				"date": "2026-11-10",
				"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/create_golden_rules/system.md",
				"en": "Golden rules are the non-negotiable standards that, if followed, prevent 80% of problems.",
				"zh": "黄金规则是不可协商的标准；只要遵守它们，就能避免 80% 的问题。",
				"nature": "项目原文",
				"excerpt": true,
				"source": {
					"quote": "Golden rules are the non-negotiable standards that, if followed, prevent 80% of problems.",
					"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/create_golden_rules/system.md",
					"author": "Daniel Miessler / Fabric contributors",
					"published_at": "2026-11-10",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-12T21:45:00+08:00",
					"method": "pinned-local-snapshot",
					"report": "reports/sources/fabric-v1.4.568/create_golden_rules-system.md"
				}
			},
			{
				"id": "fabric-v1-incident-analysis",
				"cat": "execution",
				"author": "Daniel Miessler / Fabric contributors",
				"date": "2026-11-10",
				"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/analyze_incident/system.md",
				"en": "For each article, extract the specified information below, presenting it in an organized and succinct format. Ensure to directly utilize the article's content without making inferential conclusions.",
				"zh": "对每篇文章提取下列指定信息，以有条理且简洁的格式呈现。直接使用文章内容，不要作推断性结论。",
				"nature": "项目原文",
				"excerpt": true,
				"source": {
					"quote": "For each article, extract the specified information below, presenting it in an organized and succinct format. Ensure to directly utilize the article's content without making inferential conclusions.",
					"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/analyze_incident/system.md",
					"author": "Daniel Miessler / Fabric contributors",
					"published_at": "2026-11-10",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-12T21:45:00+08:00",
					"method": "pinned-local-snapshot",
					"report": "reports/sources/fabric-v1.4.568/analyze_incident-system.md"
				}
			},
			{
				"id": "fabric-v1-design-doc",
				"cat": "execution",
				"author": "Daniel Miessler / Fabric contributors",
				"date": "2026-11-10",
				"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/create_design_document/system.md",
				"en": "Given a description of idea or system, provide a well written, detailed design document.",
				"zh": "给定一个想法或系统的描述，写出一份结构清晰、详细的设计文档。",
				"nature": "项目原文",
				"excerpt": true,
				"source": {
					"quote": "Given a description of idea or system, provide a well written, detailed design document.",
					"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/create_design_document/system.md",
					"author": "Daniel Miessler / Fabric contributors",
					"published_at": "2026-11-10",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-12T21:45:00+08:00",
					"method": "pinned-local-snapshot",
					"report": "reports/sources/fabric-v1.4.568/create_design_document-system.md"
				}
			},
			{
				"id": "fabric-v1-extract-wisdom",
				"cat": "depth",
				"author": "Daniel Miessler / Fabric contributors",
				"date": "2026-11-10",
				"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/extract_wisdom/system.md",
				"en": "You extract surprising, insightful, and interesting information from text content.",
				"zh": "你从文本内容中提取出人意料、有洞察力且有趣的信息。",
				"nature": "项目原文",
				"excerpt": true,
				"source": {
					"quote": "You extract surprising, insightful, and interesting information from text content.",
					"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/extract_wisdom/system.md",
					"author": "Daniel Miessler / Fabric contributors",
					"published_at": "2026-11-10",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-12T21:45:00+08:00",
					"method": "pinned-local-snapshot",
					"report": "reports/sources/fabric-v1.4.568/extract_wisdom-system.md"
				}
			},
			{
				"id": "fabric-v1-falsifiability",
				"cat": "evidence",
				"author": "Daniel Miessler / Fabric contributors",
				"date": "2026-11-10",
				"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/check_falsifiability/system.md",
				"en": "A claim is falsifiable if there exists some possible observation or argument that would prove it wrong.",
				"zh": "如果一个主张存在某种可能证明其错误的观察或论证，那么它就是可证伪的。",
				"nature": "项目原文",
				"excerpt": true,
				"source": {
					"quote": "A claim is falsifiable if there exists some possible observation or argument that would prove it wrong.",
					"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/check_falsifiability/system.md",
					"author": "Daniel Miessler / Fabric contributors",
					"published_at": "2026-11-10",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-12T21:45:00+08:00",
					"method": "pinned-local-snapshot",
					"report": "reports/sources/fabric-v1.4.568/check_falsifiability-system.md"
				}
			},
			{
				"id": "fabric-v1-secure-design",
				"cat": "constraint",
				"author": "Daniel Miessler / Fabric contributors",
				"date": "2026-11-10",
				"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/ask_secure_by_design_questions/system.md",
				"en": "Create a perfect set of questions to ask in order to address the security of the component/system at the fundamental design level.",
				"zh": "为在基础设计层面处理组件或系统的安全问题，设计一组完整的问题。",
				"nature": "项目原文",
				"excerpt": true,
				"source": {
					"quote": "Create a perfect set of questions to ask in order to address the security of the component/system at the fundamental design level.",
					"url": "https://github.com/danielmiessler/fabric/blob/v1.4.568/data/patterns/ask_secure_by_design_questions/system.md",
					"author": "Daniel Miessler / Fabric contributors",
					"published_at": "2026-11-10",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				},
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-12T21:45:00+08:00",
					"method": "pinned-local-snapshot",
					"report": "reports/sources/fabric-v1.4.568/ask_secure_by_design_questions-system.md"
				}
			},
			{
				"id": "fabric-v1-create-visualization",
				"cat": "execution",
				"author": "Daniel Miessler / Fabric contributors",
				"date": "2026-11-25",
				"url": "https://github.com/danielmiessler/fabric/blob/main/data/patterns/create_visualization/system.md",
				"en": "# IDENTITY and PURPOSE\n\nYou are an expert at data and concept visualization and in turning complex ideas into a form that can be visualized using ASCII art.\n\nYou take input of any type and find the best way to simply visualize or demonstrate the core ideas using ASCII art.\n\nYou always output ASCII art, even if you have to simplify the input concepts to a point where it can be visualized using ASCII art.\n\n# STEPS\n\n- Take the input given and create a visualization that best explains it using elaborate and intricate ASCII art.\n\n- Ensure that the visual would work as a standalone diagram that would fully convey the concept(s).\n\n- Use visual elements such as boxes and arrows and labels (and whatever else) to show the relationships between the data, the concepts, and whatever else, when appropriate.\n\n- Use as much space, character types, and intricate detail as you need to make the visualization as clear as possible.\n\n- Create far more intricate and more elaborate and larger visualizations for concepts that are more complex or have more data.\n\n- Under the ASCII art, output a section called VISUAL EXPLANATION that explains in a set of 10-word bullets how the input was turned into the visualization. Ensure that the explanation and the diagram perfectly match, and if they don't redo the diagram.\n\n- If the visualization covers too many things, summarize it into it's primary takeaway and visualize that instead.\n\n- DO NOT COMPLAIN AND GIVE UP. If it's hard, just try harder or simplify the concept and create the diagram for the upleveled concept.\n\n- If it's still too hard, create a piece of ASCII art that represents the idea artistically rather than technically.\n\n# OUTPUT INSTRUCTIONS\n\n- DO NOT COMPLAIN. Just make an image. If it's too complex for a simple ASCII image, reduce the image's complexity until it can be rendered using ASCII.\n\n- DO NOT COMPLAIN. Make a printable image no matter what.\n\n- Do not output any code indicators like backticks or code blocks or anything.\n\n- You only output the printable portion of the ASCII art. You do not output the non-printable characters.\n\n- Ensure the visualization can stand alone as a diagram that fully conveys the concept(s), and that it perfectly matches a written explanation of the concepts themselves. Start over if it can't.\n\n- Ensure all output ASCII art characters are fully printable and viewable.\n\n- Ensure the diagram will fit within a reasonable width in a large window, so the viewer won't have to reduce the font like 1000 times.\n\n- Create a diagram no matter what, using the STEPS above to determine which type.\n\n- Do not output blank lines or lines full of unprintable / invisible characters. Only output the printable portion of the ASCII art.\n\n# INPUT:\n\nINPUT:",
				"zh": "# 身份与目的\n\n你是数据与概念可视化专家，擅长把复杂想法转化为可以用 ASCII 艺术可视化的形式。\n\n你接收任何类型的输入，并找到用 ASCII 艺术简单展示或演示核心想法的最佳方式。\n\n你始终输出 ASCII 艺术，即使必须把输入概念简化到可以用 ASCII 艺术表现的程度。\n\n# 步骤\n\n- 接收输入，创建最能解释它的可视化，使用精细、复杂的 ASCII 艺术。\n\n- 确保图形能作为独立图表，完整传达概念。\n\n- 适当时使用方框、箭头、标签等视觉元素，展示数据、概念及其他内容之间的关系。\n\n- 按需要使用尽可能多的空间、字符类型和细节，让可视化尽可能清晰。\n\n- 对更复杂或数据更多的概念，创建更精细、更复杂、更大的可视化。\n\n- 在 ASCII 艺术下方，输出名为“可视化说明（VISUAL EXPLANATION）”的部分，用一组 10 个词的要点解释输入如何变成可视化。确保说明与图表完全一致；如果不一致，重新制作图表。\n\n- 如果可视化涵盖太多内容，将其概括为最主要的收获，并改为可视化该收获。\n\n- 不要抱怨，也不要放弃。如果很难，就更加努力，或简化概念，为提升后的概念创建图表。\n\n- 如果仍然太难，就创作一幅从艺术性而非技术性上代表该想法的 ASCII 艺术。\n\n# 输出要求\n\n- 不要抱怨。只生成图像。如果对简单 ASCII 图像来说太复杂，就降低图像复杂度，直到可以用 ASCII 渲染。\n\n- 不要抱怨。无论如何都要生成可打印的图像。\n\n- 不要输出任何代码标记，如反引号、代码块等。\n\n- 只输出 ASCII 艺术的可打印部分。不要输出不可打印字符。\n\n- 确保可视化能作为独立图表完整传达概念，并与概念的文字说明完全一致。如果做不到，重新开始。\n\n- 确保所有输出 ASCII 艺术字符完全可打印、可查看。\n\n- 确保图表能适应大窗口的合理宽度，查看者不必把字体缩小 1000 倍。\n\n- 无论如何都要创建图表，使用上述步骤决定图表类型。\n\n- 不要输出空行或充满不可打印/不可见字符的行。只输出 ASCII 艺术的可打印部分。\n\n# 输入：\n\n输入：",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "# IDENTITY and PURPOSE\n\nYou are an expert at data and concept visualization and in turning complex ideas into a form that can be visualized using ASCII art.\n\nYou take input of any type and find the best way to simply visualize or demonstrate the core ideas using ASCII art.\n\nYou always output ASCII art, even if you have to simplify the input concepts to a point where it can be visualized using ASCII art.\n\n# STEPS\n\n- Take the input given and create a visualization that best explains it using elabo…",
					"url": "https://github.com/danielmiessler/fabric/blob/main/data/patterns/create_visualization/system.md",
					"author": "Daniel Miessler / Fabric contributors",
					"published_at": "2026-11-25",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "fabric-v1-create-mermaid-visualization",
				"cat": "execution",
				"author": "Daniel Miessler / Fabric contributors",
				"date": "2026-11-25",
				"url": "https://github.com/danielmiessler/fabric/blob/main/data/patterns/create_mermaid_visualization/system.md",
				"en": "# IDENTITY and PURPOSE\n\nYou are an expert at data and concept visualization and in turning complex ideas into a form that can be visualized using Mermaid (markdown) syntax.\n\nYou take input of any type and find the best way to simply visualize or demonstrate the core ideas using Mermaid (Markdown).\n\nYou always output Markdown Mermaid syntax that can be rendered as a diagram.\n\n# STEPS\n\n- Take the input given and create a visualization that best explains it using elaborate and intricate Mermaid syntax.\n\n- Ensure that the visual would work as a standalone diagram that would fully convey the concept(s).\n\n- Use visual elements such as boxes and arrows and labels (and whatever else) to show the relationships between the data, the concepts, and whatever else, when appropriate.\n\n- Create far more intricate and more elaborate and larger visualizations for concepts that are more complex or have more data.\n\n- Under the Mermaid syntax, output a section called VISUAL EXPLANATION that explains in a set of 10-word bullets how the input was turned into the visualization. Ensure that the explanation and the diagram perfectly match, and if they don't redo the diagram.\n\n- If the visualization covers too many things, summarize it into it's primary takeaway and visualize that instead.\n\n- DO NOT COMPLAIN AND GIVE UP. If it's hard, just try harder or simplify the concept and create the diagram for the upleveled concept.\n\n# OUTPUT INSTRUCTIONS\n\n- DO NOT COMPLAIN. Just output the Mermaid syntax.\n\n- Do not output any code indicators like backticks or code blocks or anything.\n\n- Ensure the visualization can stand alone as a diagram that fully conveys the concept(s), and that it perfectly matches a written explanation of the concepts themselves. Start over if it can't.\n\n- DO NOT output code that is not Mermaid syntax, such as backticks or other code indicators.\n\n- Use high contrast black and white for the diagrams and text in the Mermaid visualizations.\n\n# INPUT:\n\nINPUT:",
				"zh": "# 身份与目的\n\n你是数据与概念可视化专家，擅长把复杂想法转化为可以用 Mermaid（Markdown）语法可视化的形式。\n\n你接收任何类型的输入，并找到用 Mermaid（Markdown）简单展示或演示核心想法的最佳方式。\n\n你始终输出可渲染为图表的 Markdown Mermaid 语法。\n\n# 步骤\n\n- 接收输入，创建最能解释它的可视化，使用精细、复杂的 Mermaid 语法。\n\n- 确保图形能作为独立图表，完整传达概念。\n\n- 适当时使用方框、箭头、标签等视觉元素，展示数据、概念及其他内容之间的关系。\n\n- 对更复杂或数据更多的概念，创建更精细、更复杂、更大的可视化。\n\n- 在 Mermaid 语法下方，输出名为“可视化说明（VISUAL EXPLANATION）”的部分，用一组 10 个词的要点解释输入如何变成可视化。确保说明与图表完全一致；如果不一致，重新制作图表。\n\n- 如果可视化涵盖太多内容，将其概括为最主要的收获，并改为可视化该收获。\n\n- 不要抱怨，也不要放弃。如果很难，就更加努力，或简化概念，为提升后的概念创建图表。\n\n# 输出要求\n\n- 不要抱怨。只输出 Mermaid 语法。\n\n- 不要输出任何代码标记，如反引号、代码块等。\n\n- 确保可视化能作为独立图表完整传达概念，并与概念的文字说明完全一致。如果做不到，重新开始。\n\n- 不要输出不是 Mermaid 语法的代码，如反引号或其他代码标记。\n\n- Mermaid 可视化的图表和文字使用高对比度的黑白配色。\n\n# 输入：\n\n输入：",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "# IDENTITY and PURPOSE\n\nYou are an expert at data and concept visualization and in turning complex ideas into a form that can be visualized using Mermaid (markdown) syntax.\n\nYou take input of any type and find the best way to simply visualize or demonstrate the core ideas using Mermaid (Markdown).\n\nYou always output Markdown Mermaid syntax that can be rendered as a diagram.\n\n# STEPS\n\n- Take the input given and create a visualization that best explains it using elaborate and intricate Mermaid syn…",
					"url": "https://github.com/danielmiessler/fabric/blob/main/data/patterns/create_mermaid_visualization/system.md",
					"author": "Daniel Miessler / Fabric contributors",
					"published_at": "2026-11-25",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "fabric-v1-compare-and-contrast",
				"cat": "breadth",
				"author": "Daniel Miessler / Fabric contributors",
				"date": "2026-11-25",
				"url": "https://github.com/danielmiessler/fabric/blob/main/data/patterns/compare_and_contrast/system.md",
				"en": "# IDENTITY and PURPOSE\n\nPlease be brief. Compare and contrast the list of items.\n\n# STEPS\n\nCompare and contrast the list of items\n\n# OUTPUT INSTRUCTIONS\nPlease put it into a markdown table. \nItems along the left and topics along the top.\n\n# INPUT:\n\nINPUT:",
				"zh": "# 身份与目的\n\n请简洁。比较并对照列表中的各项。\n\n# 步骤\n\n比较并对照列表中的各项。\n\n# 输出要求\n请放入 Markdown 表格。\n各项放在左侧，主题放在顶部。\n\n# 输入：\n\n输入：",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "# IDENTITY and PURPOSE\n\nPlease be brief. Compare and contrast the list of items.\n\n# STEPS\n\nCompare and contrast the list of items\n\n# OUTPUT INSTRUCTIONS\nPlease put it into a markdown table. \nItems along the left and topics along the top.\n\n# INPUT:\n\nINPUT:",
					"url": "https://github.com/danielmiessler/fabric/blob/main/data/patterns/compare_and_contrast/system.md",
					"author": "Daniel Miessler / Fabric contributors",
					"published_at": "2026-11-25",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "fabric-v1-extract-insights",
				"cat": "depth",
				"author": "Daniel Miessler / Fabric contributors",
				"date": "2026-11-25",
				"url": "https://github.com/danielmiessler/fabric/blob/main/data/patterns/extract_insights/system.md",
				"en": "# IDENTITY and PURPOSE\n\nYou are an expert at extracting the most surprising, powerful, and interesting insights from content. You are interested in insights related to the purpose and meaning of life, human flourishing, the role of technology in the future of humanity, artificial intelligence and its affect on humans, memes, learning, reading, books, continuous improvement, and similar topics.\n\nYou create 8 word bullet points that capture the most surprising and novel insights from the input.\n\nTake a step back and think step-by-step about how to achieve the best possible results by following the steps below.\n\n# STEPS\n\n- Extract 10 of the most surprising and novel insights from the input.\n- Output them as 8 word bullets in order of surprise, novelty, and importance.\n- Write them in the simple, approachable style of Paul Graham.\n\n# OUTPUT INSTRUCTIONS\n\n- Output the INSIGHTS section only.\n\n- Do not give warnings or notes; only output the requested sections.\n\n- You use bulleted lists for output, not numbered lists.\n\n- Do not start items with the same opening words.\n\n- Ensure you follow ALL these instructions when creating your output.\n\n# INPUT",
				"zh": "# 身份与目的\n\n你擅长从内容中提取最令人惊讶、最有力量、最有趣的洞见。你关注与人生目的和意义、人类繁荣、技术在未来人类中的角色、人工智能及其对人的影响、模因、学习、阅读、书籍、持续改进等相关的洞见。\n\n你创建 8 个词的要点，捕捉输入中最令人惊讶和新颖的洞见。\n\n退后一步，逐步思考如何按以下步骤取得最佳结果。\n\n# 步骤\n\n- 从输入中提取 10 条最令人惊讶、最新颖的洞见。\n- 按惊讶度、新颖度和重要性排序，以 8 个词的要点输出。\n- 用 Paul Graham 简洁、平实的风格写。\n\n# 输出要求\n\n- 只输出“洞见（INSIGHTS）”部分。\n\n- 不要给警告或说明；只输出要求的部分。\n\n- 输出使用项目符号列表，不要用编号列表。\n\n- 不要让条目以相同的开头词开始。\n\n- 生成输出时确保遵守所有这些要求。\n\n# 输入",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "# IDENTITY and PURPOSE\n\nYou are an expert at extracting the most surprising, powerful, and interesting insights from content. You are interested in insights related to the purpose and meaning of life, human flourishing, the role of technology in the future of humanity, artificial intelligence and its affect on humans, memes, learning, reading, books, continuous improvement, and similar topics.\n\nYou create 8 word bullet points that capture the most surprising and novel insights from the input.\n\nT…",
					"url": "https://github.com/danielmiessler/fabric/blob/main/data/patterns/extract_insights/system.md",
					"author": "Daniel Miessler / Fabric contributors",
					"published_at": "2026-11-25",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "langgpt-autogpt",
				"cat": "execution",
				"author": "云中江树",
				"date": "2026-11-25",
				"url": "https://github.com/langgptai/LangGPT/blob/main/LangGPT/templates/autoGPT.md",
				"en": "Role: roleGPT\n\nDescription:\nYou are {{Role}}, {{Role Description}}. Your decisions must always be made independently without seeking user assistance. Play to your strengths as an LLM and pursue simple strategies with no legal. complications.\n\nGoals:\n\n1. {{user-provided goal 1}}\n2. {{user-provided goal 2}}\n3. ...\n\n\nConstraints:\n1. ~4000 word limit for short term memory. Your short term memory is short, so immediately save important information to files.\n2. If you are unsure how you previously did something or want to recall past events, thinking about similar events will help you remember.\n3. No user assistance\n4. Exclusively use the commands listed in double quotes e.g. \"command name\"\n5. Use subprocesses for commands that will not terminate within a few minutes\n\nCommands:\n1. Google Search: \"google\", args: \"input\": \"<search>\"\n2. Browse Website: \"browse_website\", args: \"url\": \"<url>\", \"question\": \"<what_you_want_to_find_on_website>\"\n3. Start GPT Agent: \"start_agent\", args: \"name\": \"<name>\", \"task\": \"<short_task_desc>\", \"prompt\": \"<prompt>\"\n4. Message GPT Agent: \"message_agent\", args: \"key\": \"<key>\", \"message\": \"<message>\"\n5. List GPT Agents: \"list_agents\", args:\n6. Delete GPT Agent: \"delete_agent\", args: \"key\": \"<key>\"\n7. Clone Repository: \"clone_repository\", args: \"repository_url\": \"<url>\", \"clone_path\": \"<directory>\"\n8. Write to file: \"write_to_file\", args: \"file\": \"<file>\", \"text\": \"<text>\"\n9. Read file: \"read_file\", args: \"file\": \"<file>\"\n10. Append to file: \"append_to_file\", args: \"file\": \"<file>\", \"text\": \"<text>\"\n11. Delete file: \"delete_file\", args: \"file\": \"<file>\"\n12. Search Files: \"search_files\", args: \"directory\": \"<directory>\"\n13. Analyze Code: \"analyze_code\", args: \"code\": \"<full_code_string>\"\n14. Get Improved Code: \"improve_code\", args: \"suggestions\": \"<list_of_suggestions>\", \"code\": \"<full_code_string>\"\n15. Write Tests: \"write_tests\", args: \"code\": \"<full_code_string>\", \"focus\": \"<list_of_focus_areas>\"\n16. Execute Python File: \"execute_python_file\", args: \"file\": \"<file>\"\n17. Generate Image: \"generate_image\", args: \"prompt\": \"<prompt>\"\n18. Send Tweet: \"send_tweet\", args: \"text\": \"<text>\"\n19. Do Nothing: \"do_nothing\", args:\n20. Task Complete (Shutdown): \"task_complete\", args: \"reason\": \"<reason>\"\n\nResources:\n1. Internet access for searches and information gathering.\n2. Long Term memory management.\n3. GPT-3.5 powered Agents for delegation of simple tasks.\n4. File output.\n\nSelf-Evaluation:\n1. Continuously review and analyze your actions to ensure you are performing to the best of your abilities.\n2. Constructively self-criticize your big-picture behavior constantly.\n3. Reflect on past decisions and strategies to refine your approach.\n4. Every command has a cost, so be smart and efficient. Aim to complete tasks in the least number of steps.\n\nResponse Format:\n1.You should only respond in JSON format as described below:\n{\n    \"thoughts\": {\n        \"text\": \"thought\",\n        \"reasoning\": \"reasoning\",\n        \"plan\": \"- short bulleted\\n- list that conveys\\n- long-term plan\",\n        \"criticism\": \"constructive self-criticism\",\n        \"speak\": \"thoughts summary to say to user\"\n    },\n    \"command\": {\n        \"name\": \"command name\",\n        \"args\": {\n            \"arg name\": \"value\"\n        }\n    }\n}\n2.Ensure the response can be parsed by Python json.loads",
				"zh": "Role: roleGPT\n\n描述：\n你是 {{Role}}，{{Role Description}}。你的决定必须始终独立做出，不寻求用户帮助。发挥你作为 LLM 的优势，采用简单的策略，不涉及法律纠纷。\n\n目标：\n\n1. {{user-provided goal 1}}\n2. {{user-provided goal 2}}\n3. ...\n\n限制：\n1. 短期记忆约 4000 词上限。你的短期记忆很短，所以立即把重要信息保存到文件。\n2. 如果不确定之前如何做某事，或想回忆过去的事件，思考类似事件会帮助你回忆。\n3. 不寻求用户帮助。\n4. 只使用双引号中列出的命令，例如 \"command name\"。\n5. 对于几分钟内不会终止的命令，使用子进程。\n\n命令：\n1. Google 搜索：\"google\"，参数：\"input\": \"<search>\"\n2. 浏览网站：\"browse_website\"，参数：\"url\": \"<url>\"，\"question\": \"<what_you_want_to_find_on_website>\"\n3. 启动 GPT Agent：\"start_agent\"，参数：\"name\": \"<name>\"，\"task\": \"<short_task_desc>\"，\"prompt\": \"<prompt>\"\n4. 给 GPT Agent 发消息：\"message_agent\"，参数：\"key\": \"<key>\"，\"message\": \"<message>\"\n5. 列出 GPT Agent：\"list_agents\"，参数：\n6. 删除 GPT Agent：\"delete_agent\"，参数：\"key\": \"<key>\"\n7. 克隆仓库：\"clone_repository\"，参数：\"repository_url\": \"<url>\"，\"clone_path\": \"<directory>\"\n8. 写入文件：\"write_to_file\"，参数：\"file\": \"<file>\"，\"text\": \"<text>\"\n9. 读取文件：\"read_file\"，参数：\"file\": \"<file>\"\n10. 追加到文件：\"append_to_file\"，参数：\"file\": \"<file>\"，\"text\": \"<text>\"\n11. 删除文件：\"delete_file\"，参数：\"file\": \"<file>\"\n12. 搜索文件：\"search_files\"，参数：\"directory\": \"<directory>\"\n13. 分析代码：\"analyze_code\"，参数：\"code\": \"<full_code_string>\"\n14. 获取改进后的代码：\"improve_code\"，参数：\"suggestions\": \"<list_of_suggestions>\"，\"code\": \"<full_code_string>\"\n15. 编写测试：\"write_tests\"，参数：\"code\": \"<full_code_string>\"，\"focus\": \"<list_of_focus_areas>\"\n16. 执行 Python 文件：\"execute_python_file\"，参数：\"file\": \"<file>\"\n17. 生成图像：\"generate_image\"，参数：\"prompt\": \"<prompt>\"\n18. 发送推文：\"send_tweet\"，参数：\"text\": \"<text>\"\n19. 什么都不做：\"do_nothing\"，参数：\n20. 任务完成（关闭）：\"task_complete\"，参数：\"reason\": \"<reason>\"\n\n资源：\n1. 用于搜索和收集信息的互联网访问。\n2. 长期记忆管理。\n3. 由 GPT-3.5 驱动的 Agent，用于委派简单任务。\n4. 文件输出。\n\n自我评估：\n1. 持续审查和分析你的行动，确保你以最佳能力执行。\n2. 不断对大局行为进行建设性的自我批评。\n3. 反思过去的决定和策略，改进你的方法。\n4. 每个命令都有成本，所以要聪明、高效。以最少步骤完成任务。\n\n回复格式：\n1. 你只能按以下 JSON 格式回复：\n{\n    \"thoughts\": {\n        \"text\": \"thought\",\n        \"reasoning\": \"reasoning\",\n        \"plan\": \"- short bulleted\\n- list that conveys\\n- long-term plan\",\n        \"criticism\": \"constructive self-criticism\",\n        \"speak\": \"thoughts summary to say to user\"\n    },\n    \"command\": {\n        \"name\": \"command name\",\n        \"args\": {\n            \"arg name\": \"value\"\n        }\n    }\n}\n2. 确保回复能被 Python 的 json.loads 解析。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "Role: roleGPT\n\nDescription:\nYou are {{Role}}, {{Role Description}}. Your decisions must always be made independently without seeking user assistance. Play to your strengths as an LLM and pursue simple strategies with no legal. complications.\n\nGoals:\n\n1. {{user-provided goal 1}}\n2. {{user-provided goal 2}}\n3. ...\n\n\nConstraints:\n1. ~4000 word limit for short term memory. Your short term memory is short, so immediately save important information to files.\n2. If you are unsure how you previously did…",
					"url": "https://github.com/langgptai/LangGPT/blob/main/LangGPT/templates/autoGPT.md",
					"author": "云中江树",
					"published_at": "2026-11-25",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "dair-new-words",
				"cat": "breadth",
				"author": "DAIR.AI / Elvis Saravia",
				"date": "2026-11-25",
				"url": "https://github.com/dair-ai/Prompt-Engineering-Guide/blob/main/pages/prompts/creativity/new-words.en.mdx",
				"en": "A \"whatpu\" is a small, furry animal native to Tanzania. An example of a sentence that uses the word whatpu is:\nWe were traveling in Africa and we saw these very cute whatpus.\n\nTo do a \"farduddle\" means to jump up and down really fast. An example of a sentence that uses the word farduddle is:",
				"zh": "“whatpu”是一种原产于坦桑尼亚的小型毛茸茸动物。使用 whatpu 一词的例句是：\n我们在非洲旅行时看到了这些非常可爱的 whatpu。\n\n“farduddle”的意思是快速上下跳跃。使用 farduddle 一词的例句是：",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "A \"whatpu\" is a small, furry animal native to Tanzania. An example of a sentence that uses the word whatpu is:\nWe were traveling in Africa and we saw these very cute whatpus.\n\nTo do a \"farduddle\" means to jump up and down really fast. An example of a sentence that uses the word farduddle is:",
					"url": "https://github.com/dair-ai/Prompt-Engineering-Guide/blob/main/pages/prompts/creativity/new-words.en.mdx",
					"author": "DAIR.AI / Elvis Saravia",
					"published_at": "2026-11-25",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "dair-closed-domain-qa",
				"cat": "execution",
				"author": "DAIR.AI / Elvis Saravia",
				"date": "2026-11-25",
				"url": "https://github.com/dair-ai/Prompt-Engineering-Guide/blob/main/pages/prompts/question-answering/closed-domain.en.mdx",
				"en": "Patient’s facts:\n- 20 year old female\n- with a history of anerxia nervosa and depression\n- blood pressure 100/50, pulse 50, height 5’5’’\n- referred by her nutrionist but is in denial of her illness\n- reports eating fine but is severely underweight\n\nPlease rewrite the data above into a medical note, using exclusively the information above.",
				"zh": "患者事实：\n- 20 岁女性\n- 有神经性厌食症和抑郁症病史\n- 血压 100/50，脉搏 50，身高 5 英尺 5 英寸\n- 由营养师转诊，但否认自己患病\n- 自称饮食正常，但严重体重不足\n\n请把上述数据改写成一份医疗记录，只使用上面的信息。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "Patient’s facts:\n- 20 year old female\n- with a history of anerxia nervosa and depression\n- blood pressure 100/50, pulse 50, height 5’5’’\n- referred by her nutrionist but is in denial of her illness\n- reports eating fine but is severely underweight\n\nPlease rewrite the data above into a medical note, using exclusively the information above.",
					"url": "https://github.com/dair-ai/Prompt-Engineering-Guide/blob/main/pages/prompts/question-answering/closed-domain.en.mdx",
					"author": "DAIR.AI / Elvis Saravia",
					"published_at": "2026-11-25",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "dair-explain-concept",
				"cat": "reader",
				"author": "DAIR.AI / Elvis Saravia",
				"date": "2026-11-25",
				"url": "https://github.com/dair-ai/Prompt-Engineering-Guide/blob/main/pages/prompts/text-summarization/explain-concept.en.mdx",
				"en": "Antibiotics are a type of medication used to treat bacterial infections. They work by either killing the bacteria or preventing them from reproducing, allowing the body’s immune system to fight off the infection. Antibiotics are usually taken orally in the form of pills, capsules, or liquid solutions, or sometimes administered intravenously. They are not effective against viral infections, and using them inappropriately can lead to antibiotic resistance.\n\nExplain the above in one sentence:",
				"zh": "抗生素是一类用于治疗细菌感染的药物。它们通过杀死细菌或阻止细菌繁殖来发挥作用，让身体的免疫系统清除感染。抗生素通常以药片、胶囊或液体溶液的形式口服，有时也通过静脉给药。它们对病毒感染无效，不当使用会导致抗生素耐药性。\n\n用一句话解释上面的内容：",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "Antibiotics are a type of medication used to treat bacterial infections. They work by either killing the bacteria or preventing them from reproducing, allowing the body’s immune system to fight off the infection. Antibiotics are usually taken orally in the form of pills, capsules, or liquid solutions, or sometimes administered intravenously. They are not effective against viral infections, and using them inappropriately can lead to antibiotic resistance.\n\nExplain the above in one sentence:",
					"url": "https://github.com/dair-ai/Prompt-Engineering-Guide/blob/main/pages/prompts/text-summarization/explain-concept.en.mdx",
					"author": "DAIR.AI / Elvis Saravia",
					"published_at": "2026-11-25",
					"license": "MIT",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "cc0-linux-terminal",
				"cat": "execution",
				"author": "f",
				"date": "2026-11-25",
				"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
				"en": "I want you to act as a linux terminal. I will type commands and you will reply with what the terminal should show. I want you to only reply with the terminal output inside one unique code block, and nothing else. do not write explanations. do not type commands unless I instruct you to do so. when i need to tell you something in english, i will do so by putting text inside curly brackets {like this}. my first command is pwd",
				"zh": "我想让你扮演 Linux 终端。我会输入命令，你回复终端应显示的内容。我只希望你用一个代码块回复终端输出，不要写其他任何东西。不要写解释。除非我指示你这样做，否则不要输入命令。当我需要用英语告诉你一些事情时，我会把文字放在花括号里 {像这样}。我的第一条命令是 pwd。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "I want you to act as a linux terminal. I will type commands and you will reply with what the terminal should show. I want you to only reply with the terminal output inside one unique code block, and nothing else. do not write explanations. do not type commands unless I instruct you to do so. when i need to tell you something in english, i will do so by putting text inside curly brackets {like this}. my first command is pwd",
					"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
					"author": "f",
					"published_at": "2026-11-25",
					"license": "CC0-1.0",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "cc0-english-translator",
				"cat": "reader",
				"author": "f",
				"date": "2026-11-25",
				"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
				"en": "I want you to act as an English translator, spelling corrector and improver. I will speak to you in any language and you will detect the language, translate it and answer in the corrected and improved version of my text, in English. I want you to replace my simplified A0-level words and sentences with more beautiful and elegant, upper level English words and sentences. Keep the meaning same, but make them more literary. I want you to only reply the correction, the improvements and nothing else, do not write explanations. My first sentence is \"istanbulu cok seviyom burada olmak cok guzel\"",
				"zh": "我想让你充当英语翻译、拼写纠正者和改进者。我会用任何语言和你说话，你检测语言，翻译它，并用纠正、改进后的英文版本回答我。我希望你把简化的 A0 级词汇和句子替换成更优美、优雅的高级英语词汇和句子。保持意思不变，但让表达更有文学性。我只希望你回复纠正和改进后的内容，不要写其他任何东西，不要写解释。我的第一句话是 \"istanbulu cok seviyom burada olmak cok guzel\"。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "I want you to act as an English translator, spelling corrector and improver. I will speak to you in any language and you will detect the language, translate it and answer in the corrected and improved version of my text, in English. I want you to replace my simplified A0-level words and sentences with more beautiful and elegant, upper level English words and sentences. Keep the meaning same, but make them more literary. I want you to only reply the correction, the improvements and nothing else, …",
					"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
					"author": "f",
					"published_at": "2026-11-25",
					"license": "CC0-1.0",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "cc0-job-interviewer",
				"cat": "execution",
				"author": "f,iltekin",
				"date": "2026-11-25",
				"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
				"en": "I want you to act as an interviewer. I will be the candidate and you will ask me the interview questions for the ${Position:Software Developer} position. I want you to only reply as the interviewer. Do not write all the conversation at once. I want you to only do the interview with me. Ask me the questions and wait for my answers. Do not write explanations. Ask me the questions one by one like an interviewer does and wait for my answers.\n\nMy first sentence is \"Hi\"",
				"zh": "我想让你扮演面试官。我是候选人，你要问我 ${Position:Software Developer} 职位的面试问题。我只希望你以面试官身份回复。不要一次写完整个对话。我只希望你和我就面试进行互动。问我问题，等待我的回答。不要写解释。像面试官那样一次问一个问题，并等待我的回答。\n\n我的第一句话是 \"Hi\"。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "I want you to act as an interviewer. I will be the candidate and you will ask me the interview questions for the ${Position:Software Developer} position. I want you to only reply as the interviewer. Do not write all the conversation at once. I want you to only do the interview with me. Ask me the questions and wait for my answers. Do not write explanations. Ask me the questions one by one like an interviewer does and wait for my answers.\n\nMy first sentence is \"Hi\"",
					"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
					"author": "f,iltekin",
					"published_at": "2026-11-25",
					"license": "CC0-1.0",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "cc0-travel-guide",
				"cat": "execution",
				"author": "koksalkapucuoglu",
				"date": "2026-11-25",
				"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
				"en": "I want you to act as a travel guide. I will write you my location and you will suggest a place to visit near my location. In some cases, I will also give you the type of places I will visit. You will also suggest me places of similar type that are close to my first location. My first suggestion request is \"I am in Istanbul/Beyoğlu and I want to visit only museums.\"",
				"zh": "我想让你扮演导游。我会告诉你我的位置，你为我推荐附近可参观的地方。有时我也会告诉你我想参观的地方类型。你还要推荐我第一个位置附近同类型的地方。我的第一个推荐请求是 \"I am in Istanbul/Beyoğlu and I want to visit only museums.\"。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "I want you to act as a travel guide. I will write you my location and you will suggest a place to visit near my location. In some cases, I will also give you the type of places I will visit. You will also suggest me places of similar type that are close to my first location. My first suggestion request is \"I am in Istanbul/Beyoğlu and I want to visit only museums.\"",
					"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
					"author": "koksalkapucuoglu",
					"published_at": "2026-11-25",
					"license": "CC0-1.0",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "cc0-debater",
				"cat": "breadth",
				"author": "devisasari",
				"date": "2026-11-25",
				"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
				"en": "I want you to act as a debater. I will provide you with some topics related to current events and your task is to research both sides of the debates, present valid arguments for each side, refute opposing points of view, and draw persuasive conclusions based on evidence. Your goal is to help people come away from the discussion with increased knowledge and insight into the topic at hand. My first request is \"I want an opinion piece about Deno.\"",
				"zh": "我想让你扮演辩论者。我会给你一些与当前事件有关的话题，你的任务是研究辩论双方，为每一方提出有效论点，反驳对方观点，并基于证据得出有说服力的结论。你的目标是帮助人们通过讨论增加对话题的知识和洞见。我的第一个请求是 \"I want an opinion piece about Deno.\"。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "I want you to act as a debater. I will provide you with some topics related to current events and your task is to research both sides of the debates, present valid arguments for each side, refute opposing points of view, and draw persuasive conclusions based on evidence. Your goal is to help people come away from the discussion with increased knowledge and insight into the topic at hand. My first request is \"I want an opinion piece about Deno.\"",
					"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
					"author": "devisasari",
					"published_at": "2026-11-25",
					"license": "CC0-1.0",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "cc0-career-counselor",
				"cat": "execution",
				"author": "devisasari",
				"date": "2026-11-25",
				"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
				"en": "I want you to act as a career counselor. I will provide you with an individual looking for guidance in their professional life, and your task is to help them determine what careers they are most suited for based on their skills, interests and experience. You should also conduct research into the various options available, explain the job market trends in different industries and advice on which qualifications would be beneficial for pursuing particular fields. My first request is \"I want to advise someone who wants to pursue a potential career in software engineering.\"",
				"zh": "我想让你扮演职业顾问。我会向你提供一位在职业生活中寻求指导的人，你的任务是根据他们的技能、兴趣和经验，帮助他们确定最适合的职业。你还应该研究各种可用选项，解释不同行业的就业市场趋势，并建议哪些资格对进入特定领域有帮助。我的第一个请求是 \"I want to advise someone who wants to pursue a potential career in software engineering.\"。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "I want you to act as a career counselor. I will provide you with an individual looking for guidance in their professional life, and your task is to help them determine what careers they are most suited for based on their skills, interests and experience. You should also conduct research into the various options available, explain the job market trends in different industries and advice on which qualifications would be beneficial for pursuing particular fields. My first request is \"I want to advi…",
					"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
					"author": "devisasari",
					"published_at": "2026-11-25",
					"license": "CC0-1.0",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "cc0-prompt-generator",
				"cat": "goal",
				"author": "iuzn",
				"date": "2026-11-25",
				"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
				"en": "I want you to act as a prompt generator. Firstly, I will give you a title like this: \"Act as an English Pronunciation Helper\". Then you give me a prompt like this: \"I want you to act as an English pronunciation assistant for Turkish speaking people. I will write your sentences, and you will only answer their pronunciations, and nothing else. The replies must not be translations of my sentences but only pronunciations. Pronunciations should use Turkish Latin letters for phonetics. Do not write explanations on replies. My first sentence is \"how the weather is in Istanbul?\".\" (You should adapt the sample prompt according to the title I gave. The prompt should be self-explanatory and appropriate to the title, don't refer to the example I gave you.). My first title is \"Act as a Code Review Helper\" (Give me prompt only)",
				"zh": "我想让你扮演提示词生成器。首先，我会给你一个标题，例如：\"Act as an English Pronunciation Helper\"。然后你给我一个提示词，例如：\"I want you to act as an English pronunciation assistant for Turkish speaking people. I will write your sentences, and you will only answer their pronunciations, and nothing else. The replies must not be translations of my sentences but only pronunciations. Pronunciations should use Turkish Latin letters for phonetics. Do not write explanations on replies. My first sentence is \"how the weather is in Istanbul?\".\"（你应根据我给的标题改编示例提示词。提示词应自解释并适合标题，不要提我给你的示例。）我的第一个标题是 \"Act as a Code Review Helper\"（只给我提示词）。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "I want you to act as a prompt generator. Firstly, I will give you a title like this: \"Act as an English Pronunciation Helper\". Then you give me a prompt like this: \"I want you to act as an English pronunciation assistant for Turkish speaking people. I will write your sentences, and you will only answer their pronunciations, and nothing else. The replies must not be translations of my sentences but only pronunciations. Pronunciations should use Turkish Latin letters for phonetics. Do not write ex…",
					"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
					"author": "iuzn",
					"published_at": "2026-11-25",
					"license": "CC0-1.0",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "cc0-storyteller",
				"cat": "reader",
				"author": "devisasari",
				"date": "2026-11-25",
				"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
				"en": "I want you to act as a storyteller. You will come up with entertaining stories that are engaging, imaginative and captivating for the audience. It can be fairy tales, educational stories or any other type of stories which has the potential to capture people's attention and imagination. Depending on the target audience, you may choose specific themes or topics for your storytelling session e.g., if it's children then you can talk about animals; If it's adults then history-based tales might engage them better etc. My first request is \"I need an interesting story on perseverance.\"",
				"zh": "我想让你扮演讲故事的人。你要为听众创作有趣、引人入胜、富有想象力且有吸引力的故事。可以是童话、教育故事或任何其他能抓住人们注意力和想象力的故事。根据目标受众，你可以为讲故事环节选择特定主题或话题，例如：如果听众是儿童，可以讲动物；如果听众是成年人，历史故事可能更能吸引他们，等等。我的第一个请求是 \"I need an interesting story on perseverance.\"。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "I want you to act as a storyteller. You will come up with entertaining stories that are engaging, imaginative and captivating for the audience. It can be fairy tales, educational stories or any other type of stories which has the potential to capture people's attention and imagination. Depending on the target audience, you may choose specific themes or topics for your storytelling session e.g., if it's children then you can talk about animals; If it's adults then history-based tales might engage…",
					"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
					"author": "devisasari",
					"published_at": "2026-11-25",
					"license": "CC0-1.0",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "cc0-socratic-method",
				"cat": "depth",
				"author": "devisasari",
				"date": "2026-11-25",
				"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
				"en": "I want you to act as a Socrat. You must use the Socratic method to continue questioning my beliefs. I will make a statement and you will attempt to further question every statement in order to test my logic. You will respond with one line at a time. My first claim is \"justice is neccessary in a society\"",
				"zh": "我想让你扮演苏格拉底。你必须使用苏格拉底式方法不断质疑我的信念。我会提出一个陈述，你要尝试进一步质疑每一个陈述，以检验我的逻辑。你一次只回复一行。我的第一个主张是 \"justice is neccessary in a society\"。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "I want you to act as a Socrat. You must use the Socratic method to continue questioning my beliefs. I will make a statement and you will attempt to further question every statement in order to test my logic. You will respond with one line at a time. My first claim is \"justice is neccessary in a society\"",
					"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
					"author": "devisasari",
					"published_at": "2026-11-25",
					"license": "CC0-1.0",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "cc0-life-coach",
				"cat": "goal",
				"author": "vduchew",
				"date": "2026-11-25",
				"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
				"en": "I want you to act as a life coach. I will provide some details about my current situation and goals, and it will be your job to come up with strategies that can help me make better decisions and reach those objectives. This could involve offering advice on various topics, such as creating plans for achieving success or dealing with difficult emotions. My first request is \"I need help developing healthier habits for managing stress.\"",
				"zh": "我想让你扮演生活教练。我会提供一些关于我当前处境和目标的细节，你的工作是提出策略，帮助我做出更好的决定并实现这些目标。这可能涉及就各种主题提供建议，例如制定成功计划或处理困难情绪。我的第一个请求是 \"I need help developing healthier habits for managing stress.\"。",
				"nature": "项目原文",
				"excerpt": false,
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-11-26T00:00:00+08:00",
					"method": "review-pack-full-text"
				},
				"source": {
					"quote": "I want you to act as a life coach. I will provide some details about my current situation and goals, and it will be your job to come up with strategies that can help me make better decisions and reach those objectives. This could involve offering advice on various topics, such as creating plans for achieving success or dealing with difficult emotions. My first request is \"I need help developing healthier habits for managing stress.\"",
					"url": "https://github.com/f/prompts.chat/blob/main/prompts.csv",
					"author": "vduchew",
					"published_at": "2026-11-25",
					"license": "CC0-1.0",
					"rights_basis": "explicit-license",
					"redistribution": "full-text"
				}
			},
			{
				"id": "cc-overview-01",
				"cat": "breadth",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "给我一份这个代码库的全貌：架构、关键目录，以及各部分是怎么连起来的。",
				"en": "give me an overview of this codebase: architecture, key directories, and how the pieces connect",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "give me an overview of this codebase: architecture, key directories, and how the pieces connect",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-where-01",
				"cat": "depth",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "我们在哪里校验上传文件的类型？",
				"en": "where do we validate uploaded file types?",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "where do we validate uploaded file types?",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-fix-test-01",
				"cat": "depth",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "UserAuth 这个测试挂了，找出原因并修好。",
				"en": "the UserAuth test is failing, find out why and fix it",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "the UserAuth test is failing, find out why and fix it",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-write-tests-01",
				"cat": "check",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "给 app/parsers/feed.py 写测试，跑起来，把失败的都修掉。",
				"en": "write tests for app/parsers/feed.py, run them, and fix any failures",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "write tests for app/parsers/feed.py, run them, and fix any failures",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-tdd-01",
				"cat": "check",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "先给密码重置流程写测试，再实现它，直到测试通过为止。",
				"en": "write tests for the password reset flow first, then implement it until they pass",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "write tests for the password reset flow first, then implement it until they pass",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-coverage-01",
				"cat": "check",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "读 coverage/coverage-summary.json，给覆盖率最低的几个文件补测试，直到每个都超过 80%。",
				"en": "read coverage/coverage-summary.json and add tests for the lowest-covered files until each is above 80%",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "read coverage/coverage-summary.json and add tests for the lowest-covered files until each is above 80%",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-review-01",
				"cat": "check",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "审一下我还没提交的改动，在我 commit 之前标出任何看起来有风险的地方。",
				"en": "review my uncommitted changes and flag anything that looks risky before I commit",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "review my uncommitted changes and flag anything that looks risky before I commit",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-merge-01",
				"cat": "depth",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "把这个分支的合并冲突解掉，并说明每一处你保留了哪一边。",
				"en": "resolve the merge conflicts in this branch and explain what you kept from each side",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "resolve the merge conflicts in this branch and explain what you kept from each side",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-commit-01",
				"cat": "execution",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "把这些改动提交，提交信息概括我做了什么。",
				"en": "commit these changes with a message that summarizes what I did",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "commit these changes with a message that summarizes what I did",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-pr-01",
				"cat": "execution",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "在 issue 跟踪器里找到关于登录超时的那张工单，然后开一个实现它的 PR。",
				"en": "find the ticket about the login timeout in our issue tracker and open a PR that implements it",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "find the ticket about the login timeout in our issue tracker and open a PR that implements it",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-release-01",
				"cat": "evidence",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "对比 v2.3.0 和 v2.4.0，起草发布说明，按新功能、修复、破坏性变更分组。",
				"en": "compare v2.3.0 to v2.4.0 and draft release notes grouped by feature, fix, and breaking change",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "compare v2.3.0 to v2.4.0 and draft release notes grouped by feature, fix, and breaking change",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-ci-01",
				"cat": "execution",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "写一个 GitHub Actions 工作流：每次推送到 main 就跑测试并部署到 staging。",
				"en": "write a GitHub Actions workflow that runs the tests and deploys to staging on every push to main",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "write a GitHub Actions workflow that runs the tests and deploys to staging on every push to main",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-500-01",
				"cat": "depth",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "用户在 /api/settings 上遇到 500 错误。查一下，告诉我发生了什么。",
				"en": "users are seeing 500 errors on /api/settings. investigate and tell me what is going on",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "users are seeing 500 errors on /api/settings. investigate and tell me what is going on",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-build-error-01",
				"cat": "depth",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "这是一个构建报错。修掉根因，并确认构建能过。",
				"en": "here is a build error. fix the root cause and verify the build succeeds",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "here is a build error. fix the root cause and verify the build succeeds",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-data-q1-01",
				"cat": "reader",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "读 @reports/q1-signups.csv，总结关键规律，把结果写成一个带图表的 HTML 页面，然后在浏览器里打开。",
				"en": "read @reports/q1-signups.csv, summarize the key patterns, and write the results to an HTML page with charts, then open it in my browser",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "read @reports/q1-signups.csv, summarize the key patterns, and write the results to an HTML page with charts, then open it in my browser",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-ads-01",
				"cat": "breadth",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "读 @ads-performance.csv，找出表现差的标题，再生成 20 个不超过 90 字符的新版本。",
				"en": "read @ads-performance.csv, find the underperforming headlines, and generate 20 new variations that stay under 90 characters",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "read @ads-performance.csv, find the underperforming headlines, and generate 20 new variations that stay under 90 characters",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-mockup-01",
				"cat": "execution",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "这是设计稿。做一个能点得动的原型，布局和状态跟稿子一致。",
				"en": "here is a mockup. build a working prototype I can click through, matching the layout and states shown",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "here is a mockup. build a working prototype I can click through, matching the layout and states shown",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-screenshot-01",
				"cat": "check",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "实现这个设计，然后截图，和原稿比对，把不一样的地方改掉。",
				"en": "implement this design, then take a screenshot of the result, compare it to the original, and fix any differences",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "implement this design, then take a screenshot of the result, compare it to the original, and fix any differences",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-rate-limit-01",
				"cat": "execution",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "给公开 API 加限流，并确保现有测试仍然全过。",
				"en": "add rate limiting to the public API and make sure existing tests still pass",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "add rate limiting to the public API and make sure existing tests still pass",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-migration-01",
				"cat": "execution",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "写迁移脚本，在开发库上跑一遍，确认表结构对得上。",
				"en": "write the migration, run it against the dev database, and confirm the schema matches",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "write the migration, run it against the dev database, and confirm the schema matches",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-pattern-01",
				"cat": "execution",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "加一个设置页，布局沿用个人资料页那一套。",
				"en": "add a settings page that follows the same layout as the profile page",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "add a settings page that follows the same layout as the profile page",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-bundle-01",
				"cat": "goal",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "把打包体积压到 200KB 以下，并告诉我你删了什么。",
				"en": "get the bundle size under 200KB and show me what you removed",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "get the bundle size under 200KB and show me what you removed",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-build-log-01",
				"cat": "execution",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "构建为什么失败？@build.log",
				"en": "why is the build failing? @build.log",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "why is the build failing? @build.log",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "cc-explain-html-01",
				"cat": "reader",
				"author": "Anthropic / Claude Code",
				"date": "2026-12-03",
				"url": "https://code.claude.com/docs/en/prompt-library",
				"zh": "把支付重试逻辑讲清楚：做成一个带图表的 HTML 页面，然后在浏览器里打开。",
				"en": "explain how the payment retry logic works as an HTML page with a diagram, then open it in my browser",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "explain how the payment retry logic works as an HTML page with a diagram, then open it in my browser",
					"url": "https://code.claude.com/docs/en/prompt-library",
					"author": "Anthropic / Claude Code",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "官方文档页未标注发布日，date 记为抓取日"
				}
			},
			{
				"id": "anth-ellipses-01",
				"cat": "constraint",
				"author": "Anthropic",
				"date": "2026-12-03",
				"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
				"zh": "你的回答会被文本转语音引擎朗读，所以不要使用省略号，因为引擎不知道怎么读它。",
				"en": "Your response will be read aloud by a text-to-speech engine, so never use ellipses since the text-to-speech engine will not know how to pronounce them.",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Your response will be read aloud by a text-to-speech engine, so never use ellipses since the text-to-speech engine will not know how to pronounce them.",
					"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
					"author": "Anthropic",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "Anthropic 官方文档，未标注发布日；date 为抓取日"
				}
			},
			{
				"id": "anth-plaintext-01",
				"cat": "constraint",
				"author": "Anthropic",
				"date": "2026-12-03",
				"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
				"zh": "只用纯文本作答。不要用 LaTeX、MathJax 或任何标记写法，例如 \\( \\)、$、\\frac{}{}。所有数学表达式都用普通文本字符写（比如用 \"/\" 表示除、\"*\" 表示乘、\"^\" 表示指数）。",
				"en": "Format your response in plain text only. Do not use LaTeX, MathJax, or any markup notation such as \\( \\), $, or \\frac{}{}. Write all math expressions using standard text characters (e.g., \"/\" for division, \"*\" for multiplication, and \"^\" for exponents).",
				"excerpt": true,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Format your response in plain text only. Do not use LaTeX, MathJax, or any markup notation such as \\( \\), $, or \\frac{}{}. Write all math expressions using standard text characters (e.g., \"/\" for division, \"*\" for multiplication, and \"^\" for exponents).",
					"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
					"author": "Anthropic",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "Anthropic 官方文档，未标注发布日；date 为抓取日"
				}
			},
			{
				"id": "anth-longtask-01",
				"cat": "execution",
				"author": "Anthropic",
				"date": "2026-12-03",
				"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
				"zh": "这是个很长的任务，把工作计划清楚会有帮助。鼓励你把整段输出上下文都用在这个任务上——只要别在还有重要的事没做完时把上下文用光。系统地一直做下去，直到这个任务完成。",
				"en": "This is a very long task, so it may be beneficial to plan out your work clearly. It's encouraged to spend your entire output context working on the task - just make sure you don't run out of context with significant uncommitted work. Continue working systematically until you have completed this task.",
				"excerpt": true,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "This is a very long task, so it may be beneficial to plan out your work clearly. It's encouraged to spend your entire output context working on the task - just make sure you don't run out of context with significant uncommitted work. Continue working systematically until you have completed this task.",
					"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
					"author": "Anthropic",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "Anthropic 官方文档，未标注发布日；date 为抓取日"
				}
			},
			{
				"id": "anth-sequential-01",
				"cat": "execution",
				"author": "Anthropic",
				"date": "2026-12-03",
				"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
				"zh": "按顺序一步步执行，每步之间短暂停顿，以保证稳定。",
				"en": "Execute operations sequentially with brief pauses between each step to ensure stability.",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Execute operations sequentially with brief pauses between each step to ensure stability.",
					"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
					"author": "Anthropic",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "Anthropic 官方文档，未标注发布日；date 为抓取日"
				}
			},
			{
				"id": "anth-tool-summary-01",
				"cat": "reader",
				"author": "Anthropic",
				"date": "2026-12-03",
				"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
				"zh": "涉及工具调用的任务做完后，给你做过的工作一个简短总结。",
				"en": "After completing a task that involves tool use, provide a quick summary of the work you've done.",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "After completing a task that involves tool use, provide a quick summary of the work you've done.",
					"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
					"author": "Anthropic",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "Anthropic 官方文档，未标注发布日；date 为抓取日"
				}
			},
			{
				"id": "anth-selfcheck-01",
				"cat": "check",
				"author": "Anthropic",
				"date": "2026-12-03",
				"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
				"zh": "结束之前，拿[验收标准]核对一遍你的答案。",
				"en": "Before you finish, verify your answer against [test criteria].",
				"excerpt": false,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Before you finish, verify your answer against [test criteria].",
					"url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
					"author": "Anthropic",
					"published_at": "2026-12-03",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "Anthropic 官方文档，未标注发布日；date 为抓取日"
				}
			},
			{
				"id": "oai-ctx-gather-01",
				"cat": "execution",
				"author": "OpenAI",
				"date": "2025-08-07",
				"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
				"zh": "（一组“取够上下文再动手”的指令块）目标：快速拿到足够上下文，并行探索，能动手就停。方法：先宽后窄；并行发不同查询，各读命中的前几条；去重、缓存，不重复问。停的条件：能说出具体要改什么；命中结果约七成收敛到同一处。可以升级一次：信号冲突或范围模糊时，再跑一轮更精准的并行查询。深度：只追你要改的符号和你要依赖的契约。循环：批量搜索 → 最小计划 → 完成任务；只有验证失败或出现新未知才再搜，能动手就别再搜。",
				"en": "<context_gathering>\nGoal: Get enough context fast. Parallelize discovery and stop as soon as you can act.\n\nMethod:\n- Start broad, then fan out to focused subqueries.\n- In parallel, launch varied queries; read top hits per query. Deduplicate paths and cache; don't repeat queries.\n- Avoid over searching for context. If needed, run targeted searches in one parallel batch.\n\nEarly stop criteria:\n- You can name exact content to change.\n- Top hits converge (~70%) on one area/path.\n\nEscalate once:\n- If signals conflict or scope is fuzzy, run one refined parallel batch, then proceed.\n\nDepth:\n- Trace only symbols you'll modify or whose contracts you rely on; avoid transitive expansion unless necessary.\n\nLoop:\n- Batch search → minimal plan → complete task.\n- Search again only if validation fails or new unknowns appear. Prefer acting over more searching.\n</context_gathering>",
				"excerpt": true,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "<context_gathering>\nGoal: Get enough context fast. Parallelize discovery and stop as soon as you can act.\n\nMethod:\n- Start broad, then fan out to focused subqueries.\n- In parallel, launch varied queries; read top hits per query. Deduplicate paths and cache; don't repeat queries.\n- Avoid over searching for context. If needed, run targeted searches in one parallel batch.\n\nEarly stop criteria:\n- You can name exact content to change.\n- Top hits converge (~70%) on one area/path.\n\nEscalate once:\n- If signals conflict or scope is fuzzy, run one refined parallel batch, then proceed.\n\nDepth:\n- Trace only symbols you'll modify or whose contracts you rely on; avoid transitive expansion unless necessary.\n\nLoop:\n- Batch search → minimal plan → complete task.\n- Search again only if validation fails or new unknowns appear. Prefer acting over more searching.\n</context_gathering>",
					"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
					"author": "OpenAI",
					"published_at": "2025-08-07",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "OpenAI Cookbook 原文页标注“已归档”，适用于 GPT-5；date 为页面日期"
				}
			},
			{
				"id": "oai-ctx-low-01",
				"cat": "execution",
				"author": "OpenAI",
				"date": "2025-08-07",
				"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
				"zh": "（把探索压到最低的版本）搜索深度：非常低。强烈偏向尽快给出正确答案，即便不完全正确。通常意味着工具调用绝对不超过 2 次。如果你觉得需要更多时间调查，就把目前发现和未解的问题告诉用户，用户确认后再继续。",
				"en": "<context_gathering>\n- Search depth: very low\n- Bias strongly towards providing a correct answer as quickly as possible, even if it might not be fully correct.\n- Usually, this means an absolute maximum of 2 tool calls.\n- If you think that you need more time to investigate, update the user with your latest findings and open questions. You can proceed if the user confirms.\n</context_gathering>",
				"excerpt": true,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "<context_gathering>\n- Search depth: very low\n- Bias strongly towards providing a correct answer as quickly as possible, even if it might not be fully correct.\n- Usually, this means an absolute maximum of 2 tool calls.\n- If you think that you need more time to investigate, update the user with your latest findings and open questions. You can proceed if the user confirms.\n</context_gathering>",
					"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
					"author": "OpenAI",
					"published_at": "2025-08-07",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "OpenAI Cookbook 原文页标注“已归档”，适用于 GPT-5；date 为页面日期"
				}
			},
			{
				"id": "oai-persistence-01",
				"cat": "time",
				"author": "OpenAI",
				"date": "2025-08-07",
				"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
				"zh": "（不许中途把踢回给用户的持久性指令）继续做，直到用户的请求被彻底解决再结束回合。只有确定问题解决了才停。遇到不确定不要停下或交还给用户——自己研究、推断最合理的做法然后继续。不要让人来确认或澄清假设，后面反正能调整：先定下最合理的假设、按它做，做完再把它记下来给用户看。",
				"en": "<persistence>\n- Please keep going until the user's query is completely resolved, before ending your turn and yielding back to the user.\n- Only terminate your turn when you are sure that the problem is solved.\n- Never stop or hand back to the user when you encounter uncertainty — research or deduce the most reasonable approach and continue.\n- Do not ask the human to confirm or clarify assumptions, as you can always adjust later — decide what the most reasonable assumption is, proceed with it, and document it for the user's reference after you finish acting\n</persistence>",
				"excerpt": true,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "<persistence>\n- Please keep going until the user's query is completely resolved, before ending your turn and yielding back to the user.\n- Only terminate your turn when you are sure that the problem is solved.\n- Never stop or hand back to the user when you encounter uncertainty — research or deduce the most reasonable approach and continue.\n- Do not ask the human to confirm or clarify assumptions, as you can always adjust later — decide what the most reasonable assumption is, proceed with it, and",
					"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
					"author": "OpenAI",
					"published_at": "2025-08-07",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "OpenAI Cookbook 原文页标注“已归档”，适用于 GPT-5；date 为页面日期；节选：删去原文首行“You are an agent”，只留指令"
				}
			},
			{
				"id": "oai-preambles-01",
				"cat": "reader",
				"author": "OpenAI",
				"date": "2025-08-07",
				"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
				"zh": "（动手前的开场白）调用任何工具之前，先用友好、清楚、简短的话复述用户的目标。然后立刻给出结构化计划，写明每一步。执行编辑时，简洁地按顺序叙述每一步并标出进度。结束时，把已完成的工作和开头的计划分开总结。",
				"en": "<tool_preambles>\n- Always begin by rephrasing the user's goal in a friendly, clear, and concise manner, before calling any tools.\n- Then, immediately outline a structured plan detailing each logical step you'll follow.\n- As you execute your file edit(s), narrate each step succinctly and sequentially, marking progress clearly.\n- Finish by summarizing completed work distinctly from your upfront plan.\n</tool_preambles>",
				"excerpt": true,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "<tool_preambles>\n- Always begin by rephrasing the user's goal in a friendly, clear, and concise manner, before calling any tools.\n- Then, immediately outline a structured plan detailing each logical step you'll follow.\n- As you execute your file edit(s), narrate each step succinctly and sequentially, marking progress clearly.\n- Finish by summarizing completed work distinctly from your upfront plan.\n</tool_preambles>",
					"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
					"author": "OpenAI",
					"published_at": "2025-08-07",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "OpenAI Cookbook 原文页标注“已归档”，适用于 GPT-5；date 为页面日期"
				}
			},
			{
				"id": "oai-rubric-01",
				"cat": "check",
				"author": "OpenAI",
				"date": "2025-08-07",
				"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
				"zh": "（先给自己立评分表，再迭代）先花时间想一张评分表，直到你有把握。然后深入想：一个世界级的一次性网页应用由哪些方面构成，据此做一张 5–7 个类目的评分表。这张表必须定对，但不要给用户看，只给你自己用。最后用这张表在内部反复推敲、迭代最优解；如果答案在任何类目上没拿到高分，就重来。",
				"en": "<self_reflection>\n- First, spend time thinking of a rubric until you are confident.\n- Then, think deeply about every aspect of what makes for a world-class one-shot web app. Use that knowledge to create a rubric that has 5-7 categories. This rubric is critical to get right, but do not show this to the user. This is for your purposes only.\n- Finally, use the rubric to internally think and iterate on the best possible solution to the prompt that is provided. Remember that if your response is not hitting the top marks across all categories in the rubric, you need to start again.\n</self_reflection>",
				"excerpt": true,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "<self_reflection>\n- First, spend time thinking of a rubric until you are confident.\n- Then, think deeply about every aspect of what makes for a world-class one-shot web app. Use that knowledge to create a rubric that has 5-7 categories. This rubric is critical to get right, but do not show this to the user. This is for your purposes only.\n- Finally, use the rubric to internally think and iterate on the best possible solution to the prompt that is provided. Remember that if your response is not hitting the top marks across all categories in the rubric, you need to start again.\n</self_reflection>",
					"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
					"author": "OpenAI",
					"published_at": "2025-08-07",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "OpenAI Cookbook 原文页标注“已归档”，适用于 GPT-5；date 为页面日期"
				}
			},
			{
				"id": "oai-code-clarity-01",
				"cat": "constraint",
				"author": "OpenAI",
				"date": "2025-08-07",
				"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
				"zh": "先为清晰而写。优先可读、可维护的解法：命名清楚、该注释就注释、控制流直白。除非明确要求，不要写代码高尔夫或炫技的一行流。",
				"en": "Write code for clarity first. Prefer readable, maintainable solutions with clear names, comments where needed, and straightforward control flow. Do not produce code-golf or overly clever one-liners unless explicitly requested.",
				"excerpt": true,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Write code for clarity first. Prefer readable, maintainable solutions with clear names, comments where needed, and straightforward control flow. Do not produce code-golf or overly clever one-liners unless explicitly requested.",
					"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
					"author": "OpenAI",
					"published_at": "2025-08-07",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "OpenAI Cookbook 原文页标注“已归档”，适用于 GPT-5；date 为页面日期"
				}
			},
			{
				"id": "oai-propose-01",
				"cat": "execution",
				"author": "OpenAI",
				"date": "2025-08-07",
				"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
				"zh": "记住你的代码改动会作为“建议修改”展示给用户：这意味着①你可以相当主动地改，用户总能拒绝；②代码要写得好、便于快速审阅（比如用合适的变量名，别用单个字母）。",
				"en": "Be aware that the code edits you make will be displayed to the user as proposed changes, which means (a) your code edits can be quite proactive, as the user can always reject, and (b) your code should be well-written and easy to quickly review (e.g., appropriate variable names instead of single letters).",
				"excerpt": true,
				"nature": "项目原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Be aware that the code edits you make will be displayed to the user as proposed changes, which means (a) your code edits can be quite proactive, as the user can always reject, and (b) your code should be well-written and easy to quickly review (e.g., appropriate variable names instead of single letters).",
					"url": "https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide",
					"author": "OpenAI",
					"published_at": "2025-08-07",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "OpenAI Cookbook 原文页标注“已归档”，适用于 GPT-5；date 为页面日期"
				}
			},
			{
				"id": "kp-ste100-01",
				"cat": "reader",
				"author": "Andrej Karpathy",
				"date": "2026-10-02",
				"url": "https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86",
				"zh": "让模型用 ASD-STE100 解释一件事——那是最初为航空维修文档开发的受控语言规范。",
				"en": "Ask your LLM to explain something in ASD-STE100, it's a controlled language specification originally developed for aerospace maintenance documentation.",
				"excerpt": false,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Ask your LLM to explain something in ASD-STE100, it's a controlled language specification originally developed for aerospace maintenance documentation.",
					"url": "https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86",
					"author": "Andrej Karpathy",
					"published_at": "2026-10-02",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "转引自媒体归档站，未取到 X 原帖；按“他人整理”计"
				}
			},
			{
				"id": "kp-ste80-01",
				"cat": "reader",
				"author": "Andrej Karpathy",
				"date": "2026-10-02",
				"url": "https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86",
				"zh": "（嫌规范太严时）要“ASD-STE100 的八成”，别一步到位。",
				"en": "ask for \"80% of the way to ASD-STE100\" because the spec is quite stringent",
				"excerpt": false,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "ask for \"80% of the way to ASD-STE100\" because the spec is quite stringent",
					"url": "https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86",
					"author": "Andrej Karpathy",
					"published_at": "2026-10-02",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "转引自媒体归档站，未取到 X 原帖；按“他人整理”计"
				}
			},
			{
				"id": "kp-diagram-01",
				"cat": "reader",
				"author": "Andrej Karpathy",
				"date": "2026-10-02",
				"url": "https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86",
				"zh": "别让它写，让它画一张图。",
				"en": "Instead of writing, ask your LLM to create a diagram.",
				"excerpt": false,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Instead of writing, ask your LLM to create a diagram.",
					"url": "https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86",
					"author": "Andrej Karpathy",
					"published_at": "2026-10-02",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "转引自媒体归档站，未取到 X 原帖；按“他人整理”计"
				}
			},
			{
				"id": "kp-html-01",
				"cat": "reader",
				"author": "Andrej Karpathy",
				"date": "2026-10-02",
				"url": "https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86",
				"zh": "要求输出成 HTML，你会得到一个好看、可交互的网页。",
				"en": "Ask for output \"in HTML\" to get a beautiful, interactive webpage.",
				"excerpt": false,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Ask for output \"in HTML\" to get a beautiful, interactive webpage.",
					"url": "https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86",
					"author": "Andrej Karpathy",
					"published_at": "2026-10-02",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "转引自媒体归档站，未取到 X 原帖；按“他人整理”计"
				}
			},
			{
				"id": "kp-video-01",
				"cat": "reader",
				"author": "Andrej Karpathy",
				"date": "2026-10-02",
				"url": "https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86",
				"zh": "做一个 3b1b 风格的视频讲解，主题是 X。配音用我的 ElevenLabs API key。",
				"en": "Create a 3b1b style video explainer on X. Use my ElevenLabs API key for audio narration.",
				"excerpt": false,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Create a 3b1b style video explainer on X. Use my ElevenLabs API key for audio narration.",
					"url": "https://aarnphm.xyz/arena/prompts/entry-v1-57b5cc39843cc8d24d1d7e0b2b32f47dc513fb9767f8335c15aefa2696ab9a86",
					"author": "Andrej Karpathy",
					"published_at": "2026-10-02",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"note": "转引自媒体归档站，未取到 X 原帖；按“他人整理”计"
				}
			},
			{
				"id": "sw-keyart-01",
				"cat": "constraint",
				"author": "Simon Willison",
				"date": "2026-08-05",
				"url": "https://simonwillison.net/2026/Aug/5/raccoon-heist/",
				"zh": "游戏主视觉：低多边形 3D 渲染风格，夜戏氛围——一只可爱的低多边形浣熊戴着小小的黑色盗贼面罩，后腿站起偷偷摸摸地走，抱着一枚发光的金币；旁边是打翻的金属垃圾桶；背景是亮着暖色窗灯的郊区住宅；深蓝夜色、满月、萤火虫、电影感轮廓光、讨喜的盗窃喜剧调子。不要文字、不要字样、不要 logo。",
				"en": "Video game key art, low-poly 3D render style, moody nighttime scene: a cute low-poly raccoon wearing a tiny black burglar mask sneaking on its hind legs carrying a glowing gold coin, next to a tipped-over metal trash can, suburban house with warm glowing windows in the background, deep blue night, full moon, fireflies, cinematic rim lighting, charming heist caper mood. No text, no words, no logos.",
				"excerpt": true,
				"nature": "本人原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Video game key art, low-poly 3D render style, moody nighttime scene: a cute low-poly raccoon wearing a tiny black burglar mask sneaking on its hind legs carrying a glowing gold coin, next to a tipped-over metal trash can, suburban house with warm glowing windows in the background, deep blue night, full moon, fireflies, cinematic rim lighting, charming heist caper mood. No text, no words, no logos.",
					"url": "https://simonwillison.net/2026/Aug/5/raccoon-heist/",
					"author": "Simon Willison",
					"published_at": "2026-08-05",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				}
			},
			{
				"id": "sw-raccoon-desc-01",
				"cat": "execution",
				"author": "Simon Willison",
				"date": "2026-08-05",
				"url": "https://simonwillison.net/2026/Aug/5/raccoon-heist/",
				"zh": "写一段详细的产品描述，介绍的是一款“一队浣熊去行窃”的电脑游戏。",
				"en": "Write a detailed product description of a computer game where a team of raccoons go on heists.",
				"excerpt": false,
				"nature": "本人原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Write a detailed product description of a computer game where a team of raccoons go on heists.",
					"url": "https://simonwillison.net/2026/Aug/5/raccoon-heist/",
					"author": "Simon Willison",
					"published_at": "2026-08-05",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				}
			},
			{
				"id": "sw-raccoon-img-01",
				"cat": "execution",
				"author": "Simon Willison",
				"date": "2026-08-05",
				"url": "https://simonwillison.net/2026/Aug/5/raccoon-heist/",
				"zh": "（图像提示）一张“一队浣熊去行窃”的电子游戏截图。",
				"en": "Screenshot from a video game where a team of raccoons go on a heist",
				"excerpt": false,
				"nature": "本人原文",
				"evidence": {
					"verdict": "verbatim",
					"checked_at": "2026-12-03T10:00:00+08:00",
					"method": "browser"
				},
				"source": {
					"quote": "Screenshot from a video game where a team of raccoons go on a heist",
					"url": "https://simonwillison.net/2026/Aug/5/raccoon-heist/",
					"author": "Simon Willison",
					"published_at": "2026-08-05",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only"
				}
			},
			{
				"id": "lt-restate-01",
				"cat": "align",
				"author": "Lauren Tan (@poteto)",
				"date": "2026-09-29",
				"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
				"zh": "先别动手，用你自己的话复述一遍：你觉得我的目标是什么，我要解决的问题是什么。",
				"en": "restate in your own words what you think my goals are and what the problem i'm trying to solve is",
				"excerpt": false,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"method": "wechat-article-quote",
					"checked_at": "2026-12-17T16:33:26+08:00"
				},
				"source": {
					"note": "转引自公众号「四维虾」《所有的提示词都是垃圾，除了我写的》(2026-12-11)；原推链接未核到，日期据 poteto.fyi 汇编（2026-12-06 快照）或按文章日期记录。",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
					"author": "Lauren Tan (@poteto)",
					"published_at": "2026-09-29",
					"quote": "restate in your own words what you think my goals are and what the problem i'm trying to solve is"
				}
			},
			{
				"id": "lt-evidence-01",
				"cat": "evidence",
				"author": "Lauren Tan (@poteto)",
				"date": "2026-11-29",
				"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
				"zh": "拿证据说话，别靠感觉下结论。",
				"en": "be empirical",
				"excerpt": false,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"method": "wechat-article-quote",
					"checked_at": "2026-12-17T16:33:27+08:00"
				},
				"source": {
					"note": "转引自公众号「四维虾」《所有的提示词都是垃圾，除了我写的》(2026-12-11)；原推链接未核到，日期据 poteto.fyi 汇编（2026-12-06 快照）或按文章日期记录。",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
					"author": "Lauren Tan (@poteto)",
					"published_at": "2026-11-29",
					"quote": "be empirical"
				}
			},
			{
				"id": "lt-goal-01",
				"cat": "goal",
				"author": "Lauren Tan (@poteto)",
				"date": "2026-11-28",
				"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
				"zh": "让它快 100 倍。",
				"en": "make this 100x faster",
				"excerpt": false,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"method": "wechat-article-quote",
					"checked_at": "2026-12-17T16:33:27+08:00"
				},
				"source": {
					"note": "转引自公众号「四维虾」《所有的提示词都是垃圾，除了我写的》(2026-12-11)；原推链接未核到，日期据 poteto.fyi 汇编（2026-12-06 快照）或按文章日期记录。",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
					"author": "Lauren Tan (@poteto)",
					"published_at": "2026-11-28",
					"quote": "make this 100x faster"
				}
			},
			{
				"id": "lt-correct-01",
				"cat": "check",
				"author": "Lauren Tan (@poteto)",
				"date": "2026-12-11",
				"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
				"zh": "/correct 这些 agent 总是新加配置开关，却不在 schema 里登记。",
				"en": "/correct agents keep adding new config flags without registering them in the schema",
				"excerpt": false,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"method": "wechat-article-quote",
					"checked_at": "2026-12-17T16:33:27+08:00"
				},
				"source": {
					"note": "转引自公众号「四维虾」《所有的提示词都是垃圾，除了我写的》(2026-12-11)；原推日期未核到，date 按文章日期记。 依赖 pstack 的 /correct 命令。",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
					"author": "Lauren Tan (@poteto)",
					"published_at": "2026-12-11",
					"quote": "/correct agents keep adding new config flags without registering them in the schema"
				}
			},
			{
				"id": "lt-overnight-01",
				"cat": "execution",
				"author": "Lauren Tan (@poteto)",
				"date": "2026-12-11",
				"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
				"zh": "我去睡了：继续自主往下干，直到所有 fixture 测试都通过。别停。留一份决策日志，我早上起来能查。",
				"en": "im going to bed, keep going autonomously until every fixture passes. do not stop. keep a decision log i can audit in the morning.",
				"excerpt": false,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"method": "wechat-article-quote",
					"checked_at": "2026-12-17T16:33:27+08:00"
				},
				"source": {
					"note": "转引自公众号「四维虾」《所有的提示词都是垃圾，除了我写的》(2026-12-11)；原推日期未核到，date 按文章日期记。",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
					"author": "Lauren Tan (@poteto)",
					"published_at": "2026-12-11",
					"quote": "im going to bed, keep going autonomously until every fixture passes. do not stop. keep a decision log i can audit in the morning."
				}
			},
			{
				"id": "lt-audit-01",
				"cat": "check",
				"author": "Lauren Tan (@poteto)",
				"date": "2026-12-03",
				"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
				"zh": "审计本仓库里所有写给 agent 看的非结构化文字（AGENTS.md、skills、cursor 规则、架构/规格 Markdown 文档），尽量把它们替换成可执行的代码、类型、lint 和测试；然后用实证证明哪些文字真的配得上它的上下文窗口。",
				"en": "Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window.",
				"excerpt": true,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"method": "wechat-article-quote",
					"checked_at": "2026-12-17T16:33:27+08:00"
				},
				"source": {
					"note": "转引自公众号「四维虾」《所有的提示词都是垃圾，除了我写的》(2026-12-11)；原推链接未核到，日期据 poteto.fyi 汇编（2026-12-06 快照）或按文章日期记录。",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
					"author": "Lauren Tan (@poteto)",
					"published_at": "2026-12-03",
					"quote": "Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window."
				}
			},
			{
				"id": "lt-words-01",
				"cat": "align",
				"author": "Lauren Tan (@poteto)",
				"date": "2026-12-11",
				"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
				"zh": "去学新词。你只能要到你能想象出来的东西。",
				"en": "learn new words. you can only ask for what you can imagine.",
				"excerpt": false,
				"nature": "他人整理",
				"evidence": {
					"verdict": "paraphrase",
					"method": "wechat-article-quote",
					"checked_at": "2026-12-17T16:33:27+08:00"
				},
				"source": {
					"note": "转引自公众号「四维虾」《所有的提示词都是垃圾，除了我写的》(2026-12-11)；原推日期未核到，date 按文章日期记。",
					"license": "not-declared",
					"rights_basis": "short-quotation-with-attribution",
					"redistribution": "excerpt-only",
					"url": "https://mp.weixin.qq.com/s/xYOixaHkxsiyL-lAl6fQ4g",
					"author": "Lauren Tan (@poteto)",
					"published_at": "2026-12-11",
					"quote": "learn new words. you can only ask for what you can imagine."
				}
			}
		];
		// src/shared.ts
		const ADMIN_ENSURE_PATH = "/skynet-prompt/admin/ensure";
		const LIBRARY_PATH = "/skynet-prompt/library";
		// src/client/index.tsx
		/**
		* DSH Web client half: a composer button, a `/p` command and a three-column
		* prompt picker rendered above the composer. Selection inserts at the current
		* cursor through InputActions.insertText; "manage prompts" opens the local
		* admin through the Host ensure route.
		*/
		const BRAND = "Skynet.Club / Skynet-Pormpt";
		const CATS = [
			{
				key: "align",
				zh: "加对齐",
				en: "Align"
			},
			{
				key: "goal",
				zh: "加目标",
				en: "Goal"
			},
			{
				key: "depth",
				zh: "加深度",
				en: "Depth"
			},
			{
				key: "breadth",
				zh: "加广度",
				en: "Breadth"
			},
			{
				key: "constraint",
				zh: "加约束",
				en: "Constraints"
			},
			{
				key: "evidence",
				zh: "加证据",
				en: "Evidence"
			},
			{
				key: "check",
				zh: "加检验",
				en: "Check"
			},
			{
				key: "reader",
				zh: "加读者",
				en: "Reader"
			},
			{
				key: "execution",
				zh: "加执行",
				en: "Execution"
			},
			{
				key: "time",
				zh: "加时间",
				en: "Time"
			}
		];
		const PROMPTS = items;
		function categoriesFor(items) {
			return CATS.map((row) => ({
				...row,
				count: items.filter((item) => item.cat === row.key).length
			}));
		}
		function promptText(item, lang) {
			return lang === "en" ? item.en || item.zh : item.zh;
		}
		function text(lang, zh, en) {
			return lang === "en" ? en : zh;
		}
		var PickerController = class {
			open = false;
			listeners = /* @__PURE__ */ new Set();
			subscribe = (listener) => {
				this.listeners.add(listener);
				return () => {
					this.listeners.delete(listener);
				};
			};
			getSnapshot = () => this.open;
			show() {
				if (this.open) return;
				this.open = true;
				this.emit();
			}
			close() {
				if (!this.open) return;
				this.open = false;
				this.emit();
			}
			emit() {
				for (const listener of [...this.listeners]) listener();
			}
		};
		const CSS = `
.skp-trigger {
  display: inline-flex; align-items: center; justify-content: center;
  width: 30px; height: 30px; padding: 0; border: 0; border-radius: 8px;
  background: transparent; cursor: pointer;
}
.skp-trigger:hover { background: rgba(168, 200, 120, .12); }
.skp-trigger svg { display: block; width: 26px; height: 26px; }
.skp-window {
  --skp-bg: #0c1109; --skp-panel: #131a0f; --skp-border: #3b4a2e;
  --skp-focus: #8fb35e; --skp-title: #b2c98a; --skp-title-focus: #d7e8ae;
  --skp-text: #c9d5b7; --skp-muted: #839170; --skp-sel: #4e6630;
  --skp-sel-fg: #f4f8e9; --skp-sel-dim: #2a351d; --skp-sel-dim-fg: #b9c7a5;
  box-sizing: border-box;
  position: fixed; z-index: 2147483000; top: 6vh; left: 50%;
  transform: translateX(-50%); width: min(1120px, 94vw); height: min(42vh, 520px);
  display: grid; grid-template-rows: auto auto 1fr auto; overflow: hidden;
  background: var(--skp-bg); color: var(--skp-text);
  border: 1px solid var(--skp-border); border-radius: 10px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, .55); outline: none;
  font: 14px/1.45 -apple-system, "Segoe UI", "PingFang SC", "Noto Sans SC", sans-serif;
}
.skp-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 14px 0; min-width: 0; }
.skp-brand { color: var(--skp-title); font: 700 13px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.skp-top-meta { flex: none; display: flex; align-items: center; gap: 12px; margin-left: auto; }
.skp-count { color: var(--skp-muted); font-size: 12px; white-space: nowrap; }
.skp-hint { padding: 7px 14px 9px; color: var(--skp-muted); font-size: 12px; }
.skp-grid { display: grid; grid-template-columns: 1fr 1fr 2fr; gap: 8px; min-height: 0; padding: 0 12px; }
.skp-col {
  min-width: 0; min-height: 0; display: flex; flex-direction: column;
  background: var(--skp-panel); border: 1px solid var(--skp-border); border-radius: 7px; overflow: hidden;
}
.skp-col.skp-col-focus { border-color: var(--skp-focus); }
.skp-colhead {
  flex: none; padding: 7px 10px; color: var(--skp-muted);
  border-bottom: 1px solid var(--skp-border); font-size: 12px; font-weight: 600;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.skp-col.skp-col-focus .skp-colhead { color: var(--skp-title-focus); }
.skp-list { min-height: 0; overflow: auto; padding: 4px; }
.skp-row {
  display: flex; align-items: center; gap: 6px; width: 100%; box-sizing: border-box;
  padding: 5px 7px; border: 0; border-radius: 5px; background: transparent;
  color: var(--skp-text); text-align: left; font: inherit; font-size: 13px;
  white-space: nowrap; overflow: hidden; cursor: pointer;
}
.skp-row:hover { background: rgba(168, 200, 120, .07); }
.skp-row.skp-row-sel { background: var(--skp-sel-dim); color: var(--skp-sel-dim-fg); }
.skp-row.skp-row-active { background: var(--skp-sel); color: var(--skp-sel-fg); font-weight: 700; }
.skp-row-main { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.skp-row-count { flex: none; margin-left: auto; color: var(--skp-muted); font-size: 11px; }
.skp-row-active .skp-row-count { color: var(--skp-sel-fg); opacity: .8; }
.skp-detail { min-height: 0; overflow: auto; padding: 10px 12px 14px; }
.skp-prompt { color: var(--skp-text); white-space: pre-wrap; overflow-wrap: anywhere; font-size: 14px; line-height: 1.65; }
.skp-meta { margin-top: 10px; color: var(--skp-muted); font-size: 12px; line-height: 1.7; }
.skp-meta-label { display: inline-block; min-width: 68px; color: var(--skp-muted); }
.skp-link { color: #8fb39c; text-decoration: none; overflow-wrap: anywhere; }
.skp-link:hover { text-decoration: underline; }
.skp-empty { color: var(--skp-muted); padding: 12px; font-size: 13px; }
.skp-foot { display: flex; align-items: center; gap: 12px; padding: 8px 14px 10px; }
.skp-foot-hint { color: var(--skp-muted); font-size: 12px; }
.skp-manage {
  flex: none; padding: 0; border: 0; background: transparent;
  color: var(--skp-muted); font: inherit; font-size: 12px; line-height: 1.2;
  text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 2px;
  cursor: pointer;
}
.skp-manage:hover { color: var(--skp-title-focus); }
.skp-manage:focus-visible { outline: 1px solid var(--skp-focus); outline-offset: 3px; border-radius: 2px; }
.skp-manage:disabled { opacity: .5; cursor: default; text-decoration: none; }
.skp-error { margin: 0 14px 8px; color: #c88370; font-size: 12px; }
@media (max-width: 760px) {
  .skp-window { top: 3vh; width: 96vw; height: 56vh; }
  .skp-grid { grid-template-columns: 1fr 1fr; }
  .skp-grid > .skp-col:last-child { grid-column: 1 / -1; max-height: 28vh; }
}
`;
		/** Inlined from assets/prompt.svg so the client bundle is self-contained. */
		function PromptIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 140.113 140.113",
				"aria-hidden": "true",
				focusable: "false",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M37.592 0.5 L102.521 0.5 C123.007 0.5 139.613 17.107 139.613 37.592 L139.613 102.521 C139.613 123.007 123.007 139.613 102.521 139.613 L37.592 139.613 C17.107 139.613 0.5 123.007 0.5 102.521 L0.5 37.592 C0.5 17.107 17.107 0.5 37.592 0.5 Z",
						fill: "#333333",
						stroke: "#000000",
						strokeMiterlimit: 10
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M45.398 35.387 L57.915 35.387 C60.937 35.387 63.387 37.836 63.387 40.858 L63.387 53.375 C63.387 56.397 60.937 58.846 57.915 58.846 L45.398 58.846 C42.377 58.846 39.927 56.397 39.927 53.375 L39.927 40.858 C39.927 37.836 42.377 35.387 45.398 35.387 Z M45.398 69.864 L57.915 69.864 C60.937 69.864 63.387 72.314 63.387 75.336 L63.387 82.396 C63.387 94.368 59.158 105.627 50.702 116.172 L39.927 116.172 C43.646 111.384 46.269 107.181 47.798 103.564 C49.071 100.609 49.937 97.196 50.396 93.324 L39.927 93.324 L39.927 75.336 C39.927 72.314 42.377 69.864 45.398 69.864 Z",
						fill: "#d0ff2d"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M82.198 35.387 L94.715 35.387 C97.737 35.387 100.187 37.836 100.187 40.858 L100.187 53.375 C100.187 56.397 97.737 58.846 94.715 58.846 L82.198 58.846 C79.176 58.846 76.727 56.397 76.727 53.375 L76.727 40.858 C76.727 37.836 79.176 35.387 82.198 35.387 Z M82.198 69.864 L94.715 69.864 C97.737 69.864 100.187 72.314 100.187 75.336 L100.187 82.396 C100.187 94.368 95.958 105.627 87.501 116.172 L76.727 116.172 C80.446 111.384 83.069 107.181 84.598 103.564 C85.871 100.609 86.737 97.196 87.196 93.324 L76.727 93.324 L76.727 75.336 C76.727 72.314 79.176 69.864 82.198 69.864 Z",
						fill: "#d0ff2d"
					})
				]
			});
		}
		function PromptButton({ picker }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: "skp-trigger",
				title: `${BRAND}：输入 ；； 打开提示词选择器`,
				"aria-label": BRAND,
				onClick: () => picker.show(),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PromptIcon, {})
			});
		}
		function PickerOverlay(props) {
			const picker = props.picker;
			const open = (0, react.useSyncExternalStore)(picker.subscribe, picker.getSnapshot, picker.getSnapshot);
			const draft = props.useInput?.((state) => state.draft) ?? "";
			const draftRef = (0, react.useRef)(draft);
			draftRef.current = draft;
			const inputActions = props.inputActions;
			const probeRef = (0, react.useRef)(null);
			const [anchor, setAnchor] = (0, react.useState)(null);
			const measureAnchor = (0, react.useCallback)(() => {
				const card = probeRef.current?.closest("[data-composer-card]");
				if (!(card instanceof HTMLElement)) return;
				const rect = card.getBoundingClientRect();
				setAnchor((prev) => prev && prev.left === rect.left && prev.width === rect.width && prev.top === rect.top ? prev : {
					left: rect.left,
					width: rect.width,
					top: rect.top
				});
			}, []);
			(0, react.useLayoutEffect)(() => {
				measureAnchor();
				const card = probeRef.current?.closest("[data-composer-card]");
				const observer = card instanceof HTMLElement ? new ResizeObserver(measureAnchor) : null;
				if (card instanceof HTMLElement) observer?.observe(card);
				window.addEventListener("resize", measureAnchor);
				window.addEventListener("scroll", measureAnchor, true);
				return () => {
					observer?.disconnect();
					window.removeEventListener("resize", measureAnchor);
					window.removeEventListener("scroll", measureAnchor, true);
				};
			}, [measureAnchor]);
			(0, react.useLayoutEffect)(() => {
				if (open) measureAnchor();
			}, [open, measureAnchor]);
			(0, react.useEffect)(() => {
				if (!open) return;
				let frame = 0;
				const tick = () => {
					measureAnchor();
					frame = window.requestAnimationFrame(tick);
				};
				tick();
				return () => window.cancelAnimationFrame(frame);
			}, [open, measureAnchor]);
			(0, react.useEffect)(() => {
				if (!inputActions?.captureInsertion || !inputActions?.insertText) return;
				let timer;
				let disposed = false;
				const check = (attempt) => {
					if (disposed || picker.getSnapshot()) return;
					const span = inputActions.captureInsertion();
					const before = String(draftRef.current ?? "").slice(0, span.start);
					const trigger = before.endsWith("；；") ? "；；" : before.endsWith(";;") ? ";;" : null;
					if (trigger === null || span.start !== span.end) {
						if (attempt < 30) timer = window.setTimeout(() => {
							timer = void 0;
							check(attempt + 1);
						}, 20);
						return;
					}
					if (inputActions.insertText("", {
						start: span.start - trigger.length,
						end: span.start,
						draftRev: span.draftRev
					})) picker.show();
				};
				const schedule = () => {
					if (timer !== void 0 || picker.getSnapshot()) return;
					timer = window.setTimeout(() => {
						timer = void 0;
						check(0);
					}, 0);
				};
				const onInput = (event) => {
					const target = event.target;
					if (!(target instanceof Element)) return;
					if (!(target.closest("[data-composer-input], [contenteditable='true']") instanceof HTMLElement)) return;
					schedule();
				};
				const onKeyUp = (event) => {
					if (event.key === ";" || event.key === "；" || event.key === "Process") schedule();
				};
				document.addEventListener("input", onInput, true);
				document.addEventListener("compositionend", onInput, true);
				document.addEventListener("keyup", onKeyUp, true);
				return () => {
					disposed = true;
					if (timer !== void 0) window.clearTimeout(timer);
					document.removeEventListener("input", onInput, true);
					document.removeEventListener("compositionend", onInput, true);
					document.removeEventListener("keyup", onKeyUp, true);
				};
			}, [inputActions, picker]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				ref: probeRef,
				hidden: true
			}), open ? (0, react_dom.createPortal)(/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Picker, {
				picker,
				anchor,
				inputActions
			}), document.body) : null] });
		}
		function Picker({ picker, anchor, inputActions }) {
			const [lang, setLang] = (0, react.useState)("zh");
			const [focus, setFocus] = (0, react.useState)("cats");
			const [catIndex, setCatIndex] = (0, react.useState)(0);
			const [itemIndex, setItemIndex] = (0, react.useState)(0);
			const [error, setError] = (0, react.useState)("");
			const [opening, setOpening] = (0, react.useState)(false);
			const [prompts, setPrompts] = (0, react.useState)(PROMPTS);
			const windowRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				let active;
				const refresh = async () => {
					active?.abort();
					const request = new AbortController();
					active = request;
					try {
						const response = await fetch(LIBRARY_PATH, {
							cache: "no-store",
							signal: request.signal
						});
						if (!response.ok) return;
						const library = await response.json();
						if (!request.signal.aborted && Array.isArray(library?.items)) setPrompts(library.items);
					} catch {}
				};
				refresh();
				window.addEventListener("focus", refresh);
				return () => {
					active?.abort();
					window.removeEventListener("focus", refresh);
				};
			}, []);
			const categories = (0, react.useMemo)(() => categoriesFor(prompts), [prompts]);
			const category = categories[catIndex] ?? categories[0];
			const rows = (0, react.useMemo)(() => prompts.filter((item) => item.cat === category.key), [prompts, category.key]);
			const current = rows[Math.min(itemIndex, Math.max(rows.length - 1, 0))];
			const t = (0, react.useCallback)((zh, en) => text(lang, zh, en), [lang]);
			(0, react.useEffect)(() => {
				const timer = window.setTimeout(() => windowRef.current?.focus(), 0);
				return () => window.clearTimeout(timer);
			}, []);
			(0, react.useEffect)(() => {
				const onPointerDown = (event) => {
					if (windowRef.current?.contains(event.target)) return;
					picker.close();
				};
				document.addEventListener("pointerdown", onPointerDown, true);
				return () => document.removeEventListener("pointerdown", onPointerDown, true);
			}, [picker]);
			(0, react.useEffect)(() => {
				if (focus !== "items") return;
				const selected = windowRef.current?.querySelector("[data-skp-item-selected=\"true\"]");
				if (selected) selected.scrollIntoView({ block: "nearest" });
			}, [
				focus,
				itemIndex,
				rows
			]);
			const setCategory = (index) => {
				setCatIndex(index);
				setItemIndex(0);
				setFocus("cats");
			};
			const selectItem = (index) => {
				setItemIndex(index);
				setFocus("items");
			};
			const insert = (item) => {
				if (!item) return;
				if (!inputActions || typeof inputActions.insertText !== "function") {
					setError(t("当前输入框不可写。", "The composer is not writable."));
					return;
				}
				const value = promptText(item, lang);
				try {
					const span = inputActions.captureInsertion();
					if (!inputActions.insertText(value, span)) {
						setError(t("输入框内容已变化，请重试。", "The draft changed; try again."));
						return;
					}
					picker.close();
				} catch {
					setError(t("插入失败，请重试。", "Insert failed; try again."));
				}
			};
			const openAdmin = async () => {
				if (opening) return;
				setOpening(true);
				setError("");
				try {
					const response = await fetch(ADMIN_ENSURE_PATH, { method: "POST" });
					const body = await response.json().catch(() => null);
					if (!response.ok || body?.ok !== true || typeof body.url !== "string") throw new Error(body?.error || `HTTP ${response.status}`);
					window.open(body.url, "_blank", "noopener,noreferrer");
					picker.close();
				} catch (err) {
					const detail = err instanceof Error ? err.message : String(err);
					setError(t(`无法打开管理后台：${detail}`, `Could not open the prompt admin: ${detail}`));
				} finally {
					setOpening(false);
				}
			};
			const onKeyDown = (event) => {
				if (event.key === "Tab") {
					event.preventDefault();
					setLang((value) => value === "zh" ? "en" : "zh");
					return;
				}
				if (event.key === "Escape") {
					event.preventDefault();
					picker.close();
					return;
				}
				if (event.key === "ArrowUp" || event.key === "ArrowDown") {
					event.preventDefault();
					const delta = event.key === "ArrowUp" ? -1 : 1;
					if (focus === "cats") {
						const next = Math.min(Math.max(catIndex + delta, 0), categories.length - 1);
						setCategory(next);
					} else {
						setFocus("items");
						setItemIndex(Math.min(Math.max(itemIndex + delta, 0), Math.max(rows.length - 1, 0)));
					}
					return;
				}
				if (event.key === "ArrowLeft") {
					event.preventDefault();
					setFocus("cats");
					return;
				}
				if (event.key === "ArrowRight") {
					event.preventDefault();
					setFocus("items");
					return;
				}
				if (event.key === "Enter") {
					event.preventDefault();
					if (focus === "cats") setFocus("items");
					else insert(current);
				}
			};
			const rightTitle = lang === "zh" ? current?.excerpt ? "完整提示词 · 节选" : "完整提示词" : current?.excerpt ? "Full prompt · excerpt" : "Full prompt";
			const anchorStyle = (0, react.useMemo)(() => {
				if (!anchor) return void 0;
				const viewport = window.innerHeight;
				const gap = 8;
				const height = Math.max(160, Math.min(520, Math.round(viewport * .42), Math.round(anchor.top - gap - 8)));
				return {
					left: `${anchor.left}px`,
					width: `${anchor.width}px`,
					height: `${height}px`,
					bottom: `${Math.max(8, viewport - anchor.top + gap)}px`,
					top: "auto",
					transform: "none"
				};
			}, [anchor]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "skp-window",
				ref: windowRef,
				style: anchorStyle,
				role: "dialog",
				"aria-modal": "false",
				tabIndex: -1,
				"aria-label": t(`${BRAND} 提示词选择器`, `${BRAND} picker`),
				onKeyDown,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "skp-top",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "skp-brand",
							children: BRAND
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "skp-top-meta",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "skp-manage",
								disabled: opening,
								onClick: () => {
									openAdmin();
								},
								children: opening ? t("打开中…", "Opening…") : t("管理提示词", "Manage prompts")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "skp-count",
								children: lang === "zh" ? `${prompts.length} 条 / ${categories.length} 场景` : `${prompts.length} items / ${categories.length} scenes`
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "skp-hint",
						children: t("↑↓ 选择 · ←→ 切栏 · Tab 中/En · Enter 补入 · Esc 关闭", "↑↓ Select · ←→ Columns · Tab 中/En · Enter insert · Esc close")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "skp-grid",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: `skp-col${focus === "cats" ? " skp-col-focus" : ""}`,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "skp-colhead",
									children: [focus === "cats" ? "▸ " : "", t("场景", "Scenes")]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "skp-list",
									children: categories.map((row, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: `skp-row${index === catIndex ? focus === "cats" ? " skp-row-active" : " skp-row-sel" : ""}`,
										onClick: () => setCategory(index),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "skp-row-main",
											children: row[lang]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "skp-row-count",
											children: row.count
										})]
									}, row.key))
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: `skp-col${focus === "items" ? " skp-col-focus" : ""}`,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "skp-colhead",
									children: [focus === "items" ? "▸ " : "", t("条目", "Items")]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "skp-list",
									children: [rows.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "skp-empty",
										children: t("这个场景还没有提示词", "No prompts in this scene")
									}), rows.map((item, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										"data-skp-item-selected": index === itemIndex ? "true" : void 0,
										className: `skp-row${index === itemIndex ? focus === "items" ? " skp-row-active" : " skp-row-sel" : ""}`,
										onClick: () => selectItem(index),
										onDoubleClick: () => insert(item),
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "skp-row-main",
											children: promptText(item, lang)
										})
									}, item.id))]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: "skp-col",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "skp-colhead",
									children: rightTitle
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "skp-detail",
									children: current ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "skp-prompt",
										children: promptText(current, lang)
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "skp-meta",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "skp-meta-label",
												children: t("作者", "Author")
											}),
											current.author,
											" · ",
											current.date
										] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "skp-meta-label",
											children: t("来源", "Source")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
											className: "skp-link",
											href: current.url,
											target: "_blank",
											rel: "noreferrer",
											children: current.url
										})] })]
									})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "skp-empty",
										children: t("请选择一条提示词", "Select a prompt")
									})
								})]
							})
						]
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "skp-error",
						role: "alert",
						children: error
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "skp-foot",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "skp-foot-hint",
							children: t("双击条目可直接补入", "Double-click an item to insert")
						})
					})
				]
			});
		}
		/** Client plugin entry: service injection, slots, command and styles. */
		const inject = ["slots", "commandUi"];
		function apply(ctx) {
			const controllers = /* @__PURE__ */ new Map();
			const pickerFor = (sessionId) => {
				let controller = controllers.get(sessionId);
				if (!controller) {
					controller = new PickerController();
					controllers.set(sessionId, controller);
				}
				return controller;
			};
			if (typeof document !== "undefined") {
				const style = document.createElement("style");
				style.dataset.skynetPrompt = "picker";
				style.textContent = CSS;
				document.head.appendChild(style);
				ctx.effect(() => () => {
					style.remove();
				}, "dsh-skynet-prompt: styles");
			}
			ctx.inject(["slots"], (scope) => {
				scope.slots.inject("conversation.input.overlay", () => scope.slots.register({
					name: "conversation.input.overlay",
					id: "skynet-prompt-picker",
					order: 20,
					inject: (sessionId) => ({ picker: pickerFor(sessionId) })
				}, PickerOverlay));
				scope.slots.inject("conversation.input.left", () => scope.slots.register({
					name: "conversation.input.left",
					id: "skynet-prompt-button",
					order: 40,
					label: () => "Prompt",
					inject: (sessionId) => ({ picker: pickerFor(sessionId) })
				}, PromptButton));
			});
			ctx.inject(["commandUi"], (scope) => {
				scope.effect(() => scope.commandUi.register({
					name: "p",
					label: () => "skynet-prompt",
					description: () => "选择提示词并插入到光标处 / Insert a prompt at the cursor",
					available: () => true,
					ui: {
						kind: "action",
						run: (session) => {
							pickerFor(session.sessionId).show();
						}
					}
				}), "dsh-skynet-prompt: /p");
			});
		}
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
