/* Character or Setting (Literacy). One big card shows a story word (a who or a where); the student
   sorts it with two big buttons, Character or Setting. Only the first response per trial counts.
   Also used as a standalone link (?try=character-setting&step=N): a teacher shares the tab over
   Zoom, the student answers out loud and she clicks, so it has to fit a laptop screen too.
   Pictures are built-in emoji or simple drawings (scenes.js), so nothing is downloaded. */
(function () {
  "use strict";

  // [picture, word, Step 4 phrase]. A picture is an emoji, rows of emoji split by spaces, or the
  // word itself when it has a drawn scene in scenes.js.
  var CHARACTERS = [
    ["🧑‍🏫", "teacher", "a kind teacher"], ["🧑‍🎓", "student", "a new student"], ["👧", "girl", "a brave little girl"],
    ["👦", "boy", "a boy with a red hat"], ["👩", "mom", "a busy mom"], ["👨", "dad", "a tall dad"],
    ["sib:👦", "brother", "a big brother"], ["sib:👧", "sister", "a little sister"], ["👶", "baby", "a sleepy baby"],
    ["👵", "grandma", "a grandma who bakes"], ["👴", "grandpa", "a funny grandpa"], ["🦸", "superhero", "a superhero in a cape"],
    ["🧑‍🚒", "firefighter", "a firefighter with a hose"], ["👮‍♀️", "police officer", "a police officer who helps"],
    ["🧑‍⚕️", "doctor", "a friendly doctor"], ["🧑‍🌾", "farmer", "a farmer with a hat"], ["🧑‍🍳", "chef", "a chef who makes pizza"],
    ["🧑‍🚀", "astronaut", "a brave astronaut"], ["🐕", "dog", "a friendly dog"], ["🐉", "dragon", "a grumpy dragon"],
    ["👩‍⚕️", "nurse", "a caring nurse"], ["🧑‍✈️", "pilot", "a pilot who flies planes"], ["👷", "builder", "a builder with a hammer"],
    ["🧑‍🔬", "scientist", "a curious scientist"], ["👸", "princess", "a princess with a crown"], ["🤴", "king", "a kind old king"],
    ["🧙", "wizard", "a wizard with a wand"], ["🐱", "cat", "a sleepy cat"], ["🐰", "bunny", "a hopping bunny"],
    ["🐻", "bear", "a big brown bear"], ["🦁", "lion", "a loud lion"], ["🐸", "frog", "a green frog"],
    ["🦉", "owl", "a wise owl"], ["🐭", "mouse", "a tiny mouse"]
  ];
  var SETTINGS = [
    ["🏞️", "park", "at the park"], ["🏥", "hospital", "in the hospital"], ["🏫", "school", "at school"],
    ["drawn", "pool", "at the pool"], ["drawn", "playground", "on the playground"], ["🌲🌳🌲 🌳🌲🌳🌲", "forest", "in a dark forest"],
    ["🏙️", "city", "in a big city"], ["🏘️", "town", "in a small town"], ["🏠", "house", "in a little house"],
    ["drawn", "bedroom", "in her bedroom"], ["drawn", "kitchen", "in the kitchen"], ["🏖️", "beach", "at the beach"],
    ["drawn", "farm", "on a farm"], ["🏪", "store", "at the store"], ["drawn", "library", "at the library"],
    ["🌊", "ocean", "in the ocean"], ["⛰️", "mountain", "on a tall mountain"], ["🏰", "castle", "in a castle"],
    ["drawn", "campsite", "at the campsite"], ["🌌", "outer space", "in outer space"], ["🏝️", "island", "on an island"],
    ["🏜️", "desert", "in a hot desert"], ["🌴🌿🌴 🌿🌴🌿🌴", "jungle", "in the jungle"], ["🌋", "volcano", "near a volcano"],
    ["🏛️", "museum", "at the museum"], ["🏬", "mall", "at the mall"], ["🏟️", "stadium", "at the stadium"],
    ["drawn", "amusement park", "at the amusement park"], ["🎪", "circus", "at the circus"], ["🏨", "hotel", "in a hotel"],
    ["🏡", "backyard", "in the backyard"], ["drawn", "construction site", "at the construction site"],
    ["🚉", "train station", "at the train station"], ["drawn", "airport", "at the airport"], ["drawn", "zoo", "at the zoo"],
    ["drawn", "restaurant", "in a restaurant"], ["drawn", "living room", "in the living room"],
    ["drawn", "classroom", "in the classroom"], ["drawn", "field", "in a big field"], ["🏔️ 🌲❄️🌲", "snowy place", "in a snowy place"]
  ];
  // Step: picture on the card, pictures and hints on the buttons, phrase instead of the word.
  var STEPS = {
    "1": { cardPic: true,  hints: true,  phrase: false },
    "2": { cardPic: false, hints: true,  phrase: false },
    "3": { cardPic: false, hints: false, phrase: false },
    "4": { cardPic: false, hints: false, phrase: true }
  };
  var MAX_CORRECTIONS = 3;     // "Repeat until 1x independent (max 3x)"
  var MODEL_MS = 4200;         // long enough to say the whole why line
  var QUESTION = "Is this a character or a setting?";

  var CSS =
    ".cs-hear { display: flex; align-items: center; gap: 12px; background: #2F6FDE; color: #fff; border: 0; border-radius: 20px; font-size: clamp(20px, min(3vw, 3.4vh), 28px); font-weight: 700; padding: 0 26px; min-height: min(64px, 8vh); margin-bottom: 2vh; }" +
    ".cs-hear svg { width: 30px; height: 30px; }" +
    ".cs-card { width: clamp(300px, 44vw, 520px); min-height: clamp(110px, 20vh, 200px); background: #fff; border: 3px solid #DDD8CE; border-radius: 32px; padding: 2vh 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1vh; text-align: center; }" +
    ".cs-card.pic { min-height: clamp(170px, 30vh, 320px); }" +
    ".cs-card.right { border-color: #2E9E44; background: #F3FAF4; }" +
    ".cs-pic { font-size: clamp(64px, min(11vw, 13vh), 120px); line-height: 1.05; display: flex; flex-direction: column; align-items: center; }" +
    ".cs-pic.rows { font-size: clamp(36px, min(6vw, 7vh), 60px); letter-spacing: -6px; white-space: nowrap; }" +
    ".cs-pic.sib { flex-direction: row; align-items: flex-end; }" +
    ".cs-pic.sib small { font-size: .6em; }" +
    ".cs-pic svg { width: clamp(150px, min(22vw, 24vh), 240px); height: auto; display: block; }" +
    ".cs-word { font-size: clamp(32px, min(4.6vw, 6vh), 52px); font-weight: 700; line-height: 1.15; color: #22262B; }" +
    ".cs-card:not(.pic) .cs-word { font-size: clamp(40px, min(6vw, 8vh), 68px); }" +
    ".cs-card.phrase .cs-word { font-size: clamp(34px, min(5vw, 7vh), 58px); }" +
    ".cs-say { font-size: clamp(22px, min(3.2vw, 3.8vh), 32px); font-weight: 700; text-align: center; margin: 1.8vh 20px; min-height: 1.3em; max-width: 900px; }" +
    ".cs-answers { display: flex; gap: clamp(24px, 5vw, 56px); }" +
    ".cs-btn { width: clamp(220px, 26vw, 300px); border: 4px solid #2F6FDE; background: #EAF1FC; border-radius: 28px; padding: min(16px, 2vh) 0 min(14px, 1.6vh); display: flex; flex-direction: column; align-items: center; gap: min(6px, .8vh); color: #22262B; box-shadow: 0 5px 0 #2F6FDE; }" +
    ".cs-btn .i { font-size: clamp(34px, min(4.6vw, 6vh), 48px); line-height: 1.1; }" +
    ".cs-btn b { font-size: clamp(30px, min(4vw, 5.4vh), 44px); line-height: 1.1; }" +
    ".cs-btn small { font-size: clamp(18px, 2.4vh, 22px); color: #5F656C; }" +
    ".cs-btn.plain { min-height: clamp(84px, 13vh, 120px); justify-content: center; }" +
    ".cs-btn:hover { background: #DCE8FB; }" +
    ".cs-btn.right { border-color: #2E9E44; background: #E8F5EB; box-shadow: 0 5px 0 #2E9E44; }" +
    ".cs-btn.dim { opacity: .3; }";

  var SPEAKER = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

  function cards(list, kind) {
    return list.map(function (c) { return { pic: c[0], word: c[1], phrase: c[2], kind: kind }; });
  }

  // "A girl is a who, so it is a character." "An owl ..." "Outer space ..." (no article).
  function why(c) {
    var subj = c.word === "outer space" ? "Outer space" : (/^[aeiou]/.test(c.word) ? "An " : "A ") + c.word;
    return c.kind === "c" ? subj + " is a who, so it is a character." : subj + " is a where, so it is a setting.";
  }

  function picHtml(c) {
    if (c.pic === "drawn") return '<div class="cs-pic">' + ASD.characterSettingScenes[c.word] + "</div>";
    // Brother and sister: the child plus a smaller sibling, so they don't look the same as boy and girl.
    if (c.pic.indexOf("sib:") === 0) {
      var kid = c.pic.slice(4);
      return '<div class="cs-pic sib" aria-hidden="true">' + (c.word === "brother" ? "<span>" + kid + "</span><small>👧</small>" : "<span>" + kid + "</span><small>👶</small>") + "</div>";
    }
    var rows = c.pic.split(" ");
    return '<div class="cs-pic' + (rows.length > 1 ? " rows" : "") + '" aria-hidden="true">' +
      rows.map(function (r) { return "<span>" + r + "</span>"; }).join("") + "</div>";
  }

  function stepInfo(s) {
    var st = STEPS[s.step];
    var chips = [
      st.phrase ? "Phrase on the card" : st.cardPic ? "Picture and word on the card" : "Word only on the card",
      st.hints ? "Buttons show who / where" : "Buttons: words only",
      CHARACTERS.length + " characters · " + SETTINGS.length + " settings"
    ];
    return '<div class="chips">' + chips.map(function (t) { return '<span class="chip" style="padding-left:10px">' + t + "</span>"; }).join("") + "</div>";
  }

  // Half characters, half settings, shuffled with no more than 3 of the same answer in a row.
  // No card comes up twice in one session.
  function buildTargets(s) {
    var kinds = [];
    for (var i = 0; i < s.trials; i++) kinds.push(i % 2 === 0 ? "c" : "s");
    kinds = ASD.shuffle(kinds);
    for (var tries = 0; tries < 50 && hasLongRun(kinds); tries++) kinds = ASD.shuffle(kinds);
    var decks = { c: [], s: [] };
    return kinds.map(function (k) {
      if (!decks[k].length) decks[k] = ASD.shuffle(cards(k === "c" ? CHARACTERS : SETTINGS, k));
      return decks[k].pop();
    });
  }
  function hasLongRun(a) {
    for (var i = 3; i < a.length; i++) if (a[i] === a[i - 1] && a[i] === a[i - 2] && a[i] === a[i - 3]) return true;
    return false;
  }

  function run(ctx) {
    var s = ctx.settings;
    var root = ctx.stage;
    var step = STEPS[s.step];
    root.innerHTML =
      "<style>" + CSS + "</style>" +
      '<button type="button" class="cs-hear">' + SPEAKER + "Hear again</button>" +
      '<div class="cs-card"></div>' +
      '<p class="cs-say"></p>' +
      '<div class="cs-answers">' +
      '<button type="button" class="cs-btn' + (step.hints ? "" : " plain") + '" data-kind="c">' + (step.hints ? '<span class="i" aria-hidden="true">🧑</span>' : "") + "<b>Character</b>" + (step.hints ? "<small>who</small>" : "") + "</button>" +
      '<button type="button" class="cs-btn' + (step.hints ? "" : " plain") + '" data-kind="s">' + (step.hints ? '<span class="i" aria-hidden="true">🏞️</span>' : "") + "<b>Setting</b>" + (step.hints ? "<small>where</small>" : "") + "</button>" +
      "</div>";
    var $ = function (sel) { return root.querySelector(sel); };
    var card = $(".cs-card"), say = $(".cs-say"), btns = root.querySelectorAll(".cs-btn");

    var st = { targets: buildTargets(s), i: 0, corrections: 0, phase: "first", locked: false };

    function shown(c) { return step.phrase ? c.phrase : c.word; }
    function spoken(c) { return ASD.cap(shown(c)) + ". " + QUESTION; }

    $(".cs-hear").onclick = function () { ctx.say(spoken(st.targets[st.i])); };
    $(".cs-hear").style.display = s.voice ? "" : "none";

    btns.forEach(function (b) {
      b.onclick = function () {
        if (st.locked) return;
        respond(b.dataset.kind === st.targets[st.i].kind, b);
      };
    });

    function presentTrial() {
      var c = st.targets[st.i];
      st.locked = false;
      ctx.progress(st.i, st.targets.length);
      btns.forEach(function (x) { x.classList.remove("right", "dim"); });
      card.className = "cs-card" + (step.cardPic ? " pic" : "") + (step.phrase ? " phrase" : "");
      card.innerHTML = (step.cardPic ? picHtml(c) : "") + '<div class="cs-word">' + ASD.esc(shown(c)) + "</div>";
      say.textContent = s.text ? QUESTION : "";
      ctx.later(function () { ctx.say(spoken(c)); }, 250);
    }

    function markRight(c) {
      btns.forEach(function (x) {
        var isRight = x.dataset.kind === c.kind;
        x.classList.toggle("right", isRight);
        x.classList.toggle("dim", !isRight);
      });
    }

    function respond(correct, btn) {
      var c = st.targets[st.i];
      st.locked = true;

      // Only the first response to each trial goes on the data sheet.
      if (st.phase === "first") ctx.record(correct);

      if (s.session === "baseline") {
        // Baseline: no prompts, no reinforcement. Move straight on.
        ctx.later(nextTrial, 400);
        return;
      }

      if (correct) {
        markRight(c);
        card.classList.add("right");
        ctx.chime();
        if (s.praise === "light") {   // staff gives the praise
          say.textContent = why(c);
          ctx.later(nextTrial, 2600);
          return;
        }
        say.textContent = "Yes! " + why(c);
        ctx.say("Yes! " + why(c));
        ctx.later(nextTrial, MODEL_MS);
      } else {
        if (st.corrections >= MAX_CORRECTIONS) {
          // Reached the max of 3 model-and-repeat attempts: model once more and move on.
          modelAnswer(c, nextTrial);
          return;
        }
        st.corrections++;
        st.phase = "correction";
        modelAnswer(c, presentTrial);
      }
    }

    // Correction: the right button turns green, the site says why, then the same card comes back.
    function modelAnswer(c, then) {
      markRight(c);
      say.textContent = why(c);
      ctx.say(why(c));
      ctx.afterCorrection(then, MODEL_MS);
    }

    function nextTrial() {
      st.i++; st.corrections = 0; st.phase = "first";
      if (st.i >= st.targets.length) { ctx.finish(); return; }
      presentTrial();
    }

    presentTrial();
  }

  // The card list and pictures, for a card sheet or a check of every picture.
  ASD.characterSetting = { characters: cards(CHARACTERS, "c"), settings: cards(SETTINGS, "s"), picHtml: picHtml, why: why };

  var voice = ASD.std.voice();
  voice.label = "Read the card aloud";
  voice.hint = "Says the word and \"Is this a character or a setting?\"";

  ASD.registerProgram({
    id: "character-setting",
    name: "Character or Setting",
    category: "literacy",
    goal: "Student will independently sort story words as a character (who) or a setting (where) with 80% accuracy or greater over 3 consecutive sessions.",
    icon: '<svg viewBox="0 0 150 100" aria-hidden="true"><rect x="40" y="6" width="70" height="44" rx="10" fill="#fff" stroke="#E08A2E" stroke-width="5"/><text x="75" y="40" text-anchor="middle" font-size="28">🐉</text>' +
      '<rect x="8" y="60" width="62" height="34" rx="10" fill="#EAF1FC" stroke="#2F6FDE" stroke-width="4"/><text x="39" y="85" text-anchor="middle" font-size="20">🧑</text>' +
      '<rect x="80" y="60" width="62" height="34" rx="10" fill="#EAF1FC" stroke="#2F6FDE" stroke-width="4"/><text x="111" y="85" text-anchor="middle" font-size="20">🏞️</text></svg>',
    settings: [
      { key: "step", type: "choice", label: "Step", default: "1", sum: 1, after: stepInfo, options: [
        { v: "1", label: "Step 1", short: "Step 1 · picture + word", note: "picture + word" },
        { v: "2", label: "Step 2", short: "Step 2 · word, hints", note: "word · who/where hints" },
        { v: "3", label: "Step 3", short: "Step 3 · word only", note: "word · no hints" },
        { v: "4", label: "Step 4", short: "Step 4 · phrases", note: "phrase · no hints" }
      ] },
      ASD.std.session(),
      ASD.std.praise(),
      ASD.std.trials(10),
      voice,
      ASD.std.text("Shows \"Is this a character or a setting?\" on the screen"),
      ASD.std.pause()
    ],
    run: run
  });
})();
