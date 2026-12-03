const $ = (selector) => document.querySelector(selector);

const ROLE_ORDER = ["research", "general_coder", "ui_coder", "complex_code"];
const ROLE_LABELS = {
  research: "Research",
  general_coder: "General coder",
  ui_coder: "UI coder",
  complex_code: "Complex code",
};
const ROLE_LABELS_ZH = {
  research: "研究 / 轻量 Agent",
  general_coder: "通用编码",
  ui_coder: "UI 编码",
  complex_code: "复杂代码",
};
const ROLE_SHORT_ZH = {
  research: "研究",
  general_coder: "通用编码",
  ui_coder: "UI 编码",
  complex_code: "复杂代码",
};

const ZH = {
  "Research": "研究 / 轻量 Agent",
  "General coder": "通用编码",
  "UI coder": "UI 编码",
  "Complex code": "复杂代码",
  "Cheap, fast models that can still operate OpenCode tools and long context.": "便宜、快速，同时能操作 OpenCode 工具并处理长上下文的模型。",
  "Best bang for buck among models proven in real coding-agent runs.": "在真实编码 Agent 运行中验证过、性价比最高的模型。",
  "Models with frontend/design evidence as well as reliable coding ability.": "既有前端/设计证据、又有可靠编码能力的模型。",
  "The solver for when the general coder is not enough: highest measured coding and agentic capability, price ignored.": "通用编码不够用时的解题者：被测编码与 Agent 能力最强，不考虑价格。",
  "Regression estimate, not an agent benchmark": "回归估算，不是 Agent 基准测试",
  "Predicted": "预测",
  "LiveBench coding benchmark, separate from AA Coding Agent": "LiveBench 编码基准，与 AA Coding Agent 分开",
  "Model index": "模型指数",
  "Observed model leaderboard signal, not an agent run": "模型榜单观测信号，不是 Agent 运行",
  "Deprecated": "已弃用",
  "New": "新",
  "Ambiguous price": "价格歧义",
  "AA Coding Agent": "AA Coding Agent",
  "AA model index": "AA 模型指数",
  "Limited evidence": "证据有限",
  "Models tracked": "追踪模型数",
  "No candidates": "暂无候选",
  "Best value": "最佳性价比",
  "No model clears the 60-score floor": "没有模型达到 60 分门槛",
  "60+ score only": "仅限 60 分以上",
  "price unknown": "价格未知",
  "Insufficient evidence": "证据不足",
  "No safe recommendation": "暂无安全推荐",
  "Needs more evidence": "需要更多证据",
  "quality": "质量",
  "general": "通用",
  "General intelligence": "通用智能",
  "estimated source": "估算来源",
  "observed source": "观测来源",
  "No benchmark evidence recorded for this model.": "该模型暂无基准证据记录。",
  "This is an observed AA model-index signal, not a Coding Agent run.": "这是 AA 模型指数的观测信号，不是 Coding Agent 运行结果。",
  "The regression cross-checks disagree.": "回归交叉验证结果不一致。",
  "This estimate is outside the fitted intelligence range.": "该估算超出拟合的智能区间。",
  "Provider price matching was ambiguous and was not used for the recommendation.": "供应商价格匹配存在歧义，未用于推荐。",
  "The source marks this model as deprecated.": "来源将该模型标记为弃用。",
  "Measurement": "测量来源",
  "Evidence coverage": "证据覆盖率",
  "Tool support": "工具支持",
  "Image input": "图像输入",
  "Context window": "上下文窗口",
  "Output speed": "输出速度",
  "Projected OpenCode turn": "OpenCode 单轮预估",
  "Benchmark task cost": "基准任务成本",
  "Token price": "Token 价格",
  "Price basis": "计价口径",
  "unknown": "未知",
  "yes": "是",
  "no": "否",
  "verified": "已验证",
  "unsupported": "不支持",
  "benchmark_evidence": "基准推断",
  "high": "高",
  "medium": "中",
  "low": "低",
  "projected_opencode_turn": "按 OpenCode 单轮估算",
  "blended_token_price": "混合 Token 价格",
  "benchmark_task": "按基准任务计",
  "token_price": "按 Token 价格计",
  "Evidence": "证据",
  "Capability and cost": "能力与成本",
  "pts / $1M out": "分 / 百万输出 token",
  "in / 1M tok": "输入 / 百万 tok",
  "out / 1M tok": "输出 / 百万 tok",
  "Search any model": "搜索模型",
  "Search models": "搜索模型",
  "Recommendation role": "推荐角色",
  "Catalog view": "目录视图",
  "Priced": "有价格",
  "All": "全部",
  "Measured": "实测",
  "Evidence type": "证据类型",
  "Sort models": "排序模型",
  "Sort: role score": "排序：角色评分",
  "Sort: coding signal": "排序：编码信号",
  "Sort: quality": "排序：质量",
  "Sort: visual score": "排序：视觉评分",
  "Sort: value": "排序：性价比",
  "Sort: input price": "排序：输入价格",
  "Sort: output price": "排序：输出价格",
  "Sort: name A-Z": "排序：名称 A-Z",
  "Click to sort": "点击排序",
  "Model": "模型",
  "Role score": "角色评分",
  "Quality": "质量",
  "Value": "性价比",
  "In $/1M": "输入 $/百万",
  "Out $/1M": "输出 $/百万",
  "Recommendations are based on benchmark evidence, capability, freshness, and workload cost.": "推荐基于基准证据、能力、时效性和工作负载成本。",
  "No models match. Try another role or evidence filter.": "没有匹配的模型。试试其他角色或证据筛选。",
  "Static snapshot": "静态快照",
  "Live data": "实时数据",
  "off-peak to peak / 1M tok": "低谷至高峰 / 百万 tok",
  "per 1M tokens": "每百万 tokens",
  "tool support is not explicitly verified": "工具支持未明确验证",
  "tool capability is inferred from benchmark evidence": "工具能力由基准证据推断",
  "no dedicated frontend-board score is available; visual score is a proxy": "没有专门的前端榜单分数，视觉分数为代理指标",
  "no provider price is available for the OpenCode workload": "缺少该 OpenCode 工作负载的供应商价格",
  "above the configured workload budget": "超出配置的工作负载预算",
  "coding score is a regression estimate": "编码分数为回归估算",
  "coding signal is from the model index, not an agent run": "编码信号来自模型指数，不是 Agent 运行",
  "provider marks this model deprecated": "供应商已将该模型标记为弃用",
  "no candidate met the configured workload budget": "没有候选满足配置的工作负载预算",
};

let lang = "en";
try {
  const queryLang = new URLSearchParams(location.search).get("lang");
  if (queryLang === "zh" || queryLang === "en") {
    lang = queryLang;
    try {
      localStorage.setItem("amt-lang", queryLang);
    } catch (error) {
      // Storage can be unavailable in private mode; the query parameter still applies.
    }
  } else {
    lang = localStorage.getItem("amt-lang") === "zh" ? "zh" : "en";
  }
} catch (error) {
  lang = "en";
}
const isZh = () => lang === "zh";
const t = (text) => (isZh() && ZH[text]) || text;
function roleLabel(role) {
  return isZh() ? ROLE_LABELS_ZH[role] || ROLE_LABELS[role] : ROLE_LABELS[role];
}

const state = {
  models: [],
  recommendations: {},
  role: "general_coder",
  query: "",
  status: "all",
  sort: "role",
  sortDir: 1,
  view: "curated",
  staticMode: false,
  expanded: new Set(),
};

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function num(value, digits = 1) {
  return value === null || value === undefined || Number.isNaN(Number(value)) ? "—" : Number(value).toFixed(digits);
}

function money(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "—";
  return `$${Number(value).toFixed(Number(value) < 1 ? 3 : 2)}`;
}

function tokenPriceLabel(model) {
  const detail = model.detail || {};
  const schedule = detail.price_schedule;
  if (schedule?.off_peak && schedule?.peak) {
    const offPeak = (schedule.off_peak[0] * 3 + schedule.off_peak[1]) / 4;
    const peak = (schedule.peak[0] * 3 + schedule.peak[1]) / 4;
    return `${money(offPeak)}-${money(peak)}`;
  }
  return money(model.price_mtok);
}

function tokenPriceNote(model) {
  return t(model.detail?.price_schedule ? "off-peak to peak / 1M tok" : "per 1M tokens");
}

function minutes(seconds) {
  if (seconds === null || seconds === undefined || Number.isNaN(Number(seconds))) return "—";
  const mins = Math.round(Number(seconds) / 60);
  return mins < 60 ? `${mins}m` : `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

function measurementLabel(model) {
  switch (model.measurement_type) {
    case "aa_coding_agent": return t("AA Coding Agent");
    case "aa_model_index": return t("AA model index");
    case "predicted_coding_agent": return t("Predicted");
    case "livebench": return "LiveBench";
    default: return t("Limited evidence");
  }
}

function kindOf(model) {
  if (model.measurement_type === "aa_coding_agent") return "measured";
  if (model.measurement_type === "livebench") return "livebench";
  if (model.measurement_type === "predicted_coding_agent") return "estimated";
  return "model-index";
}

function roleData() {
  return state.recommendations[state.role] || { candidates: [], recommended: null };
}

function candidateMap() {
  return new Map((roleData().candidates || []).map((candidate) => [candidate.slug, candidate]));
}

function priceIn(model) {
  return model.detail?.price_input ?? null;
}

function priceOut(model) {
  return model.detail?.price_output ?? null;
}

function roleScoreValue(model) {
  const candidate = candidateMap().get(model.slug);
  return candidate?.role_score ?? model.coding_index ?? null;
}

function qualityValue(model) {
  const candidate = candidateMap().get(model.slug);
  return candidate?.quality_score ?? model.intelligence ?? null;
}

const MIN_VALUE_SCORE = 60;

function valueScore(model) {
  const out = priceOut(model);
  const score = roleScoreValue(model);
  if (out === null || out === undefined || Number(out) <= 0) return null;
  if (score === null || score === undefined || Number(score) < MIN_VALUE_SCORE) return null;
  return Number(score) / Number(out);
}

function isPriced(model) {
  return priceIn(model) !== null || priceOut(model) !== null;
}

function badges(model) {
  const output = [];
  const kind = kindOf(model);
  if (kind === "estimated") output.push(`<span class="badge est" title="${esc(t("Regression estimate, not an agent benchmark"))}">${t("Predicted")}</span>`);
  if (kind === "livebench") output.push(`<span class="badge lb" title="${esc(t("LiveBench coding benchmark, separate from AA Coding Agent"))}">LiveBench</span>`);
  if (kind === "model-index") output.push(`<span class="badge warn" title="${esc(t("Observed model leaderboard signal, not an agent run"))}">${t("Model index")}</span>`);
  if (model.deprecated) output.push(`<span class="badge warn">${t("Deprecated")}</span>`);
  if (model.is_new) output.push(`<span class="badge new">${t("New")}</span>`);
  if (model.detail?.identity_status === "ambiguous_price_match") output.push(`<span class="badge warn">${t("Ambiguous price")}</span>`);
  return output.join("");
}

function filteredModels() {
  let models = [...state.models];
  if (state.query) {
    const query = state.query.toLowerCase();
    models = models.filter((model) => String(model.name || "").toLowerCase().includes(query));
  }
  if (state.status !== "all") models = models.filter((model) => kindOf(model) === state.status);
  if (state.view === "curated") {
    const hasScore = (model) => model.coding_index !== null && model.coding_index !== undefined || model.intelligence !== null && model.intelligence !== undefined;
    models = models.filter((model) => isPriced(model) && hasScore(model));
  }
  const sortValue = (model, key) => {
    switch (key) {
      case "role":
        return roleScoreValue(model);
      case "general":
        return qualityValue(model);
      case "value":
        return valueScore(model);
      case "in":
        return priceIn(model);
      case "out":
        return priceOut(model);
      case "coding":
        return model.coding_index ?? null;
      case "visual":
        return model.vision ?? null;
      case "name":
        return String(model.name || "").toLowerCase();
      default:
        return roleScoreValue(model);
    }
  };
  const ascending = state.sort === "in" || state.sort === "out" || state.sort === "name";
  models.sort((a, b) => {
    if (state.sort === "name") return sortValue(a, "name").localeCompare(sortValue(b, "name")) * state.sortDir;
    const av = sortValue(a, state.sort);
    const bv = sortValue(b, state.sort);
    const aMissing = av === null || av === undefined || Number.isNaN(av);
    const bMissing = bv === null || bv === undefined || Number.isNaN(bv);
    if (aMissing && bMissing) return 0;
    if (aMissing) return 1;
    if (bMissing) return -1;
    return (bv - av) * (ascending ? -1 : 1) * state.sortDir;
  });
  return models;
}

function statCards() {
  const pool = state.models.filter((model) => isPriced(model));
  const topScore = [...pool].sort((a, b) => (roleScoreValue(b) ?? -1) - (roleScoreValue(a) ?? -1))[0];
  const valuePool = pool.filter((model) => (roleScoreValue(model) ?? -1) >= MIN_VALUE_SCORE);
  const topValue = [...valuePool].sort((a, b) => (valueScore(b) ?? -1) - (valueScore(a) ?? -1))[0];
  const topScoreValue = roleScoreValue(topScore);
  const topValueScore = valueScore(topValue);
  const topValueOut = priceOut(topValue);
  const valueMeta = topValue && topValueScore !== null
    ? `${esc(topValue.name)} · ${money(topValueOut)}${isZh() ? "/百万输出" : "/1M out"}`
    : t("No model clears the 60-score floor");
  const shortRole = isZh() ? ROLE_SHORT_ZH[state.role] : ROLE_LABELS[state.role];
  return `<section class="stat-cards">
    <div class="stat-card"><span class="lbl">${t("Models tracked")}</span><b class="big">${state.models.length}</b><small>${isZh() ? `${pool.length} 个有评分和价格` : `${pool.length} with score and price`}</small></div>
    <div class="stat-card"><span class="lbl">${isZh() ? `最高 ${shortRole} 评分` : `Top ${shortRole} score`}</span><b class="big accent">${topScore ? num(topScoreValue) : "—"}</b><small>${topScore ? esc(topScore.name) : t("No candidates")}</small></div>
    <div class="stat-card"><span class="lbl">${t("Best value")}</span><b class="big gold">${topValueScore !== null ? num(topValueScore) : "—"}</b><small>${valueMeta} · ${t("60+ score only")}</small></div>
  </section>`;
}

function roleCard(role) {
  const block = state.recommendations[role] || {};
  const model = block.recommended;
  const active = state.role === role ? "active" : "";
  const cost = model?.projected_cost_usd !== null && model?.projected_cost_usd !== undefined
    ? `${money(model.projected_cost_usd)}${isZh() ? "/轮" : "/turn"}`
    : t("price unknown");
  const warning = model?.warnings?.[0] ? t(model.warnings[0]) : block.description ? t(block.description) : t("Insufficient evidence");
  return `<button class="pick-card ${active}" data-role="${role}">
    <span class="pick-label">${esc(roleLabel(role))}</span>
    <strong>${esc(model?.name || t("No safe recommendation"))}</strong>
    <span class="pick-meta">${model ? (isZh() ? `${num(model.quality_score)} 质量 · ${cost}` : `${num(model.quality_score)} quality · ${cost}`) : t("Needs more evidence")}</span>
    <small>${esc(warning)}</small>
  </button>`;
}

function picksBar() {
  return `<section class="picks">${ROLE_ORDER.map(roleCard).join("")}</section>`;
}

function kindLabel(source, kind) {
  if (kind === "livebench_coding") return "LiveBench coding";
  if (kind === "livebench_agentic") return "LiveBench agentic";
  if (kind === "livebench_reasoning") return "LiveBench reasoning";
  if (kind === "aider_polyglot") return "Aider polyglot";
  if (kind === "evalplus") return "EvalPlus";
  if (kind === "tbench") return "Terminal-Bench";
  if (kind === "deepswe") return "DeepSWE";
  if (kind === "gorilla") return "BFCL tool use";
  if (kind && kind.startsWith("arena_")) return `Arena ${kind.replace("arena_", "")}`;
  if (kind && kind.startsWith("swebench_")) return `SWE-bench ${kind.replace("swebench_", "")}`;
  return source;
}

function rawValue(kind, raw) {
  if (raw === null || raw === undefined) return "—";
  return kind && kind.startsWith("arena_") ? String(Math.round(raw)) : num(raw, 1);
}

function detailHtml(model) {
  const detail = model.detail || {};
  const components = model.components || {};
  const candidate = candidateMap().get(model.slug);
  const benchmarkRows = [];
  for (const [lane, block] of Object.entries(components)) {
    if (!block || typeof block !== "object") continue;
    if (lane === "coding_agent" || lane === "intelligence") {
      benchmarkRows.push({ label: lane === "coding_agent" ? t("AA Coding Agent") : t("General intelligence"), value: block.value, note: block.estimated ? t("estimated source") : t("observed source") });
      continue;
    }
    for (const source of block.sources || []) {
      benchmarkRows.push({ label: kindLabel(source.source, source.kind), value: rawValue(source.kind, source.raw), note: source.name });
    }
  }
  const benchmarkHtml = benchmarkRows.length
    ? benchmarkRows.slice(0, 16).map((row) => `<div class="bench-row"><span>${esc(row.label)}</span><b>${esc(String(row.value))}</b><small>${esc(row.note || "")}</small></div>`).join("")
    : `<div class="drawer-note">${t("No benchmark evidence recorded for this model.")}</div>`;
  const warnings = [];
  if (model.measurement_type === "predicted_coding_agent") {
    const band = num(detail.band_points ?? model.band, 1);
    warnings.push(isZh() ? `预测编码分数，不确定度 ±${band} 分。` : `Predicted coding score with +/-${band} points uncertainty.`);
  }
  if (model.measurement_type === "aa_model_index") warnings.push(t("This is an observed AA model-index signal, not a Coding Agent run."));
  if (detail.agrees === false) warnings.push(t("The regression cross-checks disagree."));
  if (detail.extrapolated) warnings.push(t("This estimate is outside the fitted intelligence range."));
  if (detail.identity_status === "ambiguous_price_match") warnings.push(t("Provider price matching was ambiguous and was not used for the recommendation."));
  if (model.deprecated) warnings.push(t("The source marks this model as deprecated."));
  if (candidate?.warnings?.length) warnings.push(...candidate.warnings.map((warning) => t(warning)));
  const warningsHtml = warnings.length ? `<div class="detail-warnings">${[...new Set(warnings)].map((warning) => `<div class="drawer-warning">${esc(warning)}</div>`).join("")}</div>` : "";
  const toolSupport = candidate?.supports_tools || (model.supports_tools === true ? "verified" : "unknown");
  const imageInput = model.accepts_image === null || model.accepts_image === undefined ? t("unknown") : model.accepts_image ? t("yes") : t("no");
  return `<div class="detail">
    <div class="detail-grid">
      <div class="detail-block"><h4>${t("Evidence")}</h4><div class="bench-grid">${benchmarkHtml}</div></div>
      <div class="detail-block"><h4>${t("Capability and cost")}</h4>
        <div class="spec-grid">
          <div class="spec-row"><span>${t("Measurement")}</span><b>${esc(measurementLabel(model))}</b></div>
          <div class="spec-row"><span>${t("Evidence coverage")}</span><b>${model.coverage !== null && model.coverage !== undefined ? `${num(model.coverage * 100, 0)}%` : "—"}</b></div>
          <div class="spec-row"><span>${t("Tool support")}</span><b>${esc(t(toolSupport))}</b></div>
          <div class="spec-row"><span>${t("Image input")}</span><b>${esc(imageInput)}</b></div>
          <div class="spec-row"><span>${t("Context window")}</span><b>${model.context_window ? `${Math.round(model.context_window / 1000)}k tokens` : "—"}</b></div>
          <div class="spec-row"><span>${t("Output speed")}</span><b>${model.output_speed ? `${num(model.output_speed, 0)} tok/s` : "—"}</b></div>
          <div class="spec-row"><span>${t("Projected OpenCode turn")}</span><b>${candidate?.projected_cost_usd !== null && candidate?.projected_cost_usd !== undefined ? money(candidate.projected_cost_usd) : "—"}</b></div>
          <div class="spec-row"><span>${t("Benchmark task cost")}</span><b>${money(model.cost_task)}</b></div>
          <div class="spec-row"><span>${t("Token price")}</span><b>${tokenPriceLabel(model)}</b></div>
          <div class="spec-row"><span>${t("Price basis")}</span><b>${esc(t(model.cost_basis || "unknown"))}</b></div>
        </div>
        ${warningsHtml}
      </div>
    </div>
  </div>`;
}

function rowHtml(model, rank) {
  const kind = kindOf(model);
  const candidate = candidateMap().get(model.slug);
  const parts = String(model.name || "").split(" - ");
  const harness = parts.length > 1 ? parts[0] : "";
  const modelName = parts.length > 1 ? parts.slice(1).join(" - ") : String(model.name || "");
  const expanded = state.expanded.has(model.slug);
  const mainValue = candidate?.role_score ?? model.coding_index;
  const mainNote = candidate ? (isZh() ? `${roleLabel(state.role)}评分` : `${ROLE_LABELS[state.role]} score`) : measurementLabel(model);
  const secondaryValue = candidate?.quality_score ?? model.intelligence;
  const secondaryNote = candidate ? t("quality") : t("general");
  const value = valueScore(model);
  const inPrice = priceIn(model);
  const outPrice = priceOut(model);
  return `<div class="mgroup">
    <article class="row ${kind === "estimated" ? "est-row" : ""} ${kind === "livebench" ? "lb-row" : ""} ${expanded ? "open" : ""}" data-slug="${esc(model.slug)}" tabindex="0" role="button" aria-expanded="${expanded}">
      <span class="rank">${rank}</span>
      <div class="model"><strong>${esc(modelName)}</strong>${harness ? `<span class="harness">${esc(harness)}</span>` : ""}${badges(model)}</div>
      <div class="cell score-cell"><b>${num(mainValue)}</b><small>${esc(mainNote)}</small></div>
      <div class="cell cell-quality"><b>${num(secondaryValue)}</b><small>${esc(secondaryNote)}</small></div>
      <div class="cell value-cell"><b>${value !== null && value !== undefined ? num(value) : "—"}</b><small>${t("pts / $1M out")}</small></div>
      <div class="cell mono-cell cell-in"><b>${inPrice !== null && inPrice !== undefined ? money(inPrice) : "—"}</b><small>${t("in / 1M tok")}</small></div>
      <div class="cell mono-cell cell-out"><b>${outPrice !== null && outPrice !== undefined ? money(outPrice) : "—"}</b><small>${t("out / 1M tok")}</small></div>
      <div class="expand">${expanded ? "−" : "+"}</div>
    </article>
    ${expanded ? detailHtml(model) : ""}
  </div>`;
}

function headCell(key, label) {
  const cls = { general: "cell-quality", value: "cell-value", in: "cell-in", out: "cell-out" }[key] || "";
  const active = state.sort === key;
  const arrow = active ? (state.sortDir === 1 ? " ▼" : " ▲") : "";
  return `<button class="head-cell ${cls} ${active ? "active" : ""}" data-sort-key="${key}" title="${esc(t("Click to sort"))}">${label}${arrow}</button>`;
}

function controls() {
  const roleButtons = ROLE_ORDER.map((role) => `<button class="filter-button mode-button ${state.role === role ? "active" : ""}" data-role="${role}">${roleLabel(role)}</button>`).join("");
  const statusButton = (status, label) => `<button class="filter-button ${state.status === status ? "active" : ""}" data-status="${status}">${label}</button>`;
  const viewButton = (view, label) => `<button class="filter-button ${state.view === view ? "active" : ""}" data-view="${view}">${label}</button>`;
  return `<section class="controls">
    <label class="search-wrap"><span>⌕</span><input id="model-search" type="search" placeholder="${esc(t("Search any model"))}" value="${esc(state.query)}" aria-label="${esc(t("Search models"))}"></label>
    <div class="filter-group" role="group" aria-label="${esc(t("Recommendation role"))}">${roleButtons}</div>
    <div class="filter-group" role="group" aria-label="${esc(t("Catalog view"))}">${viewButton("curated", t("Priced"))}${viewButton("all", `${t("All")} ${state.models.length}`)}</div>
    <div class="filter-group" role="group" aria-label="${esc(t("Evidence type"))}">${statusButton("all", t("All"))}${statusButton("measured", t("Measured"))}${statusButton("model-index", t("Model index"))}${statusButton("estimated", t("Predicted"))}${statusButton("livebench", "LiveBench")}</div>
    <select class="sort-select" id="sort-select" aria-label="${esc(t("Sort models"))}">
      <option value="role" ${state.sort === "role" ? "selected" : ""}>${t("Sort: role score")}</option>
      <option value="coding" ${state.sort === "coding" ? "selected" : ""}>${t("Sort: coding signal")}</option>
      <option value="general" ${state.sort === "general" ? "selected" : ""}>${t("Sort: quality")}</option>
      <option value="visual" ${state.sort === "visual" ? "selected" : ""}>${t("Sort: visual score")}</option>
      <option value="value" ${state.sort === "value" ? "selected" : ""}>${t("Sort: value")}</option>
      <option value="in" ${state.sort === "in" ? "selected" : ""}>${t("Sort: input price")}</option>
      <option value="out" ${state.sort === "out" ? "selected" : ""}>${t("Sort: output price")}</option>
      <option value="name" ${state.sort === "name" ? "selected" : ""}>${t("Sort: name A-Z")}</option>
    </select>
  </section>`;
}

function render() {
  const rows = filteredModels();
  const recommendation = roleData();
  const budget = recommendation.budget_usd !== null && recommendation.budget_usd !== undefined
    ? (isZh() ? ` 默认预算：${money(recommendation.budget_usd)}/轮。` : ` Default budget: ${money(recommendation.budget_usd)}/turn.`)
    : (isZh() ? " 价格不是该角色的优化目标。" : " Price is not part of this role's objective.");
  const listHead = `<div class="list-head"><span class="rank">#</span>${headCell("name", t("Model"))}${headCell("role", t("Role score"))}${headCell("general", t("Quality"))}${headCell("value", t("Value"))}${headCell("in", t("In $/1M"))}${headCell("out", t("Out $/1M"))}<span class="expand-head"></span></div>`;
  const description = recommendation.description || "Recommendations are based on benchmark evidence, capability, freshness, and workload cost.";
  const suffix = isZh()
    ? " 推荐会区分实测 Agent 运行、模型指数信号、基准支持和回归预测。"
    : " Recommendations distinguish measured agent runs, model-index signals, benchmark support, and regression predictions.";
  const radarNote = isZh()
    ? `显示 ${rows.length} / ${state.models.length} 个模型${state.view === "curated" ? "（仅显示有价格的模型——切换到「全部」查看完整目录）" : ""}。性价比 = 每百万输出 token 的角色评分。推荐由服务端根据基准证据和配置的 OpenCode 工作负载计算。`
    : `${rows.length} of ${state.models.length} models shown${state.view === "curated" ? " (priced only — switch to All to see the full catalog)" : ""}. Value = role score per $1M of output tokens. Recommendations are calculated server-side from benchmark lanes and the configured OpenCode workload.`;
  $("#app").innerHTML = `<section class="page">
    <div class="page-head">
      <h1>${isZh() ? "为实际工作<br>选一个模型。" : "Pick a model<br>for the actual job."}</h1>
      <p>${esc(t(description))}${esc(budget)}${esc(suffix)}</p>
    </div>
    ${statCards()}
    ${picksBar()}
    ${controls()}
    ${listHead}
    <div class="list">${rows.length ? rows.map((model, index) => rowHtml(model, index + 1)).join("") : `<div class="empty-state">${t("No models match. Try another role or evidence filter.")}</div>`}</div>
    <p class="radar-note">${radarNote}</p>
  </section>`;
  wireEvents();
}

function wireEvents() {
  const search = $("#model-search");
  if (search) search.addEventListener("input", (event) => {
    state.query = event.target.value;
    render();
    $("#model-search")?.focus();
  });
  document.querySelectorAll("[data-role]").forEach((button) => button.addEventListener("click", () => { state.role = button.dataset.role; state.sort = "role"; state.sortDir = 1; render(); }));
  document.querySelectorAll("[data-status]").forEach((button) => button.addEventListener("click", () => { state.status = button.dataset.status; render(); }));
  document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => { state.view = button.dataset.view; render(); }));
  const sort = $("#sort-select");
  if (sort) sort.addEventListener("change", (event) => { state.sort = event.target.value; state.sortDir = 1; render(); });
  document.querySelectorAll("[data-sort-key]").forEach((head) => head.addEventListener("click", () => {
    const key = head.dataset.sortKey;
    if (state.sort === key) state.sortDir *= -1;
    else { state.sort = key; state.sortDir = 1; }
    render();
  }));
  document.querySelectorAll("[data-slug]").forEach((row) => {
    row.addEventListener("click", () => {
      const slug = row.dataset.slug;
      if (state.expanded.has(slug)) state.expanded.delete(slug);
      else state.expanded.add(slug);
      render();
    });
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        row.click();
      }
    });
  });
}

function updateHeader() {
  const recommendation = roleData();
  $("#last-update").textContent = state.staticMode ? t("Static snapshot") : t("Live data");
  $("#footer-updated").textContent = isZh()
    ? `${state.models.length} 个模型 · ${recommendation.recommended ? `推荐：${recommendation.recommended.name}` : "暂无推荐"}`
    : `${state.models.length} models · ${recommendation.recommended ? `recommended: ${recommendation.recommended.name}` : "no recommendation"}`;
}

function applyChrome() {
  document.documentElement.lang = isZh() ? "zh-CN" : "en";
  document.title = isZh() ? "AI 模型选择器 | 按角色推荐" : "AI Model Picker | Role-based recommendations";
  const tagline = $("#footer-tagline");
  if (tagline) tagline.textContent = isZh() ? "证据优先，为每类工作给出推荐。" : "Evidence first. A recommendation for each kind of work.";
}

function wireLangToggle() {
  const button = $("#lang-toggle");
  if (!button) return;
  const sync = () => {
    button.textContent = isZh() ? "EN" : "中文";
    button.title = isZh() ? "Switch to English" : "切换到中文";
  };
  sync();
  button.addEventListener("click", () => {
    lang = isZh() ? "en" : "zh";
    try {
      localStorage.setItem("amt-lang", lang);
    } catch (error) {
      // Storage can be unavailable in private mode; the toggle still works for this session.
    }
    try {
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    } catch (error) {
      // Ignore URL update failures.
    }
    sync();
    applyChrome();
    render();
    updateHeader();
  });
}

async function loadData() {
  try {
    const statusResponse = await fetch("/api/status");
    if (!statusResponse.ok) throw new Error("Static mode");
    const [models, recommendations] = await Promise.all([
      fetch("/api/views/models").then((response) => response.json()),
      fetch("/api/recommendations").then((response) => response.json()),
    ]);
    state.models = models || [];
    state.recommendations = recommendations || {};
  } catch {
    state.staticMode = true;
    const data = await fetch("data.json", { cache: "no-store" }).then((response) => response.json());
    state.models = data.models || [...(data.coding || []), ...(data.est || []), ...(data.livebench || [])];
    state.recommendations = data.recommendations || {};
  }
  updateHeader();
  render();
}

wireLangToggle();
applyChrome();
loadData();
