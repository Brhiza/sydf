import { B as kn, z as Bn, A as Tn, K as In } from "./calendar-B2sdi6Qs.js";
function K(n, s = 10, l = 98) {
  return Math.max(s, Math.min(l, Math.round(n)));
}
function zn(n, s) {
  if (!n.length) return "";
  const l = n.map((r) => {
    const i = `${r.label}：口径重心＝${r.ruleFocus}；本盘核验：${r.findings.join("；")}。`;
    if (!r.structuredVerdict) return i;
    const $ = r.structuredVerdict, a = typeof $.score == "number" ? `[量化分=${$.score}/100]` : "";
    return `${i}｜结构化裁定：[立场=${$.stance}][焦点=${$.primaryFocus}]${a} ${$.keyConclusion}`;
  }).join(`
`), e = s != null && s.trim() ? `
${s.trim()}` : "";
  return `【流派算法口径核验】
${l}${e}`;
}
const En = Tn, dn = In;
function sn(n, s) {
  return !n || !s ? "未明" : n === s ? "比和" : En[n] === s ? "主生客" : En[s] === n ? "客生主" : dn[n] === s ? "主克客" : dn[s] === n ? "客克主" : "未明";
}
const mn = {
  乾: "金",
  兑: "金",
  离: "火",
  震: "木",
  巽: "木",
  坎: "水",
  艮: "土",
  坤: "土"
}, cn = kn, xn = Bn, Nn = /* @__PURE__ */ new Set(["子丑", "丑子", "寅亥", "亥寅", "卯戌", "戌卯", "辰酉", "酉辰", "巳申", "申巳", "午未", "未午"]), An = /* @__PURE__ */ new Set(["子午", "午子", "丑未", "未丑", "寅申", "申寅", "卯酉", "酉卯", "辰戌", "戌辰", "巳亥", "亥巳"]);
function Sn(n, s) {
  const l = sn(n, s);
  return l === "比和" ? "体用比和（助益顺和）" : l === "客生主" ? "用生体（得外助力·偏吉）" : l === "主克客" ? "体克用（主动可控·劳而有成）" : l === "主生客" ? "体生用（耗泄付出·进缓）" : l === "客克主" ? "用克体（受制承压·防阻）" : "体用五行持平";
}
function Mn(n, s) {
  const l = sn(n, s);
  return l === "比和" || l === "客生主" || l === "主克客" ? "吉" : l === "客克主" ? "阻" : "平";
}
function Un(n, s) {
  var U, h, A;
  const l = [...new Set(s != null ? s : [])], e = n.tiGua.element || mn[n.tiGua.name] || "", r = n.yongGua.element || mn[n.yongGua.name] || "", i = n.movingYao.position > 3, $ = n.changedHexagram ? i ? n.changedHexagram.upper : n.changedHexagram.lower : "", a = (U = mn[$]) != null ? U : "", c = n.interHexagram && (h = mn[n.interHexagram.upper]) != null ? h : "", M = n.interHexagram && (A = mn[n.interHexagram.lower]) != null ? A : "", S = Mn(e, r), C = a ? Mn(e, a) : S, P = !!(n.analysis.tiSeason && /旺|相/.test(n.analysis.tiSeason)), Y = !!(n.analysis.tiSeason && /休|囚|死/.test(n.analysis.tiSeason)), w = S === "吉" && C === "吉" ? Y ? "主变皆扶助体卦，虽月令体气偏弱仍可借外力顺成" : "主变皆利体卦，体旺用扶，事态推进顺畅可成" : S === "阻" && C === "吉" ? "初起受制而变卦转扶体卦，属先难后易、中后段见转机之象" : S === "吉" && C === "阻" ? "初势虽顺而变卦转克体卦，属先易后难，须防后劲不足或尾段生变" : S === "阻" && C === "阻" ? P ? "用变皆克体而体卦得月令之气，主阻力显著但尚能顶压周旋，宜缓不宜急" : "主变皆克体且体气失令，阻力偏重，宜守避止损、待旺时再图" : C === "吉" ? "初段耗泄持平而终局得变卦扶助，宜先蓄力投入再收成果" : C === "阻" ? "初段耗力而终局承压，须控制投入边界以防徒耗" : "全盘体用耗泄平衡，主缓慢推进、以稳取胜", B = n.interHexagram ? `互卦上${n.interHexagram.upper}(${c})下${n.interHexagram.lower}(${M})对体呈「${Sn(e, c)}／${Sn(e, M)}」` : `互卦${n.interName}主中程隐性酝酿与过程转折`, b = $ ? `变卦之用${$}(${a})对体呈「${Sn(e, a)}」` : `变卦${n.changedName}定最终归宿`, O = n.movingYao.position === 1 ? "初爻发动主事态萌芽起手，宜早作布局" : n.movingYao.position === 2 || n.movingYao.position === 5 ? `第${n.movingYao.position}爻居中得位发动，主核心枢纽转化、主线明朗` : n.movingYao.position === 3 || n.movingYao.position === 4 ? `第${n.movingYao.position}爻居内外卦交界发动，主过渡转折、多生反复需稳控节奏` : "上爻发动主事态近尾声或物极必反，宜收口防变", z = (d, I) => {
    const Q = sn(d, I);
    return Q === "客生主" ? 88 : Q === "比和" ? 80 : Q === "主克客" ? 68 : Q === "主生客" ? 48 : Q === "客克主" ? 26 : 55;
  }, y = z(e, r), T = n.interHexagram ? Math.round((z(e, c) + z(e, M)) / 2) : 55, j = a ? z(e, a) : y, R = P ? 8 : Y ? -8 : 0, H = K(y * 0.3 + T * 0.25 + j * 0.45 + R), E = K(y * 0.25 + T * 0.45 + j * 0.3 + (j > y ? 6 : j < y ? -6 : 0)), q = n.movingYao.position === 2 || n.movingYao.position === 5 ? 8 : n.movingYao.position === 3 || n.movingYao.position === 4 ? -5 : 0, g = K(y * 0.2 + j * 0.65 + T * 0.15 + q), u = (d, I) => d >= 72 ? `${I}·偏吉可成` : d >= 52 ? `${I}·平势缓进` : `${I}·偏阻宜守`, m = [], N = [];
  return S === "吉" && m.push(`主卦体用偏利（${n.analysis.tiYongRaw}）`), S === "阻" && N.push(`主卦用克体受制（${n.analysis.tiYongRaw}）`), C === "吉" && m.push(`变卦终局扶体（${$ || n.changedName}）`), C === "阻" && N.push(`变卦终局克体（${$ || n.changedName}）`), P && m.push(`体卦得月令${n.analysis.tiSeason}`), Y && N.push(`体卦失令（${n.analysis.tiSeason}）`), l.map((d) => {
    if (d === "tiyong")
      return {
        school: d,
        label: "体用生克派口径",
        ruleFocus: "以体卦为主、用卦为客，逐段裁定主/互/变体用生克比和与月令旺衰成败",
        findings: [
          `主卦：体卦${n.tiGua.name}（${e}${n.analysis.tiSeason ? `·月令${n.analysis.tiSeason}` : ""}）与用卦${n.yongGua.name}（${r}）呈「${n.analysis.tiYongRaw}」`,
          `过程与终局：${B}；${b}`,
          `综合裁定：${w}${n.analysis.timelineTrend ? `（阶段总势：${n.analysis.timelineTrend.trend}）` : ""}`
        ],
        structuredVerdict: {
          stance: u(H, "体用三段生克"),
          primaryFocus: "主互变体用生克与体气旺衰",
          favorableSignals: m.length ? m : ["体用耗泄持平"],
          riskSignals: N,
          score: H,
          keyConclusion: `本(${y})→互(${T})→变(${j})三段体用综合${H}分；${w}`
        }
      };
    if (d === "xiangshu") {
      const I = j > y + 8 ? "先抑后扬" : j < y - 8 ? "先扬后抑" : "全程平推";
      return {
        school: d,
        label: "象数互变派口径",
        ruleFocus: "重本卦起点、互卦隐性过程转折、变卦终局归宿与八宫物象连动",
        findings: [
          `演进链：本卦${n.originalName}（现状）→ 互卦${n.interName}（中程暗流）→ 变卦${n.changedName}（终局落点）`,
          `动爻落第${n.movingYao.position}爻（${i ? "上卦动、下卦为体，主外境/对方先行变化" : "下卦动、上卦为体，主内因/基础层面先行启动"}）；${B}`,
          `转折要点：${w}`
        ],
        structuredVerdict: {
          stance: u(E, `象数演进(${I})`),
          primaryFocus: "本互变过程转折与内外动向",
          favorableSignals: [
            ...T >= 65 ? [`互卦中程顺势(${n.interName})`] : [],
            ...j > y ? ["终局优于起点"] : [],
            ...m.slice(0, 2)
          ],
          riskSignals: [
            ...T < 45 ? [`互卦中程隐阻(${n.interName})`] : [],
            ...j < y ? ["后段势能回落"] : [],
            ...N.slice(0, 2)
          ],
          score: E,
          keyConclusion: `${i ? "外境先动" : "内因先动"}、演进呈「${I}」，互卦中程权重分${T}，综合${E}分。`
        }
      };
    }
    return {
      school: d,
      label: "爻辞动变派口径",
      ruleFocus: "结合动爻爻位进退、体用生克与《周易》对应动爻爻辞参断节奏",
      findings: [
        `动爻为${n.originalName}第${n.movingYao.position}爻（之卦${n.changedName}）：${O}`,
        ...n.movingYao.text ? [`动爻标志：${n.movingYao.text}`] : [],
        `动变指向：${b}；${w}`
      ],
      structuredVerdict: {
        stance: u(g, `第${n.movingYao.position}爻动变`),
        primaryFocus: "动爻爻位进退与之卦归宿",
        favorableSignals: [
          ...q > 0 ? [`第${n.movingYao.position}爻居中得位`] : [],
          ...C === "吉" ? [`之卦${n.changedName}归宿扶体`] : []
        ],
        riskSignals: [
          ...q < 0 ? [`第${n.movingYao.position}爻居交界易反复`] : [],
          ...C === "阻" ? [`之卦${n.changedName}终局克体`] : []
        ],
        score: g,
        keyConclusion: `${O}；动变终局分${g}分。`
      }
    };
  });
}
const yn = /* @__PURE__ */ new Set(["贵人", "青龙", "六合", "太常", "太阴", "天后"]), Cn = /* @__PURE__ */ new Set(["白虎", "玄武", "螣蛇", "腾蛇", "朱雀", "勾陈", "天空"]);
function Qn(n, s) {
  var d, I, Q, J, nn, tn, rn, on, Z, an, un, ln, p, _, x, V;
  const l = [...new Set(s != null ? s : [])], [e, r, i] = n.threeTransmissions, $ = new Set((d = n.xunKong) != null ? d : []), a = (J = (Q = (I = n.ganzhi) == null ? void 0 : I.day) == null ? void 0 : Q[0]) != null ? J : "", c = (nn = xn[a]) != null ? nn : "", M = e && (tn = cn[e.branch]) != null ? tn : "", S = r && (rn = cn[r.branch]) != null ? rn : "", C = i && (on = cn[i.branch]) != null ? on : "", P = e ? $.has(e.branch) : !1, Y = i ? $.has(i.branch) : !1, w = sn(M, S), B = sn(S, C), b = c && C ? sn(c, C) : "未明", O = e ? yn.has(e.god) : !1, z = i ? yn.has(i.god) : !1, y = i ? Cn.has(i.god) : !1, T = (() => {
    const o = [];
    return w === "主生客" && B === "主生客" ? o.push("三传顺生递进，势能由初向末汇聚") : w === "客生主" && B === "客生主" ? o.push("三传逆生回护，主后段反哺起点") : w === "主克客" || B === "主克客" ? o.push("传间见克，推进过程存在折损或节奏切换") : o.push("三传气机平缓过渡，重初末落点定性"), P && Y ? o.push("初末皆落旬空，主起止虚浮，须待出空填实方见实效") : P ? o.push(`初传${e == null ? void 0 : e.branch}落空，主开端犹豫或条件未齐，中末段渐入正轨`) : Y && o.push(`末传${i == null ? void 0 : i.branch}落空，主虎头蛇尾或收口落空，须防尾段变数`), b === "客生主" || b === "比和" ? o.push(`末传${i == null ? void 0 : i.branch}(${C})生扶日干${a}(${c})，终局向我得助`) : b === "客克主" ? o.push(`末传${i == null ? void 0 : i.branch}(${C})克制日干${a}(${c})，终局承压宜早留退路`) : b === "主克客" ? o.push(`日干克末传${i == null ? void 0 : i.branch}，终局可凭主动把控收束`) : b === "主生客" && o.push(`日干生末传${i == null ? void 0 : i.branch}，终局偏重持续投入与耗力`), o.join("；");
  })(), j = (Z = n.fourLessons) == null ? void 0 : Z[0], R = (an = n.fourLessons) == null ? void 0 : an[2], H = j && R ? (() => {
    var L, k;
    const o = j.upper, f = R.upper, v = sn((L = cn[o]) != null ? L : "", (k = cn[f]) != null ? k : ""), D = [
      v === "比和" ? "干上支上比和（主客同气）" : v === "客生主" ? "支上生干上（事来就我·偏利）" : v === "主生客" ? "干上生支上（我往就事·偏耗）" : v === "主克客" ? "干上克支上（我方主动控局）" : v === "客克主" ? "支上克干上（外境/对方牵制）" : "干支上神平势"
    ];
    return Nn.has(`${o}${f}`) && D.push("干支上神六合（易达成协议）"), An.has(`${o}${f}`) && D.push("干支上神六冲（主客分歧或变动）"), `干上${o}(${j.god})与支上${f}(${R.god})：${D.join("、")}`;
  })() : "", E = n.threeTransmissions.filter((o) => yn.has(o.god)).map((o) => `${o.branch}(${o.god})`), q = n.threeTransmissions.filter((o) => Cn.has(o.god)).map((o) => `${o.branch}(${o.god})`), g = Y || b === "客克主" && y ? "终局偏阻或易落空，宜重防范与阶段止损" : (b === "客生主" || b === "比和") && z && !Y ? "末传吉将生扶不空，整体走势偏吉可成" : P && z ? "初空末吉，先缓后成，待出空填实发力" : O && y ? "初吉末滞，宜趁前段落实核心成果、防后段反复" : "三传吉凶互见，宜以中末传落点与日干生克权衡进退";
  let u = 58;
  w === "主生客" && B === "主生客" ? u += 14 : w === "客生主" && B === "客生主" ? u += 8 : (w === "主克客" || B === "主克客") && (u -= 8), b === "客生主" || b === "比和" ? u += 14 : b === "主克客" ? u += 6 : b === "客克主" ? u -= 14 : b === "主生客" && (u -= 4), z && (u += 8), y && (u -= 8), P && (u -= 6), Y && (u -= 14), u = K(u);
  let m = 56;
  if (j && R) {
    const o = sn((un = cn[j.upper]) != null ? un : "", (ln = cn[R.upper]) != null ? ln : "");
    o === "客生主" || o === "比和" ? m += 14 : o === "主克客" ? m += 6 : o === "客克主" ? m -= 12 : o === "主生客" && (m -= 5), Nn.has(`${j.upper}${R.upper}`) && (m += 10), An.has(`${j.upper}${R.upper}`) && (m -= 10);
  }
  Y && (m -= 10), b === "客生主" || b === "比和" ? m += 8 : b === "客克主" && (m -= 10), m = K(m);
  let N = 56 + E.length * 10 - q.length * 10;
  P && (N -= 5), Y && (N -= 12), n.noblemanBranch && !$.has(n.noblemanBranch) && (N += 6), N = K(N);
  const U = (o, f) => o >= 70 ? `${f}·走势偏吉` : o >= 50 ? `${f}·吉凶互见` : `${f}·终局偏阻`, h = [], A = [];
  return (b === "客生主" || b === "比和") && h.push(`末传${(p = i == null ? void 0 : i.branch) != null ? p : ""}生扶日干`), E.length && h.push(`三传吉将：${E.join("、")}`), w === "主生客" && B === "主生客" && h.push("三传顺生递进"), Y && A.push(`末传${(_ = i == null ? void 0 : i.branch) != null ? _ : ""}落旬空`), P && A.push(`初传${(x = e == null ? void 0 : e.branch) != null ? x : ""}落旬空`), b === "客克主" && A.push(`末传${(V = i == null ? void 0 : i.branch) != null ? V : ""}克制日干`), q.length && A.push(`三传凶将：${q.join("、")}`), l.map((o) => {
    var f, v, D, L, k, X, G, t;
    return o === "keti" ? {
      school: o,
      label: "九宗门课体派口径",
      ruleFocus: "依九宗门发用传法、课体格局与三传初末走势定事态主线",
      findings: [
        `发用取法：${(f = n.transmissionRule) != null ? f : "常规取传"}${n.transmissionPattern ? `（${n.transmissionPattern}）` : ""}`,
        `三传：${n.threeTransmissions.map((F) => `${F.branch}(${F.god}${F.relative ? `·${F.relative}` : ""}${$.has(F.branch) ? "·空" : ""})`).join(" → ")}`,
        `初末走势：${T}`,
        ...(v = n.guaTi) != null && v.length ? [`课体：${n.guaTi.join("、")}`] : [],
        `断语要点：${g}`
      ],
      structuredVerdict: {
        stance: U(u, "三传走势"),
        primaryFocus: "九宗门发用与三传递进收口",
        favorableSignals: h.length ? h : ["三传气机平缓"],
        riskSignals: A,
        score: u,
        keyConclusion: `三传走势分${u}/100；${g}`
      }
    } : o === "bifafu" ? {
      school: o,
      label: "毕法赋百法派口径",
      ruleFocus: "重四课干支上神交涉、初末传向背与日干生克进退",
      findings: [
        `初传${(D = e == null ? void 0 : e.branch) != null ? D : ""}至末传${(L = i == null ? void 0 : i.branch) != null ? L : ""}，结构标签：${((k = n.patternTags) == null ? void 0 : k.slice(0, 6).join("、")) || "常规传序"}`,
        ...H ? [H] : [],
        `初末向背：${T}；裁定：${g}`
      ],
      structuredVerdict: {
        stance: U(m, "干支交涉"),
        primaryFocus: "四课干支上神向背与主客关系",
        favorableSignals: [
          ...H.includes("六合") ? ["干支上神六合"] : [],
          ...H.includes("支上生干上") || H.includes("比和") ? ["支上向我生比"] : [],
          ...h.slice(0, 1)
        ],
        riskSignals: [
          ...H.includes("六冲") ? ["干支上神六冲"] : [],
          ...H.includes("支上克干上") ? ["支上克制干上"] : [],
          ...A.slice(0, 2)
        ],
        score: m,
        keyConclusion: `四课干支交涉分${m}/100；${H || g}`
      }
    } : {
      school: o,
      label: "类神神煞派口径",
      ruleFocus: "重天将乘神吉凶、旬空填实、贵人及核心神煞落支",
      findings: [
        `贵人临${(X = n.noblemanBranch) != null ? X : "未列"}，旬空${((G = n.xunKong) == null ? void 0 : G.join("、")) || "无"}`,
        `三传天将权重：吉将${E.join("、") || "无"}；凶将${q.join("、") || "无"}`,
        ...(t = n.shenShaFacts) != null && t.length ? [`命中神煞：${n.shenShaFacts.slice(0, 5).map((F) => `${F.name}(${F.target})`).join("、")}`] : [],
        `类神提示：${g}`
      ],
      structuredVerdict: {
        stance: U(N, "天将神煞"),
        primaryFocus: "三传天将吉凶权重与旬空填实",
        favorableSignals: [
          ...E.length ? [`吉将临传(${E.length}位)：${E.join("、")}`] : [],
          ...n.noblemanBranch && !$.has(n.noblemanBranch) ? [`贵人临${n.noblemanBranch}不空`] : []
        ],
        riskSignals: [
          ...q.length ? [`凶将临传(${q.length}位)：${q.join("、")}`] : [],
          ...Y ? ["末传落空待填实"] : []
        ],
        score: N,
        keyConclusion: `吉将${E.length}位 vs 凶将${q.length}位，天将神煞分${N}/100；${g}`
      }
    };
  });
}
const fn = {
  1: "水",
  2: "土",
  3: "木",
  4: "木",
  5: "土",
  6: "金",
  7: "金",
  8: "土",
  9: "火"
}, Yn = {
  坎一宫: 1,
  坎宫: 1,
  坤二宫: 2,
  坤宫: 2,
  震三宫: 3,
  震宫: 3,
  巽四宫: 4,
  巽宫: 4,
  中五宫: 5,
  中宫: 5,
  乾六宫: 6,
  乾宫: 6,
  兑七宫: 7,
  兑宫: 7,
  艮八宫: 8,
  艮宫: 8,
  离九宫: 9,
  离宫: 9
}, Ln = {
  休门: "水",
  生门: "土",
  伤门: "木",
  杜门: "木",
  景门: "火",
  死门: "土",
  惊门: "金",
  开门: "金"
}, Gn = /* @__PURE__ */ new Set(["开门", "休门", "生门"]), qn = /* @__PURE__ */ new Set(["死门", "惊门", "伤门"]), Dn = {
  戊: 3,
  己: 2,
  庚: 8,
  辛: 9,
  壬: 4,
  癸: 4
}, Hn = {
  乙: [6, 2],
  丙: [6],
  丁: [8],
  戊: [6],
  己: [8],
  庚: [8],
  辛: [4],
  壬: [4],
  癸: [2]
}, Rn = {
  子: 1,
  丑: 8,
  寅: 8,
  卯: 3,
  辰: 4,
  巳: 4,
  午: 9,
  未: 2,
  申: 2,
  酉: 7,
  戌: 6,
  亥: 6
}, Vn = {
  甲子: "戊",
  甲戌: "己",
  甲申: "庚",
  甲午: "辛",
  甲辰: "壬",
  甲寅: "癸"
};
function hn(n) {
  if (!n) return 0;
  if (typeof n.gong == "number") return n.gong;
  for (const [s, l] of Object.entries(Yn))
    if (n.name.includes(s.replace("宫", ""))) return l;
  return 0;
}
function Pn(n) {
  var l, e;
  if (!n) return "";
  const s = (l = n[0]) != null ? l : "";
  return s === "甲" ? (e = Vn[n]) != null ? e : "戊" : s;
}
function pn(n, s) {
  var a;
  if (!n) return [];
  const l = hn(n), e = n.element || fn[l] || "", r = [], i = Ln[n.renPan.door];
  i && e && dn[i] === e && r.push("门迫");
  const $ = [n.tianPan.stem, n.tianPan.companionStem].filter((c) => !!c);
  for (const c of $)
    Dn[c] === l && r.push(`${c}击刑`), (a = Hn[c]) != null && a.includes(l) && r.push(`${c}入墓`);
  return s.has(l) && r.push("逢旬空"), [...new Set(r)];
}
function Wn(n, s) {
  var an, un, ln, p, _, x, V, o, f, v, D, L, k, X, G;
  const l = [...new Set(s != null ? s : [])], e = n.jiuGongGe.find((t) => t.tianPan.star === n.zhiFu || t.tianPan.companionStar === n.zhiFu), r = n.jiuGongGe.find((t) => t.renPan.door === n.zhiShi), i = /* @__PURE__ */ new Set([
    ...(un = (an = n.voidPalaces) == null ? void 0 : an.map((t) => t.palace)) != null ? un : [],
    ...(p = (ln = n.voidBranches) == null ? void 0 : ln.map((t) => Rn[t]).filter((t) => !!t)) != null ? p : []
  ]), $ = n.method === "feipan" ? `飞盘法（${n.feipanMode === "all-fly" ? "九星八门九神全飞" : "九星飞宫·门神环转"}）` : "转盘法", a = Pn((_ = n.ganzhi) == null ? void 0 : _.day), c = Pn((x = n.ganzhi) == null ? void 0 : x.hour), M = a ? n.jiuGongGe.find((t) => t.tianPan.stem === a || t.tianPan.companionStem === a) : void 0, S = c ? n.jiuGongGe.find((t) => t.tianPan.stem === c || t.tianPan.companionStem === c) : void 0, C = M && (M.element || fn[hn(M)]) || "", P = S && (S.element || fn[hn(S)]) || "", Y = e && (e.element || fn[hn(e)]) || "", w = r && (r.element || fn[hn(r)]) || "", B = pn(M, i), b = pn(S, i), O = pn(e, i), z = pn(r, i), y = M && S ? sn(C, P) : "未明", T = M && S ? `日干${a}落${M.name}(${M.renPan.door}${B.length ? `·${B.join("/")}` : ""})，时干${c}落${S.name}(${S.renPan.door}${b.length ? `·${b.join("/")}` : ""})：${y === "客生主" ? "时干宫生日干宫（事来就我·偏利成事）" : y === "比和" ? "日时同宫或比和（主客相合·易推进）" : y === "主克客" ? "日干宫克时干宫（我方主导可控·需亲力推促）" : y === "主生客" ? "日干宫生时干宫（我方投入偏多·宜控成本）" : y === "客克主" ? "时干宫克日干宫（事来克我·阻力偏大）" : "日时五行平势"}` : `值符${n.zhiFu}落${(V = e == null ? void 0 : e.name) != null ? V : "中宫寄位"}，值使${n.zhiShi}落${(o = r == null ? void 0 : r.name) != null ? o : "中宫寄位"}`, j = e && r ? sn(Y, w) : "未明", R = j === "主生客" ? "值符生值使（顶层谋划助力执行落地）" : j === "客生主" ? "值使生值符（行动反哺大局）" : j === "比和" ? "值符值使比和（谋划与执行同频）" : j === "主克客" ? "值符克值使（统筹约束执行，推进偏紧）" : j === "客克主" ? "值使克值符（执行反制计划，易生中途改弦）" : "值符值使平势", H = [
    ...B.map((t) => `日干宫${t}`),
    ...b.map((t) => `时干宫${t}`),
    ...z.map((t) => `值使宫${t}`),
    ...(f = n.specialConditions) != null && f.isWuBuYuShi ? ["五不遇时"] : [],
    ...(v = n.specialConditions) != null && v.isShiGanRuMu ? ["时干入墓"] : []
  ], E = [...new Set(H)], q = !!(S && Gn.has(S.renPan.door) || r && Gn.has(r.renPan.door)), g = !!(S && qn.has(S.renPan.door)), u = (() => {
    var t;
    return E.length >= 2 || (t = n.specialConditions) != null && t.isWuBuYuShi ? `成败裁定：关键宫位叠加「${E.slice(0, 4).join("、")}」，阻碍与损耗明显，不宜贸然硬推，须先避忌化解` : (y === "客生主" || y === "比和" || y === "主克客") && q && E.length === 0 ? "成败裁定：吉门得位且日时生比可控、无门迫击刑入墓拖累，整体成象偏顺" : E.length === 1 || g || y === "客克主" ? `成败裁定：盘面见「${[...E, ...y === "客克主" ? ["时克日"] : [], ...g && S ? [`时干临${S.renPan.door}`] : []].join("、")}」，主先阻后调、须按条件补救方能推进` : "成败裁定：盘面吉凶持衡，宜借吉门方与主动协调逐步落实";
  })(), m = typeof n.horseStar == "string" ? n.horseStar : n.horseStar ? `${(D = n.horseStar.palaceName) != null ? D : ""}${n.horseStar.branch ? `(${n.horseStar.branch})` : ""}` : "无", N = [];
  E.some((t) => t.includes("旬空")) && N.push("逢空以出空填实或对宫冲实之时应验"), E.some((t) => t.includes("入墓")) && N.push("入墓须待冲墓之日/时方解滞塞"), E.some((t) => t.includes("门迫") || t.includes("击刑")) && N.push("门迫击刑宜待相冲化解或转换方位后动"), m !== "无" && N.push(`马星临${m}主事态动速偏快或有行程变动`), N.length || N.push("未见空墓滞阻，应期可按值使宫数及日时落宫地支值临参断");
  const h = ((t) => t.reduce((F, en) => en.includes("门迫") || en.includes("击刑") ? F + 12 : en.includes("入墓") ? F + 10 : en.includes("旬空") ? F + 8 : en.includes("五不遇时") ? F + 18 : F + 6, 0))(E), A = q ? 12 : g ? -10 : 0, d = y === "客生主" ? 14 : y === "比和" ? 10 : y === "主克客" ? 5 : y === "主生客" ? -4 : y === "客克主" ? -14 : 0, I = j === "主生客" || j === "客生主" ? 8 : j === "比和" ? 6 : j === "客克主" ? -10 : j === "主克客" ? -4 : 0, Q = n.method === "feipan" ? "飞盘" : n.isYangDun ? "阳遁转盘" : "阴遁转盘", J = K(68 + A + Math.round(d * 0.6) - h), nn = Math.min(12, ((k = (L = n.patternTags) == null ? void 0 : L.length) != null ? k : 0) * 3), tn = K(64 + A + nn - Math.round(h * 1.15)), rn = K(62 + d + I - Math.round(h * 0.5) + (n.isYangDun ? 3 : -2)), on = (t, F) => t >= 70 ? `${F}·偏顺可进` : t >= 50 ? `${F}·吉凶互见` : `${F}·弊病偏重宜避`, Z = [];
  return q && Z.push(`得三吉门（${(G = (X = S == null ? void 0 : S.renPan.door) != null ? X : r == null ? void 0 : r.renPan.door) != null ? G : ""}）`), (y === "客生主" || y === "比和") && Z.push("日时生比可控"), (j === "主生客" || j === "客生主" || j === "比和") && Z.push(R), E.length === 0 && Z.push("关键宫无门迫击刑入墓空亡"), l.map((t) => {
    var F, en, W, $n, bn, jn, vn, Fn;
    return t === "gongwei" ? {
      school: t,
      label: "宫位星门神仪派口径",
      ruleFocus: "核对转/飞盘式、值符值使与日干时干落宫生克，严辨门迫/击刑/入墓/空亡",
      findings: [
        `盘式：${$}·${n.isYangDun ? "阳遁" : "阴遁"}${n.juShu}局；值符${n.zhiFu}落${(F = e == null ? void 0 : e.name) != null ? F : "中宫寄位"}（${(en = e == null ? void 0 : e.tianPan.stem) != null ? en : ""}/${(W = e == null ? void 0 : e.diPan.stem) != null ? W : ""}，${($n = e == null ? void 0 : e.shenPan.god) != null ? $n : ""}${O.length ? `·${O.join("/")}` : ""}）；值使${n.zhiShi}落${(bn = r == null ? void 0 : r.name) != null ? bn : "中宫寄位"}（${z.length ? z.join("/") : "无迫刑空墓"}，空亡${((jn = n.voidBranches) == null ? void 0 : jn.join("、")) || "无"}，马星${m}）`,
        T,
        `${u}；应期指向：${N.join("；")}`
      ],
      structuredVerdict: {
        stance: on(J, `${Q}宫位核验`),
        primaryFocus: "星门落宫与门迫/击刑/入墓/空亡扣分",
        favorableSignals: Z.length ? Z : ["宫位能量持平"],
        riskSignals: E,
        score: J,
        keyConclusion: `${Q}迫刑墓空扣分-${h}，宫位吉凶分${J}/100；${u.replace(/^成败裁定：/, "")}`
      }
    } : t === "geju" ? {
      school: t,
      label: "吉凶格局派口径",
      ruleFocus: "辨别全局吉凶格局与门迫、击刑、入墓、空亡对成败的实质权重",
      findings: [
        `全局格局：${((vn = n.patternTags) == null ? void 0 : vn.slice(0, 8).join("、")) || "未见特殊全局标签（按日时与值使星门组合直断）"}`,
        `关键弊病核验：${E.length ? E.join("、") : "日干/时干/值使未见门迫、击刑、入墓或旬空"}`,
        `${u}；应期指向：${N.join("；")}`
      ],
      structuredVerdict: {
        stance: on(tn, "格局净值"),
        primaryFocus: "全局吉凶格局与关键弊病实质权重",
        favorableSignals: [
          ...(Fn = n.patternTags) != null && Fn.length ? [`全局格局：${n.patternTags.slice(0, 4).join("、")}`] : [],
          ...Z.slice(0, 2)
        ],
        riskSignals: E,
        score: tn,
        keyConclusion: `格局加权+${nn}、弊病重扣-${Math.round(h * 1.15)}，格局分${tn}/100。`
      }
    } : {
      school: t,
      label: "主客动静派口径",
      ruleFocus: "以阴阳遁、天盘为客、地盘为主及值符值使、日干时干生克定主客胜负",
      findings: [
        `${$}·${n.isYangDun ? "阳遁" : "阴遁"}${n.juShu}局（${n.isYangDun ? "阳遁利客先动" : "阴遁利主后发"}）；${R}`,
        T,
        u
      ],
      structuredVerdict: {
        stance: `${n.isYangDun ? "阳遁利客先动" : "阴遁利主后发"}·${rn >= 65 ? "主客顺协" : rn >= 48 ? "主客拉锯" : "主客受制"}`,
        primaryFocus: "阴阳遁动静先机与日时/符使主客生克",
        favorableSignals: [
          n.isYangDun ? "阳遁宜主动出击" : "阴遁宜稳守后发",
          ...d > 0 ? ["日时关系向我"] : [],
          ...I > 0 ? ["符使相生比和"] : []
        ],
        riskSignals: [
          ...d < 0 ? ["时干宫克泄日干宫"] : [],
          ...I < 0 ? ["符使相克易改弦"] : [],
          ...E.slice(0, 2)
        ],
        score: rn,
        keyConclusion: `${n.isYangDun ? "阳遁利客" : "阴遁利主"}，主客态势分${rn}/100；${R}。`
      }
    };
  });
}
const wn = /* @__PURE__ */ new Set(["左辅", "右弼", "文昌", "文曲", "天魁", "天钺", "禄存", "天马"]), _n = /* @__PURE__ */ new Set(["擎羊", "陀罗", "火星", "铃星", "地空", "地劫"]), gn = /* @__PURE__ */ new Set(["命宫", "财帛", "官禄", "疾厄", "田宅", "福德"]);
function Zn(n, s) {
  var j, R, H, E, q;
  const l = [...new Set(s != null ? s : [])], e = n.natal.palaces, r = (j = e.find((g) => g.name === "命宫")) != null ? j : e[0], i = n.natal.chineseDate.slice(0, 1), $ = [0, 4, 8, 6].map((g) => (r.index + g) % 12), a = $.map((g) => e[g]).filter(Boolean);
  let c = 0, M = 0, S = 0;
  const C = [], P = [], Y = [], w = [], B = [];
  for (const g of a) {
    g.majorStars.length === 0 && (S += 1);
    for (const u of g.majorStars)
      if ((u.brightness === "庙" || u.brightness === "旺" || u.brightness === "得") && (c += 1), u.brightness === "陷" && (M += 1), u.mutagen) {
        const m = `${g.name}${u.name}化${u.mutagen}`;
        Y.push(m), u.mutagen === "忌" ? w.push(m) : B.push(m);
      }
    for (const u of g.minorStars)
      if (wn.has(u.name) && C.push(`${g.name}${u.name}`), _n.has(u.name) && P.push(`${g.name}${u.name}`), u.mutagen) {
        const m = `${g.name}${u.name}化${u.mutagen}`;
        Y.push(m), u.mutagen === "忌" ? w.push(m) : B.push(m);
      }
  }
  const b = (H = (R = n.reference) == null ? void 0 : R.layers) == null ? void 0 : H.decadal, O = (q = (E = n.reference) == null ? void 0 : E.layers) == null ? void 0 : q.yearly, z = b ? e[b.index] : void 0, y = O ? e[O.index] : void 0, T = (() => {
    var u, m, N, U;
    const g = [];
    if (b && z) {
      const h = $.includes(b.index), A = (u = b.mutagenPlacements) == null ? void 0 : u.find((I) => I.mutagen === "禄"), d = (m = b.mutagenPlacements) == null ? void 0 : m.find((I) => I.mutagen === "忌");
      g.push(
        `大限(${b.heavenlyStem}${b.earthlyBranch})叠本命${z.name}${h ? "（直入命财官迁主轴）" : ""}${A != null && A.natalPalaceName ? `，大限禄入${A.natalPalaceName}` : ""}${d != null && d.natalPalaceName ? `、大限忌入${d.natalPalaceName}` : ""}`
      );
    }
    if (O && y) {
      const h = (N = O.mutagenPlacements) == null ? void 0 : N.find((d) => d.mutagen === "禄"), A = (U = O.mutagenPlacements) == null ? void 0 : U.find((d) => d.mutagen === "忌");
      g.push(
        `流年(${O.heavenlyStem}${O.earthlyBranch})叠本命${y.name}${h != null && h.natalPalaceName ? `，流年禄入${h.natalPalaceName}` : ""}${A != null && A.natalPalaceName ? `、流年忌入${A.natalPalaceName}` : ""}`
      );
    }
    return g.join("；");
  })();
  return l.map((g) => {
    var on, Z, an, un, ln;
    if (g === "sanhe") {
      const p = a.map((f) => {
        var L;
        const v = e[(f.index + 6) % 12], D = f.majorStars.length ? f.majorStars.map((k) => {
          var X;
          return `${k.name}${(X = k.brightness) != null ? X : ""}${k.mutagen ? `化${k.mutagen}` : ""}`;
        }).join("、") : `空宫借${(L = v == null ? void 0 : v.name) != null ? L : "对宫"}(${(v == null ? void 0 : v.majorStars.map((k) => k.name).join("、")) || "无"})`;
        return `${f.name}(${D})`;
      }).join("；"), _ = ((on = n.natal.patterns) == null ? void 0 : on.slice(0, 6).map((f) => f.name).join("、")) || "未见特殊格局", x = (() => {
        const f = C.length + B.length, v = P.length + w.length * 2;
        return c >= 2 && f > v && M === 0 ? "三方庙旺吉多煞轻，格局成象有力，主根基稳健可担大任" : P.length > 0 || w.length > 0 ? f > 0 ? `三方见煞忌（${[...P.slice(0, 3), ...w].join("、")}）冲破，幸有吉曜/吉化（${[...C.slice(0, 3), ...B].join("、")}）救应，属成中有破、劳中得成之格` : `三方煞忌偏重（${[...P.slice(0, 3), ...w].join("、")}）且缺少吉曜救应，易生起伏阻滞，宜借运限扶助稳步推进` : S >= 2 || M > c ? "三方正星偏弱或空宫较多，格局偏依外缘借力与后天运限催发" : "三方强弱中和，格局平稳，成败重在行运引动";
      })(), V = K(
        56 + c * 7 + C.length * 5 + B.length * 6 - M * 7 - P.length * 6 - w.length * 10 - S * 3
      ), o = V >= 72 ? "三方庙旺吉多煞轻" : P.length > 0 || w.length > 0 ? C.length + B.length > 0 ? "成中有破·吉煞交战" : "三方煞忌偏重" : "三方中和待运";
      return {
        school: g,
        label: "三合派口径",
        ruleFocus: "重命财官迁三方四正强弱、格局成败、煞忌冲破与吉曜救应及运限叠宫",
        findings: [
          `三方四正主星：${p}`,
          `吉煞与四化配置：吉曜${C.length}颗（${C.slice(0, 5).join("、") || "无"}），煞曜${P.length}颗（${P.slice(0, 5).join("、") || "无"}）${Y.length ? `，生年四化见${Y.join("、")}` : ""}`,
          `本命格局：${_}；成败裁定：${x}`,
          ...T ? [`运限叠宫裁定：${T}`] : []
        ],
        structuredVerdict: {
          stance: o,
          primaryFocus: "命财官迁三方四正庙旺与吉煞成败",
          favorableSignals: [
            ...c > 0 ? [`三方庙旺得地主星${c}颗`] : [],
            ...C.length ? [`吉曜护持(${C.length}颗)：${C.slice(0, 3).join("、")}`] : [],
            ...B.length ? [`三方吉化：${B.join("、")}`] : []
          ],
          riskSignals: [
            ...M > 0 ? [`落陷主星${M}颗`] : [],
            ...P.length ? [`煞曜冲破(${P.length}颗)：${P.slice(0, 3).join("、")}`] : [],
            ...w.length ? [`三方见忌：${w.join("、")}`] : []
          ],
          score: V,
          keyConclusion: `三合庙旺吉煞分${V}/100（庙旺${c}/落陷${M}，吉${C.length}/煞${P.length}）；${x}`
        }
      };
    }
    if (g === "feixing") {
      const p = [], _ = [], x = [], V = /* @__PURE__ */ new Set(["命宫", "财帛", "官禄", "迁移"]);
      for (const G of e) {
        const t = [...G.majorStars, ...G.minorStars], F = e[(G.index + 6) % 12], en = F ? [...F.majorStars, ...F.minorStars] : [];
        for (const W of (Z = G.mutagens) != null ? Z : [])
          t.some(($n) => $n.name === W.star) ? p.push(`${G.name}(${G.heavenlyStem})离心自化${W.mutagen}(${W.star})`) : F && en.some(($n) => $n.name === W.star) && _.push(`${G.name}(${G.heavenlyStem})化${W.mutagen}(${W.star})入对宫${F.name}向心冲照`), V.has(G.name) && (W.mutagen === "禄" || W.mutagen === "忌") && W.targetPalaceName && x.push(`${G.name}干${G.heavenlyStem}化${W.mutagen}入${W.targetPalaceName}`);
      }
      const o = p.filter((G) => G.includes("自化忌")).length, f = p.filter((G) => G.includes("自化禄")).length, v = x.filter((G) => G.includes("化禄")).length, D = x.filter((G) => G.includes("化忌")).length, L = K(64 + _.length * 5 + v * 4 - o * 12 - f * 3 - D * 4), k = o > 0 ? `离心自化忌(${o}处)·防耗散` : _.length > 0 ? `向心冲照活跃(${_.length}处)·对宫联动` : "宫干飞化平稳·无显性自化忌", X = p.some((G) => G.includes("自化忌")) ? "盘面见离心自化忌，主对应宫位易有耗散或反复，须防资源外流并结合向心/飞禄补救" : _.length ? "见对宫向心冲照脉络，主本宫与对宫互动频密，宜顺势借对宫资源转化" : "本命宫干自化干扰较轻，飞化脉络以命财官迁禄忌流向为主轴";
      return {
        school: g,
        label: "飞星派口径",
        ruleFocus: "重宫干四化飞星轨迹、离心/向心自化、对宫冲照与运限叠宫禄忌交会",
        findings: [
          `离心自化：${p.slice(0, 6).join("、") || "未见本宫干离心自化"}`,
          `对宫冲照（向心）：${_.slice(0, 5).join("、") || "未见本宫干直飞对宫向心冲照"}`,
          ...x.length ? [`核心三方禄忌飞向：${x.slice(0, 6).join("；")}`] : [],
          `飞星裁定：${X}`,
          ...T ? [`运限叠宫飞化：${T}`] : []
        ],
        structuredVerdict: {
          stance: k,
          primaryFocus: "宫干离心自化与对宫向心冲照轨迹",
          favorableSignals: [
            ..._.length ? [`向心冲照${_.length}处`] : [],
            ...v > 0 ? [`核心宫干飞禄${v}条`] : [],
            ...o === 0 ? ["无离心自化忌耗散"] : []
          ],
          riskSignals: [
            ...o > 0 ? [`离心自化忌${o}处`] : [],
            ...f > 0 ? [`离心自化禄${f}处（主外散）`] : [],
            ...D > 0 ? [`核心宫干飞忌${D}条`] : []
          ],
          score: L,
          keyConclusion: `离心自化${p.length}处（忌${o}）、向心冲照${_.length}处，飞星稳健分${L}/100。`
        }
      };
    }
    if (g === "sihua") {
      const p = [];
      for (const t of e)
        for (const F of [...t.majorStars, ...t.minorStars])
          F.mutagen && p.push({ star: F.name, mutagen: F.mutagen, palace: t.name });
      const _ = e.filter((t) => t.heavenlyStem === i), x = (an = _.find((t) => t.earthlyBranch !== "子" && t.earthlyBranch !== "丑")) != null ? an : _[0], V = p.filter((t) => gn.has(t.palace)), o = p.filter((t) => !gn.has(t.palace)), f = p.find((t) => t.mutagen === "忌"), v = p.find((t) => t.mutagen === "禄"), D = (() => {
        const t = [];
        return v && t.push(`生年禄落${v.palace}（${gn.has(v.palace) ? "我宫得禄，主自主聚财得缘" : "他宫见禄，主资源外显或利人际合作"}）`), f && t.push(`生年忌落${f.palace}（${gn.has(f.palace) ? "我宫收藏粘滞，主执着深耕亦防内耗" : "他宫冲照我宫，须防外缘牵制损耗"}）`), t.length || t.push("本盘未列显性生年四化，以宫干飞化与运限四化为主"), t.join("；");
      })(), L = !!(v && gn.has(v.palace)), k = !!(f && gn.has(f.palace)), X = K(
        58 + (L ? 14 : v ? 6 : 0) + (k ? 4 : f ? -12 : 0) + (V.length - o.length) * 3
      ), G = L && k ? "我宫得禄藏忌·自主聚敛" : L && !k ? "我宫得禄·防他宫生年忌冲" : !L && k ? "他宫见禄·我宫藏忌深耕" : "四化偏落他宫·重外缘互动";
      return {
        school: g,
        label: "钦天四化派口径",
        ruleFocus: "重来因宫立极、生年四化我宫/他宫归属与运限叠宫引动",
        findings: [
          `生年天干「${i}」对应来因宫：${x ? `${x.name}(${x.heavenlyStem}${x.earthlyBranch})` : "未在所列宫干中检出（按生年四化落宫直断）"}`,
          `生年四化落宫：${p.map((t) => `${t.star}化${t.mutagen}落${t.palace}`).join("、") || "未见显性生年四化"}（我宫${V.length}项／他宫${o.length}项）`,
          `四化裁定：${D}`,
          ...T ? [`运限引动：${T}`] : []
        ],
        structuredVerdict: {
          stance: G,
          primaryFocus: "来因宫立极与生年四化我他宫归属",
          favorableSignals: [
            ...x ? [`来因宫立于${x.name}`] : [],
            ...v ? [`生年禄落${v.palace}(${L ? "我宫" : "他宫"})`] : [],
            `我宫承接四化${V.length}项`
          ],
          riskSignals: [
            ...f && !k ? [`生年忌落他宫${f.palace}防冲我宫`] : [],
            ...f && k ? [`生年忌落我宫${f.palace}防执着内耗`] : []
          ],
          score: X,
          keyConclusion: `我宫${V.length}项 vs 他宫${o.length}项，钦天四化归属分${X}/100；${D}`
        }
      };
    }
    const u = r.majorStars.length === 0, m = e[(r.index + 6) % 12], N = e[(r.index + 11) % 12], U = e[(r.index + 1) % 12], h = [...(un = N == null ? void 0 : N.minorStars) != null ? un : [], ...(ln = U == null ? void 0 : U.minorStars) != null ? ln : []].map((p) => p.name), A = h.includes("左辅") && h.includes("右弼") || h.includes("文昌") && h.includes("文曲") || h.includes("天魁") && h.includes("天钺"), d = h.includes("擎羊") && h.includes("陀罗") || h.includes("火星") && h.includes("铃星") || h.includes("地空") && h.includes("地劫"), I = [N, U].filter(Boolean).map((p) => `${p.name}[${p.minorStars.map((_) => _.name).slice(0, 3).join("、") || "无辅煞"}]`).join(" 夹 "), Q = A && !d ? "邻宫呈吉曜夹命，主得左右助力护持" : d && !A ? "邻宫见煞星夹命，须防环境挤压与突发阻滞" : A && d ? "邻宫吉煞并夹，主机会与压力并存" : "邻宫无成对吉煞夹命，重本宫双星组合与对宫牵动", J = h.filter((p) => wn.has(p)).length, nn = h.filter((p) => _n.has(p)).length, tn = K(
      58 + (A ? 18 : 0) - (d ? 18 : 0) + (J - nn) * 4 + (u ? -4 : 4)
    ), rn = A && !d ? "吉曜夹命·助力强" : d && !A ? "煞星夹命·承压重" : A && d ? "吉煞并夹·机压并存" : u ? "命宫借星·依对宫转化" : "星系常规·重双星组合";
    return {
      school: g,
      label: "中州派口径",
      ruleFocus: "重对宫借星、双星组合、邻宫夹辅与运限叠宫流曜冲照",
      findings: [
        u ? `命宫(${r.earthlyBranch})为空宫，借对宫${m.name}(${m.majorStars.map((p) => p.name).join("、") || "无"})` : `命宫(${r.earthlyBranch})正星：${r.majorStars.map((p) => {
          var _;
          return `${p.name}${(_ = p.brightness) != null ? _ : ""}`;
        }).join("、")}`,
        `邻宫夹辅：${I}（${Q}）`,
        ...T ? [`运限叠宫：${T}`] : []
      ],
      structuredVerdict: {
        stance: rn,
        primaryFocus: "邻宫夹辅强弱与本对宫星系转化",
        favorableSignals: [
          ...A ? ["成对吉曜夹命"] : [],
          ...J > 0 ? [`邻宫吉辅${J}颗`] : [],
          ...u ? [] : [`本宫坐守${r.majorStars.map((p) => p.name).join("、")}`]
        ],
        riskSignals: [
          ...d ? ["成对煞星夹命"] : [],
          ...nn > 0 ? [`邻宫见煞${nn}颗`] : [],
          ...u ? ["命宫空宫须借对宫"] : []
        ],
        score: tn,
        keyConclusion: `中州夹辅强弱分${tn}/100（邻宫吉${J}/煞${nn}）；${Q}`
      }
    };
  });
}
function Xn(n, s) {
  const l = [...new Set(s != null ? s : [])], e = n.persons[0], r = n.houses[0], i = n.comparisons[0];
  return l.map(($) => {
    if ($ === "bazhaimingjing")
      return {
        school: $,
        label: "《八宅明镜》口径",
        ruleFocus: "以人宅命卦与宅卦东四西四相配、游年翻卦四吉四凶为主",
        findings: [
          e ? `命卦${e.gua}（${e.group}）` : "未提供命卦",
          i ? `与${i.sitMountain}山${i.houseGua}宅「${i.match}」` : r ? `宅卦${r.sitMountain}山${r.houseGua}宅` : "未提供坐山"
        ]
      };
    const a = i == null ? void 0 : i.directions.filter((c) => c.houseLuck === "吉").map((c) => `${c.direction}(${c.house})`).join("、");
    return {
      school: $,
      label: "《阳宅三要》口径",
      ruleFocus: "以大门、主房、灶位三要方位五行生克与静宅动变为核验重点",
      findings: [
        r ? `${r.sitMountain}山${r.facingMountain}向（${r.houseGua}宅）` : "未指定坐山，按命卦四吉方参考",
        a ? `宅卦四吉方（宜门/主/灶）：${a}` : "需结合实际门、主卧、灶口方位核对星宫生克"
      ]
    };
  });
}
function Kn(n, s) {
  const l = [...new Set(s != null ? s : [])], e = n.charts[0];
  return l.map((r) => r === "shenshi" ? {
    school: r,
    label: "沈氏玄空派口径",
    ruleFocus: "重九星挨排、山向旺衰格局（旺山旺向/上山下水）、令星入囚与组合格局",
    findings: e ? [
      `${e.period.yuan}${e.period.yun}运 ${e.sitMountain}山${e.facingMountain}向（${e.mode}）：${e.formation}`,
      `当令到山=${e.arrival.shanToMountain ? "是" : "否"}、到向=${e.arrival.xiangToFacing ? "是" : "否"}；组合：${e.combinations.map((i) => i.name).join("、") || "常规挨星"}`
    ] : ["暂无候选盘面"]
  } : {
    school: r,
    label: "无常派玄空口径",
    ruleFocus: "兼重下卦替卦挨星、城门诀纳气及山向交界跨运校验",
    findings: e ? [
      `当前采用「${e.mode}」起星；共产生 ${n.charts.length} 个候选盘面供交界复核`
    ] : ["暂无候选盘面"]
  });
}
function Jn(n, s) {
  const l = [...new Set(s != null ? s : [])], e = n.points.filter((i) => ["天王星", "海王星", "冥王星"].includes(i.name)).map((i) => `${i.name}落${i.sign}${i.house}宫`).join("、"), r = n.points.filter((i) => ["太阳", "月亮", "水星", "金星", "火星", "木星", "土星"].includes(i.name)).map((i) => `${i.name}(${i.sign}${i.house}宫${i.retrograde ? "逆" : ""})`).join("、");
  return l.map((i) => {
    if (i === "modern")
      return {
        school: i,
        label: "现代心理占星口径",
        ruleFocus: "重四元素/三模式分布、外行星（天海冥）代际课题与相位格局",
        findings: [
          `共 ${n.aspects.length} 个本命相位；逆行星体：${n.distributions.retrograde.map(($) => $.name).join("、") || "无"}`,
          `外行星落座：${e || "未列"}`
        ]
      };
    if (i === "traditional")
      return {
        school: i,
        label: "传统古典占星口径",
        ruleFocus: "重昼夜盘区分、七大古典星体庙旺陷落、宫主星飞宫与互溶接纳",
        findings: [
          `盘型：${n.basis.dayChart ? "昼盘" : "夜盘"}（${n.basis.houseSystem} 宫位制）`,
          `古典七政：${r}`
        ]
      };
    if (i === "hellenistic") {
      const $ = n.basis.dayChart ? "昼盘阵营（日、木、土得时；火星为夜星易显张力）" : "夜盘阵营（月、金、火得时；土星为昼星易显张力）", a = n.points.find((c) => c.name.includes("福点"));
      return {
        school: i,
        label: "希腊古典占星口径",
        ruleFocus: "重昼夜星体阵营（Sect）、整宫主星与阿拉伯点（福点）定位",
        findings: [
          `昼夜阵营：${$}`,
          a ? `福点落位：${a.sign}第${a.house}宫` : "福点按已列计算点核对"
        ]
      };
    }
    return {
      school: i,
      label: "推运时机口径",
      ruleFocus: "依据行运、太阳返照、次限与太阳弧快照核对阶段窗口",
      findings: [
        n.flow ? "已计算指定参考瞬时推运快照，可按实际触及相位论断" : "未提供推运参考时刻，仅限本命结构分析"
      ]
    };
  });
}
function ne(n, s) {
  return [...new Set(s != null ? s : [])].map((e) => {
    var r, i, $, a, c, M;
    return e === "zhuke" ? {
      school: e,
      label: "主客定算派口径",
      ruleFocus: "重主算、客算、定算对比与主客大将、参将胜负态势",
      findings: [
        `主将「${(r = n.lordGeneral) != null ? r : "未列"}」 vs 客将「${(i = n.guestGeneral) != null ? i : "未列"}」`,
        ...(a = ($ = n.evidenceAnalysis) == null ? void 0 : $.calculationSteps.slice(0, 2).map((S) => S.promptText)) != null ? a : []
      ]
    } : e === "gongwei" ? {
      school: e,
      label: "宫位神将派口径",
      ruleFocus: "重太乙落宫、文昌始击与八门十六神飞布关系",
      findings: [
        `太乙落宫：${(c = n.taiyiPalace) != null ? c : "未单列落宫（按计式盘面核验）"}；计式范围：${n.scope}`
      ]
    } : {
      school: e,
      label: "积算十六神口径",
      ruleFocus: "重太乙积年/积数推步、十六神落宫及掩迫囚击等反证核验",
      findings: [
        ((M = n.evidenceAnalysis) == null ? void 0 : M.counterEvidenceFacts.slice(0, 3).map((S) => S.promptText).join("；")) || "按十六神常规飞布核对"
      ]
    };
  });
}
function ee(n, s) {
  return [...new Set(s != null ? s : [])].map((e) => {
    var r, i, $, a, c;
    return e === "siwei" ? {
      school: e,
      label: "四位生克派口径",
      ruleFocus: "重人元、贵神、将神、地分四位上下生克与旺相休囚",
      findings: [
        `四位：人元${(r = n.positions.renYuan.stem) != null ? r : ""}、贵神${n.positions.guiShen.branch}(${(i = n.positions.guiShen.god) != null ? i : ""})、将神${n.positions.jiangShen.branch}(${($ = n.positions.jiangShen.god) != null ? $ : ""})、地分${n.positions.diFen.branch}`
      ]
    } : e === "fayong" ? {
      school: e,
      label: "发用神煞派口径",
      ruleFocus: "重用爻（将神/贵神）立极取象、入式歌诀及旬空落位",
      findings: [
        `主用将神${n.positions.jiangShen.branch}(${(a = n.positions.jiangShen.god) != null ? a : ""})，旬空${((c = n.xunKong) == null ? void 0 : c.join("、")) || "无"}`
      ]
    } : {
      school: e,
      label: "五动三动派口径",
      ruleFocus: "重四位间妻动/财动/官动/贼动/鬼动及干支三动定事体发端",
      findings: [
        `命中动象：${n.movements.map((M) => M.name).join("、") || "四位安静，按常规生克论"}`
      ]
    };
  });
}
function ie(n, s) {
  return [...new Set(s != null ? s : [])].map((e) => e === "shunshu" ? {
    school: e,
    label: "顺数三宫传口径",
    ruleFocus: "重月宫（起因）→日宫（过程）→时宫（结果）三段递进演变",
    findings: [
      `三宫路径：${n.sequence.month.name} → ${n.sequence.day.name} → ${n.sequence.hour.name}（${n.ruleLabel}）`
    ]
  } : e === "gongjue" ? {
    school: e,
    label: "宫诀体用口径",
    ruleFocus: "重主占时宫歌诀、五行生克及六神方位取象",
    findings: [
      `主占「${n.primary.name}」；${n.evidenceAnalysis.sanGongAnalysis.tiYongRelation}`
    ]
  } : {
    school: e,
    label: "道家小六壬口径",
    ruleFocus: "兼重三宫五行生克链与起课时干支（${data.ganzhi.hour}时）地支引动",
    findings: [
      `起课时柱「${n.ganzhi.hour}」；${n.evidenceAnalysis.sanGongAnalysis.combinationSummary}`
    ]
  });
}
function se(n, s) {
  const l = [...new Set(s != null ? s : [])], e = n.cards.filter((a) => a.id <= 22).length, r = n.cards.filter((a) => a.reversed).length, i = n.cards.reduce((a, c) => {
    var M;
    return a[c.element] = ((M = a[c.element]) != null ? M : 0) + 1, a;
  }, {}), $ = Object.entries(i).map(([a, c]) => `${a}${c}张`).join("、");
  return l.map((a) => a === "rws" ? {
    school: a,
    label: "韦特（RWS）体系口径",
    ruleFocus: "重图像象征、牌位职能与正逆位张力平衡",
    findings: [
      `${n.spreadName}共 ${n.cards.length} 张（大阿卡纳 ${e} 张，逆位 ${r} 张）`
    ]
  } : a === "yuansu" ? {
    school: a,
    label: "四元素能量派口径",
    ruleFocus: "重火土风水四元素比例、缺失元素与相邻牌生克增减",
    findings: [
      `元素分布：${$ || "无显性四元素占比（以主牌核心象义参断）"}`
    ]
  } : a === "narrative" ? {
    school: a,
    label: "叙事串联派口径",
    ruleFocus: "重牌序起承转合、人物视线与关键转折牌位呼应",
    findings: [
      `叙事序列：${n.cards.map((c) => `${c.position}[${c.name}${c.reversed ? "逆" : ""}]`).join(" → ")}`
    ]
  } : {
    school: a,
    label: "马赛（Marseille）传统口径",
    ruleFocus: "重大小阿卡纳结构比例、数字牌阶梯升降与传统对称排布",
    findings: [
      `大牌占比 ${e}/${n.cards.length}，小牌/宫廷 ${n.cards.length - e} 张；按数字阶梯与几何位置参断`
    ]
  });
}
function te(n, s, l) {
  return [...new Set(l != null ? l : [])].map((r) => {
    if (r === "combination")
      return {
        school: r,
        label: "双牌组合派口径",
        ruleFocus: "重相邻牌「主体+修饰」直接叠加与固定组合词典",
        findings: [
          `共生成 ${s} 组邻牌/镜像组合`
        ]
      };
    if (r === "eventline")
      return {
        school: r,
        label: "事件线叙事口径",
        ruleFocus: "重牌阵从左至右的现实事件因果推进与终局落点",
        findings: [
          `事件链：${n.cards.map(($) => `${$.name}(#${$.id})`).join(" → ")}`
        ]
      };
    const i = n.cards.find(($) => $.id === 28 || $.id === 29);
    return {
      school: r,
      label: "指示牌定位口径",
      ruleFocus: "重指示牌（28绅士/29淑女或主题牌）所在宫位与前后远近距离",
      findings: [
        i ? `指示牌落位：${i.name}在${i.position}${i.house ? `（${i.house}宫）` : ""}` : "未抽中28/29人物牌，以中心牌或第一张为主题指示"
      ]
    };
  });
}
function re(n, s) {
  return [...new Set(s != null ? s : [])].map((e) => e === "yunqi" ? {
    school: e,
    label: "岁运太过不及口径",
    ruleFocus: "重岁干定大运（太过/不及/平气）与五行胜复规律",
    findings: [
      `${n.yearGanZhi ? `${n.yearGanZhi}年` : "当年"}岁运：${n.annualMovement.name}（${n.annualMovement.element}${n.annualMovement.excess ? `·${n.annualMovement.excess}` : ""}）`
    ]
  } : e === "sitian" ? {
    school: e,
    label: "司天在泉口径",
    ruleFocus: "重上半年司天之气与下半年在泉之气的气候病候主调",
    findings: [
      `司天「${n.sitian.name}」／在泉「${n.zaiquan.name}」`
    ]
  } : {
    school: e,
    label: "主客加临口径",
    ruleFocus: "重五步主客运与六步主客气的顺逆相得、相临相制",
    findings: [
      "以年度六步主客气逐段核对当令客气对主气之加临生克"
    ]
  });
}
function oe(n, s) {
  return [...new Set(s != null ? s : [])].map((e) => e === "xiejibianfang" ? {
    school: e,
    label: "《协纪辨方书》正统口径",
    ruleFocus: "严格区分正统建除、黄黑道与值日神煞，剔除无典据民间忌日干扰",
    findings: [
      `范围共 ${n.days.length} 天：正统初筛优选 ${n.recommendations.preferredDays.length} 天、慎用 ${n.recommendations.cautionDays.length} 天`
    ]
  } : {
    school: e,
    label: "民间通书民俗口径",
    ruleFocus: "在正统神煞外兼顾三娘煞、杨公忌、十恶大败等民间通书忌日",
    findings: [
      "已一并标出民俗忌神命中日期，供长辈或传统习俗场景避让参考"
    ]
  });
}
function ae(n, s) {
  return [...new Set(s != null ? s : [])].map((e) => e === "guolao" ? {
    school: e,
    label: "《果老星宗》口径",
    ruleFocus: "重神煞化曜（禄勋/天官/马元等）、恩难仇用生克与限度行年",
    findings: [
      `命主「${n.mingZhu}」，恩星(${n.enNan.enStars.join("、")})、难星(${n.enNan.nanStars.join("、")})；已列神煞 ${n.shensha.stars.length} 项`
    ]
  } : {
    school: e,
    label: "《琴堂指要》口径",
    ruleFocus: "重命度宿度浅深、度主星格与诸星庙旺升殿吊照",
    findings: [
      `命度「${n.mingDu.xiu}宿${n.mingDu.xiuDegree.toFixed(2)}°」（度主${n.mingDu.duZhu}）`
    ]
  });
}
export {
  se as a,
  te as b,
  ie as c,
  re as d,
  Xn as e,
  zn as f,
  Wn as g,
  oe as h,
  Kn as i,
  ee as j,
  ne as k,
  Zn as l,
  Un as m,
  ae as n,
  Qn as o,
  Jn as p
};
