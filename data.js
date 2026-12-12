/* ==========================================================================
   Hanzi Studio · Curated Simplified Chinese Curriculum (HSK 1 - HSK 3)
   Each sentence includes:
     - words: array of { chars: [{ c, p, t, m }], gloss } (or { punct: "。" })
       where c = simplified character, p = pinyin directly underneath,
             t = tone (1-5), m = core character English translation
     - english: natural English translation
     - note: brief grammar or usage tip
   ========================================================================== */

const SENTENCES = [
  // ===================== HSK 1 · Greetings & Basics =====================
  {
    id: "hsk1-01",
    level: "HSK 1",
    topic: "Greetings",
    words: [
      {
        chars: [
          { c: "你", p: "nǐ", t: 3, m: "you" },
          { c: "好", p: "hǎo", t: 3, m: "good; well" }
        ],
        gloss: "hello"
      },
      { punct: "，" },
      {
        chars: [{ c: "请", p: "qǐng", t: 3, m: "please; invite" }, { c: "问", p: "wèn", t: 4, m: "ask" }],
        gloss: "excuse me / may I ask"
      },
      {
        chars: [{ c: "你", p: "nǐ", t: 3, m: "you" }],
        gloss: "you"
      },
      {
        chars: [{ c: "叫", p: "jiào", t: 4, m: "be called; call" }],
        gloss: "are called"
      },
      {
        chars: [
          { c: "什", p: "shén", t: 2, m: "what" },
          { c: "么", p: "me", t: 5, m: "(suffix)" }
        ],
        gloss: "what"
      },
      {
        chars: [
          { c: "名", p: "míng", t: 2, m: "name" },
          { c: "字", p: "zi", t: 5, m: "character; word" }
        ],
        gloss: "name"
      },
      { punct: "？" }
    ],
    english: "Hello, excuse me, what is your name?",
    note: "When two 3rd tones meet (nǐ + hǎo), the first is pronounced like a 2nd tone (ní hǎo)."
  },
  {
    id: "hsk1-02",
    level: "HSK 1",
    topic: "Greetings",
    words: [
      {
        chars: [
          { c: "很", p: "hěn", t: 3, m: "very" }
        ],
        gloss: "very"
      },
      {
        chars: [
          { c: "高", p: "gāo", t: 1, m: "high; tall" },
          { c: "兴", p: "xìng", t: 4, m: "mood; glad" }
        ],
        gloss: "happy / glad"
      },
      {
        chars: [
          { c: "认", p: "rèn", t: 4, m: "recognize; know" },
          { c: "识", p: "shi", t: 5, m: "know; understand" }
        ],
        gloss: "to meet / know"
      },
      {
        chars: [{ c: "你", p: "nǐ", t: 3, m: "you" }],
        gloss: "you"
      },
      { punct: "！" }
    ],
    english: "Very nice to meet you!",
    note: "很高兴 (hěn gāoxìng) literally means 'very glad', and 认识 (rènshi) means to get to know someone."
  },
  {
    id: "hsk1-03",
    level: "HSK 1",
    topic: "Greetings",
    words: [
      {
        chars: [
          { c: "谢", p: "xiè", t: 4, m: "thank" },
          { c: "谢", p: "xie", t: 5, m: "thank" }
        ],
        gloss: "thank you"
      },
      {
        chars: [{ c: "你", p: "nǐ", t: 3, m: "you" }],
        gloss: "you"
      },
      {
        chars: [{ c: "的", p: "de", t: 5, m: "(possessive)" }],
        gloss: "'s"
      },
      {
        chars: [
          { c: "帮", p: "bāng", t: 1, m: "help; assist" },
          { c: "助", p: "zhù", t: 4, m: "aid; assist" }
        ],
        gloss: "help"
      },
      { punct: "，" },
      {
        chars: [
          { c: "不", p: "bú", t: 2, m: "not; no" },
          { c: "客", p: "kè", t: 4, m: "guest; polite" },
          { c: "气", p: "qi", t: 5, m: "air; manner" }
        ],
        gloss: "you're welcome"
      },
      { punct: "。" }
    ],
    english: "Thank you for your help. — You're welcome.",
    note: "不 (bù) changes to 2nd tone (bú) right before a 4th tone syllable like 客 (kè)."
  },
  {
    id: "hsk1-04",
    level: "HSK 1",
    topic: "Greetings",
    words: [
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I; me" }],
        gloss: "I"
      },
      {
        chars: [{ c: "是", p: "shì", t: 4, m: "to be; am/is/are" }],
        gloss: "am"
      },
      {
        chars: [
          { c: "学", p: "xué", t: 2, m: "study; learn" },
          { c: "生", p: "shēng", t: 1, m: "birth; life; student" }
        ],
        gloss: "student"
      },
      { punct: "，" },
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I; me" }],
        gloss: "I"
      },
      {
        chars: [
          { c: "正", p: "zhèng", t: 4, m: "just; right now" },
          { c: "在", p: "zài", t: 4, m: "at; in progress" }
        ],
        gloss: "am currently"
      },
      {
        chars: [
          { c: "学", p: "xué", t: 2, m: "study; learn" },
          { c: "习", p: "xí", t: 2, m: "practice; review" }
        ],
        gloss: "learning"
      },
      {
        chars: [
          { c: "中", p: "zhōng", t: 1, m: "middle; China" },
          { c: "文", p: "wén", t: 2, m: "language; writing" }
        ],
        gloss: "Chinese"
      },
      { punct: "。" }
    ],
    english: "I am a student, and I am currently learning Chinese.",
    note: "正在 (zhèngzài) before a verb marks an ongoing action, like English '-ing'."
  },
  {
    id: "hsk1-05",
    level: "HSK 1",
    topic: "Greetings",
    words: [
      {
        chars: [
          { c: "对", p: "duì", t: 4, m: "correct; toward" },
          { c: "不", p: "bu", t: 5, m: "not" },
          { c: "起", p: "qǐ", t: 3, m: "rise; start" }
        ],
        gloss: "sorry"
      },
      { punct: "，" },
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I; me" }],
        gloss: "I"
      },
      {
        chars: [
          { c: "听", p: "tīng", t: 1, m: "listen; hear" },
          { c: "不", p: "bu", t: 5, m: "not" },
          { c: "懂", p: "dǒng", t: 3, m: "understand" }
        ],
        gloss: "can't understand (listening)"
      },
      { punct: "。" }
    ],
    english: "I'm sorry, I don't understand what I heard.",
    note: "听不懂 (tīng bu dǒng) combines 听 (listen) + 不 (cannot) + 懂 (understand)."
  },

  // ===================== HSK 1 · Food & Drink =====================
  {
    id: "hsk1-06",
    level: "HSK 1",
    topic: "Food & Drink",
    words: [
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I; me" }],
        gloss: "I"
      },
      {
        chars: [{ c: "想", p: "xiǎng", t: 3, m: "want; think" }],
        gloss: "want to"
      },
      {
        chars: [{ c: "喝", p: "hē", t: 1, m: "drink" }],
        gloss: "drink"
      },
      {
        chars: [
          { c: "一", p: "yì", t: 4, m: "one" },
          { c: "杯", p: "bēi", t: 1, m: "cup; glass" }
        ],
        gloss: "a cup of"
      },
      {
        chars: [{ c: "热", p: "rè", t: 4, m: "hot" }],
        gloss: "hot"
      },
      {
        chars: [{ c: "茶", p: "chá", t: 2, m: "tea" }],
        gloss: "tea"
      },
      { punct: "。" }
    ],
    english: "I would like to drink a cup of hot tea.",
    note: "Measure words like 杯 (bēi, cup) sit between a number and a noun: 一杯茶."
  },
  {
    id: "hsk1-07",
    level: "HSK 1",
    topic: "Food & Drink",
    words: [
      {
        chars: [
          { c: "这", p: "zhè", t: 4, m: "this" },
          { c: "个", p: "ge", t: 5, m: "(general measure word)" }
        ],
        gloss: "this"
      },
      {
        chars: [{ c: "菜", p: "cài", t: 4, m: "dish; vegetable" }],
        gloss: "dish"
      },
      {
        chars: [
          { c: "非", p: "fēi", t: 1, m: "not; extremely" },
          { c: "常", p: "cháng", t: 2, m: "often; very" }
        ],
        gloss: "extremely"
      },
      {
        chars: [
          { c: "好", p: "hǎo", t: 3, m: "good" },
          { c: "吃", p: "chī", t: 1, m: "eat" }
        ],
        gloss: "delicious"
      },
      { punct: "！" }
    ],
    english: "This dish is extremely delicious!",
    note: "好 (good) + verb creates handy adjectives: 好吃 (delicious), 好喝 (tasty to drink), 好看 (good-looking)."
  },
  {
    id: "hsk1-08",
    level: "HSK 1",
    topic: "Food & Drink",
    words: [
      {
        chars: [{ c: "你", p: "nǐ", t: 3, m: "you" }],
        gloss: "you"
      },
      {
        chars: [
          { c: "喜", p: "xǐ", t: 3, m: "happy; like" },
          { c: "欢", p: "huan", t: 5, m: "joyous" }
        ],
        gloss: "like"
      },
      {
        chars: [{ c: "吃", p: "chī", t: 1, m: "eat" }],
        gloss: "eating"
      },
      {
        chars: [
          { c: "米", p: "mǐ", t: 3, m: "rice (uncooked)" },
          { c: "饭", p: "fàn", t: 4, m: "cooked rice; meal" }
        ],
        gloss: "rice"
      },
      {
        chars: [
          { c: "还", p: "hái", t: 2, m: "still; or" },
          { c: "是", p: "shì", t: 4, m: "be" }
        ],
        gloss: "or"
      },
      {
        chars: [
          { c: "面", p: "miàn", t: 4, m: "flour; noodles" },
          { c: "条", p: "tiáo", t: 2, m: "strip; strand" }
        ],
        gloss: "noodles"
      },
      { punct: "？" }
    ],
    english: "Do you like eating rice or noodles?",
    note: "还是 (háishì) means 'or' specifically in questions offering a choice."
  },
  {
    id: "hsk1-09",
    level: "HSK 1",
    topic: "Food & Drink",
    words: [
      {
        chars: [{ c: "请", p: "qǐng", t: 3, m: "please" }],
        gloss: "please"
      },
      {
        chars: [{ c: "给", p: "gěi", t: 3, m: "give; for" }],
        gloss: "give"
      },
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I; me" }],
        gloss: "me"
      },
      {
        chars: [
          { c: "一", p: "yì", t: 4, m: "one" },
          { c: "瓶", p: "píng", t: 2, m: "bottle" }
        ],
        gloss: "a bottle of"
      },
      {
        chars: [{ c: "冰", p: "bīng", t: 1, m: "ice; iced" }],
        gloss: "cold / iced"
      },
      {
        chars: [{ c: "水", p: "shuǐ", t: 3, m: "water" }],
        gloss: "water"
      },
      { punct: "，" },
      {
        chars: [
          { c: "谢", p: "xiè", t: 4, m: "thank" },
          { c: "谢", p: "xie", t: 5, m: "thank" }
        ],
        gloss: "thanks"
      },
      { punct: "。" }
    ],
    english: "Please give me a bottle of cold water, thank you.",
    note: "请给我 (qǐng gěi wǒ) is one of the most useful polite phrases for ordering."
  },
  {
    id: "hsk1-10",
    level: "HSK 1",
    topic: "Food & Drink",
    words: [
      {
        chars: [
          { c: "早", p: "zǎo", t: 3, m: "early; morning" },
          { c: "上", p: "shang", t: 5, m: "on; upper; time" }
        ],
        gloss: "in the morning"
      },
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I; me" }],
        gloss: "I"
      },
      {
        chars: [
          { c: "通", p: "tōng", t: 1, m: "through; general" },
          { c: "常", p: "cháng", t: 2, m: "often; usually" }
        ],
        gloss: "usually"
      },
      {
        chars: [{ c: "喝", p: "hē", t: 1, m: "drink" }],
        gloss: "drink"
      },
      {
        chars: [
          { c: "咖", p: "kā", t: 1, m: "coffee (translit.)" },
          { c: "啡", p: "fēi", t: 1, m: "coffee (translit.)" }
        ],
        gloss: "coffee"
      },
      {
        chars: [{ c: "和", p: "hé", t: 2, m: "and; with" }],
        gloss: "and"
      },
      {
        chars: [
          { c: "牛", p: "niú", t: 2, m: "cow; ox" },
          { c: "奶", p: "nǎi", t: 3, m: "milk" }
        ],
        gloss: "milk"
      },
      { punct: "。" }
    ],
    english: "In the morning I usually drink coffee and milk.",
    note: "Time expressions like 早上 (morning) appear at the beginning of a sentence or right after the subject."
  },

  // ===================== HSK 1 · Daily Life & Time =====================
  {
    id: "hsk1-11",
    level: "HSK 1",
    topic: "Daily Life",
    words: [
      {
        chars: [
          { c: "现", p: "xiàn", t: 4, m: "present; now" },
          { c: "在", p: "zài", t: 4, m: "at; exist" }
        ],
        gloss: "now"
      },
      {
        chars: [{ c: "几", p: "jǐ", t: 3, m: "how many; what" }],
        gloss: "what"
      },
      {
        chars: [{ c: "点", p: "diǎn", t: 3, m: "o'clock; dot" }],
        gloss: "o'clock"
      },
      {
        chars: [{ c: "了", p: "le", t: 5, m: "(change of state)" }],
        gloss: "(now)"
      },
      { punct: "？" }
    ],
    english: "What time is it now?",
    note: "几点 (jǐ diǎn) literally asks 'how many o'clock', and 了 (le) marks the current state."
  },
  {
    id: "hsk1-12",
    level: "HSK 1",
    topic: "Daily Life",
    words: [
      {
        chars: [
          { c: "今", p: "jīn", t: 1, m: "today; current" },
          { c: "天", p: "tiān", t: 1, m: "day; sky" }
        ],
        gloss: "today"
      },
      {
        chars: [
          { c: "星", p: "xīng", t: 1, m: "star" },
          { c: "期", p: "qī", t: 1, m: "period" },
          { c: "几", p: "jǐ", t: 3, m: "which (number)" }
        ],
        gloss: "what day of the week"
      },
      { punct: "？" },
      {
        chars: [
          { c: "今", p: "jīn", t: 1, m: "today; current" },
          { c: "天", p: "tiān", t: 1, m: "day; sky" }
        ],
        gloss: "today"
      },
      {
        chars: [
          { c: "星", p: "xīng", t: 1, m: "star" },
          { c: "期", p: "qī", t: 1, m: "period" },
          { c: "五", p: "wǔ", t: 3, m: "five" }
        ],
        gloss: "Friday"
      },
      { punct: "。" }
    ],
    english: "What day of the week is today? Today is Friday.",
    note: "Days of the week in Chinese are simply 星期 + number 1–6 (Monday=星期一, Friday=星期五)."
  },
  {
    id: "hsk1-13",
    level: "HSK 1",
    topic: "Daily Life",
    words: [
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I; me" }],
        gloss: "I"
      },
      {
        chars: [
          { c: "每", p: "měi", t: 3, m: "every; each" },
          { c: "天", p: "tiān", t: 1, m: "day" }
        ],
        gloss: "every day"
      },
      {
        chars: [
          { c: "七", p: "qī", t: 1, m: "seven" },
          { c: "点", p: "diǎn", t: 3, m: "o'clock" }
        ],
        gloss: "at 7 o'clock"
      },
      {
        chars: [
          { c: "起", p: "qǐ", t: 3, m: "get up; rise" },
          { c: "床", p: "chuáng", t: 2, m: "bed" }
        ],
        gloss: "wake up / get out of bed"
      },
      { punct: "。" }
    ],
    english: "I get up at seven o'clock every day.",
    note: "起床 (qǐchuáng) literally means 'rise from bed'."
  },
  {
    id: "hsk1-14",
    level: "HSK 1",
    topic: "Daily Life",
    words: [
      {
        chars: [{ c: "他", p: "tā", t: 1, m: "he; him" }],
        gloss: "he"
      },
      {
        chars: [{ c: "在", p: "zài", t: 4, m: "at; in" }],
        gloss: "at"
      },
      {
        chars: [{ c: "家", p: "jiā", t: 1, m: "home; family" }],
        gloss: "home"
      },
      {
        chars: [{ c: "看", p: "kàn", t: 4, m: "read; watch; look" }],
        gloss: "reads"
      },
      {
        chars: [{ c: "书", p: "shū", t: 1, m: "book" }],
        gloss: "books"
      },
      {
        chars: [{ c: "和", p: "hé", t: 2, m: "and" }],
        gloss: "and"
      },
      {
        chars: [{ c: "听", p: "tīng", t: 1, m: "listen" }],
        gloss: "listens to"
      },
      {
        chars: [
          { c: "音", p: "yīn", t: 1, m: "sound; tone" },
          { c: "乐", p: "yuè", t: 4, m: "music" }
        ],
        gloss: "music"
      },
      { punct: "。" }
    ],
    english: "He reads books and listens to music at home.",
    note: "Location phrases (在家, at home) go before the action verb in Chinese."
  },
  {
    id: "hsk1-15",
    level: "HSK 1",
    topic: "Daily Life",
    words: [
      {
        chars: [
          { c: "明", p: "míng", t: 2, m: "bright; next" },
          { c: "天", p: "tiān", t: 1, m: "day" }
        ],
        gloss: "tomorrow"
      },
      {
        chars: [
          { c: "我", p: "wǒ", t: 3, m: "I" },
          { c: "们", p: "men", t: 5, m: "(plural)" }
        ],
        gloss: "we"
      },
      {
        chars: [
          { c: "一", p: "yì", t: 4, m: "one" },
          { c: "起", p: "qǐ", t: 3, m: "rise; together" }
        ],
        gloss: "together"
      },
      {
        chars: [{ c: "去", p: "qù", t: 4, m: "go" }],
        gloss: "go to"
      },
      {
        chars: [
          { c: "公", p: "gōng", t: 1, m: "public" },
          { c: "园", p: "yuán", t: 2, m: "garden; park" }
        ],
        gloss: "the park"
      },
      {
        chars: [{ c: "吧", p: "ba", t: 5, m: "(suggestion)" }],
        gloss: "let's"
      },
      { punct: "。" }
    ],
    english: "Let's go to the park together tomorrow.",
    note: "Adding 吧 (ba) at the end of a sentence turns it into a friendly suggestion ('let's...')."
  },

  // ===================== HSK 1 · Weather & Nature =====================
  {
    id: "hsk1-16",
    level: "HSK 1",
    topic: "Weather",
    words: [
      {
        chars: [
          { c: "今", p: "jīn", t: 1, m: "today" },
          { c: "天", p: "tiān", t: 1, m: "day" }
        ],
        gloss: "today's"
      },
      {
        chars: [
          { c: "天", p: "tiān", t: 1, m: "sky; day" },
          { c: "气", p: "qì", t: 4, m: "air; weather" }
        ],
        gloss: "weather"
      },
      {
        chars: [{ c: "很", p: "hěn", t: 3, m: "very" }],
        gloss: "is very"
      },
      {
        chars: [
          { c: "暖", p: "nuǎn", t: 3, m: "warm" },
          { c: "和", p: "huo", t: 5, m: "mild; harmonious" }
        ],
        gloss: "warm"
      },
      { punct: "，" },
      {
        chars: [{ c: "不", p: "bù", t: 4, m: "not" }],
        gloss: "not"
      },
      {
        chars: [{ c: "冷", p: "lěng", t: 3, m: "cold" }],
        gloss: "cold"
      },
      {
        chars: [{ c: "也", p: "yě", t: 3, m: "also" }],
        gloss: "nor"
      },
      {
        chars: [{ c: "不", p: "bú", t: 2, m: "not" }],
        gloss: "not"
      },
      {
        chars: [{ c: "热", p: "rè", t: 4, m: "hot" }],
        gloss: "hot"
      },
      { punct: "。" }
    ],
    english: "Today's weather is very warm—neither cold nor hot.",
    note: "不...也不... (bù... yě bù...) is a clean pattern for 'neither ... nor ...'."
  },
  {
    id: "hsk1-17",
    level: "HSK 1",
    topic: "Weather",
    words: [
      {
        chars: [
          { c: "外", p: "wài", t: 4, m: "outside" },
          { c: "面", p: "miàn", t: 4, m: "side; surface" }
        ],
        gloss: "outside"
      },
      {
        chars: [
          { c: "下", p: "xià", t: 4, m: "fall; down" },
          { c: "雨", p: "yǔ", t: 3, m: "rain" }
        ],
        gloss: "is raining"
      },
      {
        chars: [{ c: "了", p: "le", t: 5, m: "(started/now)" }],
        gloss: "now"
      },
      { punct: "，" },
      {
        chars: [
          { c: "记", p: "jì", t: 4, m: "remember; note" },
          { c: "得", p: "de", t: 5, m: "(complement)" }
        ],
        gloss: "remember"
      },
      {
        chars: [{ c: "带", p: "dài", t: 4, m: "bring; carry" }],
        gloss: "to bring"
      },
      {
        chars: [{ c: "伞", p: "sǎn", t: 3, m: "umbrella" }],
        gloss: "an umbrella"
      },
      { punct: "。" }
    ],
    english: "It has started raining outside; remember to bring an umbrella.",
    note: "下雨 (xià yǔ) literally means 'falling rain'—similarly 下雪 (xià xuě) means 'snowing'."
  },

  // ===================== HSK 2 · Shopping & Money =====================
  {
    id: "hsk2-01",
    level: "HSK 2",
    topic: "Shopping",
    words: [
      {
        chars: [{ c: "请", p: "qǐng", t: 3, m: "please" }, { c: "问", p: "wèn", t: 4, m: "ask" }],
        gloss: "excuse me"
      },
      { punct: "，" },
      {
        chars: [
          { c: "这", p: "zhè", t: 4, m: "this" },
          { c: "件", p: "jiàn", t: 4, m: "(measure for clothes)" }
        ],
        gloss: "this (piece of)"
      },
      {
        chars: [
          { c: "衣", p: "yī", t: 1, m: "clothing" },
          { c: "服", p: "fu", t: 5, m: "garment" }
        ],
        gloss: "clothing / shirt"
      },
      {
        chars: [
          { c: "多", p: "duō", t: 1, m: "many; much" },
          { c: "少", p: "shǎo", t: 3, m: "few; little" }
        ],
        gloss: "how much"
      },
      {
        chars: [{ c: "钱", p: "qián", t: 2, m: "money" }],
        gloss: "money"
      },
      { punct: "？" }
    ],
    english: "Excuse me, how much does this piece of clothing cost?",
    note: "多少 (duōshǎo, 'many-few') means 'how much / how many', and 件 (jiàn) is the measure word for tops/shirts."
  },
  {
    id: "hsk2-02",
    level: "HSK 2",
    topic: "Shopping",
    words: [
      {
        chars: [{ c: "太", p: "tài", t: 4, m: "too; excessively" }],
        gloss: "too"
      },
      {
        chars: [{ c: "贵", p: "guì", t: 4, m: "expensive; noble" }],
        gloss: "expensive"
      },
      {
        chars: [{ c: "了", p: "le", t: 5, m: "(emphasis)" }],
        gloss: "!"
      },
      { punct: "，" },
      {
        chars: [
          { c: "可", p: "kě", t: 3, m: "can; may" },
          { c: "以", p: "yǐ", t: 3, m: "by; with" }
        ],
        gloss: "could (it)"
      },
      {
        chars: [
          { c: "便", p: "pián", t: 2, m: "inexpensive" },
          { c: "宜", p: "yi", t: 5, m: "suitable" }
        ],
        gloss: "cheaper"
      },
      {
        chars: [
          { c: "一", p: "yì", t: 4, m: "one" },
          { c: "点", p: "diǎn", t: 3, m: "a bit" }
        ],
        gloss: "a little bit"
      },
      {
        chars: [{ c: "吗", p: "ma", t: 5, m: "(yes/no question)" }],
        gloss: "?"
      },
      { punct: "？" }
    ],
    english: "It's too expensive—could it be a little cheaper?",
    note: "太 + adjective + 了 expresses 'too [adj]!' or 'so [adj]!'"
  },
  {
    id: "hsk2-03",
    level: "HSK 2",
    topic: "Shopping",
    words: [
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I; me" }],
        gloss: "I"
      },
      {
        chars: [{ c: "想", p: "xiǎng", t: 3, m: "want" }],
        gloss: "want to"
      },
      {
        chars: [{ c: "买", p: "mǎi", t: 3, m: "buy" }],
        gloss: "buy"
      },
      {
        chars: [
          { c: "一", p: "yì", t: 4, m: "one" },
          { c: "些", p: "xiē", t: 1, m: "some; several" }
        ],
        gloss: "some"
      },
      {
        chars: [
          { c: "新", p: "xīn", t: 1, m: "new; fresh" },
          { c: "鲜", p: "xiān", t: 1, m: "fresh" }
        ],
        gloss: "fresh"
      },
      {
        chars: [{ c: "的", p: "de", t: 5, m: "(modifier)" }],
        gloss: ""
      },
      {
        chars: [
          { c: "水", p: "shuǐ", t: 3, m: "water" },
          { c: "果", p: "guǒ", t: 3, m: "fruit" }
        ],
        gloss: "fruit"
      },
      { punct: "。" }
    ],
    english: "I want to buy some fresh fruit.",
    note: "Be careful not to confuse 买 (mǎi, 3rd tone, buy) with 卖 (mài, 4th tone, sell)!"
  },
  {
    id: "hsk2-04",
    level: "HSK 2",
    topic: "Shopping",
    words: [
      {
        chars: [
          { c: "这", p: "zhè", t: 4, m: "this" },
          { c: "里", p: "lǐ", t: 3, m: "inside; here" }
        ],
        gloss: "here"
      },
      {
        chars: [
          { c: "可", p: "kě", t: 3, m: "can; may" },
          { c: "以", p: "yǐ", t: 3, m: "with" }
        ],
        gloss: "can"
      },
      {
        chars: [{ c: "用", p: "yòng", t: 4, m: "use" }],
        gloss: "use"
      },
      {
        chars: [
          { c: "手", p: "shǒu", t: 3, m: "hand" },
          { c: "机", p: "jī", t: 1, m: "machine; device" }
        ],
        gloss: "mobile phone"
      },
      {
        chars: [
          { c: "付", p: "fù", t: 4, m: "pay" },
          { c: "款", p: "kuǎn", t: 3, m: "funds; amount" }
        ],
        gloss: "to pay"
      },
      {
        chars: [{ c: "吗", p: "ma", t: 5, m: "(question)" }],
        gloss: "?"
      },
      { punct: "？" }
    ],
    english: "Can I pay using a mobile phone here?",
    note: "手机 (shǒujī, literally 'hand machine') is the everyday word for smartphone/cellphone."
  },

  // ===================== HSK 2 · Travel & Directions =====================
  {
    id: "hsk2-05",
    level: "HSK 2",
    topic: "Travel",
    words: [
      {
        chars: [{ c: "请", p: "qǐng", t: 3, m: "please" }, { c: "问", p: "wèn", t: 4, m: "ask" }],
        gloss: "excuse me"
      },
      { punct: "，" },
      {
        chars: [
          { c: "地", p: "dì", t: 4, m: "ground; earth" },
          { c: "铁", p: "tiě", t: 3, m: "iron; rail" },
          { c: "站", p: "zhàn", t: 4, m: "station; stand" }
        ],
        gloss: "subway station"
      },
      {
        chars: [{ c: "在", p: "zài", t: 4, m: "be located at" }],
        gloss: "is at"
      },
      {
        chars: [
          { c: "哪", p: "nǎ", t: 3, m: "which; where" },
          { c: "里", p: "lǐ", t: 3, m: "inside; place" }
        ],
        gloss: "where"
      },
      { punct: "？" }
    ],
    english: "Excuse me, where is the subway station?",
    note: "地铁 (dìtiě) literally means 'underground iron/rail'."
  },
  {
    id: "hsk2-06",
    level: "HSK 2",
    topic: "Travel",
    words: [
      {
        chars: [{ c: "往", p: "wǎng", t: 3, m: "toward" }],
        gloss: "toward"
      },
      {
        chars: [{ c: "前", p: "qián", t: 2, m: "front; forward" }],
        gloss: "straight ahead"
      },
      {
        chars: [{ c: "走", p: "zǒu", t: 3, m: "walk; go" }],
        gloss: "walk"
      },
      { punct: "，" },
      {
        chars: [
          { c: "然", p: "rán", t: 2, m: "so; thus" },
          { c: "后", p: "hòu", t: 4, m: "after; back" }
        ],
        gloss: "then"
      },
      {
        chars: [{ c: "向", p: "xiàng", t: 4, m: "facing; toward" }],
        gloss: "to the"
      },
      {
        chars: [{ c: "左", p: "zuǒ", t: 3, m: "left" }],
        gloss: "left"
      },
      {
        chars: [{ c: "转", p: "zhuǎn", t: 3, m: "turn" }],
        gloss: "turn"
      },
      { punct: "。" }
    ],
    english: "Walk straight ahead, and then turn left.",
    note: "Pair 左 (zuǒ, left) with 右 (yòu, right) to navigate directions effortlessly."
  },
  {
    id: "hsk2-07",
    level: "HSK 2",
    topic: "Travel",
    words: [
      {
        chars: [{ c: "去", p: "qù", t: 4, m: "go to" }],
        gloss: "going to"
      },
      {
        chars: [
          { c: "机", p: "jī", t: 1, m: "plane; machine" },
          { c: "场", p: "chǎng", t: 3, m: "field; plaza" }
        ],
        gloss: "the airport"
      },
      {
        chars: [{ c: "需", p: "xū", t: 1, m: "need" }, { c: "要", p: "yào", t: 4, m: "want; require" }],
        gloss: "takes / needs"
      },
      {
        chars: [
          { c: "多", p: "duō", t: 1, m: "how" },
          { c: "长", p: "cháng", t: 2, m: "long" }
        ],
        gloss: "how long"
      },
      {
        chars: [
          { c: "时", p: "shí", t: 2, m: "time; hour" },
          { c: "间", p: "jiān", t: 1, m: "interval; space" }
        ],
        gloss: "time"
      },
      { punct: "？" }
    ],
    english: "How long does it take to get to the airport?",
    note: "多长时间 (duō cháng shíjiān) is the standard way to ask 'how long (duration)?'."
  },
  {
    id: "hsk2-08",
    level: "HSK 2",
    topic: "Travel",
    words: [
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I" }],
        gloss: "I"
      },
      {
        chars: [
          { c: "去", p: "qù", t: 4, m: "go; past" },
          { c: "年", p: "nián", t: 2, m: "year" }
        ],
        gloss: "last year"
      },
      {
        chars: [{ c: "去", p: "qù", t: 4, m: "go" }],
        gloss: "went"
      },
      {
        chars: [{ c: "过", p: "guo", t: 5, m: "(past experience)" }],
        gloss: "(experienced)"
      },
      {
        chars: [
          { c: "北", p: "běi", t: 3, m: "north" },
          { c: "京", p: "jīng", t: 1, m: "capital" }
        ],
        gloss: "Beijing"
      },
      {
        chars: [{ c: "和", p: "hé", t: 2, m: "and" }],
        gloss: "and"
      },
      {
        chars: [
          { c: "上", p: "shàng", t: 4, m: "above; on" },
          { c: "海", p: "hǎi", t: 3, m: "sea" }
        ],
        gloss: "Shanghai"
      },
      { punct: "。" }
    ],
    english: "Last year I visited Beijing and Shanghai.",
    note: "Verb + 过 (guo) expresses 'have done / experienced before': 去过 (have been to)."
  },
  {
    id: "hsk2-09",
    level: "HSK 2",
    topic: "Travel",
    words: [
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I" }],
        gloss: "I"
      },
      {
        chars: [{ c: "坐", p: "zuò", t: 4, m: "sit; ride/take" }],
        gloss: "take"
      },
      {
        chars: [
          { c: "高", p: "gāo", t: 1, m: "high" },
          { c: "铁", p: "tiě", t: 3, m: "iron; rail" }
        ],
        gloss: "high-speed rail"
      },
      {
        chars: [{ c: "去", p: "qù", t: 4, m: "go to" }],
        gloss: "to go to"
      },
      {
        chars: [
          { c: "旅", p: "lǚ", t: 3, m: "travel" },
          { c: "游", p: "yóu", t: 2, m: "tour; swim" }
        ],
        gloss: "travel / vacation"
      },
      { punct: "，" },
      {
        chars: [{ c: "又", p: "yòu", t: 4, m: "both; again" }],
        gloss: "both"
      },
      {
        chars: [{ c: "快", p: "kuài", t: 4, m: "fast" }],
        gloss: "fast"
      },
      {
        chars: [{ c: "又", p: "yòu", t: 4, m: "and also" }],
        gloss: "and"
      },
      {
        chars: [
          { c: "舒", p: "shū", t: 1, m: "stretch; comfortable" },
          { c: "服", p: "fu", t: 5, m: "serve; comfortable" }
        ],
        gloss: "comfortable"
      },
      { punct: "。" }
    ],
    english: "I take the high-speed train to travel—it is both fast and comfortable.",
    note: "又 A 又 B (yòu A yòu B) means 'both A and B' for qualities."
  },

  // ===================== HSK 2 · Learning & Work =====================
  {
    id: "hsk2-10",
    level: "HSK 2",
    topic: "Learning & Work",
    words: [
      {
        chars: [{ c: "请", p: "qǐng", t: 3, m: "please" }],
        gloss: "please"
      },
      {
        chars: [{ c: "说", p: "shuō", t: 1, m: "speak; say" }],
        gloss: "speak"
      },
      {
        chars: [{ c: "慢", p: "màn", t: 4, m: "slow" }],
        gloss: "slowly"
      },
      {
        chars: [
          { c: "一", p: "yì", t: 4, m: "one" },
          { c: "点", p: "diǎn", t: 3, m: "a bit" }
        ],
        gloss: "a little bit"
      },
      { punct: "，" },
      {
        chars: [
          { c: "好", p: "hǎo", t: 3, m: "good; okay" },
          { c: "吗", p: "ma", t: 5, m: "(question)" }
        ],
        gloss: "okay?"
      },
      { punct: "？" }
    ],
    english: "Please speak a little more slowly, okay?",
    note: "An essential phrase for real conversations: 请说慢一点 (qǐng shuō màn yìdiǎn)."
  },
  {
    id: "hsk2-11",
    level: "HSK 2",
    topic: "Learning & Work",
    words: [
      {
        chars: [
          { c: "这", p: "zhè", t: 4, m: "this" },
          { c: "个", p: "ge", t: 5, m: "(measure word)" }
        ],
        gloss: "this"
      },
      {
        chars: [
          { c: "汉", p: "hàn", t: 4, m: "Han; Chinese" },
          { c: "字", p: "zì", t: 4, m: "character" }
        ],
        gloss: "Chinese character"
      },
      {
        chars: [
          { c: "怎", p: "zěn", t: 3, m: "how" },
          { c: "么", p: "me", t: 5, m: "(suffix)" }
        ],
        gloss: "how"
      },
      {
        chars: [{ c: "读", p: "dú", t: 2, m: "read aloud" }],
        gloss: "is pronounced"
      },
      { punct: "？" },
      {
        chars: [{ c: "它", p: "tā", t: 1, m: "it" }],
        gloss: "it"
      },
      {
        chars: [{ c: "是", p: "shì", t: 4, m: "is" }],
        gloss: "is"
      },
      {
        chars: [
          { c: "什", p: "shén", t: 2, m: "what" },
          { c: "么", p: "me", t: 5, m: "(suffix)" }
        ],
        gloss: "what"
      },
      {
        chars: [
          { c: "意", p: "yì", t: 4, m: "meaning; idea" },
          { c: "思", p: "si", t: 5, m: "thought" }
        ],
        gloss: "meaning"
      },
      { punct: "？" }
    ],
    english: "How is this Chinese character pronounced? What does it mean?",
    note: "怎么读 (zěnme dú, how to read) and 什么意思 (shénme yìsi, what meaning) unlock self-study."
  },
  {
    id: "hsk2-12",
    level: "HSK 2",
    topic: "Learning & Work",
    words: [
      {
        chars: [
          { c: "老", p: "lǎo", t: 3, m: "old; respected" },
          { c: "师", p: "shī", t: 1, m: "teacher; master" }
        ],
        gloss: "the teacher"
      },
      {
        chars: [{ c: "教", p: "jiāo", t: 1, m: "teach" }],
        gloss: "teaches"
      },
      {
        chars: [{ c: "得", p: "de", t: 5, m: "(degree complement)" }],
        gloss: "(so)"
      },
      {
        chars: [{ c: "很", p: "hěn", t: 3, m: "very" }],
        gloss: "very"
      },
      {
        chars: [
          { c: "清", p: "qīng", t: 1, m: "clear; pure" },
          { c: "楚", p: "chu", t: 5, m: "clear; distinct" }
        ],
        gloss: "clearly"
      },
      { punct: "。" }
    ],
    english: "The teacher teaches very clearly.",
    note: "Verb + 得 (de) + adjective describes how well or in what manner an action is performed."
  },
  {
    id: "hsk2-13",
    level: "HSK 2",
    topic: "Learning & Work",
    words: [
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I" }],
        gloss: "I"
      },
      {
        chars: [
          { c: "今", p: "jīn", t: 1, m: "today" },
          { c: "天", p: "tiān", t: 1, m: "day" }
        ],
        gloss: "today"
      },
      {
        chars: [
          { c: "工", p: "gōng", t: 1, m: "work; labor" },
          { c: "作", p: "zuò", t: 4, m: "do; make" }
        ],
        gloss: "at work"
      },
      {
        chars: [{ c: "很", p: "hěn", t: 3, m: "very" }],
        gloss: "am very"
      },
      {
        chars: [{ c: "忙", p: "máng", t: 2, m: "busy" }],
        gloss: "busy"
      },
      { punct: "，" },
      {
        chars: [
          { c: "晚", p: "wǎn", t: 3, m: "evening; late" },
          { c: "上", p: "shang", t: 5, m: "time" }
        ],
        gloss: "in the evening"
      },
      {
        chars: [{ c: "再", p: "zài", t: 4, m: "again; then" }],
        gloss: "then"
      },
      {
        chars: [
          { c: "联", p: "lián", t: 2, m: "connect; join" },
          { c: "系", p: "xì", t: 4, m: "tie; relate" }
        ],
        gloss: "contact"
      },
      {
        chars: [{ c: "你", p: "nǐ", t: 3, m: "you" }],
        gloss: "you"
      },
      { punct: "。" }
    ],
    english: "I'm very busy with work today; I'll contact you this evening.",
    note: "再 (zài) after a time expression means 'only then / later'."
  },

  // ===================== HSK 2 · Hobbies & Friends =====================
  {
    id: "hsk2-14",
    level: "HSK 2",
    topic: "Hobbies & Friends",
    words: [
      {
        chars: [
          { c: "周", p: "zhōu", t: 1, m: "week; cycle" },
          { c: "末", p: "mò", t: 4, m: "end" }
        ],
        gloss: "on the weekend"
      },
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I" }],
        gloss: "I"
      },
      {
        chars: [{ c: "和", p: "hé", t: 2, m: "with; and" }],
        gloss: "with"
      },
      {
        chars: [
          { c: "朋", p: "péng", t: 2, m: "friend" },
          { c: "友", p: "you", t: 5, m: "friend" }
        ],
        gloss: "friends"
      },
      {
        chars: [{ c: "去", p: "qù", t: 4, m: "go" }],
        gloss: "went"
      },
      {
        chars: [{ c: "看", p: "kàn", t: 4, m: "watch" }],
        gloss: "to watch"
      },
      {
        chars: [{ c: "了", p: "le", t: 5, m: "(completed)" }],
        gloss: "(past)"
      },
      {
        chars: [
          { c: "一", p: "yì", t: 4, m: "one" },
          { c: "场", p: "chǎng", t: 3, m: "(measure for shows)" }
        ],
        gloss: "a"
      },
      {
        chars: [
          { c: "电", p: "diàn", t: 4, m: "electric" },
          { c: "影", p: "yǐng", t: 3, m: "shadow; film" }
        ],
        gloss: "movie"
      },
      { punct: "。" }
    ],
    english: "Over the weekend I went to watch a movie with friends.",
    note: "电影 (diànyǐng) literally translates to 'electric shadow'!"
  },
  {
    id: "hsk2-15",
    level: "HSK 2",
    topic: "Hobbies & Friends",
    words: [
      {
        chars: [{ c: "她", p: "tā", t: 1, m: "she; her" }],
        gloss: "she"
      },
      {
        chars: [
          { c: "非", p: "fēi", t: 1, m: "extremely" },
          { c: "常", p: "cháng", t: 2, m: "often; very" }
        ],
        gloss: "really"
      },
      {
        chars: [
          { c: "喜", p: "xǐ", t: 3, m: "like" },
          { c: "欢", p: "huan", t: 5, m: "joyous" }
        ],
        gloss: "loves"
      },
      {
        chars: [
          { c: "跑", p: "pǎo", t: 3, m: "run" },
          { c: "步", p: "bù", t: 4, m: "step" }
        ],
        gloss: "running"
      },
      {
        chars: [{ c: "和", p: "hé", t: 2, m: "and" }],
        gloss: "and"
      },
      {
        chars: [
          { c: "游", p: "yóu", t: 2, m: "swim" },
          { c: "泳", p: "yǒng", t: 3, m: "swim" }
        ],
        gloss: "swimming"
      },
      { punct: "。" }
    ],
    english: "She really loves running and swimming.",
    note: "Notice 他 (he), 她 (she), and 它 (it) are all pronounced tā in spoken Mandarin."
  },
  {
    id: "hsk2-16",
    level: "HSK 2",
    topic: "Hobbies & Friends",
    words: [
      {
        chars: [{ c: "你", p: "nǐ", t: 3, m: "you" }],
        gloss: "you"
      },
      {
        chars: [{ c: "会", p: "huì", t: 4, m: "know how to; can" }],
        gloss: "know how to"
      },
      {
        chars: [
          { c: "做", p: "zuò", t: 4, m: "make; cook" },
          { c: "饭", p: "fàn", t: 4, m: "meal; food" }
        ],
        gloss: "cook"
      },
      {
        chars: [{ c: "吗", p: "ma", t: 5, m: "(question)" }],
        gloss: "?"
      },
      { punct: "？" },
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I" }],
        gloss: "I"
      },
      {
        chars: [{ c: "会", p: "huì", t: 4, m: "can" }],
        gloss: "can"
      },
      {
        chars: [{ c: "做", p: "zuò", t: 4, m: "make" }],
        gloss: "make"
      },
      {
        chars: [
          { c: "饺", p: "jiǎo", t: 3, m: "dumpling" },
          { c: "子", p: "zi", t: 5, m: "(noun suffix)" }
        ],
        gloss: "dumplings"
      },
      { punct: "！" }
    ],
    english: "Do you know how to cook? I can make dumplings!",
    note: "会 (huì) is used for learned skills (like cooking, swimming, or speaking Chinese)."
  },

  // ===================== HSK 3 · Everyday Conversations =====================
  {
    id: "hsk3-01",
    level: "HSK 3",
    topic: "Learning & Work",
    words: [
      {
        chars: [
          { c: "只", p: "zhǐ", t: 3, m: "only" },
          { c: "要", p: "yào", t: 4, m: "if; need" }
        ],
        gloss: "as long as"
      },
      {
        chars: [
          { c: "每", p: "měi", t: 3, m: "every" },
          { c: "天", p: "tiān", t: 1, m: "day" }
        ],
        gloss: "every day"
      },
      {
        chars: [
          { c: "坚", p: "jiān", t: 1, m: "firm; persistent" },
          { c: "持", p: "chí", t: 2, m: "hold; maintain" }
        ],
        gloss: "keep up / persist"
      },
      {
        chars: [
          { c: "练", p: "liàn", t: 4, m: "practice" },
          { c: "习", p: "xí", t: 2, m: "study; drill" }
        ],
        gloss: "practicing"
      },
      { punct: "，" },
      {
        chars: [{ c: "就", p: "jiù", t: 4, m: "then; right away" }],
        gloss: "then"
      },
      {
        chars: [
          { c: "一", p: "yí", t: 2, m: "one" },
          { c: "定", p: "dìng", t: 4, m: "certain; fixed" }
        ],
        gloss: "definitely"
      },
      {
        chars: [{ c: "会", p: "huì", t: 4, m: "will" }],
        gloss: "will"
      },
      {
        chars: [
          { c: "进", p: "jìn", t: 4, m: "advance; enter" },
          { c: "步", p: "bù", t: 4, m: "step" }
        ],
        gloss: "make progress"
      },
      { punct: "。" }
    ],
    english: "As long as you keep practicing every day, you will definitely make progress.",
    note: "只要...就... (zhǐyào... jiù...) is a super common HSK 3 structure meaning 'as long as..., then...'."
  },
  {
    id: "hsk3-02",
    level: "HSK 3",
    topic: "Daily Life",
    words: [
      {
        chars: [
          { c: "虽", p: "suī", t: 1, m: "although" },
          { c: "然", p: "rán", t: 2, m: "so" }
        ],
        gloss: "although"
      },
      {
        chars: [
          { c: "汉", p: "hàn", t: 4, m: "Chinese" },
          { c: "字", p: "zì", t: 4, m: "characters" }
        ],
        gloss: "Chinese characters"
      },
      {
        chars: [
          { c: "有", p: "yǒu", t: 3, m: "have" },
          { c: "点", p: "diǎn", t: 3, m: "a bit" }
        ],
        gloss: "are a bit"
      },
      {
        chars: [{ c: "难", p: "nán", t: 2, m: "difficult" }],
        gloss: "difficult"
      },
      { punct: "，" },
      {
        chars: [
          { c: "但", p: "dàn", t: 4, m: "but" },
          { c: "是", p: "shì", t: 4, m: "be" }
        ],
        gloss: "but"
      },
      {
        chars: [{ c: "很", p: "hěn", t: 3, m: "very" }],
        gloss: "very"
      },
      {
        chars: [
          { c: "有", p: "yǒu", t: 3, m: "have" },
          { c: "意", p: "yì", t: 4, m: "meaning" },
          { c: "思", p: "si", t: 5, m: "interest" }
        ],
        gloss: "interesting"
      },
      { punct: "。" }
    ],
    english: "Although Chinese characters are a bit difficult, they are very interesting.",
    note: "In Chinese, 虽然 (although) and 但是 (but) are used together in the same sentence!"
  },
  {
    id: "hsk3-03",
    level: "HSK 3",
    topic: "Food & Drink",
    words: [
      {
        chars: [
          { c: "这", p: "zhè", t: 4, m: "this" },
          { c: "家", p: "jiā", t: 1, m: "(measure for shops)" }
        ],
        gloss: "this"
      },
      {
        chars: [
          { c: "餐", p: "cān", t: 1, m: "meal" },
          { c: "厅", p: "tīng", t: 1, m: "hall" }
        ],
        gloss: "restaurant"
      },
      {
        chars: [{ c: "的", p: "de", t: 5, m: "'s" }],
        gloss: "'s"
      },
      {
        chars: [
          { c: "环", p: "huán", t: 2, m: "surround; ring" },
          { c: "境", p: "jìng", t: 4, m: "border; environment" }
        ],
        gloss: "atmosphere / environment"
      },
      {
        chars: [{ c: "很", p: "hěn", t: 3, m: "very" }],
        gloss: "is very"
      },
      {
        chars: [
          { c: "安", p: "ān", t: 1, m: "peaceful; safe" },
          { c: "静", p: "jìng", t: 4, m: "quiet; still" }
        ],
        gloss: "quiet"
      },
      { punct: "，" },
      {
        chars: [
          { c: "适", p: "shì", t: 4, m: "suitable" },
          { c: "合", p: "hé", t: 2, m: "fit" }
        ],
        gloss: "suitable for"
      },
      {
        chars: [
          { c: "聊", p: "liáo", t: 2, m: "chat" },
          { c: "天", p: "tiān", t: 1, m: "sky; chat" }
        ],
        gloss: "chatting"
      },
      { punct: "。" }
    ],
    english: "This restaurant's atmosphere is very quiet and great for chatting.",
    note: "家 (jiā) means 'home/family', and is also the measure word for restaurants, hotels, and companies."
  },
  {
    id: "hsk3-04",
    level: "HSK 3",
    topic: "Weather",
    words: [
      {
        chars: [
          { c: "秋", p: "qiū", t: 1, m: "autumn" },
          { c: "天", p: "tiān", t: 1, m: "season; sky" }
        ],
        gloss: "autumn"
      },
      {
        chars: [{ c: "是", p: "shì", t: 4, m: "is" }],
        gloss: "is"
      },
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I" }],
        gloss: "my"
      },
      {
        chars: [{ c: "最", p: "zuì", t: 4, m: "most" }],
        gloss: "most"
      },
      {
        chars: [
          { c: "喜", p: "xǐ", t: 3, m: "like" },
          { c: "欢", p: "huan", t: 5, m: "joyous" }
        ],
        gloss: "favorite"
      },
      {
        chars: [{ c: "的", p: "de", t: 5, m: "(modifier)" }],
        gloss: ""
      },
      {
        chars: [
          { c: "季", p: "jì", t: 4, m: "season" },
          { c: "节", p: "jié", t: 2, m: "festival; segment" }
        ],
        gloss: "season"
      },
      { punct: "。" }
    ],
    english: "Autumn is my favorite season.",
    note: "The four seasons are 春天 (spring), 夏天 (summer), 秋天 (autumn), and 冬天 (winter)."
  },
  {
    id: "hsk3-05",
    level: "HSK 3",
    topic: "Hobbies & Friends",
    words: [
      {
        chars: [
          { c: "如", p: "rú", t: 2, m: "if; like" },
          { c: "果", p: "guǒ", t: 3, m: "result" }
        ],
        gloss: "if"
      },
      {
        chars: [{ c: "你", p: "nǐ", t: 3, m: "you" }],
        gloss: "you"
      },
      {
        chars: [{ c: "有", p: "yǒu", t: 3, m: "have" }],
        gloss: "have"
      },
      {
        chars: [{ c: "空", p: "kòng", t: 4, m: "free time; empty" }],
        gloss: "free time"
      },
      { punct: "，" },
      {
        chars: [
          { c: "欢", p: "huān", t: 1, m: "joyous" },
          { c: "迎", p: "yíng", t: 2, m: "welcome; greet" }
        ],
        gloss: "welcome"
      },
      {
        chars: [{ c: "来", p: "lái", t: 2, m: "come" }],
        gloss: "to come to"
      },
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "my" }],
        gloss: "my"
      },
      {
        chars: [{ c: "家", p: "jiā", t: 1, m: "home" }],
        gloss: "home"
      },
      {
        chars: [{ c: "玩", p: "wán", t: 2, m: "play; hang out" }],
        gloss: "to hang out"
      },
      { punct: "！" }
    ],
    english: "If you have free time, feel free to come over to my place!",
    note: "来我家玩 (lái wǒ jiā wán) is a warm, natural Chinese invitation meaning 'come visit / hang out'."
  },
  {
    id: "hsk3-06",
    level: "HSK 3",
    topic: "Travel",
    words: [
      {
        chars: [
          { c: "出", p: "chū", t: 1, m: "go out" },
          { c: "发", p: "fā", t: 1, m: "set out; send" }
        ],
        gloss: "setting off"
      },
      {
        chars: [
          { c: "以", p: "yǐ", t: 3, m: "with; by" },
          { c: "前", p: "qián", t: 2, m: "before" }
        ],
        gloss: "before"
      },
      { punct: "，" },
      {
        chars: [{ c: "别", p: "bié", t: 2, m: "don't" }],
        gloss: "don't"
      },
      {
        chars: [
          { c: "忘", p: "wàng", t: 4, m: "forget" },
          { c: "了", p: "le", t: 5, m: "(completion)" }
        ],
        gloss: "forget"
      },
      {
        chars: [
          { c: "检", p: "jiǎn", t: 3, m: "check; inspect" },
          { c: "查", p: "chá", t: 2, m: "examine" }
        ],
        gloss: "to check"
      },
      {
        chars: [
          { c: "护", p: "hù", t: 4, m: "protect" },
          { c: "照", p: "zhào", t: 4, m: "license; photo" }
        ],
        gloss: "passport"
      },
      { punct: "。" }
    ],
    english: "Before setting off, don't forget to check your passport.",
    note: "别忘了 (bié wàng le) means 'don't forget' and 护照 (hùzhào) means 'passport'."
  },
  {
    id: "hsk3-07",
    level: "HSK 3",
    topic: "Daily Life",
    words: [
      {
        chars: [{ c: "多", p: "duō", t: 1, m: "more" }],
        gloss: "more"
      },
      {
        chars: [{ c: "喝", p: "hē", t: 1, m: "drink" }],
        gloss: "drink"
      },
      {
        chars: [{ c: "水", p: "shuǐ", t: 3, m: "water" }],
        gloss: "water"
      },
      { punct: "，" },
      {
        chars: [
          { c: "注", p: "zhù", t: 4, m: "focus; pour" },
          { c: "意", p: "yì", t: 4, m: "attention" }
        ],
        gloss: "pay attention to"
      },
      {
        chars: [
          { c: "休", p: "xiū", t: 1, m: "rest" },
          { c: "息", p: "xi", t: 5, m: "breath; rest" }
        ],
        gloss: "resting"
      },
      { punct: "，" },
      {
        chars: [
          { c: "身", p: "shēn", t: 1, m: "body" },
          { c: "体", p: "tǐ", t: 3, m: "body; form" }
        ],
        gloss: "health / body"
      },
      {
        chars: [{ c: "最", p: "zuì", t: 4, m: "most" }],
        gloss: "is most"
      },
      {
        chars: [
          { c: "重", p: "zhòng", t: 4, m: "heavy; important" },
          { c: "要", p: "yào", t: 4, m: "vital; want" }
        ],
        gloss: "important"
      },
      { punct: "。" }
    ],
    english: "Drink more water and make sure to rest—your health is the most important thing.",
    note: "多 + verb (多喝水, 多休息) is a gentle, caring way to say 'do more of [verb]'."
  },
  {
    id: "hsk3-08",
    level: "HSK 3",
    topic: "Learning & Work",
    words: [
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I" }],
        gloss: "I"
      },
      {
        chars: [
          { c: "希", p: "xī", t: 1, m: "hope; rare" },
          { c: "望", p: "wàng", t: 4, m: "gaze; hope" }
        ],
        gloss: "hope"
      },
      {
        chars: [
          { c: "以", p: "yǐ", t: 3, m: "by" },
          { c: "后", p: "hòu", t: 4, m: "after; future" }
        ],
        gloss: "in the future"
      },
      {
        chars: [{ c: "能", p: "néng", t: 2, m: "be able to" }],
        gloss: "to be able to"
      },
      {
        chars: [
          { c: "流", p: "liú", t: 2, m: "flow" },
          { c: "利", p: "lì", t: 4, m: "sharp; smooth" }
        ],
        gloss: "fluently"
      },
      {
        chars: [{ c: "地", p: "de", t: 5, m: "(-ly adverbial)" }],
        gloss: ""
      },
      {
        chars: [{ c: "说", p: "shuō", t: 1, m: "speak" }],
        gloss: "speak"
      },
      {
        chars: [
          { c: "汉", p: "hàn", t: 4, m: "Han; Chinese" },
          { c: "语", p: "yǔ", t: 3, m: "language" }
        ],
        gloss: "Mandarin Chinese"
      },
      { punct: "。" }
    ],
    english: "I hope to be able to speak Mandarin Chinese fluently in the future.",
    note: "地 (de) turns an adjective like 流利 (fluent) into an adverb ('fluently') before a verb."
  },
  {
    id: "hsk3-09",
    level: "HSK 3",
    topic: "Hobbies & Friends",
    words: [
      {
        chars: [{ c: "这", p: "zhè", t: 4, m: "this" }, { c: "本", p: "běn", t: 3, m: "(measure for books)" }],
        gloss: "this"
      },
      {
        chars: [{ c: "书", p: "shū", t: 1, m: "book" }],
        gloss: "book"
      },
      {
        chars: [{ c: "的", p: "de", t: 5, m: "'s" }],
        gloss: "'s"
      },
      {
        chars: [
          { c: "故", p: "gù", t: 4, m: "old; incident" },
          { c: "事", p: "shi", t: 5, m: "matter; affair" }
        ],
        gloss: "story"
      },
      {
        chars: [{ c: "让", p: "ràng", t: 4, m: "make; let" }],
        gloss: "made"
      },
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "me" }],
        gloss: "me"
      },
      {
        chars: [{ c: "很", p: "hěn", t: 3, m: "very" }],
        gloss: "very"
      },
      {
        chars: [
          { c: "感", p: "gǎn", t: 3, m: "feel; move" },
          { c: "动", p: "dòng", t: 4, m: "move; stir" }
        ],
        gloss: "moved / touched"
      },
      { punct: "。" }
    ],
    english: "The story of this book deeply moved me.",
    note: "本 (běn) is the measure word for books and notebooks: 一本书 (a book)."
  },
  {
    id: "hsk3-10",
    level: "HSK 3",
    topic: "Shopping",
    words: [
      {
        chars: [{ c: "我", p: "wǒ", t: 3, m: "I" }],
        gloss: "I"
      },
      {
        chars: [
          { c: "决", p: "jué", t: 2, m: "decide" },
          { c: "定", p: "dìng", t: 4, m: "settle; fix" }
        ],
        gloss: "decided"
      },
      {
        chars: [{ c: "买", p: "mǎi", t: 3, m: "buy" }],
        gloss: "to buy"
      },
      {
        chars: [
          { c: "蓝", p: "lán", t: 2, m: "blue" },
          { c: "色", p: "sè", t: 4, m: "color" }
        ],
        gloss: "the blue"
      },
      {
        chars: [{ c: "的", p: "de", t: 5, m: "one" }],
        gloss: "one"
      },
      { punct: "，" },
      {
        chars: [
          { c: "因", p: "yīn", t: 1, m: "cause; because" },
          { c: "为", p: "wèi", t: 4, m: "for" }
        ],
        gloss: "because"
      },
      {
        chars: [
          { c: "颜", p: "yán", t: 2, m: "color; face" },
          { c: "色", p: "sè", t: 4, m: "color" }
        ],
        gloss: "the color"
      },
      {
        chars: [{ c: "很", p: "hěn", t: 3, m: "very" }],
        gloss: "is very"
      },
      {
        chars: [
          { c: "好", p: "hǎo", t: 3, m: "good" },
          { c: "看", p: "kàn", t: 4, m: "look" }
        ],
        gloss: "nice-looking"
      },
      { punct: "。" }
    ],
    english: "I decided to buy the blue one because the color looks great.",
    note: "蓝色的 (lánsè de) means 'the blue one'—的 stands in for the omitted noun."
  }
];

// Extra common Simplified Chinese characters for the Live TTS Analyzer
const EXTRA_CHAR_DICT = {
  "一": { p: "yī", t: 1, m: "one" },
  "二": { p: "èr", t: 4, m: "two" },
  "三": { p: "sān", t: 1, m: "three" },
  "四": { p: "sì", t: 4, m: "four" },
  "五": { p: "wǔ", t: 3, m: "five" },
  "六": { p: "liù", t: 4, m: "six" },
  "七": { p: "qī", t: 1, m: "seven" },
  "八": { p: "bā", t: 1, m: "eight" },
  "九": { p: "jiǔ", t: 3, m: "nine" },
  "十": { p: "shí", t: 2, m: "ten" },
  "百": { p: "bǎi", t: 3, m: "hundred" },
  "千": { p: "qiān", t: 1, m: "thousand" },
  "零": { p: "líng", t: 2, m: "zero" },
  "不": { p: "bù", t: 4, m: "not; no" },
  "大": { p: "dà", t: 4, m: "big; large" },
  "小": { p: "xiǎo", t: 3, m: "small; little" },
  "人": { p: "rén", t: 2, m: "person; people" },
  "国": { p: "guó", t: 2, m: "country; nation" },
  "爱": { p: "ài", t: 4, m: "love" },
  "心": { p: "xīn", t: 1, m: "heart; mind" },
  "开": { p: "kāi", t: 1, m: "open; start" },
  "关": { p: "guān", t: 1, m: "close; shut" },
  "门": { p: "mén", t: 2, m: "door; gate" },
  "车": { p: "chē", t: 1, m: "car; vehicle" },
  "路": { p: "lù", t: 4, m: "road; path" },
  "右": { p: "yòu", t: 4, m: "right (direction)" },
  "红": { p: "hóng", t: 2, m: "red" },
  "白": { p: "bái", t: 2, m: "white" },
  "黑": { p: "hēi", t: 1, m: "black" },
  "绿": { p: "lǜ", t: 4, m: "green" },
  "黄": { p: "huáng", t: 2, m: "yellow" },
  "春": { p: "chūn", t: 1, m: "spring" },
  "夏": { p: "xià", t: 4, m: "summer" },
  "冬": { p: "dōng", t: 1, m: "winter" },
  "雪": { p: "xuě", t: 3, m: "snow" },
  "风": { p: "fēng", t: 1, m: "wind" },
  "花": { p: "huā", t: 1, m: "flower; spend" },
  "山": { p: "shān", t: 1, m: "mountain" },
  "月": { p: "yuè", t: 4, m: "moon; month" },
  "日": { p: "rì", t: 4, m: "sun; day" },
  "爸": { p: "bà", t: 4, m: "dad" },
  "妈": { p: "mā", t: 1, m: "mom" },
  "散": { p: "sàn", t: 4, m: "stroll; scatter" },
  "再": { p: "zài", t: 4, m: "again; then" },
  "见": { p: "jiàn", t: 4, m: "see; meet" },
  "猫": { p: "māo", t: 1, m: "cat" },
  "狗": { p: "gǒu", t: 3, m: "dog" },
  "卖": { p: "mài", t: 4, m: "sell" },
  "写": { p: "xiě", t: 3, m: "write" },
  "话": { p: "huà", t: 4, m: "speech; words" },
  "觉": { p: "jué", t: 2, m: "feel; sleep" },
  "睡": { p: "shuì", t: 4, m: "sleep" },
  "笑": { p: "xiào", t: 4, m: "smile; laugh" }
};

// Build canonical dictionary from curriculum + extras
const CHAR_DICT = {};
Object.keys(EXTRA_CHAR_DICT).forEach((ch) => {
  CHAR_DICT[ch] = { char: ch, ...EXTRA_CHAR_DICT[ch] };
});

SENTENCES.forEach((sentence) => {
  sentence.words.forEach((w) => {
    if (!w.chars) return;
    w.chars.forEach((item) => {
      // Preserve citation forms for 不 and 一 from EXTRA_CHAR_DICT
      if (!CHAR_DICT[item.c]) {
        CHAR_DICT[item.c] = {
          char: item.c,
          p: item.p,
          t: item.t,
          m: item.m
        };
      }
    });
  });
});

// Map each character to example sentences where it appears
const CHAR_EXAMPLES = {};
SENTENCES.forEach((sentence) => {
  const fullZh = sentence.words
    .map((w) => (w.punct ? w.punct : w.chars.map((ch) => ch.c).join("")))
    .join("");
  const seen = new Set();
  sentence.words.forEach((w) => {
    if (!w.chars) return;
    w.chars.forEach((item) => {
      if (seen.has(item.c)) return;
      seen.add(item.c);
      if (!CHAR_EXAMPLES[item.c]) CHAR_EXAMPLES[item.c] = [];
      CHAR_EXAMPLES[item.c].push({
        id: sentence.id,
        zh: fullZh,
        english: sentence.english
      });
    });
  });
});

const TONE_LABELS = {
  1: "Tone 1 · High Level (¯)",
  2: "Tone 2 · Rising (´)",
  3: "Tone 3 · Dipping (ˇ)",
  4: "Tone 4 · Falling (`)",
  5: "Neutral Tone"
};
