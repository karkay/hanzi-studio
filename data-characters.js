/* ==========================================================================
   Hanzi Studio · Character Learning Mode Dataset (One Character at a Time)
   Builds CHARACTER_DECK across HSK 1 - HSK 6 with 2-3 example sentences per
   character (each with per-character pinyin, tone colors, target highlighting,
   English translation, and live TTS).
   ========================================================================== */

(function () {
  "use strict";

  function detectTone(py) {
    if (/[āēīōūǖ]/.test(py)) return 1;
    if (/[áéíóúǘ]/.test(py)) return 2;
    if (/[ǎěǐǒǔǚ]/.test(py)) return 3;
    if (/[àèìòùǜ]/.test(py)) return 4;
    return 5;
  }

  function makeMiniSentence(id, level, pairs, english) {
    // pairs: array of [hanzi, pinyinStr] or punctuation string
    const tokens = [];
    pairs.forEach((entry) => {
      if (typeof entry === "string") {
        tokens.push({ punct: entry });
        return;
      }
      if (Array.isArray(entry) && entry.length === 1) {
        tokens.push({ punct: entry[0] });
        return;
      }
      const [hanzi, pyStr = ""] = entry;
      const chars = Array.from(hanzi);
      const pys = pyStr.trim().split(/\s+/);
      chars.forEach((c, idx) => {
        const p = pys[idx] || "";
        tokens.push({ c, p, t: detectTone(p) });
      });
    });
    const zh = tokens.map((x) => (x.punct ? x.punct : x.c)).join("");
    return { id, level, tokens, zh, english };
  }

  // Supplementary example sentences so HSK 1-6 characters (especially HSK 5 & 6)
  // consistently have 2-3 clear sentences showing how each character is used.
  const EXTRA_EXAMPLE_SENTENCES = [
    // HSK 1-2 extra helpful examples
    makeMiniSentence("ex-01", "HSK 1", [["请", "qǐng"], ["进", "jìn"], "，", ["请", "qǐng"], ["坐", "zuò"], "！"], "Please come in, please have a seat!"),
    makeMiniSentence("ex-02", "HSK 1", [["我", "wǒ"], ["爱", "ài"], ["吃", "chī"], ["中", "zhōng"], ["国", "guó"], ["菜", "cài"], "。"], "I love eating Chinese food."),
    makeMiniSentence("ex-03", "HSK 1", [["爸", "bà"], ["爸", "ba"], ["和", "hé"], ["妈", "mā"], ["妈", "ma"], ["都", "dōu"], ["在", "zài"], ["家", "jiā"], "。"], "Both Dad and Mom are at home."),
    makeMiniSentence("ex-04", "HSK 1", [["这", "zhè"], ["杯", "bēi"], ["热", "rè"], ["茶", "chá"], ["很", "hěn"], ["好", "hǎo"], ["喝", "hē"], "。"], "This cup of hot tea tastes great."),
    makeMiniSentence("ex-05", "HSK 2", [["明", "míng"], ["天", "tiān"], ["下", "xià"], ["午", "wǔ"], ["我", "wǒ"], ["去", "qù"], ["机", "jī"], ["场", "chǎng"], "。"], "Tomorrow afternoon I'm going to the airport."),
    makeMiniSentence("ex-06", "HSK 2", [["她", "tā"], ["每", "měi"], ["天", "tiān"], ["早", "zǎo"], ["上", "shang"], ["跑", "pǎo"], ["步", "bù"], "。"], "She goes running every morning."),

    // HSK 5 extra examples
    makeMiniSentence("ex-07", "HSK 5", [["经", "jīng"], ["济", "jì"], ["发", "fā"], ["展", "zhǎn"], ["带", "dài"], ["来", "lái"], ["了", "le"], ["更", "gèng"], ["多", "duō"], ["机", "jī"], ["会", "huì"], "。"], "Economic development has brought more opportunities."),
    makeMiniSentence("ex-08", "HSK 5", [["这", "zhè"], ["项", "xiàng"], ["政", "zhèng"], ["策", "cè"], ["有", "yǒu"], ["助", "zhù"], ["于", "yú"], ["促", "cù"], ["进", "jìn"], ["创", "chuàng"], ["新", "xīn"], "。"], "This policy helps promote innovation."),
    makeMiniSentence("ex-09", "HSK 5", [["我", "wǒ"], ["们", "men"], ["需", "xū"], ["要", "yào"], ["培", "péi"], ["养", "yǎng"], ["好", "hào"], ["奇", "qí"], ["心", "xīn"], "。"], "We need to cultivate curiosity."),
    makeMiniSentence("ex-10", "HSK 5", [["清", "qīng"], ["洁", "jié"], ["能", "néng"], ["源", "yuán"], ["正", "zhèng"], ["在", "zài"], ["逐", "zhú"], ["渐", "jiàn"], ["普", "pǔ"], ["及", "jí"], "。"], "Clean energy is gradually becoming widespread."),
    makeMiniSentence("ex-11", "HSK 5", [["他", "tā"], ["对", "duì"], ["传", "chuán"], ["统", "tǒng"], ["建", "jiàn"], ["筑", "zhù"], ["非", "fēi"], ["常", "cháng"], ["感", "gǎn"], ["兴", "xìng"], ["趣", "qù"], "。"], "He is very interested in traditional architecture."),
    makeMiniSentence("ex-12", "HSK 5", [["合", "hé"], ["理", "lǐ"], ["预", "yù"], ["算", "suàn"], ["让", "ràng"], ["生", "shēng"], ["活", "huó"], ["更", "gèng"], ["从", "cóng"], ["容", "róng"], "。"], "A sensible budget makes life more relaxed."),

    // HSK 6 extra examples (giving HSK 6 characters rich 2-3 sentence coverage!)
    makeMiniSentence("ex-13", "HSK 6", [["人", "rén"], ["工", "gōng"], ["智", "zhì"], ["能", "néng"], ["正", "zhèng"], ["在", "zài"], ["加", "jiā"], ["速", "sù"], ["科", "kē"], ["研", "yán"], ["突", "tū"], ["破", "pò"], "。"], "Artificial intelligence is accelerating scientific breakthroughs."),
    makeMiniSentence("ex-14", "HSK 6", [["深", "shēn"], ["入", "rù"], ["思", "sī"], ["辨", "biàn"], ["能", "néng"], ["减", "jiǎn"], ["少", "shǎo"], ["认", "rèn"], ["知", "zhī"], ["偏", "piān"], ["见", "jiàn"], "。"], "Deep critical thinking can reduce cognitive bias."),
    makeMiniSentence("ex-15", "HSK 6", [["保", "bǎo"], ["护", "hù"], ["文", "wén"], ["化", "huà"], ["遗", "yí"], ["产", "chǎn"], ["承", "chéng"], ["载", "zài"], ["着", "zhe"], ["历", "lì"], ["史", "shǐ"], ["记", "jì"], ["忆", "yì"], "。"], "Protecting cultural heritage preserves historical memory."),
    makeMiniSentence("ex-16", "HSK 6", [["坚", "jiān"], ["守", "shǒu"], ["原", "yuán"], ["则", "zé"], ["与", "yǔ"], ["开", "kāi"], ["放", "fàng"], ["包", "bāo"], ["容", "róng"], ["并", "bìng"], ["不", "bù"], ["矛", "máo"], ["盾", "dùn"], "。"], "Standing by principles and staying open-minded are not contradictory."),
    makeMiniSentence("ex-17", "HSK 6", [["生", "shēng"], ["态", "tài"], ["平", "píng"], ["衡", "héng"], ["离", "lí"], ["不", "bu"], ["开", "kāi"], ["循", "xún"], ["环", "huán"], ["经", "jīng"], ["济", "jì"], "。"], "Ecological balance depends on a circular economy."),
    makeMiniSentence("ex-18", "HSK 6", [["精", "jīng"], ["妙", "miào"], ["的", "de"], ["构", "gòu"], ["图", "tú"], ["营", "yíng"], ["造", "zào"], ["出", "chū"], ["独", "dú"], ["特", "tè"], ["的", "de"], ["意", "yì"], ["境", "jìng"], "。"], "An exquisite composition creates a unique artistic mood."),
    makeMiniSentence("ex-19", "HSK 6", [["这", "zhè"], ["项", "xiàng"], ["研", "yán"], ["究", "jiū"], ["在", "zài"], ["该", "gāi"], ["领", "lǐng"], ["域", "yù"], ["引", "yǐn"], ["发", "fā"], ["广", "guǎng"], ["泛", "fàn"], ["共", "gòng"], ["识", "shí"], "。"], "This research sparked broad consensus in the field."),
    makeMiniSentence("ex-20", "HSK 6", [["适", "shì"], ["度", "dù"], ["留", "liú"], ["白", "bái"], ["能", "néng"], ["有效", "yǒu xiào"], ["缓", "huǎn"], ["解", "jiě"], ["工", "gōng"], ["作", "zuò"], ["倦", "juàn"], ["怠", "dài"], "。"], "Leaving appropriate breathing room effectively relieves work burnout."),
    makeMiniSentence("ex-21", "HSK 6", [["好", "hǎo"], ["的", "de"], ["翻", "fān"], ["译", "yì"], ["能", "néng"], ["传", "chuán"], ["达", "dá"], ["文", "wén"], ["字", "zì"], ["的", "de"], ["韵", "yùn"], ["味", "wèi"], "。"], "Good translation conveys the subtle charm of the words."),
    makeMiniSentence("ex-22", "HSK 6", [["书", "shū"], ["法", "fǎ"], ["作", "zuò"], ["品", "pǐn"], ["能", "néng"], ["折", "zhé"], ["射", "shè"], ["出", "chū"], ["人", "rén"], ["的", "de"], ["心", "xīn"], ["境", "jìng"], "。"], "A piece of calligraphy reflects a person's state of mind."),
    makeMiniSentence("ex-23", "HSK 6", [["企", "qǐ"], ["业", "yè"], ["只", "zhǐ"], ["有", "yǒu"], ["持", "chí"], ["续", "xù"], ["创", "chuàng"], ["新", "xīn"], ["才", "cái"], ["能", "néng"], ["赢", "yíng"], ["得", "dé"], ["竞", "jìng"], ["争", "zhēng"], "。"], "Only through continuous innovation can a company win in competition."),
    makeMiniSentence("ex-24", "HSK 6", [["城", "chéng"], ["市", "shì"], ["更", "gēng"], ["新", "xīn"], ["应", "yīng"], ["保", "bǎo"], ["留", "liú"], ["老", "lǎo"], ["街", "jiē"], ["区", "qū"], ["的", "de"], ["烟", "yān"], ["火", "huǒ"], ["气", "qì"], "。"], "Urban renewal should preserve the lived-in warmth of old neighborhoods."),
    makeMiniSentence("ex-25", "HSK 6", [["越", "yuè"], ["接", "jiē"], ["近", "jìn"], ["终", "zhōng"], ["点", "diǎn"], "，", ["越", "yuè"], ["要", "yào"], ["避", "bì"], ["免", "miǎn"], ["松", "sōng"], ["懈", "xiè"], "。"], "The closer you get to the finish line, the more you must avoid slacking off."),
    makeMiniSentence("ex-26", "HSK 6", [["跨", "kuà"], ["学", "xué"], ["科", "kē"], ["协", "xié"], ["作", "zuò"], ["促", "cù"], ["使", "shǐ"], ["理", "lǐ"], ["论", "lùn"], ["填", "tián"], ["补", "bǔ"], ["空", "kōng"], ["白", "bái"], "。"], "Interdisciplinary collaboration helps theory fill existing gaps."),
    makeMiniSentence("ex-27", "HSK 6", [["我", "wǒ"], ["们", "men"], ["要", "yào"], ["从", "cóng"], ["源", "yuán"], ["头", "tóu"], ["倡", "chàng"], ["导", "dǎo"], ["减", "jiǎn"], ["少", "shǎo"], ["资", "zī"], ["源", "yuán"], ["浪", "làng"], ["费", "fèi"], "。"], "We should advocate reducing resource waste from the very source."),
    makeMiniSentence("ex-28", "HSK 6", [["公", "gōng"], ["正", "zhèng"], ["的", "de"], ["结", "jié"], ["论", "lùn"], ["经", "jīng"], ["得", "de"], ["起", "qǐ"], ["反", "fǎn"], ["复", "fù"], ["推", "tuī"], ["敲", "qiāo"], "。"], "A fair conclusion can stand up to repeated scrutiny.")
  ];

  // Convert full curriculum SENTENCES into the uniform token format
  const ALL_EXAMPLE_POOL = [];

  if (typeof SENTENCES !== "undefined" && Array.isArray(SENTENCES)) {
    SENTENCES.forEach((s) => {
      const tokens = [];
      s.words.forEach((w) => {
        if (w.punct) {
          tokens.push({ punct: w.punct });
        } else if (w.chars) {
          w.chars.forEach((ch) => {
            tokens.push({ c: ch.c, p: ch.p, t: ch.t });
          });
        }
      });
      const zh = tokens.map((x) => (x.punct ? x.punct : x.c)).join("");
      ALL_EXAMPLE_POOL.push({
        id: s.id,
        level: s.level,
        tokens,
        zh,
        english: s.english
      });
    });
  }

  EXTRA_EXAMPLE_SENTENCES.forEach((s) => {
    ALL_EXAMPLE_POOL.push(s);
  });

  // Build map: character -> { char, pinyin, tone, meaning, level, examples: [...] }
  const LEVEL_ORDER = { "HSK 1": 1, "HSK 2": 2, "HSK 3": 3, "HSK 4": 4, "HSK 5": 5, "HSK 6": 6 };
  const charMetaMap = {};

  // First record earliest HSK level & curriculum appearance order from SENTENCES
  let orderCounter = 0;
  if (typeof SENTENCES !== "undefined" && Array.isArray(SENTENCES)) {
    SENTENCES.forEach((s) => {
      s.words.forEach((w) => {
        if (!w.chars) return;
        w.chars.forEach((item) => {
          const ch = item.c;
          const dict = typeof CHAR_DICT !== "undefined" ? CHAR_DICT[ch] : null;
          if (!charMetaMap[ch]) {
            charMetaMap[ch] = {
              char: ch,
              pinyin: (dict && dict.p) || item.p,
              tone: (dict && dict.t) || item.t,
              meaning: (dict && dict.m) || item.m,
              level: s.level,
              order: orderCounter++,
              examples: []
            };
          } else if ((LEVEL_ORDER[s.level] || 9) < (LEVEL_ORDER[charMetaMap[ch].level] || 9)) {
            charMetaMap[ch].level = s.level;
          }
        });
      });
    });
  }

  // Attach distinct example sentences to each character (favoring concise, clear examples)
  ALL_EXAMPLE_POOL.forEach((ex) => {
    const seenInEx = new Set();
    ex.tokens.forEach((tok) => {
      if (!tok.c || seenInEx.has(tok.c)) return;
      seenInEx.add(tok.c);
      if (charMetaMap[tok.c]) {
        const list = charMetaMap[tok.c].examples;
        if (!list.some((existing) => existing.zh === ex.zh)) {
          list.push(ex);
        }
      }
    });
  });

  // Sort each character's examples so matching-level and concise sentences come first, keeping up to 3
  Object.values(charMetaMap).forEach((entry) => {
    const targetLvl = LEVEL_ORDER[entry.level] || 1;
    entry.examples.sort((a, b) => {
      const la = Math.abs((LEVEL_ORDER[a.level] || 1) - targetLvl);
      const lb = Math.abs((LEVEL_ORDER[b.level] || 1) - targetLvl);
      if (la !== lb) return la - lb;
      return a.zh.length - b.zh.length;
    });
    entry.examples = entry.examples.slice(0, 3);
  });

  // Expose full character lesson lookup (for all 700+ characters) and the curated deck
  // (prioritizing characters with >= 2 example sentences so every lesson shows multiple uses!)
  window.CHARACTER_MAP = charMetaMap;
  window.CHARACTER_DECK = Object.values(charMetaMap)
    .filter((entry) => entry.examples.length >= 2)
    .sort((a, b) => {
      const la = LEVEL_ORDER[a.level] || 9;
      const lb = LEVEL_ORDER[b.level] || 9;
      if (la !== lb) return la - lb;
      return a.order - b.order;
    });
})();
