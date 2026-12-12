/* ==========================================================================
   Hanzi Studio · Expanded HSK 1 – HSK 6 Curriculum (+77 sentences -> 120 total)
   20 authentic Simplified Chinese sentences per HSK level (HSK 1 through HSK 6),
   each with exact per-character pinyin, auto-detected tone (1-5), per-character
   English meanings, word-for-word glosses, and natural translations.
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

  function makeSentence(id, level, topic, items, english, note) {
    const words = items.map((item) => {
      if (typeof item === "string") {
        return { punct: item };
      }
      const [hanzi, pinyinStr, meaningStr, gloss] = item;
      const charsArr = Array.from(hanzi);
      const pyArr = pinyinStr.trim().split(/\s+/);
      const meanArr = meaningStr.split("|");
      const chars = charsArr.map((c, idx) => {
        const p = pyArr[idx] || "";
        return {
          c,
          p,
          t: detectTone(p),
          m: (meanArr[idx] || meanArr[0] || "").trim()
        };
      });
      return { chars, gloss };
    });
    return { id, level, topic, words, english, note };
  }

  const EXTRA_SENTENCES = [
    // ===================== HSK 1 (+3 -> 20 total) =====================
    makeSentence(
      "hsk1-18",
      "HSK 1",
      "Family",
      [
        ["我", "wǒ", "I; me", "my"],
        ["家", "jiā", "family; home", "family"],
        ["有", "yǒu", "have", "has"],
        ["四", "sì", "four", "four"],
        ["口", "kǒu", "mouth; (measure for family members)", "(people)"],
        ["人", "rén", "person; people", "people"],
        ["：", "：", "", ""],
        ["爸爸", "bà ba", "dad|dad", "dad"],
        ["、", "、", "", ""],
        ["妈妈", "mā ma", "mom|mom", "mom"],
        ["、", "、", "", ""],
        ["姐姐", "jiě jie", "older sister|older sister", "older sister"],
        ["和", "hé", "and", "and"],
        ["我", "wǒ", "I; me", "me"],
        ["。"]
      ].map((x) => (x.length === 1 || (x[1] === x[0] && x[2] === "") ? x[0] : x)),
      "There are four people in my family: my dad, mom, older sister, and me.",
      "口 (kǒu, literally 'mouth') is the traditional measure word for family members."
    ),
    makeSentence(
      "hsk1-19",
      "HSK 1",
      "Daily Life",
      [
        ["我", "wǒ", "I; me", "I"],
        ["有", "yǒu", "have", "have"],
        ["一只", "yì zhī", "one|(measure for animals)", "a"],
        ["很", "hěn", "very", "very"],
        ["可爱", "kě ài", "can; worthy|love", "cute"],
        ["的", "de", "(modifier)", ""],
        ["小猫", "xiǎo māo", "small; little|cat", "kitten"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "I have a very cute little cat.",
      "只 (zhī) is the common measure word for cats, dogs, birds, and many small animals."
    ),
    makeSentence(
      "hsk1-20",
      "HSK 1",
      "Greetings",
      [
        ["时间", "shí jiān", "time|interval", "time"],
        ["不", "bù", "not", "not"],
        ["早", "zǎo", "early", "early"],
        ["了", "le", "(change of state)", "anymore"],
        ["，"],
        ["我", "wǒ", "I; me", "I"],
        ["该", "gāi", "should; ought", "should"],
        ["回家", "huí jiā", "return|home", "go home"],
        ["了", "le", "(now)", "now"],
        ["，"],
        ["明天", "míng tiān", "tomorrow|day", "tomorrow"],
        ["见", "jiàn", "see; meet", "see you"],
        ["！"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "It's getting late, I should head home now—see you tomorrow!",
      "时间不早了 literally says 'the time is no longer early', a polite way to wrap up a visit."
    ),

    // ===================== HSK 2 (+4 -> 20 total) =====================
    makeSentence(
      "hsk2-17",
      "HSK 2",
      "Daily Life",
      [
        ["刚才", "gāng cái", "just now|just", "just now"],
        ["谁", "shéi", "who", "who"],
        ["给", "gěi", "to; for", "to"],
        ["你", "nǐ", "you", "you"],
        ["打", "dǎ", "make (a call); hit", "made"],
        ["电话", "diàn huà", "electric|speech", "a phone call"],
        ["了", "le", "(completed)", ""],
        ["？"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Who called you on the phone just now?",
      "给 + person + 打电话 means 'to call someone on the phone'."
    ),
    makeSentence(
      "hsk2-18",
      "HSK 2",
      "Travel",
      [
        ["这个", "zhè ge", "this|(measure)", "this"],
        ["酒店", "jiǔ diàn", "wine; hotel|shop", "hotel"],
        ["的", "de", "'s", "'s"],
        ["房间", "fáng jiān", "house; room|space", "room"],
        ["非常", "fēi cháng", "extremely|very", "very"],
        ["干净", "gān jìng", "dry; clean|clean", "clean"],
        ["，"],
        ["而且", "ér qiě", "and|moreover", "and also"],
        ["离", "lí", "away from", "from"],
        ["海边", "hǎi biān", "sea|side", "the beach"],
        ["很", "hěn", "very", "very"],
        ["近", "jìn", "near; close", "close"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "This hotel's room is very clean, and it's also close to the beach.",
      "离 (lí) measures distance between two places: A 离 B 很近 (A is very close to B)."
    ),
    makeSentence(
      "hsk2-19",
      "HSK 2",
      "Learning & Work",
      [
        ["你", "nǐ", "you", "you"],
        ["能", "néng", "can; be able", "can"],
        ["帮", "bāng", "help", "help"],
        ["我", "wǒ", "me", "me"],
        ["检查", "jiǎn chá", "inspect|examine", "check"],
        ["一下", "yí xià", "one|a bit", "briefly"],
        ["这封", "zhè fēng", "this|(measure for letters)", "this"],
        ["邮件", "yóu jiàn", "mail|item", "email"],
        ["吗", "ma", "(question)", "?"],
        ["？"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Could you help me quickly check this email?",
      "Verb + 一下 (yíxià) softens a request, like English 'quickly' or 'take a quick look'."
    ),
    makeSentence(
      "hsk2-20",
      "HSK 2",
      "Weather",
      [
        ["冬天", "dōng tiān", "winter|season", "in winter"],
        ["北方", "běi fāng", "north|region", "the north"],
        ["经常", "jīng cháng", "often|regularly", "often"],
        ["下雪", "xià xuě", "fall|snow", "snows"],
        ["，"],
        ["整个", "zhěng gè", "whole|entire", "the whole"],
        ["城市", "chéng shì", "city wall|city", "city"],
        ["都", "dōu", "all; completely", "turns"],
        ["变", "biàn", "become; change", "into"],
        ["白", "bái", "white", "white"],
        ["了", "le", "(change)", ""],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "It often snows in the north during winter, and the whole city turns white.",
      "变 (biàn) + adjective + 了 expresses 'has become [adjective]'."
    ),

    // ===================== HSK 3 (+10 -> 20 total) =====================
    makeSentence(
      "hsk3-11",
      "HSK 3",
      "Daily Life",
      [
        ["今天", "jīn tiān", "today|day", "today"],
        ["比", "bǐ", "compared with", "compared to"],
        ["昨天", "zuó tiān", "yesterday|day", "yesterday"],
        ["凉快", "liáng kuai", "cool|pleasant", "cooler"],
        ["多", "duō", "much; a lot", "much"],
        ["了", "le", "(emphasis)", ""],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Today is much cooler than yesterday.",
      "A 比 B + adj + 多了 means 'A is much more [adj] than B'."
    ),
    makeSentence(
      "hsk3-12",
      "HSK 3",
      "Learning & Work",
      [
        ["我", "wǒ", "I", "I"],
        ["习惯", "xí guàn", "habit|accustomed", "am used to"],
        ["在", "zài", "at; in", "in"],
        ["图书馆", "tú shū guǎn", "diagram|book|building", "the library"],
        ["复习", "fù xí", "repeat|practice", "reviewing"],
        ["功课", "gōng kè", "work|lesson", "schoolwork"],
        ["，"],
        ["因为", "yīn wèi", "because|for", "because"],
        ["那里", "nà lǐ", "that|place", "there"],
        ["特别", "tè bié", "special|especially", "is especially"],
        ["安静", "ān jìng", "peaceful|quiet", "quiet"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "I am used to reviewing my lessons in the library because it is especially quiet there.",
      "习惯 (xíguàn) works both as a verb ('be used to') and a noun ('habit')."
    ),
    makeSentence(
      "hsk3-13",
      "HSK 3",
      "Health",
      [
        ["我", "wǒ", "I", "I"],
        ["有点", "yǒu diǎn", "have|a bit", "a bit"],
        ["感冒", "gǎn mào", "catch|cold", "caught a cold"],
        ["，"],
        ["医生", "yī shēng", "medicine|person", "the doctor"],
        ["建议", "jiàn yì", "propose|suggest", "advised"],
        ["我", "wǒ", "me", "me"],
        ["按时", "àn shí", "according to|time", "on time"],
        ["吃药", "chī yào", "take; eat|medicine", "to take medicine"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "I have a slight cold, and the doctor advised me to take my medicine on time.",
      "In Chinese you 'eat' medicine: 吃药 (chī yào)."
    ),
    makeSentence(
      "hsk3-14",
      "HSK 3",
      "Hobbies & Friends",
      [
        ["虽然", "suī rán", "although|so", "although"],
        ["我们", "wǒ men", "I|(plural)", "we"],
        ["很久", "hěn jiǔ", "very|long time", "a long time"],
        ["没", "méi", "not", "haven't"],
        ["见面", "jiàn miàn", "see|face", "met"],
        ["，"],
        ["但", "dàn", "but", "but"],
        ["关系", "guān xi", "relate|tie", "our friendship"],
        ["依然", "yī rán", "still|as before", "still"],
        ["很好", "hěn hǎo", "very|good", "is great"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Although we haven't seen each other in a long time, we are still very close.",
      "见面 (jiànmiàn, literally 'see face') is a separable verb for meeting up in person."
    ),
    makeSentence(
      "hsk3-15",
      "HSK 3",
      "Daily Life",
      [
        ["请你", "qǐng nǐ", "please|you", "please"],
        ["把", "bǎ", "(object marker)", ""],
        ["窗户", "chuāng hu", "window|door", "the window"],
        ["打开", "dǎ kāi", "hit; do|open", "open"],
        ["，"],
        ["让", "ràng", "let", "to let"],
        ["新鲜", "xīn xiān", "new|fresh", "fresh"],
        ["空气", "kōng qì", "empty; sky|air", "air"],
        ["进来", "jìn lái", "enter|come", "come in"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Please open the window to let some fresh air in.",
      "把 (bǎ) moves the object (窗户) before the verb (打开) to focus on the result."
    ),
    makeSentence(
      "hsk3-16",
      "HSK 3",
      "Travel",
      [
        ["由于", "yóu yú", "due to|because of", "because of"],
        ["堵车", "dǔ chē", "block|car", "a traffic jam"],
        ["，"],
        ["我们", "wǒ men", "we|(plural)", "we"],
        ["差点", "chà diǎn", "differ|a bit", "almost"],
        ["错过了", "cuò guò le", "miss|pass|(past)", "missed"],
        ["火车", "huǒ chē", "fire|vehicle", "the train"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Because of a traffic jam, we almost missed the train.",
      "差点 (chàdiǎn) means 'almost / nearly'."
    ),
    makeSentence(
      "hsk3-17",
      "HSK 3",
      "Food & Drink",
      [
        ["我", "wǒ", "I", "I"],
        ["对", "duì", "toward; to", "to"],
        ["花生", "huā shēng", "flower|grow", "peanuts"],
        ["过敏", "guò mǐn", "excessive|sensitive", "am allergic"],
        ["，"],
        ["所以", "suǒ yǐ", "therefore|so", "so"],
        ["请", "qǐng", "please", "please"],
        ["不要", "bú yào", "not|want", "don't"],
        ["放", "fàng", "put; add", "add"],
        ["花生", "huā shēng", "flower|grow", "peanuts"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "I am allergic to peanuts, so please don't add any peanuts.",
      "对 X 过敏 (duì X guòmǐn) is the vital phrase for 'be allergic to X'."
    ),
    makeSentence(
      "hsk3-18",
      "HSK 3",
      "Shopping",
      [
        ["在", "zài", "on; at", "on"],
        ["网上", "wǎng shàng", "net; web|on", "the internet"],
        ["买", "mǎi", "buy", "buying"],
        ["东西", "dōng xi", "east|west; thing", "things"],
        ["既", "jì", "both", "is both"],
        ["方便", "fāng biàn", "direction|convenient", "convenient"],
        ["又", "yòu", "and also", "and"],
        ["省", "shěng", "save", "saves"],
        ["时间", "shí jiān", "time|interval", "time"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Shopping online is both convenient and time-saving.",
      "既...又... (jì... yòu...) is a slightly more polished version of 又...又... ('both... and...')."
    ),
    makeSentence(
      "hsk3-19",
      "HSK 3",
      "Hobbies & Friends",
      [
        ["生日", "shēng rì", "birth|day", "birthday"],
        ["那天", "nà tiān", "that|day", "on that day"],
        ["，"],
        ["朋友", "péng you", "friend|friend", "my friends"],
        ["送给", "sòng gěi", "gift|give to", "gave"],
        ["我", "wǒ", "me", "me"],
        ["一份", "yí fèn", "one|(measure for gifts)", "a"],
        ["特别", "tè bié", "special|distinct", "special"],
        ["的", "de", "(modifier)", ""],
        ["礼物", "lǐ wù", "courtesy; gift|object", "gift"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "On my birthday, my friends gave me a special gift.",
      "送 (sòng) means to give something as a gift (or to see someone off)."
    ),
    makeSentence(
      "hsk3-20",
      "HSK 3",
      "Learning & Work",
      [
        ["我", "wǒ", "I", "I"],
        ["突然", "tū rán", "sudden|so", "suddenly"],
        ["想起", "xiǎng qǐ", "think|rise", "remembered"],
        ["明天", "míng tiān", "tomorrow|day", "tomorrow"],
        ["上午", "shàng wǔ", "upper|noon", "morning"],
        ["还有", "hái yǒu", "still|have", "there is still"],
        ["一个", "yí gè", "one|(measure)", "a"],
        ["重要", "zhòng yào", "heavy|important", "important"],
        ["会议", "huì yì", "meet|discuss", "meeting"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "I suddenly remembered I still have an important meeting tomorrow morning.",
      "想起 (xiǎngqǐ) means 'to recall / suddenly remember'."
    ),

    // ===================== HSK 4 (20 sentences) =====================
    makeSentence(
      "hsk4-01",
      "HSK 4",
      "Work & Career",
      [
        ["无论", "wú lùn", "no|matter", "no matter"],
        ["遇到", "yù dào", "meet|arrive", "encountering"],
        ["什么", "shén me", "what|(suffix)", "what"],
        ["困难", "kùn nan", "trapped|difficult", "difficulties"],
        ["，"],
        ["我们", "wǒ men", "we|(plural)", "we"],
        ["都", "dōu", "all; always", "must all"],
        ["应该", "yīng gāi", "should|ought", "should"],
        ["保持", "bǎo chí", "keep|hold", "maintain"],
        ["冷静", "lěng jìng", "cold|calm", "calmness"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "No matter what difficulties we encounter, we should always stay calm.",
      "无论...都... (wúlùn... dōu...) is a signature HSK 4 pattern for 'no matter..., always...'."
    ),
    makeSentence(
      "hsk4-02",
      "HSK 4",
      "Technology",
      [
        ["科技", "kē jì", "science|skill", "technology"],
        ["的", "de", "'s", "'s"],
        ["发展", "fā zhǎn", "develop|expand", "development"],
        ["彻底", "chè dǐ", "thorough|bottom", "completely"],
        ["改变了", "gǎi biàn le", "change|transform|(past)", "changed"],
        ["人们", "rén men", "person|(plural)", "people's"],
        ["沟通", "gōu tōng", "channel|connect", "communication"],
        ["的", "de", "(modifier)", ""],
        ["方式", "fāng shì", "method|style", "ways"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "The development of technology has completely changed the way people communicate.",
      "沟通 (gōutōng) means 'to communicate / connect meaningfully'."
    ),
    makeSentence(
      "hsk4-03",
      "HSK 4",
      "Lifestyle",
      [
        ["养成", "yǎng chéng", "cultivate|form", "forming"],
        ["良好", "liáng hǎo", "fine|good", "good"],
        ["的", "de", "(modifier)", ""],
        ["阅读", "yuè dú", "read|read aloud", "reading"],
        ["习惯", "xí guàn", "practice|habit", "habits"],
        ["需要", "xū yào", "need|require", "requires"],
        ["长期", "cháng qī", "long|period", "long-term"],
        ["的", "de", "(modifier)", ""],
        ["坚持", "jiān chí", "firm|persist", "persistence"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Developing good reading habits requires long-term persistence.",
      "养成...习惯 (yǎngchéng... xíguàn) is the exact collocation for 'develop a habit'."
    ),
    makeSentence(
      "hsk4-04",
      "HSK 4",
      "Communication",
      [
        ["在", "zài", "in; at", "during"],
        ["讨论", "tǎo lùn", "discuss|debate", "discussion"],
        ["中", "zhōng", "middle; within", ""],
        ["，"],
        ["认真", "rèn zhēn", "earnest|true", "carefully"],
        ["倾听", "qīng tīng", "lean|listen", "listening to"],
        ["别人", "bié rén", "other|person", "others'"],
        ["的", "de", "'s", ""],
        ["意见", "yì jiàn", "idea|view", "opinions"],
        ["非常", "fēi cháng", "extremely|very", "is very"],
        ["重要", "zhòng yào", "heavy|important", "important"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "During a discussion, listening carefully to others' opinions is very important.",
      "倾听 (qīngtīng) is a more attentive verb than 听, meaning 'to listen closely'."
    ),
    makeSentence(
      "hsk4-05",
      "HSK 4",
      "Work & Career",
      [
        ["为了", "wèi le", "for|in order to", "in order to"],
        ["按时", "àn shí", "by|time", "on time"],
        ["完成", "wán chéng", "finish|succeed", "complete"],
        ["项目", "xiàng mù", "item|project", "the project"],
        ["，"],
        ["大家", "dà jiā", "big|family; everyone", "everyone"],
        ["都", "dōu", "all", "all"],
        ["付出了", "fù chū le", "pay|out|(past)", "put in"],
        ["很多", "hěn duō", "very|much", "a lot of"],
        ["努力", "nǔ lì", "strive|strength", "effort"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "In order to finish the project on time, everyone put in a great deal of effort.",
      "付出努力 (fùchū nǔlì) is the standard collocation for 'put in effort'."
    ),
    makeSentence(
      "hsk4-06",
      "HSK 4",
      "Culture",
      [
        ["中国", "zhōng guó", "middle|country", "Chinese"],
        ["茶文化", "chá wén huà", "tea|culture|transform", "tea culture"],
        ["历史", "lì shǐ", "experience|history", "history"],
        ["悠久", "yōu jiǔ", "long|enduring", "is ancient / long-standing"],
        ["，"],
        ["不同", "bù tóng", "not|same", "different"],
        ["地区", "dì qū", "earth|region", "regions"],
        ["有", "yǒu", "have", "have"],
        ["各自", "gè zì", "each|own", "their own"],
        ["的", "de", "(modifier)", ""],
        ["特色", "tè sè", "special|color/feature", "characteristics"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Chinese tea culture has a long history, and different regions each have their own specialties.",
      "历史悠久 (lìshǐ yōujiǔ) is a classic 4-character expression meaning 'a long and rich history'."
    ),
    makeSentence(
      "hsk4-07",
      "HSK 4",
      "Lifestyle",
      [
        ["与其", "yǔ qí", "rather than|that", "rather than"],
        ["抱怨", "bào yuàn", "hold|resent", "complaining about"],
        ["过去", "guò qù", "pass|go", "the past"],
        ["，"],
        ["不如", "bù rú", "not|as good as", "it's better"],
        ["专注", "zhuān zhù", "focused|pour", "to focus"],
        ["于", "yú", "on; at", "on"],
        ["现在", "xiàn zài", "present|now", "the present"],
        ["的", "de", "(modifier)", ""],
        ["行动", "xíng dòng", "walk; act|move", "actions"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Rather than complaining about the past, it is better to focus on present action.",
      "与其 A 不如 B (yǔqí A bùrú B) means 'rather than A, it is better to B'."
    ),
    makeSentence(
      "hsk4-08",
      "HSK 4",
      "Health",
      [
        ["充足", "chōng zú", "full|sufficient", "sufficient"],
        ["的", "de", "(modifier)", ""],
        ["睡眠", "shuì mián", "sleep|slumber", "sleep"],
        ["不仅", "bù jǐn", "not|only", "not only"],
        ["能", "néng", "can", "can"],
        ["提高", "tí gāo", "lift|high", "improve"],
        ["效率", "xiào lǜ", "effect|rate", "efficiency"],
        ["，"],
        ["还", "hái", "also", "but also"],
        ["有益", "yǒu yì", "have|benefit", "benefits"],
        ["健康", "jiàn kāng", "healthy|well", "health"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Getting enough sleep not only improves efficiency, but also benefits your health.",
      "不仅...还... (bùjǐn... hái...) means 'not only..., but also...'."
    ),
    makeSentence(
      "hsk4-09",
      "HSK 4",
      "Travel",
      [
        ["独自", "dú zì", "alone|self", "solo"],
        ["旅行", "lǚ xíng", "travel|go", "traveling"],
        ["让", "ràng", "make; allow", "helped"],
        ["我", "wǒ", "me", "me"],
        ["学会了", "xué huì le", "learn|master|(past)", "learn how"],
        ["如何", "rú hé", "how|what", "how"],
        ["独立", "dú lì", "alone|stand", "independently"],
        ["解决", "jiě jué", "untie|decide", "to solve"],
        ["问题", "wèn tí", "ask|topic/problem", "problems"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Traveling solo taught me how to solve problems independently.",
      "学会 (xuéhuì) means to learn something to the point of mastering it."
    ),
    makeSentence(
      "hsk4-10",
      "HSK 4",
      "Environment",
      [
        ["保护", "bǎo hù", "protect|guard", "protecting"],
        ["环境", "huán jìng", "ring|environment", "the environment"],
        ["是", "shì", "is", "is"],
        ["每个", "měi gè", "every|(measure)", "every"],
        ["人", "rén", "person", "person's"],
        ["共同", "gòng tóng", "shared|same", "shared"],
        ["的", "de", "'s", ""],
        ["责任", "zé rèn", "duty|post", "responsibility"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Protecting the environment is everyone's shared responsibility.",
      "共同的责任 (gòngtóng de zérèn) means 'a shared/common responsibility'."
    ),
    makeSentence(
      "hsk4-11",
      "HSK 4",
      "Learning & Work",
      [
        ["学习", "xué xí", "study|practice", "learning"],
        ["一门", "yì mén", "one|(measure for subjects)", "a"],
        ["外语", "wài yǔ", "foreign|language", "foreign language"],
        ["就像", "jiù xiàng", "just|resemble", "is just like"],
        ["打开了", "dǎ kāi le", "do|open|(past)", "opening"],
        ["一扇", "yí shàn", "one|(measure for doors/windows)", "a"],
        ["观察", "guān chá", "observe|examine", "to observe"],
        ["世界", "shì jiè", "world|boundary", "the world"],
        ["的", "de", "(modifier)", ""],
        ["窗口", "chuāng kǒu", "window|opening", "window"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Learning a foreign language is like opening a window through which to view the world.",
      "门 (mén) is the measure word for courses/languages; 扇 (shàn) is for doors and windows."
    ),
    makeSentence(
      "hsk4-12",
      "HSK 4",
      "Communication",
      [
        ["既然", "jì rán", "since|so", "since"],
        ["你", "nǐ", "you", "you"],
        ["已经", "yǐ jīng", "already|pass", "already"],
        ["答应了", "dā ying le", "answer|agree|(past)", "agreed"],
        ["别人", "bié rén", "other|person", "to someone"],
        ["，"],
        ["就", "jiù", "then", "then"],
        ["应该", "yīng gāi", "should|ought", "you should"],
        ["信守", "xìn shǒu", "trust|keep", "keep"],
        ["承诺", "chéng nuò", "undertake|promise", "your promise"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Since you have already agreed to someone, you should keep your promise.",
      "既然...就... (jìrán... jiù...) expresses 'since [already true], then...'."
    ),
    makeSentence(
      "hsk4-13",
      "HSK 4",
      "Work & Career",
      [
        ["这次", "zhè cì", "this|time", "this"],
        ["面试", "miàn shì", "face|test", "interview"],
        ["虽然", "suī rán", "although|so", "although"],
        ["有点", "yǒu diǎn", "have|a bit", "a bit"],
        ["紧张", "jǐn zhāng", "tight|nervous", "nervous"],
        ["，"],
        ["但", "dàn", "but", "but"],
        ["整体", "zhěng tǐ", "whole|body", "overall"],
        ["表现", "biǎo xiàn", "show|appear", "my performance"],
        ["还", "hái", "still; fairly", "was fairly"],
        ["不错", "bú cuò", "not|bad", "good"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Although I was a bit nervous during this interview, my overall performance went pretty well.",
      "不错 (búcuò, literally 'not wrong/bad') means 'pretty good / quite nice'."
    ),
    makeSentence(
      "hsk4-14",
      "HSK 4",
      "Lifestyle",
      [
        ["合理", "hé lǐ", "fit|reason", "reasonably"],
        ["安排", "ān pái", "arrange|order", "organizing"],
        ["时间", "shí jiān", "time|interval", "time"],
        ["能够", "néng gòu", "able|enough", "can"],
        ["大大", "dà dà", "greatly|greatly", "greatly"],
        ["减轻", "jiǎn qīng", "reduce|light", "reduce"],
        ["生活", "shēng huó", "life|live", "life's"],
        ["中", "zhōng", "in", ""],
        ["的", "de", "(modifier)", ""],
        ["压力", "yā lì", "press|force", "stress"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Managing your time wisely can greatly reduce stress in daily life.",
      "减轻压力 (jiǎnqīng yālì) literally means 'lighten the pressure/stress'."
    ),
    makeSentence(
      "hsk4-15",
      "HSK 4",
      "Technology",
      [
        ["请", "qǐng", "please", "please"],
        ["定期", "dìng qī", "fixed|period", "regularly"],
        ["备份", "bèi fèn", "prepare|copy", "back up"],
        ["重要", "zhòng yào", "heavy|important", "important"],
        ["文件", "wén jiàn", "document|item", "files"],
        ["，"],
        ["以免", "yǐ miǎn", "so as|avoid", "to avoid"],
        ["意外", "yì wài", "expectation|outside", "accidentally"],
        ["丢失", "diū shī", "lose|miss", "losing them"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Please back up important files regularly so you don't accidentally lose them.",
      "以免 (yǐmiǎn) introduces an unwanted outcome to prevent ('lest / so as to avoid')."
    ),
    makeSentence(
      "hsk4-16",
      "HSK 4",
      "Culture",
      [
        ["春节", "chūn jié", "spring|festival", "Spring Festival"],
        ["期间", "qī jiān", "period|interval", "during"],
        ["，"],
        ["无论", "wú lùn", "no|matter", "no matter"],
        ["离家", "lí jiā", "away from|home", "from home"],
        ["多远", "duō yuǎn", "how|far", "how far"],
        ["，"],
        ["人们", "rén men", "person|(plural)", "people"],
        ["都", "dōu", "all", "all"],
        ["盼望", "pàn wàng", "long for|gaze", "look forward to"],
        ["团圆", "tuán yuán", "gather|round", "reuniting"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "During Spring Festival, no matter how far they are from home, people long to reunite.",
      "团圆 (tuányuán) specifically evokes a warm family reunion."
    ),
    makeSentence(
      "hsk4-17",
      "HSK 4",
      "Shopping",
      [
        ["买", "mǎi", "buy", "buying"],
        ["东西", "dōng xi", "thing|thing", "things"],
        ["时", "shí", "time; when", "when"],
        ["不能", "bù néng", "not|can", "shouldn't"],
        ["只看", "zhǐ kàn", "only|look at", "only look at"],
        ["价格", "jià gé", "price|standard", "price"],
        ["，"],
        ["更", "gèng", "even more", "even more"],
        ["要", "yào", "need", "need to"],
        ["考虑", "kǎo lǜ", "consider|ponder", "consider"],
        ["质量", "zhì liàng", "quality|amount", "quality"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "When buying things, you shouldn't only look at price—you also need to consider quality.",
      "不仅/不只...更要... emphasizes the second point as even more important."
    ),
    makeSentence(
      "hsk4-18",
      "HSK 4",
      "Communication",
      [
        ["即使", "jí shǐ", "even|if", "even if"],
        ["观点", "guān diǎn", "view|point", "viewpoints"],
        ["不同", "bù tóng", "not|same", "differ"],
        ["，"],
        ["我们", "wǒ men", "we|(plural)", "we"],
        ["也", "yě", "also; still", "still"],
        ["可以", "kě yǐ", "can|may", "can"],
        ["互相", "hù xiāng", "mutual|each other", "mutually"],
        ["尊重", "zūn zhòng", "respect|value", "respect"],
        ["和", "hé", "and", "and"],
        ["理解", "lǐ jiě", "reason|understand", "understand"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Even if our viewpoints differ, we can still respect and understand each other.",
      "即使...也... (jíshǐ... yě...) means 'even if..., still...'."
    ),
    makeSentence(
      "hsk4-19",
      "HSK 4",
      "Hobbies & Friends",
      [
        ["真正", "zhēn zhèng", "true|genuine", "true"],
        ["的", "de", "(modifier)", ""],
        ["友谊", "yǒu yì", "friend|righteousness", "friendship"],
        ["经得起", "jīng de qǐ", "endure|able|rise", "can withstand"],
        ["时间", "shí jiān", "time|interval", "time"],
        ["与", "yǔ", "and", "and"],
        ["距离", "jù lí", "distance|apart", "distance"],
        ["的", "de", "'s", "'s"],
        ["考验", "kǎo yàn", "test|verify", "test"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "True friendship can withstand the test of time and distance.",
      "经得起 (jīngdeqǐ) means 'can stand up to / endure' (opposite: 经不起)."
    ),
    makeSentence(
      "hsk4-20",
      "HSK 4",
      "Work & Career",
      [
        ["每一次", "měi yí cì", "every|one|time", "every single"],
        ["失败", "shī bài", "lose|defeat", "failure"],
        ["其实", "qí shí", "actually|real", "is actually"],
        ["都", "dōu", "all", ""],
        ["是", "shì", "is", ""],
        ["宝贵", "bǎo guì", "treasure|precious", "valuable"],
        ["的", "de", "(modifier)", ""],
        ["经验", "jīng yàn", "pass through|test", "experience"],
        ["积累", "jī lěi", "accumulate|pile", "accumulation"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Every failure is actually a valuable accumulation of experience.",
      "其实 (qíshí, 'actually / in fact') gently reframes a perspective."
    ),

    // ===================== HSK 5 (20 sentences) =====================
    makeSentence(
      "hsk5-01",
      "HSK 5",
      "Society",
      [
        ["随着", "suí zhe", "follow|(ongoing)", "as / along with"],
        ["城市化", "chéng shì huà", "city|market|-ize", "urbanization"],
        ["进程", "jìn chéng", "advance|course", "progresses"],
        ["加快", "jiā kuài", "add|fast", "accelerating"],
        ["，"],
        ["公共", "gōng gòng", "public|shared", "public"],
        ["交通", "jiāo tōng", "intersect|connect", "transit"],
        ["变得", "biàn de", "become|(complement)", "has become"],
        ["越来越", "yuè lái yuè", "more|come|more", "increasingly"],
        ["便捷", "biàn jié", "convenient|quick", "convenient"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "As urbanization accelerates, public transportation has become increasingly convenient.",
      "随着 (suízhe) at the start of a clause sets up a changing trend ('as...')."
    ),
    makeSentence(
      "hsk5-02",
      "HSK 5",
      "Idioms & Wisdom",
      [
        ["学习", "xué xí", "study|practice", "learning"],
        ["讲究", "jiǎng jiu", "pay attention to|study", "requires / values"],
        ["循序渐进", "xún xù jiàn jìn", "follow|order|gradual|advance", "step-by-step progress"],
        ["，"],
        ["切忌", "qiè jì", "strictly|avoid", "must avoid"],
        ["急于求成", "jí yú qiú chéng", "eager|to|seek|success", "rushing for quick results"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Learning calls for steady, step-by-step progress—avoid rushing for instant results.",
      "Two classic HSK 5 idioms: 循序渐进 (advance in proper sequence) and 急于求成 (overly eager for quick success)."
    ),
    makeSentence(
      "hsk5-03",
      "HSK 5",
      "Psychology",
      [
        ["长期", "cháng qī", "long|term", "long-term"],
        ["处于", "chǔ yú", "be situated|at", "being in"],
        ["焦虑", "jiāo lǜ", "anxious|worry", "anxious"],
        ["状态", "zhuàng tài", "condition|state", "a state"],
        ["会", "huì", "will", "will"],
        ["逐渐", "zhú jiàn", "gradually|step by step", "gradually"],
        ["消耗", "xiāo hào", "consume|deplete", "drain"],
        ["人", "rén", "person", "a person's"],
        ["的", "de", "'s", ""],
        ["精力", "jīng lì", "essence|energy", "energy"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Remaining in a state of anxiety for a long time gradually drains one's energy.",
      "处于...状态 (chǔyú... zhuàngtài) is a high-frequency HSK 5 phrase for 'to be in a state of...'."
    ),
    makeSentence(
      "hsk5-04",
      "HSK 5",
      "Economics",
      [
        ["消费者", "xiāo fèi zhě", "consume|spend|person", "consumers"],
        ["如今", "rú jīn", "nowadays|today", "nowadays"],
        ["更加", "gèng jiā", "even|more", "increasingly"],
        ["注重", "zhù zhòng", "focus|value", "value"],
        ["产品", "chǎn pǐn", "produce|goods", "products'"],
        ["的", "de", "'s", ""],
        ["环保", "huán bǎo", "environment|protect", "eco-friendly"],
        ["理念", "lǐ niàn", "concept|idea", "philosophy"],
        ["与", "yǔ", "and", "and"],
        ["性价比", "xìng jià bǐ", "performance|price|ratio", "value for money"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Consumers today place greater value on eco-friendly design and cost-effectiveness.",
      "性价比 (xìngjiàbǐ, performance-to-price ratio) is an everyday buzzword in modern Chinese."
    ),
    makeSentence(
      "hsk5-05",
      "HSK 5",
      "Work & Career",
      [
        ["高效", "gāo xiào", "high|efficiency", "effective"],
        ["的", "de", "(modifier)", ""],
        ["团队", "tuán duì", "group|team", "team"],
        ["合作", "hé zuò", "combine|work", "collaboration"],
        ["建立", "jiàn lì", "build|establish", "is built"],
        ["在", "zài", "on", "on"],
        ["彼此", "bǐ cǐ", "that|this; mutual", "mutual"],
        ["信任", "xìn rèn", "trust|rely", "trust"],
        ["的", "de", "(modifier)", ""],
        ["基础", "jī chǔ", "base|foundation", "foundation"],
        ["之上", "zhī shàng", "of|above", "upon"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Effective teamwork is built upon a foundation of mutual trust.",
      "建立在...的基础之上 means 'built upon the foundation of...'."
    ),
    makeSentence(
      "hsk5-06",
      "HSK 5",
      "Culture",
      [
        ["这座", "zhè zuò", "this|(measure for buildings)", "this"],
        ["古老", "gǔ lǎo", "ancient|old", "ancient"],
        ["的", "de", "(modifier)", ""],
        ["建筑", "jiàn zhù", "build|construct", "building"],
        ["完美", "wán měi", "complete|beautiful", "perfectly"],
        ["融合了", "róng hé le", "melt; blend|unite|(past)", "blends"],
        ["传统", "chuán tǒng", "pass down|system", "traditional"],
        ["工艺", "gōng yì", "craft|art", "craftsmanship"],
        ["与", "yǔ", "with", "with"],
        ["现代", "xiàn dài", "present|era", "modern"],
        ["美学", "měi xué", "beauty|study", "aesthetics"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "This historic building seamlessly blends traditional craftsmanship with modern aesthetics.",
      "座 (zuò) is the measure word for large, stationary structures like buildings, bridges, and mountains."
    ),
    makeSentence(
      "hsk5-07",
      "HSK 5",
      "Innovation",
      [
        ["面对", "miàn duì", "face|toward", "facing"],
        ["快速", "kuài sù", "fast|speed", "rapid"],
        ["变化", "biàn huà", "change|transform", "change"],
        ["的", "de", "(modifier)", ""],
        ["时代", "shí dài", "time|era", "era"],
        ["，"],
        ["终身", "zhōng shēn", "end|life", "lifelong"],
        ["学习", "xué xí", "study|practice", "learning"],
        ["已", "yǐ", "already", "has already"],
        ["成为", "chéng wéi", "become|be", "become"],
        ["必然", "bì rán", "certain|so", "an inevitable"],
        ["趋势", "qū shì", "tend|trend", "trend"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Facing a rapidly changing era, lifelong learning has become an inevitable trend.",
      "必然趋势 (bìrán qūshì) is a staple HSK 5 phrase for 'an inevitable trend'."
    ),
    makeSentence(
      "hsk5-08",
      "HSK 5",
      "Literature",
      [
        ["这本", "zhè běn", "this|(measure for books)", "this"],
        ["小说", "xiǎo shuō", "small|tale", "novel"],
        ["通过", "tōng guò", "through|pass", "through"],
        ["细腻", "xì nì", "fine|delicate", "delicate"],
        ["的", "de", "(modifier)", ""],
        ["描写", "miáo xiě", "trace|write", "descriptions"],
        ["展现了", "zhǎn xiàn le", "unfold|reveal|(past)", "portrays"],
        ["普通人", "pǔ tōng rén", "ordinary|common|person", "ordinary people's"],
        ["的", "de", "'s", ""],
        ["喜怒哀乐", "xǐ nù āi lè", "joy|anger|sorrow|happiness", "joys and sorrows"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Through nuanced writing, this novel portrays the full range of emotions of ordinary people.",
      "喜怒哀乐 (xǐ nù āi lè) literally lists 'joy, anger, sorrow, and delight'—the full spectrum of human feelings."
    ),
    makeSentence(
      "hsk5-09",
      "HSK 5",
      "Nature",
      [
        ["清晨", "qīng chén", "clear|morning", "early morning"],
        ["的", "de", "(modifier)", ""],
        ["薄雾", "báo wù", "thin|mist", "light mist"],
        ["笼罩着", "lǒng zhào zhe", "envelop|cover|(ongoing)", "envelops"],
        ["山谷", "shān gǔ", "mountain|valley", "the valley"],
        ["，"],
        ["宛如", "wǎn rú", "just|like", "just like"],
        ["一幅", "yì fú", "one|(measure for paintings)", "a"],
        ["水墨画", "shuǐ mò huà", "water|ink|painting", "ink-wash painting"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "The early morning mist blankets the valley just like an ink-wash painting.",
      "幅 (fú) is the measure word for paintings, maps, and banners."
    ),
    makeSentence(
      "hsk5-10",
      "HSK 5",
      "Psychology",
      [
        ["学会", "xué huì", "learn|master", "learning"],
        ["适时", "shì shí", "timely|time", "at the right time"],
        ["拒绝", "jù jué", "refuse|decline", "to say no"],
        ["，"],
        ["才", "cái", "only then", "only then"],
        ["能", "néng", "can", "can you"],
        ["把", "bǎ", "(object marker)", ""],
        ["精力", "jīng lì", "essence|energy", "energy"],
        ["留给", "liú gěi", "keep|for", "save for"],
        ["真正", "zhēn zhèng", "true|real", "what truly"],
        ["重要", "zhòng yào", "heavy|important", "matters"],
        ["的", "de", "(modifier)", ""],
        ["事", "shì", "matter; thing", "things"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Only by learning to say no at the right moments can you save energy for what truly matters.",
      "才 (cái) highlights a necessary condition ('only then')."
    ),
    makeSentence(
      "hsk5-11",
      "HSK 5",
      "Education",
      [
        ["教育", "jiào yù", "teach|nurture", "education's"],
        ["的", "de", "'s", ""],
        ["核心", "hé xīn", "core|heart", "core"],
        ["并非", "bìng fēi", "actually|not", "is not"],
        ["灌输", "guàn shū", "pour|transport", "cramming"],
        ["知识", "zhī shi", "know|recognize", "knowledge"],
        ["，"],
        ["而是", "ér shì", "but|is", "rather"],
        ["激发", "jī fā", "spark|emit", "sparking"],
        ["思考", "sī kǎo", "think|examine", "thinking"],
        ["与", "yǔ", "and", "and"],
        ["好奇心", "hào qí xīn", "fond of|wonder|heart", "curiosity"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "The core of education is not force-feeding facts, but sparking critical thought and curiosity.",
      "并非...而是... (bìngfēi... érshì...) is a crisp formal contrast ('is by no means..., but rather...')."
    ),
    makeSentence(
      "hsk5-12",
      "HSK 5",
      "Travel",
      [
        ["品尝", "pǐn cháng", "savor|taste", "tasting"],
        ["当地", "dāng dì", "local|place", "local"],
        ["小吃", "xiǎo chī", "small|eat", "street food"],
        ["往往", "wǎng wǎng", "often|frequently", "is often"],
        ["是", "shì", "is", ""],
        ["了解", "liǎo jiě", "understand|untie", "understanding"],
        ["一座", "yí zuò", "one|(measure)", "a"],
        ["城市", "chéng shì", "city|market", "city"],
        ["最", "zuì", "most", "the most"],
        ["直接", "zhí jiē", "straight|direct", "direct"],
        ["的", "de", "(modifier)", ""],
        ["途径", "tú jìng", "way|path", "way"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Sampling local street food is often the most direct way to get to know a city.",
      "往往 (wǎngwǎng) expresses 'more often than not / tends to be'."
    ),
    makeSentence(
      "hsk5-13",
      "HSK 5",
      "Lifestyle",
      [
        ["即便", "jí biàn", "even|if", "even if"],
        ["工作", "gōng zuò", "work|do", "work"],
        ["再", "zài", "however; again", "no matter how"],
        ["繁忙", "fán máng", "numerous|busy", "busy"],
        ["，"],
        ["也", "yě", "still", "still"],
        ["别", "bié", "don't", "don't"],
        ["忽略", "hū lüè", "neglect|overlook", "neglect"],
        ["与", "yǔ", "with", "with"],
        ["家人", "jiā rén", "family|person", "family"],
        ["相处", "xiāng chǔ", "mutual|get along", "spending time"],
        ["的", "de", "(modifier)", ""],
        ["时光", "shí guāng", "time|light", "moments"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "No matter how hectic work gets, never neglect precious time spent with family.",
      "即便...再...也... ('even if [something] is ever so [adj], still...')."
    ),
    makeSentence(
      "hsk5-14",
      "HSK 5",
      "Society",
      [
        ["志愿", "zhì yuàn", "aspiration|willing", "volunteer"],
        ["服务", "fú wù", "serve|affair", "service"],
        ["不仅", "bù jǐn", "not|only", "not only"],
        ["帮助了", "bāng zhù le", "help|assist|(past)", "helps"],
        ["他人", "tā rén", "other|person", "others"],
        ["，"],
        ["也", "yě", "also", "but also"],
        ["丰富了", "fēng fù le", "abundant|rich|(past)", "enriches"],
        ["自己", "zì jǐ", "self|own", "one's own"],
        ["的", "de", "'s", ""],
        ["人生", "rén shēng", "human|life", "life"],
        ["阅历", "yuè lì", "experience|undergo", "experience"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Volunteering not only helps others, it also enriches your own life experience.",
      "阅历 (yuèlì) refers to wisdom and breadth gained through life experience."
    ),
    makeSentence(
      "hsk5-15",
      "HSK 5",
      "Idioms & Wisdom",
      [
        ["大家", "dà jiā", "everyone|family", "everyone"],
        ["齐心协力", "qí xīn xié lì", "united|heart|cooperate|strength", "pulling together"],
        ["，"],
        ["终于", "zhōng yú", "finally|at last", "finally"],
        ["克服了", "kè fú le", "overcome|subdue|(past)", "overcame"],
        ["看似", "kàn sì", "look|seem", "seemingly"],
        ["不可能", "bù kě néng", "not|possible|able", "impossible"],
        ["的", "de", "(modifier)", ""],
        ["难关", "nán guān", "difficult|pass", "hurdles"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Working together with one heart and mind, everyone finally overcame seemingly impossible obstacles.",
      "齐心协力 (qíxīn xiélì) literally means 'united hearts, combined strength'."
    ),
    makeSentence(
      "hsk5-16",
      "HSK 5",
      "Technology",
      [
        ["远程", "yuǎn chéng", "far|distance", "remote"],
        ["办公", "bàn gōng", "handle|office", "working"],
        ["给予了", "jǐ yǔ le", "give|grant|(past)", "has given"],
        ["员工", "yuán gōng", "member|worker", "employees"],
        ["更大", "gèng dà", "more|big", "greater"],
        ["的", "de", "(modifier)", ""],
        ["灵活性", "líng huó xìng", "nimble|lively|-ness", "flexibility"],
        ["与", "yǔ", "and", "and"],
        ["自主权", "zì zhǔ quán", "self|master|right", "autonomy"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Remote work has given employees greater flexibility and autonomy.",
      "Note the literary reading of 给予: jǐyǔ (also commonly heard as gěiyǔ in speech)."
    ),
    makeSentence(
      "hsk5-17",
      "HSK 5",
      "Environment",
      [
        ["推广", "tuī guǎng", "push|broaden", "promoting"],
        ["清洁", "qīng jié", "clear|clean", "clean"],
        ["能源", "néng yuán", "energy|source", "energy"],
        ["有助于", "yǒu zhù yú", "have|aid|to", "helps to"],
        ["减少", "jiǎn shǎo", "reduce|few", "reduce"],
        ["碳排放", "tàn pái fàng", "carbon|emit|release", "carbon emissions"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Promoting clean energy helps reduce carbon emissions.",
      "有助于 (yǒuzhùyú) is a clean formal phrase for 'contributes to / helps to'."
    ),
    makeSentence(
      "hsk5-18",
      "HSK 5",
      "Mindfulness",
      [
        ["偶尔", "ǒu ěr", "occasionally|so", "occasionally"],
        ["放下", "fàng xià", "put|down", "putting down"],
        ["手机", "shǒu jī", "hand|device", "your phone"],
        ["，"],
        ["静静地", "jìng jìng de", "quiet|quiet|-ly", "quietly"],
        ["感受", "gǎn shòu", "feel|receive", "experiencing"],
        ["微风", "wēi fēng", "gentle|breeze", "the gentle breeze"],
        ["，"],
        ["心情", "xīn qíng", "heart|mood", "your mood"],
        ["会", "huì", "will", "will"],
        ["格外", "gé wài", "exceptionally|outside", "especially"],
        ["舒畅", "shū chàng", "relaxed|smooth", "feel refreshed"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Occasionally putting down your phone to quietly feel the breeze will make you feel wonderfully refreshed.",
      "格外 (géwài) means 'exceptionally / noticeably more than usual'."
    ),
    makeSentence(
      "hsk5-19",
      "HSK 5",
      "Economics",
      [
        ["制定", "zhì dìng", "formulate|set", "creating"],
        ["预算", "yù suàn", "advance|calculate", "a budget"],
        ["能", "néng", "can", "can"],
        ["帮助", "bāng zhù", "help|assist", "help"],
        ["我们", "wǒ men", "us|(plural)", "us"],
        ["避免", "bì miǎn", "avoid|escape", "avoid"],
        ["冲动", "chōng dòng", "rush|move", "impulsive"],
        ["消费", "xiāo fèi", "consume|spend", "spending"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Making a budget can help us avoid impulse spending.",
      "冲动消费 (chōngdòng xiāofèi) is the exact Chinese equivalent of 'impulse buying'."
    ),
    makeSentence(
      "hsk5-20",
      "HSK 5",
      "Idioms & Wisdom",
      [
        ["任何", "rèn hé", "any|what", "any"],
        ["伟大", "wěi dà", "great|big", "great"],
        ["的", "de", "(modifier)", ""],
        ["成就", "chéng jiù", "achieve|accomplish", "achievement"],
        ["都", "dōu", "all", "all"],
        ["离不开", "lí bu kāi", "separate|not|open", "cannot do without"],
        ["日积月累", "rì jī yuè lěi", "day|accumulate|month|pile", "steady daily effort"],
        ["的", "de", "(modifier)", ""],
        ["沉淀", "chén diàn", "sink|settle", "groundwork"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Every great achievement relies on the steady foundation built day by day and month by month.",
      "日积月累 (rìjī yuèlěi) literally means 'accumulating over days and months'."
    ),

    // ===================== HSK 6 (20 sentences) =====================
    makeSentence(
      "hsk6-01",
      "HSK 6",
      "Science & AI",
      [
        ["人工智能", "rén gōng zhì néng", "human|made|wisdom|ability", "artificial intelligence"],
        ["的", "de", "'s", ""],
        ["迅猛", "xùn měng", "swift|fierce", "rapid"],
        ["演进", "yǎn jìn", "evolve|advance", "evolution"],
        ["正在", "zhèng zài", "currently|in", "is"],
        ["重塑", "chóng sù", "re-|sculpt", "reshaping"],
        ["众多", "zhòng duō", "numerous|many", "numerous"],
        ["行业", "háng yè", "trade|industry", "industries'"],
        ["的", "de", "'s", ""],
        ["底层", "dǐ céng", "bottom|layer", "underlying"],
        ["逻辑", "luó ji", "logic|logic", "logic"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "The rapid evolution of artificial intelligence is reshaping the underlying logic of numerous industries.",
      "重塑 (chóngsù) uses 重 in its 2nd-tone reading ('again / re-'), meaning 'to reshape / rebuild'."
    ),
    makeSentence(
      "hsk6-02",
      "HSK 6",
      "Critical Thinking",
      [
        ["在", "zài", "in", "in"],
        ["信息", "xìn xī", "message|news", "information"],
        ["爆炸", "bào zhà", "explode|burst", "overload"],
        ["的", "de", "(modifier)", ""],
        ["时代", "shí dài", "time|era", "age"],
        ["，"],
        ["保持", "bǎo chí", "keep|hold", "maintaining"],
        ["独立", "dú lì", "alone|stand", "independent"],
        ["思辨", "sī biàn", "think|discern", "critical thinking"],
        ["尤为", "yóu wéi", "especially|be", "is especially"],
        ["珍贵", "zhēn guì", "precious|valuable", "precious"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "In an age of information overload, maintaining independent critical thinking is especially precious.",
      "尤为 (yóuwéi) is a concise formal adverb meaning 'especially / particularly'."
    ),
    makeSentence(
      "hsk6-03",
      "HSK 6",
      "Cultural Heritage",
      [
        ["非物质", "fēi wù zhì", "non-|matter|substance", "intangible"],
        ["文化遗产", "wén huà yí chǎn", "culture|transform|bequeath|property", "cultural heritage"],
        ["承载着", "chéng zài zhe", "bear|carry|(ongoing)", "carries"],
        ["一个", "yí gè", "one|(measure)", "a"],
        ["民族", "mín zú", "people|nation", "nation's"],
        ["深厚", "shēn hòu", "deep|thick", "deep"],
        ["的", "de", "(modifier)", ""],
        ["集体", "jí tǐ", "gather|body", "collective"],
        ["记忆", "jì yì", "remember|recall", "memory"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Intangible cultural heritage carries the deep collective memory of a people.",
      "承载 (chéngzài) means 'to bear / carry' (often used metaphorically for meaning, memory, or values)."
    ),
    makeSentence(
      "hsk6-04",
      "HSK 6",
      "Philosophy",
      [
        ["真正", "zhēn zhèng", "true|real", "true"],
        ["的", "de", "(modifier)", ""],
        ["成熟", "chéng shú", "become|ripe", "maturity"],
        ["在于", "zài yú", "lie|in", "lies in"],
        ["接纳", "jiē nà", "receive|accept", "embracing"],
        ["世界", "shì jiè", "world|realm", "the world's"],
        ["的", "de", "'s", ""],
        ["复杂性", "fù zá xìng", "complex|mixed|-ness", "complexity"],
        ["，"],
        ["同时", "tóng shí", "same|time", "while"],
        ["坚守", "jiān shǒu", "firm|guard", "holding fast to"],
        ["内心", "nèi xīn", "inner|heart", "inner"],
        ["的", "de", "(modifier)", ""],
        ["原则", "yuán zé", "origin|rule", "principles"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "True maturity lies in embracing the complexity of the world while standing firm by your inner principles.",
      "在于 (zàiyú, 'lies in / consists in') is indispensable in HSK 6 essays and formal speech."
    ),
    makeSentence(
      "hsk6-05",
      "HSK 6",
      "Idioms & Wisdom",
      [
        ["与其", "yǔ qí", "rather than|that", "rather than"],
        ["在", "zài", "at", ""],
        ["顺境", "shùn jìng", "smooth|situation", "smooth times"],
        ["中", "zhōng", "amid", "in"],
        ["沾沾自喜", "zhān zhān zì xǐ", "smug|smug|self|pleased", "growing complacent"],
        ["，"],
        ["不如", "bù rú", "not|as good as", "it's better"],
        ["居安思危", "jū ān sī wēi", "dwell|peace|think|danger", "to stay vigilant in peace"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Rather than growing complacent in good times, it is wiser to think ahead about potential risks.",
      "居安思危 (jū ān sī wēi) is a famous classical idiom: 'while living in safety, consider danger'."
    ),
    makeSentence(
      "hsk6-06",
      "HSK 6",
      "Sustainability",
      [
        ["实现", "shí xiàn", "real|appear", "achieving"],
        ["经济", "jīng jì", "manage|aid", "economic"],
        ["增长", "zēng zhǎng", "increase|grow", "growth"],
        ["与", "yǔ", "and", "and"],
        ["生态", "shēng tài", "life|condition", "ecological"],
        ["平衡", "píng héng", "level|weigh", "balance"],
        ["的", "de", "(modifier)", ""],
        ["双赢", "shuāng yíng", "double|win", "win-win"],
        ["，"],
        ["需要", "xū yào", "need|require", "requires"],
        ["前瞻性", "qián zhān xìng", "forward|look|-ness", "forward-looking"],
        ["政策", "zhèng cè", "governance|policy", "policies"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Achieving a win-win between economic growth and ecological balance requires forward-looking policy.",
      "双赢 (shuāngyíng, 'win-win') and 前瞻性 (qiánzhānxìng, 'forward-looking') appear constantly in formal media."
    ),
    makeSentence(
      "hsk6-07",
      "HSK 6",
      "Science & AI",
      [
        ["跨学科", "kuà xué kē", "cross|study|branch", "interdisciplinary"],
        ["协作", "xié zuò", "cooperate|work", "collaboration"],
        ["往往", "wǎng wǎng", "often|frequently", "often"],
        ["能够", "néng gòu", "able|enough", "can"],
        ["催生", "cuī shēng", "catalyze|give birth", "spark / give rise to"],
        ["颠覆性", "diān fù xìng", "overturn|subvert|-ness", "breakthrough / disruptive"],
        ["的", "de", "(modifier)", ""],
        ["科研", "kē yán", "science|research", "scientific"],
        ["突破", "tū pò", "charge|break", "breakthroughs"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Interdisciplinary collaboration often catalyzes breakthrough scientific discoveries.",
      "催生 (cuīshēng) literally means 'to hasten the birth of'—used for innovations or new trends."
    ),
    makeSentence(
      "hsk6-08",
      "HSK 6",
      "Art & Aesthetics",
      [
        ["这幅", "zhè fú", "this|(measure for paintings)", "this"],
        ["作品", "zuò pǐn", "work|piece", "artwork"],
        ["构图", "gòu tú", "compose|picture", "composition"],
        ["精妙", "jīng miào", "exquisite|subtle", "is exquisite"],
        ["，"],
        ["寥寥", "liáo liáo", "few|sparse", "with just a few"],
        ["数笔", "shù bǐ", "several|brushstrokes", "brushstrokes"],
        ["便", "biàn", "then; immediately", "effortlessly"],
        ["勾勒出", "gōu lè chū", "outline|sketch|out", "sketches out"],
        ["深远", "shēn yuǎn", "deep|far", "profound"],
        ["的", "de", "(modifier)", ""],
        ["意境", "yì jìng", "meaning|realm", "artistic mood"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "This artwork's composition is exquisite; with just a few brushstrokes it conjures a profound poetic mood.",
      "意境 (yìjìng) is a key Chinese aesthetic concept meaning the evocative poetic atmosphere of a work."
    ),
    makeSentence(
      "hsk6-09",
      "HSK 6",
      "Global Affairs",
      [
        ["面对", "miàn duì", "face|toward", "facing"],
        ["全球性", "quán qiú xìng", "whole|globe|-ness", "global"],
        ["挑战", "tiǎo zhàn", "provoke|battle", "challenges"],
        ["，"],
        ["唯有", "wéi yǒu", "only|have", "only through"],
        ["开放", "kāi fàng", "open|release", "openness"],
        ["包容", "bāo róng", "embrace|tolerate", "and inclusiveness"],
        ["，"],
        ["方能", "fāng néng", "only then|can", "can we"],
        ["凝聚", "níng jù", "condense|gather", "build / unite"],
        ["共识", "gòng shí", "shared|knowledge", "consensus"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Facing global challenges, only through openness and inclusiveness can we build shared consensus.",
      "唯有...方能... (wéiyǒu... fāngnéng...) is the elevated literary counterpart of 只有...才能...."
    ),
    makeSentence(
      "hsk6-10",
      "HSK 6",
      "Urban Development",
      [
        ["城市", "chéng shì", "city|market", "urban"],
        ["更新", "gēng xīn", "renew|new", "renewal"],
        ["既", "jì", "both", "must both"],
        ["要", "yào", "need", ""],
        ["完善", "wán shàn", "complete|improve", "improve"],
        ["基础", "jī chǔ", "base|foundation", "basic"],
        ["设施", "shè shī", "set up|implement", "infrastructure"],
        ["，"],
        ["也", "yě", "also", "and also"],
        ["需", "xū", "need", "must"],
        ["保留", "bǎo liú", "keep|retain", "preserve"],
        ["街区", "jiē qū", "street|district", "neighborhood"],
        ["的", "de", "'s", ""],
        ["烟火气", "yān huǒ qì", "smoke|fire|aura", "human warmth / liveliness"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Urban renewal must upgrade infrastructure while preserving the warm, lived-in vitality of neighborhoods.",
      "烟火气 (yānhuǒqì, literally 'aroma of cooking smoke') lovingly describes vibrant, everyday human warmth."
    ),
    makeSentence(
      "hsk6-11",
      "HSK 6",
      "Critical Thinking",
      [
        ["仅凭", "jǐn píng", "only|rely on", "solely on"],
        ["片面", "piàn miàn", "one-sided|surface", "one-sided"],
        ["的", "de", "(modifier)", ""],
        ["表象", "biǎo xiàng", "surface|appearance", "appearances"],
        ["妄下", "wàng xià", "rashly|make", "rashly jumping to"],
        ["结论", "jié lùn", "conclude|theory", "conclusions"],
        ["，"],
        ["极易", "jí yì", "extremely|easy", "very easily"],
        ["陷入", "xiàn rù", "sink|into", "falls into"],
        ["认知", "rèn zhī", "recognize|know", "cognitive"],
        ["偏见", "piān jiàn", "slant|view", "bias"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Jumping to conclusions based solely on superficial appearances easily leads to cognitive bias.",
      "仅凭 (jǐnpíng) means 'relying solely on'; 认知偏见 is 'cognitive bias'."
    ),
    makeSentence(
      "hsk6-12",
      "HSK 6",
      "Idioms & Wisdom",
      [
        ["这番", "zhè fān", "this|(measure for remarks)", "these"],
        ["话", "huà", "words", "words"],
        ["切中要害", "qiè zhòng yào hài", "strike|hit|vital|spot", "hit the nail on the head"],
        ["，"],
        ["令", "lìng", "make; cause", "making"],
        ["在场", "zài chǎng", "at|scene", "present"],
        ["所有人", "suǒ yǒu rén", "all|have|people", "everyone"],
        ["恍然大悟", "huǎng rán dà wù", "suddenly|so|great|realize", "suddenly see the light"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Those remarks hit the nail on the head, causing everyone in the room to have a sudden realization.",
      "恍然大悟 (huǎngrán dàwù) vividly expresses an 'aha!' moment of sudden understanding."
    ),
    makeSentence(
      "hsk6-13",
      "HSK 6",
      "Philosophy",
      [
        ["时间", "shí jiān", "time|interval", "time"],
        ["最", "zuì", "most", "is the most"],
        ["公正", "gōng zhèng", "fair|just", "impartial"],
        ["，"],
        ["它", "tā", "it", "it"],
        ["会", "huì", "will", "will"],
        ["悄然", "qiǎo rán", "quietly|so", "quietly"],
        ["过滤掉", "guò lǜ diào", "pass|filter|away", "filter out"],
        ["浮躁", "fú zào", "superficial|restless", "restlessness"],
        ["，"],
        ["留下", "liú xià", "leave|behind", "leaving behind"],
        ["经得起", "jīng de qǐ", "endure|able|rise", "what stands"],
        ["推敲", "tuī qiāo", "push|knock; scrutinize", "scrutiny"],
        ["的", "de", "(modifier)", ""],
        ["价值", "jià zhí", "price|worth", "value"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Time is completely impartial: it quietly filters out restlessness and leaves behind what endures scrutiny.",
      "推敲 (tuīqiāo, 'push or knock') comes from a Tang Dynasty poet deliberating word choice, now meaning 'careful scrutiny'."
    ),
    makeSentence(
      "hsk6-14",
      "HSK 6",
      "Science & AI",
      [
        ["这项", "zhè xiàng", "this|(measure for items)", "this"],
        ["研究", "yán jiū", "grind|investigate", "study"],
        ["填补了", "tián bǔ le", "fill|mend|(past)", "filled"],
        ["该", "gāi", "this; the said", "this"],
        ["领域", "lǐng yù", "collar|domain", "field's"],
        ["长期", "cháng qī", "long|term", "long-standing"],
        ["以来", "yǐ lái", "since|come", ""],
        ["的", "de", "(modifier)", ""],
        ["理论", "lǐ lùn", "reason|theory", "theoretical"],
        ["空白", "kòng bái", "empty|blank", "gap"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "This study filled a long-standing theoretical gap in the field.",
      "填补空白 (tiánbǔ kòngbái, 'fill a blank/gap') is a classic academic expression."
    ),
    makeSentence(
      "hsk6-15",
      "HSK 6",
      "Cultural Heritage",
      [
        ["书法", "shū fǎ", "write|method", "calligraphy"],
        ["不只是", "bù zhǐ shì", "not|only|is", "is not merely"],
        ["书写", "shū xiě", "book|write", "writing"],
        ["技艺", "jì yì", "skill|art", "a craft"],
        ["，"],
        ["更", "gèng", "even more", "even more"],
        ["折射出", "zhé shè chū", "refract|cast|out", "reflects"],
        ["创作者", "chuàng zuò zhě", "create|make|person", "the artist's"],
        ["的", "de", "'s", ""],
        ["心境", "xīn jìng", "heart|state", "state of mind"],
        ["与", "yǔ", "and", "and"],
        ["气韵", "qì yùn", "spirit|charm", "inner spirit"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Calligraphy is not merely a writing skill; even more, it reflects the artist's state of mind and spirit.",
      "折射出 (zhéshè chū, literally 'refracts out') is a vivid HSK 6 verb for 'reflects / reveals subtly'."
    ),
    makeSentence(
      "hsk6-16",
      "HSK 6",
      "Economics",
      [
        ["企业", "qǐ yè", "enterprise|business", "enterprises"],
        ["若", "ruò", "if", "if"],
        ["想", "xiǎng", "want", "wanting"],
        ["在", "zài", "in", "in"],
        ["激烈", "jī liè", "intense|fierce", "fierce"],
        ["竞争", "jìng zhēng", "compete|strive", "competition"],
        ["中", "zhōng", "amid", ""],
        ["立于不败之地", "lì yú bú bài zhī dì", "stand|at|not|defeat|'s|ground", "to stay undefeated"],
        ["，"],
        ["必须", "bì xū", "must|need", "must"],
        ["持续", "chí xù", "hold|continue", "continuously"],
        ["创新", "chuàng xīn", "create|new", "innovate"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "If a company wants to stay invincible amid fierce competition, it must innovate continuously.",
      "立于不败之地 (lì yú búbài zhī dì) is a formal 6-character expression from Sun Tzu's Art of War."
    ),
    makeSentence(
      "hsk6-17",
      "HSK 6",
      "Psychology",
      [
        ["恰当", "qià dàng", "fitting|proper", "appropriate"],
        ["的", "de", "(modifier)", ""],
        ["留白", "liú bái", "leave|blank", "breathing room / negative space"],
        ["不仅", "bù jǐn", "not|only", "not only"],
        ["能", "néng", "can", "can"],
        ["缓解", "huǎn jiě", "ease|relieve", "ease"],
        ["倦怠", "juàn dài", "weary|sluggish", "burnout"],
        ["，"],
        ["也", "yě", "also", "but also"],
        ["为", "wèi", "for", "for"],
        ["灵感", "líng gǎn", "spirit|feeling", "inspiration"],
        ["腾出", "téng chū", "clear|out", "makes room"],
        ["空间", "kōng jiān", "empty|space", "space"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Deliberate breathing room not only relieves burnout, it also creates space for inspiration.",
      "留白 (liúbái, 'leaving white space' from Chinese painting) is wonderfully used for mental margin in life."
    ),
    makeSentence(
      "hsk6-18",
      "HSK 6",
      "Sustainability",
      [
        ["循环", "xún huán", "cycle|ring", "circular"],
        ["经济", "jīng jì", "economy|aid", "economy"],
        ["倡导", "chàng dǎo", "advocate|guide", "advocates"],
        ["物尽其用", "wù jìn qí yòng", "thing|exhaust|its|use", "making full use of resources"],
        ["，"],
        ["从", "cóng", "from", "from"],
        ["源头", "yuán tóu", "source|head", "the source"],
        ["减少", "jiǎn shǎo", "reduce|few", "reducing"],
        ["资源", "zī yuán", "resource|source", "resource"],
        ["浪费", "làng fèi", "wave|waste", "waste"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "The circular economy champions making full use of materials, reducing resource waste at the source.",
      "物尽其用 (wù jìn qí yòng) means 'let every object fulfill its fullest usefulness'."
    ),
    makeSentence(
      "hsk6-19",
      "HSK 6",
      "Art & Aesthetics",
      [
        ["优秀", "yōu xiù", "excellent|refined", "great"],
        ["的", "de", "(modifier)", ""],
        ["翻译", "fān yì", "turn|translate", "translation"],
        ["不仅", "bù jǐn", "not|only", "not only"],
        ["忠实", "zhōng shí", "loyal|true", "stays faithful"],
        ["于", "yú", "to", "to"],
        ["原意", "yuán yì", "original|meaning", "the original meaning"],
        ["，"],
        ["更", "gèng", "even more", "but also"],
        ["传达出", "chuán dá chū", "convey|reach|out", "conveys"],
        ["文字", "wén zì", "script|character", "the words'"],
        ["背后", "bèi hòu", "back|behind", "underlying"],
        ["的", "de", "(modifier)", ""],
        ["韵味", "yùn wèi", "rhyme|flavor", "nuance and charm"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Great translation not only stays faithful to the original meaning, it also conveys the nuance behind the words.",
      "韵味 (yùnwèi) describes the subtle lingering charm of prose, poetry, music, or tea."
    ),
    makeSentence(
      "hsk6-20",
      "HSK 6",
      "Idioms & Wisdom",
      [
        ["行百里者", "xíng bǎi lǐ zhě", "walk|hundred|li|one who", "one walking 100 miles"],
        ["半九十", "bàn jiǔ shí", "half|nine|ten", "is halfway at 90"],
        ["，"],
        ["越", "yuè", "the more", "the closer"],
        ["接近", "jiē jìn", "approach|near", "to"],
        ["终点", "zhōng diǎn", "end|point", "the finish line"],
        ["越", "yuè", "the more", "the more"],
        ["不能", "bù néng", "not|can", "we must not"],
        ["松懈", "sōng xiè", "loose|slack", "let up"],
        ["。"]
      ].map((x) => (x.length === 1 ? x[0] : x)),
      "Ninety miles is only halfway on a hundred-mile journey—the closer we get to the finish, the less we can afford to slack off.",
      "行百里者半九十 is a classic proverb reminding us that the final stretch of any endeavor is the hardest."
    )
  ];

  // Append to global SENTENCES and update CHAR_DICT & CHAR_EXAMPLES
  if (typeof SENTENCES !== "undefined" && Array.isArray(SENTENCES)) {
    EXTRA_SENTENCES.forEach((sentence) => {
      SENTENCES.push(sentence);

      const fullZh = sentence.words
        .map((w) => (w.punct ? w.punct : w.chars.map((ch) => ch.c).join("")))
        .join("");

      const seen = new Set();
      sentence.words.forEach((w) => {
        if (!w.chars) return;
        w.chars.forEach((item) => {
          if (typeof CHAR_DICT !== "undefined" && !CHAR_DICT[item.c]) {
            CHAR_DICT[item.c] = {
              char: item.c,
              p: item.p,
              t: item.t,
              m: item.m
            };
          }
          if (typeof CHAR_EXAMPLES !== "undefined" && !seen.has(item.c)) {
            seen.add(item.c);
            if (!CHAR_EXAMPLES[item.c]) CHAR_EXAMPLES[item.c] = [];
            CHAR_EXAMPLES[item.c].push({
              id: sentence.id,
              zh: fullZh,
              english: sentence.english
            });
          }
        });
      });
    });
  }
})();
