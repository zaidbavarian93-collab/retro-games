// "الطريق إلى السراج" (Road to Al-Siraj) — 8-Stage College Edition 16-bit Platformer

(() => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;   // 960
  const H = canvas.height;  // 540
  const GROUND_Y = 450;

  // UI Elements
  const elHeroTitle = document.getElementById('hero-title');
  const elPhdStatus = document.getElementById('phd-status');
  const elPhdCap = document.getElementById('phd-cap-badge');
  const elHpBar = document.getElementById('hp-bar');
  const elShareFill = document.getElementById('share-fill');
  const elSharePct = document.getElementById('share-pct');
  const elMoneyVal = document.getElementById('money-val');
  const elScoreVal = document.getElementById('score-val');
  const elStageVal = document.getElementById('stage-val');

  const overlays = {
    start: document.getElementById('overlay-start'),
    stage: document.getElementById('overlay-stage'),
    pause: document.getElementById('overlay-pause'),
    gameover: document.getElementById('overlay-gameover'),
    victory: document.getElementById('overlay-victory')
  };

  // All 8 Stages: 7 Colleges (each with its exact Dean Boss type & specialty theme) + Stage 8 Presidency Dictator!
  const STAGES = [
    {
      num: 1,
      shortName: '1. الإدارة والاقتصاد',
      title: 'كلية الإدارة والاقتصاد',
      theme: 'econ',
      photo: 'assets/stage1-campus.jpg',
      desc: 'البداية في كلية الإدارة والاقتصاد! اجمع 3 بحوث لتحصل على شهادة الدكتوراه. عميد هذه الكلية «زعيم طيّب» — لا تضربه بالنعال، بل وجّه له سلاح الحقيقة لينضم لصفّك فوراً!',
      goalText: '🎯 الزعيم: عميد طيّب ♥ (استخدم سلاح الحقيقة 💘) + اجمع بحوث الدكتوراه 🎓',
      bossType: 'dean_good',
      bossName: 'عميد الإدارة والاقتصاد (زعيم طيّب ♥)',
      bossSpeech: 'أهلاً يا زيد! أنا وياك بالحق، وجّه لي سلاح الحقيقة!',
      length: 1950,
      bgm: 'campus'
    },
    {
      num: 2,
      shortName: '2. التقنيات الهندسية',
      title: 'كلية التقنيات الهندسية',
      theme: 'engineering',
      photo: 'assets/stage2-fountain.jpg',
      desc: 'أهلاً بك في كلية التقنيات الهندسية بين التروس والمخططات! عميدها «زعيم كلب فلوس» يلعب على الجانبين — إما تهزمه بالنعال أو تشتريه بحزمتين من المال ليقلب معك!',
      goalText: '🎯 الزعيم: عميد كلب فلوس $ (اضربه بالنعال 🩴 أو اشتره بحزم المال 💵)',
      bossType: 'dean_mercenary',
      bossName: 'عميد التقنيات الهندسية (زعيم كلب فلوس $)',
      bossSpeech: 'التقنية والهندسة إللي يدفع أكثر! كم تدفع يا زيد؟ $',
      length: 1950,
      bgm: 'campus'
    },
    {
      num: 3,
      shortName: '3. التقنيات الصحية',
      title: 'كلية التقنيات الصحية والطبية',
      theme: 'health',
      photo: 'assets/stage1-campus.jpg',
      desc: 'أروقة كلية التقنيات الصحية والطبية! العميد هنا «مغلوب على أمره» ويخاف من بطش الديكتاتور. احمِه من الظالمين وأنقذه بسلاح الحقيقة!',
      goalText: '🎯 الزعيم: عميد مغلوب على أمره 💧 (أنقذه بسلاح الحقيقة 💘)',
      bossType: 'dean_oppressed',
      bossName: 'عميد التقنيات الصحية (زعيم مغلوب 💧)',
      bossSpeech: 'الديكتاتور يهددني! أنقذني بسلاح الحقيقة يا دكتور زيد!',
      length: 1950,
      bgm: 'campus'
    },
    {
      num: 4,
      shortName: '4. كلية العلوم',
      title: 'كلية العلوم',
      theme: 'science',
      photo: 'assets/stage2-fountain.jpg',
      desc: 'مختبرات كلية العلوم! العميد هنا أيضاً «زعيم كلب فلوس» يبيع ذمّته للمصلحة. خيّره بين نعال أبو الإصبع أو حزم المال ليرضخ لك!',
      goalText: '🎯 الزعيم: عميد كلب فلوس $ (اضربه بالنعال 🩴 أو اشتره بالمال 💵)',
      bossType: 'dean_mercenary',
      bossName: 'عميد كلية العلوم (زعيم كلب فلوس $)',
      bossSpeech: 'المعادلة عندي سهلة: فلوس أكثر = ولاء أكثر! $',
      length: 2000,
      bgm: 'campus'
    },
    {
      num: 5,
      shortName: '5. كلية الصيدلة',
      title: 'كلية الصيدلة',
      theme: 'pharmacy',
      photo: 'assets/stage1-campus.jpg',
      desc: 'كلية الصيدلة! عميدها «مغلوب على أمره» ومكبّل بأوامر الترهيب. حرّره بسلاح الحقيقة (القلب بأجنحة ملائكية) ليمنحك الثقة ويعالج طاقتك!',
      goalText: '🎯 الزعيم: عميد مغلوب على أمره 💧 (أنقذه بسلاح الحقيقة 💘)',
      bossType: 'dean_oppressed',
      bossName: 'عميد كلية الصيدلة (زعيم مغلوب 💧)',
      bossSpeech: 'مجبور والله! خلّصني بسلاح الحقيقة يا زيد!',
      length: 2000,
      bgm: 'campus'
    },
    {
      num: 6,
      shortName: '6. طب الأسنان',
      title: 'كلية طب الأسنان',
      theme: 'dentistry',
      photo: 'assets/stage2-fountain.jpg',
      desc: 'عيادات كلية طب الأسنان! عميدها كذلك «مغلوب على أمره» تحت ضغط العسكرة. أنقذه بسلاح الحقيقة لتكسب دعم الكلية وتقترب من رئاسة الجامعة!',
      goalText: '🎯 الزعيم: عميد مغلوب على أمره 💧 (أنقذه بسلاح الحقيقة 💘)',
      bossType: 'dean_oppressed',
      bossName: 'عميد طب الأسنان (زعيم مغلوب 💧)',
      bossSpeech: 'ابتسامتنا اختفت من الترهيب... أنقذنا يا دكتور زيد!',
      length: 2000,
      bgm: 'campus'
    },
    {
      num: 7,
      shortName: '7. كلية القانون',
      title: 'كلية القانون',
      theme: 'law',
      photo: 'assets/stage1-campus.jpg',
      desc: 'قاعات كلية القانون! انتبه: عميد القانون «زعيم تابع للديكتاتور» ويستخدم القوانين لتغطية الظلم. لا ينفع معه الكلام ولا المال — اسحقه بنعال أبو الإصبع الذهبي!',
      goalText: '🎯 الزعيم: عميد تابع للديكتاتور ⚖️😠 (اهزمه بنعال أبو الإصبع 🩴!)',
      bossType: 'dean_loyalist',
      bossName: 'عميد كلية القانون (زعيم تابع للديكتاتور ⚖️)',
      bossSpeech: 'القانون إلنا والديكتاتور خط أحمر! ما راح تمر!',
      length: 2100,
      bgm: 'boss'
    },
    {
      num: 8,
      shortName: '8. رئاسة الجامعة',
      title: 'رئاسة جامعة السراج — مواجهة الديكتاتور',
      theme: 'presidency',
      photo: 'assets/stage3-presidency.jpg',
      desc: 'المواجهة الكبرى أمام مبنى الرئاسة وتحت الأعلام العراقية! بعد توحيد الكليات السبع، حان وقت إسقاط «الديكتاتور» وتحرير جامعة السراج للأبد!',
      goalText: '🎯 الزعيم النهائي: الديكتاتور ⚔️ (النعال الذهبي + اشترِ مرتزقته ليقلبوا عليه!)',
      bossType: 'boss',
      bossName: '⚔️ الديكتاتور (زعيم العسكرة) ⚔️',
      bossSpeech: 'الجامعة تحت أمري! ماكو نقاش!',
      length: 1120,
      bgm: 'boss'
    }
  ];

  // Populate 8-Stage Quick Picker on Title Screen
  const pickerContainer = document.getElementById('picker-pills');
  STAGES.forEach((st, idx) => {
    const btn = document.createElement('button');
    btn.className = 'stage-pill-btn';
    btn.textContent = st.shortName;
    btn.addEventListener('click', () => {
      retroAudio.init();
      startCampaignAtStage(idx);
    });
    pickerContainer.appendChild(btn);
  });

  // Global Game State
  let state = 'start';
  let stageIdx = 0;
  let time = 0;
  let lastTs = 0;
  let camX = 0;
  let shakeTimer = 0;
  let bannerText = '';
  let bannerTimer = 0;

  // Larger, clearer Hero dimensions matching Zaid's real-face sprite!
  const player = {
    x: 70, y: GROUND_Y - 78, w: 42, h: 78,
    vx: 0, vy: 0, facing: 1, onGround: false,
    hp: 6, maxHp: 6, invuln: 0, isDown: false,
    saifRevivesLeft: 1,
    weapon: 'truth', shootCooldown: 0, shootTimer: 0,
    hasPhd: false, phdScrolls: 0,
    sharePct: 15, money: 140, score: 0,
    rescuedCount: 0, defeatedCount: 0, boughtCount: 0,
    coyoteTimer: 0, jumpBuffer: 0
  };

  let saif = null; // Active Saif Qasim revive helper character

  let platforms = [];
  let entities = [];
  let pickups = [];
  let projectiles = [];
  let particles = [];
  let popups = [];
  let goalGate = null;
  let stageBoss = null;
  let bossResolved = false;

  const keys = {};
  const touchInput = { left: false, right: false, jump: false };

  function showOverlay(name) {
    Object.keys(overlays).forEach(k => overlays[k].classList.toggle('active', k === name));
  }

  function updateHud() {
    elHeroTitle.textContent = player.hasPhd ? 'د. زيد' : 'زيد';
    if (player.hasPhd) {
      elPhdStatus.textContent = 'دكتوراه ✓';
      elPhdStatus.className = 'pill pill-phd';
      elPhdCap.classList.remove('hidden');
    } else {
      elPhdStatus.textContent = `دكتوراه (${player.phdScrolls}/3)`;
      elPhdStatus.className = 'pill pill-pending';
      elPhdCap.classList.add('hidden');
    }

    elHpBar.innerHTML = '';
    for (let i = 0; i < player.maxHp; i++) {
      const span = document.createElement('span');
      span.textContent = i < player.hp ? '❤️' : '🖤';
      elHpBar.appendChild(span);
    }

    const pct = Math.min(100, Math.round(player.sharePct));
    elSharePct.textContent = pct;
    elShareFill.style.width = pct + '%';
    elMoneyVal.textContent = player.money;
    elScoreVal.textContent = player.score;
    elStageVal.textContent = `${stageIdx + 1} / ${STAGES.length}`;

    document.querySelectorAll('.weapon-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.weapon === player.weapon);
    });
  }

  function setBanner(text, duration = 2.8) {
    bannerText = text;
    bannerTimer = duration;
  }

  function addPopup(x, y, text, color = '#ffffff') {
    popups.push({ x, y, text, color, life: 1.45, maxLife: 1.45 });
  }

  function spawnParticles(x, y, color, count = 12, speed = 150) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = (0.3 + Math.random() * 0.7) * speed;
      particles.push({
        x, y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp - 40,
        size: 3 + Math.random() * 4,
        color,
        life: 0.45 + Math.random() * 0.35
      });
    }
  }

  function makeEntity(type, x, y, opts = {}) {
    const isBoss = type === 'boss' || type.startsWith('dean_');
    const isFinalBoss = type === 'boss';
    const speeches = {
      oppressed: ['مجبورين والله!', 'ساعدنا يا زيد!', 'خايفين منه!', 'ما بيدنا حيلة!'],
      oppressor: ['نفّذ الأوامر!', 'الجامعة إلنا!', 'كذب واستعطاف!', 'تفرعنّا عليكم!'],
      mercenary: ['اللي يدفع أكثر!', 'نلعب عالجانبين!', 'وين الفلوس؟ $', 'كم تدفع يا زيد؟']
    };
    const defaultHp =
      isFinalBoss ? 22 :
      type === 'dean_loyalist' ? 12 :
      type === 'dean_mercenary' ? 8 :
      type === 'dean_oppressed' ? 3 :
      type === 'dean_good' ? 1 :
      (type === 'oppressor' || type === 'mercenary') ? 2 : 1;

    return {
      type,
      isBoss,
      collegeTheme: opts.collegeTheme || '',
      bossTitle: opts.bossTitle || '',
      x, y,
      w: isFinalBoss ? 58 : (isBoss ? 48 : 30),
      h: isFinalBoss ? 104 : (isBoss ? 92 : 54),
      vx: opts.vx ?? (type === 'oppressed' || type === 'dean_good' || type === 'dean_oppressed' ? 0 : -60),
      vy: 0,
      facing: -1,
      minX: opts.minX ?? x - 120,
      maxX: opts.maxX ?? x + 120,
      hp: defaultHp,
      maxHp: defaultHp,
      bribesTaken: 0,
      bribesNeeded: 2,
      rescued: false,
      converted: false,
      flash: 0,
      shootTimer: 1.5 + Math.random() * 1.4,
      seed: Math.random() * 10,
      speech: opts.speech || (speeches[type] ? speeches[type][Math.floor(Math.random() * speeches[type].length)] : ''),
      speechTimer: isBoss ? 3.0 : 0,
      speechCooldown: 2.0 + Math.random() * 3.0,
      bossPhaseTimer: 2.4,
      summonCooldown: 5.5
    };
  }

  // Build Any of the 8 College Stages
  function buildStage(idx) {
    stageIdx = idx;
    const st = STAGES[idx];
    camX = 0;
    projectiles = [];
    particles = [];
    popups = [];
    platforms = [];
    entities = [];
    pickups = [];
    stageBoss = null;
    bossResolved = false;

    player.x = 70;
    player.y = GROUND_Y - player.h;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    player.invuln = 0.8;
    player.isDown = false;
    player.saifRevivesLeft = 1;
    saif = null;

    if (idx < 7) {
      // Stages 1-7: Specialty College Level + College Dean Boss at the end!
      platforms = [
        { x: 260, y: 355, w: 145, h: 18 },
        { x: 510, y: 295, w: 155, h: 18 },
        { x: 790, y: 350, w: 150, h: 18 },
        { x: 1060, y: 295, w: 160, h: 18 },
        { x: 1350, y: 350, w: 150, h: 18 }
      ];

      // Stage 1 has the 3 PhD Thesis Scrolls!
      if (idx === 0 && !player.hasPhd) {
        pickups.push(
          { kind: 'phd_scroll', x: 585, y: 255 },
          { kind: 'phd_scroll', x: 1140, y: 255 },
          { kind: 'phd_scroll', x: 1425, y: 310 }
        );
      }

      // Investor offering shares in every college!
      pickups.push({ kind: 'investor_share', x: 865, y: 346, shareGain: 7, cost: 60 });

      // Cash & Iraqi Tea pickups
      [330, 680, 1020, 1290].forEach((cx, i) => {
        pickups.push({ kind: 'cash', x: cx, y: i % 2 === 0 ? 320 : 418, amount: 45 });
      });
      pickups.push({ kind: 'tea', x: 1135, y: 418 });

      // Mix of all 3 NPC/Enemy types patrolling the college
      entities.push(
        makeEntity('oppressed', 410, GROUND_Y - 54),
        makeEntity('oppressor', 640, GROUND_Y - 54, { minX: 520, maxX: 780 }),
        makeEntity('mercenary', 940, GROUND_Y - 54, { minX: 820, maxX: 1080 }),
        makeEntity('oppressed', 1180, GROUND_Y - 54),
        makeEntity('oppressor', 1320, GROUND_Y - 54, { minX: 1200, maxX: 1460 })
      );

      // COLLEGE DEAN BOSS at the Dean's Courtyard near the end of the stage!
      const bossX = st.length - 360;
      stageBoss = makeEntity(st.bossType, bossX, GROUND_Y - 92, {
        minX: bossX - 160,
        maxX: st.length - 200,
        collegeTheme: st.theme,
        bossTitle: st.bossName,
        speech: st.bossSpeech
      });
      entities.push(stageBoss);

      const nextTitle = STAGES[idx + 1].shortName;
      goalGate = { x: st.length - 120, y: GROUND_Y - 115, w: 72, h: 115, label: `إلى ${nextTitle}` };
    } else {
      // Stage 8: Presidency Building — Final Showdown with The Dictator!
      platforms = [
        { x: 130, y: 340, w: 155, h: 18 },
        { x: 420, y: 285, w: 165, h: 18 },
        { x: 720, y: 340, w: 155, h: 18 }
      ];

      pickups.push(
        { kind: 'cash', x: 205, y: 305, amount: 60 },
        { kind: 'tea', x: 500, y: 250 },
        { kind: 'cash', x: 795, y: 305, amount: 60 }
      );

      stageBoss = makeEntity('boss', 780, GROUND_Y - 104, {
        minX: 460,
        maxX: 960,
        bossTitle: st.bossName,
        speech: st.bossSpeech
      });
      entities.push(stageBoss);

      entities.push(
        makeEntity('oppressed', 310, GROUND_Y - 54),
        makeEntity('mercenary', 610, GROUND_Y - 54, { minX: 460, maxX: 740 })
      );

      goalGate = null;
    }

    updateHud();
  }

  function showStageIntro(idx) {
    buildStage(idx);
    const st = STAGES[idx];
    document.getElementById('stage-photo').src = st.photo;
    document.getElementById('stage-card-num').textContent = `المرحلة ${st.num} من ${STAGES.length}`;
    document.getElementById('stage-card-title').textContent = st.title;
    document.getElementById('stage-card-desc').textContent = st.desc;
    document.getElementById('stage-card-goal').textContent = st.goalText;
    state = 'stage_intro';
    showOverlay('stage');
  }

  function startCampaignAtStage(idx = 0) {
    player.hp = player.maxHp;
    player.hasPhd = idx > 0; // If jumping directly to Stage 2-8, grant PhD so player can enjoy Golden Slipper!
    player.phdScrolls = idx > 0 ? 3 : 0;
    player.sharePct = 15 + idx * 6;
    player.money = 160;
    player.score = 0;
    player.rescuedCount = 0;
    player.defeatedCount = 0;
    player.boughtCount = 0;
    player.weapon = 'truth';
    showStageIntro(idx);
  }

  function fireWeapon(weaponKind = player.weapon) {
    if (state !== 'playing' || player.shootCooldown > 0) return;
    player.weapon = weaponKind;
    updateHud();

    if (weaponKind === 'money') {
      if (player.money < 50) {
        retroAudio.wrongWeapon();
        addPopup(player.x + 20, player.y - 14, 'تحتاج $50 لحزمة المال!', '#facc15');
        return;
      }
      player.money -= 50;
      retroAudio.throwMoney();
      updateHud();
    } else if (weaponKind === 'truth') {
      retroAudio.shootTruth();
    } else if (weaponKind === 'slipper') {
      retroAudio.throwSlipper();
    }

    const speed = weaponKind === 'slipper' ? (player.hasPhd ? 550 : 480) : 440;
    projectiles.push({
      kind: weaponKind,
      fromPlayer: true,
      powered: player.hasPhd,
      x: player.x + (player.facing > 0 ? player.w + 8 : -8),
      y: player.y + 38,
      vx: player.facing * speed,
      vy: weaponKind === 'money' ? -60 : 0,
      life: 1.5
    });

    player.shootCooldown = weaponKind === 'slipper' ? (player.hasPhd ? 0.24 : 0.30) : 0.28;
    player.shootTimer = 0.14;
  }

  function triggerSaifRevive() {
    showOverlay(null);
    state = 'reviving';
    player.isDown = true;
    player.vx = 0;
    player.vy = 0;
    player.y = GROUND_Y - player.h;
    projectiles = []; // Clear enemy projectiles during rescue

    const startX = Math.max(20, camX - 45);
    const targetX = Math.max(40, player.x - 58);
    saif = {
      x: startX,
      y: GROUND_Y,
      vx: 310,
      facing: 1,
      phase: 'approach', // approach | deliver | exit
      timer: 0,
      targetX,
      hasMeal: true,
      speech: 'جايك يا زيد! جبتلك وجبة من مطعم النادي! 🍽️'
    };

    setBanner('🍽️ إنعاش! سيف قاسم قادم بوجبة ساخنة من مطعم النادي!', 3.6);
    retroAudio.collectItem();
  }

  function updateSaifRevive(dt) {
    if (!saif) return;
    if (saif.phase === 'approach') {
      const dir = saif.targetX >= saif.x ? 1 : -1;
      saif.facing = dir;
      saif.vx = dir * 310;
      saif.x += saif.vx * dt;
      if (Math.abs(saif.x - saif.targetX) < 14) {
        saif.x = saif.targetX;
        saif.vx = 0;
        saif.facing = player.x >= saif.x ? 1 : -1;
        saif.phase = 'deliver';
        saif.timer = 1.35;
        saif.hasMeal = false;
        saif.speech = 'گوم يا زيد! بالعافية وجبة مطعم النادي! 🍽️🔥';

        // Revive Zaid to FULL HP!
        player.hp = player.maxHp;
        player.isDown = false;
        player.invuln = 3.2;
        retroAudio.reviveFanfare();
        spawnParticles(player.x + 20, player.y + 30, '#facc15', 26, 210);
        spawnParticles(player.x + 20, player.y + 30, '#4ade80', 20, 180);
        addPopup(player.x + 20, player.y - 26, 'تم الإنعاش بوجبة مطعم النادي! ❤️🍽️', '#4ade80');
        updateHud();
      }
    } else if (saif.phase === 'deliver') {
      saif.timer -= dt;
      if (saif.timer <= 0) {
        saif.phase = 'exit';
        saif.speech = 'كمل عليهم يا بطل! 💪';
        state = 'playing';
        retroAudio.startBgm(STAGES[stageIdx].bgm);
      }
    } else if (saif.phase === 'exit') {
      saif.facing = -1;
      saif.vx = -260;
      saif.x += saif.vx * dt;
      if (saif.x < camX - 120) {
        saif = null;
      }
    }
  }

  function damagePlayer(amount = 1, msg = '') {
    if (player.invuln > 0 || state !== 'playing') return;
    player.hp = Math.max(0, player.hp - amount);
    player.invuln = 1.25;
    shakeTimer = 0.22;
    retroAudio.hurt();
    spawnParticles(player.x + 20, player.y + 35, '#ef4444', 12, 160);
    if (msg) addPopup(player.x + 20, player.y - 16, msg, '#fca5a5');
    updateHud();

    if (player.hp <= 0) {
      if (player.saifRevivesLeft > 0) {
        player.saifRevivesLeft--;
        triggerSaifRevive();
        return;
      }
      retroAudio.stopBgm();
      state = 'gameover';
      document.getElementById('gameover-stats').innerHTML = `
        <div>المرحلة: <strong>${STAGES[stageIdx].title}</strong></div>
        <div>النقاط: <strong>${player.score}</strong></div>
        <div>حصة المجلس: <strong>${Math.round(player.sharePct)}%</strong></div>
        <div>مغلوبون أُنقذوا: <strong>${player.rescuedCount}</strong></div>
      `;
      showOverlay('gameover');
    }
  }

  function update(dt) {
    if (state === 'reviving') {
      time += dt;
      if (bannerTimer > 0) bannerTimer -= dt;
      updateSaifRevive(dt);
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 380 * dt; pt.life -= dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }
      for (let i = popups.length - 1; i >= 0; i--) {
        const p = popups[i];
        p.y -= 36 * dt; p.life -= dt;
        if (p.life <= 0) popups.splice(i, 1);
      }
      return;
    }
    if (state !== 'playing') return;
    time += dt;
    if (saif) updateSaifRevive(dt);
    if (shakeTimer > 0) shakeTimer -= dt;
    if (bannerTimer > 0) bannerTimer -= dt;
    if (player.invuln > 0) player.invuln -= dt;
    if (player.shootCooldown > 0) player.shootCooldown -= dt;
    if (player.shootTimer > 0) player.shootTimer -= dt;

    const st = STAGES[stageIdx];

    // Horizontal Movement
    const moveLeft = keys['ArrowLeft'] || keys['KeyA'] || touchInput.left;
    const moveRight = keys['ArrowRight'] || keys['KeyD'] || touchInput.right;
    const speed = player.hasPhd ? 280 : 250;

    if (moveLeft && !moveRight) { player.vx = -speed; player.facing = -1; }
    else if (moveRight && !moveLeft) { player.vx = speed; player.facing = 1; }
    else { player.vx *= 0.72; if (Math.abs(player.vx) < 8) player.vx = 0; }

    if (player.onGround) player.coyoteTimer = 0.11;
    else player.coyoteTimer -= dt;
    if (player.jumpBuffer > 0) player.jumpBuffer -= dt;

    if (player.jumpBuffer > 0 && player.coyoteTimer > 0) {
      player.vy = -555;
      player.onGround = false;
      player.coyoteTimer = 0;
      player.jumpBuffer = 0;
      retroAudio.jump();
      spawnParticles(player.x + 20, player.y + player.h, '#e2e8f0', 6, 80);
    }

    player.vy = Math.min(720, player.vy + 1320 * dt);
    const prevBottom = player.y + player.h;
    player.x += player.vx * dt;
    player.y += player.vy * dt;
    player.x = Math.max(10, Math.min(st.length - player.w - 10, player.x));

    // Ground & Platform Collision
    player.onGround = false;
    if (player.y + player.h >= GROUND_Y) {
      player.y = GROUND_Y - player.h;
      player.vy = 0;
      player.onGround = true;
    } else if (player.vy >= 0) {
      for (const plat of platforms) {
        if (
          player.x + player.w - 6 > plat.x &&
          player.x + 6 < plat.x + plat.w &&
          prevBottom <= plat.y + 8 &&
          player.y + player.h >= plat.y
        ) {
          player.y = plat.y - player.h;
          player.vy = 0;
          player.onGround = true;
          break;
        }
      }
    }

    const targetCam = Math.max(0, Math.min(st.length - W, player.x - W * 0.36));
    camX += (targetCam - camX) * Math.min(1, dt * 8);

    // Pickups
    for (let i = pickups.length - 1; i >= 0; i--) {
      const it = pickups[i];
      const dx = (player.x + player.w / 2) - it.x;
      const dy = (player.y + player.h / 2) - it.y;
      if (Math.abs(dx) < 38 && Math.abs(dy) < 48) {
        if (it.kind === 'phd_scroll') {
          player.phdScrolls++;
          player.score += 200;
          pickups.splice(i, 1);
          spawnParticles(it.x, it.y, '#facc15', 18, 170);
          if (player.phdScrolls >= 3 && !player.hasPhd) {
            player.hasPhd = true;
            player.sharePct = Math.min(100, player.sharePct + 8);
            player.score += 500;
            retroAudio.phdFanfare();
            setBanner('🎓 مبروك! حصلت على شهادة الدكتوراه — الآن أنت د. زيد (النعال الذهبي مفعّل!)', 3.6);
            addPopup(player.x + 20, player.y - 25, 'شهادة الدكتوراه! 🎓✨', '#facc15');
          } else {
            retroAudio.collectItem();
            addPopup(it.x, it.y - 15, `بحث دكتوراه (${player.phdScrolls}/3)`, '#fef08a');
          }
          updateHud();
        } else if (it.kind === 'investor_share') {
          if (player.money >= it.cost) {
            player.money -= it.cost;
            player.sharePct = Math.min(100, player.sharePct + it.shareGain);
            player.score += 300;
            retroAudio.buyMercenary();
            spawnParticles(it.x, it.y - 10, '#38bdf8', 20, 180);
            addPopup(it.x, it.y - 30, `+${it.shareGain}% حصة مجلس الإدارة! 📈`, '#7dd3fc');
            pickups.splice(i, 1);
            updateHud();
          } else if (!it.warned || time - it.warned > 1.8) {
            it.warned = time;
            retroAudio.wrongWeapon();
            addPopup(it.x, it.y - 35, `تحتاج $${it.cost} لشراء الحصة!`, '#facc15');
          }
        } else if (it.kind === 'cash') {
          player.money += it.amount;
          player.score += 50;
          retroAudio.collectItem();
          spawnParticles(it.x, it.y, '#4ade80', 10, 120);
          addPopup(it.x, it.y - 12, `+$${it.amount}`, '#4ade80');
          pickups.splice(i, 1);
          updateHud();
        } else if (it.kind === 'tea') {
          player.hp = Math.min(player.maxHp, player.hp + 2);
          player.score += 100;
          retroAudio.rescueOppressed();
          spawnParticles(it.x, it.y, '#f87171', 12, 120);
          addPopup(it.x, it.y - 15, 'شاي عراقي! +2 صحة ☕', '#fecaca');
          pickups.splice(i, 1);
          updateHud();
        }
      }
    }

    // Projectiles
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const b = projectiles[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.kind === 'money') b.vy += 190 * dt;
      b.life -= dt;
      if (b.life <= 0 || b.y > GROUND_Y + 20) { projectiles.splice(i, 1); continue; }

      if (b.fromPlayer) {
        let hit = false;
        for (let j = entities.length - 1; j >= 0; j--) {
          const e = entities[j];
          if (e.rescued) continue;
          if ((e.type === 'mercenary' || e.type === 'dean_mercenary') && e.converted) continue;
          if (b.x > e.x - 6 && b.x < e.x + e.w + 6 && b.y > e.y - 6 && b.y < e.y + e.h + 6) {
            handleProjectileHitEntity(b, e);
            hit = true;
            break;
          }
        }
        if (hit) projectiles.splice(i, 1);
      } else {
        if (b.x > player.x && b.x < player.x + player.w && b.y > player.y && b.y < player.y + player.h) {
          damagePlayer(1, 'موجة ترهيب!');
          projectiles.splice(i, 1);
        }
      }
    }

    // Entities AI
    for (let i = entities.length - 1; i >= 0; i--) {
      const e = entities[i];
      if (e.flash > 0) e.flash -= dt;
      if (e.speechTimer > 0) e.speechTimer -= dt;
      e.speechCooldown -= dt;
      if (e.speechCooldown <= 0 && !e.rescued) {
        e.speechTimer = 2.0;
        e.speechCooldown = 3.5 + Math.random() * 3.0;
      }

      if (e.type === 'oppressed' || e.type === 'dean_good' || e.type === 'dean_oppressed') {
        if (e.rescued) {
          e.facing = 1;
          if (!e.isBoss) {
            e.x += 120 * dt;
            e.lifeAfter = (e.lifeAfter || 0) + dt;
            if (e.lifeAfter > 2.2) entities.splice(i, 1);
          }
        } else {
          e.facing = player.x < e.x ? -1 : 1;
        }
      } else if (e.type === 'oppressor') {
        e.x += e.vx * dt;
        if (e.x < e.minX) { e.x = e.minX; e.vx = Math.abs(e.vx); }
        if (e.x > e.maxX) { e.x = e.maxX; e.vx = -Math.abs(e.vx); }
        e.facing = e.vx >= 0 ? 1 : -1;
        if (Math.abs(player.x - e.x) < 420) {
          e.shootTimer -= dt;
          if (e.shootTimer <= 0) {
            e.shootTimer = 2.3 + Math.random() * 0.8;
            const dir = player.x < e.x ? -1 : 1;
            e.facing = dir;
            projectiles.push({ kind: 'enemy_wave', fromPlayer: false, x: e.x + e.w / 2, y: e.y + 22, vx: dir * 240, vy: 0, life: 2.0 });
          }
        }
        checkEnemyTouchPlayer(e);
      } else if (e.type === 'mercenary') {
        if (e.converted) {
          let target = null, bestDist = 9999;
          for (const other of entities) {
            if (other === e || other.rescued || other.converted) continue;
            if (other.type === 'oppressor' || other.type === 'dean_loyalist' || other.type === 'boss') {
              const d = Math.abs(other.x - e.x);
              if (d < bestDist) { bestDist = d; target = other; }
            }
          }
          if (target) {
            const dir = target.x > e.x ? 1 : -1;
            e.facing = dir;
            e.x += dir * 165 * dt;
            if (Math.abs(target.x - e.x) < 40) {
              target.hp -= 2;
              target.flash = 0.25;
              retroAudio.slipperSlap();
              spawnParticles(target.x + target.w / 2, target.y + 25, '#facc15', 14, 170);
              addPopup(target.x + 15, target.y - 20, 'انقلب عليك! 💥', '#4ade80');
              if (target.hp <= 0) defeatEnemy(target);
              if (target.isBoss) e.x -= dir * 100;
              else { entities.splice(i, 1); continue; }
            }
          } else {
            const dir = player.x + 65 > e.x ? 1 : -1;
            e.facing = dir;
            if (Math.abs(player.x + 65 - e.x) > 25) e.x += dir * 110 * dt;
          }
        } else {
          e.x += e.vx * dt;
          if (e.x < e.minX) { e.x = e.minX; e.vx = Math.abs(e.vx); }
          if (e.x > e.maxX) { e.x = e.maxX; e.vx = -Math.abs(e.vx); }
          e.facing = e.vx >= 0 ? 1 : -1;
          checkEnemyTouchPlayer(e);
        }
      } else if (e.type === 'dean_mercenary') {
        if (!e.converted) {
          e.x += e.vx * dt;
          if (e.x < e.minX) { e.x = e.minX; e.vx = 85; }
          if (e.x > e.maxX) { e.x = e.maxX; e.vx = -85; }
          e.facing = player.x < e.x ? -1 : 1;
          if (Math.abs(player.x - e.x) < 460) {
            e.shootTimer -= dt;
            if (e.shootTimer <= 0) {
              e.shootTimer = 2.1;
              const dir = player.x < e.x ? -1 : 1;
              projectiles.push({ kind: 'enemy_wave', fromPlayer: false, x: e.x + e.w / 2, y: e.y + 38, vx: dir * 250, vy: 0, life: 2.0 });
            }
          }
          checkEnemyTouchPlayer(e);
        }
      } else if (e.type === 'dean_loyalist') {
        // Fierce Law College Loyalist Boss!
        e.x += e.vx * dt;
        if (e.x < e.minX) { e.x = e.minX; e.vx = 105; }
        if (e.x > e.maxX) { e.x = e.maxX; e.vx = -105; }
        e.facing = player.x < e.x ? -1 : 1;
        if (Math.abs(player.x - e.x) < 520) {
          e.shootTimer -= dt;
          if (e.shootTimer <= 0) {
            e.shootTimer = 1.8;
            const dir = player.x < e.x ? -1 : 1;
            retroAudio.bossRoar();
            [-18, 18].forEach(vy => {
              projectiles.push({ kind: 'enemy_wave', fromPlayer: false, x: e.x + e.w / 2, y: e.y + 38, vx: dir * 270, vy, life: 2.1 });
            });
          }
        }
        checkEnemyTouchPlayer(e);
      } else if (e.type === 'boss') {
        updateDictatorBoss(e, dt);
      }
    }

    // Stage Gate check (Stages 1–7)
    if (goalGate && player.x + player.w > goalGate.x && player.x < goalGate.x + goalGate.w) {
      if (!bossResolved) {
        if (!goalGate.warned || time - goalGate.warned > 2) {
          goalGate.warned = time;
          retroAudio.wrongWeapon();
          addPopup(goalGate.x, goalGate.y - 22, 'تعامل مع عميد الكلية أولاً! 🏛️', '#facc15');
        }
      } else {
        retroAudio.phdFanfare();
        showStageIntro(stageIdx + 1);
        return;
      }
    }

    // Particles & Popups
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 380 * dt; pt.life -= dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      const p = popups[i];
      p.y -= 36 * dt; p.life -= dt;
      if (p.life <= 0) popups.splice(i, 1);
    }
  }

  function checkEnemyTouchPlayer(e) {
    if (
      player.x + player.w - 8 > e.x &&
      player.x + 8 < e.x + e.w &&
      player.y + player.h - 8 > e.y &&
      player.y + 8 < e.y + e.h
    ) {
      damagePlayer(1, e.isBoss ? 'صدمة الزعيم!' : 'احذر من الظالمين!');
    }
  }

  function resolveCollegeBoss(e, msg, shareBonus = 6, cashBonus = 70) {
    bossResolved = true;
    player.sharePct = Math.min(100, player.sharePct + shareBonus);
    player.money += cashBonus;
    player.score += 500;
    if (stageIdx === 0 && !player.hasPhd) {
      player.hasPhd = true;
      player.phdScrolls = 3;
      setBanner('🎓 العميد الطيّب منحك شهادة الدكتوراه ودعمه! تقدّم إلى البوابة ◀', 3.8);
    } else {
      setBanner(`✅ ${msg} — تقدّم الآن إلى البوابة للمرحلة التالية!`, 3.4);
    }
    retroAudio.phdFanfare();
    updateHud();
  }

  function handleProjectileHitEntity(b, e) {
    const ex = e.x + e.w / 2;
    const ey = e.y + 24;

    // Regular Oppressed Employee
    if (e.type === 'oppressed') {
      if (b.kind === 'truth') {
        e.rescued = true;
        e.speech = 'شكراً يا زيد! أنقذتنا ♥';
        e.speechTimer = 2.4;
        player.rescuedCount++;
        player.sharePct = Math.min(100, player.sharePct + 2);
        player.money += 30;
        player.score += 180;
        retroAudio.rescueOppressed();
        spawnParticles(ex, ey, '#ff5ca8', 18, 160);
        addPopup(ex, e.y - 24, 'تم الإنقاذ بسلاح الحقيقة! 💘', '#f472b6');
        updateHud();
      } else {
        retroAudio.wrongWeapon();
        e.flash = 0.25;
        addPopup(ex, e.y - 24, 'هذا مغلوب على أمره! استخدم سلاح الحقيقة 💘', '#fbbf24');
      }
      return;
    }

    // Regular Oppressor
    if (e.type === 'oppressor') {
      if (b.kind === 'slipper') {
        const dmg = b.powered ? 2 : 1;
        e.hp -= dmg; e.flash = 0.2; shakeTimer = 0.1;
        retroAudio.slipperSlap();
        spawnParticles(ex, ey, '#38bdf8', 14, 170);
        addPopup(ex, e.y - 20, b.powered ? 'طراااخ! نعال ذهبي! 🩴💥' : 'طراااخ! 🩴', '#38bdf8');
        if (e.hp <= 0) defeatEnemy(e);
      } else {
        retroAudio.wrongWeapon();
        addPopup(ex, e.y - 22, 'ظالم! انطيه بنعال أبو الإصبع 🩴', '#fca5a5');
      }
      return;
    }

    // Regular Mercenary
    if (e.type === 'mercenary') {
      if (b.kind === 'money') {
        e.converted = true;
        e.speech = 'وياك يا دكتور زيد! 🔥';
        e.speechTimer = 2.6;
        player.boughtCount++;
        player.sharePct = Math.min(100, player.sharePct + 3);
        player.score += 220;
        retroAudio.buyMercenary();
        spawnParticles(ex, ey, '#4ade80', 22, 180);
        addPopup(ex, e.y - 26, 'تم شراؤه! انقلب على الظالم! 💵🤝', '#4ade80');
        updateHud();
      } else if (b.kind === 'slipper') {
        e.hp -= b.powered ? 2 : 1; e.flash = 0.2; shakeTimer = 0.1;
        retroAudio.slipperSlap();
        spawnParticles(ex, ey, '#facc15', 14, 160);
        addPopup(ex, e.y - 20, 'طراااخ! 🩴', '#38bdf8');
        if (e.hp <= 0) defeatEnemy(e);
      } else {
        retroAudio.wrongWeapon();
        addPopup(ex, e.y - 22, 'كلب فلوس! يا بالنعال 🩴 يا بالمال 💵', '#fde047');
      }
      return;
    }

    // COLLEGE DEAN BOSS 1: GOOD DEAN (كلية الإدارة والاقتصاد)
    if (e.type === 'dean_good') {
      if (b.kind === 'truth') {
        e.rescued = true;
        e.hp = 0;
        e.speech = 'بارك الله بيك يا دكتور زيد! الكلية كلها وياك ♥';
        e.speechTimer = 4.0;
        player.rescuedCount++;
        spawnParticles(ex, ey, '#4ade80', 28, 200);
        addPopup(ex, e.y - 30, 'العميد الطيّب انضم لصفّك! ♥📈', '#4ade80');
        resolveCollegeBoss(e, 'كسبت ثقة عميد الإدارة والاقتصاد!', 8, 80);
      } else {
        retroAudio.wrongWeapon();
        addPopup(ex, e.y - 28, 'لا تضربه! هذا عميد طيّب — وجّه له سلاح الحقيقة 💘', '#fde047');
      }
      return;
    }

    // COLLEGE DEAN BOSS 2: OPPRESSED DEAN (الصحية، الصيدلة، طب الأسنان)
    if (e.type === 'dean_oppressed') {
      if (b.kind === 'truth') {
        e.hp -= 1;
        e.flash = 0.2;
        retroAudio.rescueOppressed();
        spawnParticles(ex, ey, '#ff5ca8', 16, 170);
        if (e.hp <= 0) {
          e.rescued = true;
          e.speech = 'حرّرتني من الخوف! أنا معك ضد الديكتاتور ♥';
          e.speechTimer = 4.0;
          player.rescuedCount++;
          player.hp = Math.min(player.maxHp, player.hp + 2);
          addPopup(ex, e.y - 30, 'تم تحرير العميد المغلوب! 💘 +2 صحة', '#f472b6');
          resolveCollegeBoss(e, `تم إنقاذ ${STAGES[stageIdx].title}!`, 7, 70);
        } else {
          addPopup(ex, e.y - 24, `استمر بسلاح الحقيقة! (${e.maxHp - e.hp}/${e.maxHp}) 💘`, '#f472b6');
        }
      } else {
        retroAudio.wrongWeapon();
        addPopup(ex, e.y - 28, 'هذا العميد مغلوب على أمره! أنقذه بسلاح الحقيقة 💘', '#fbbf24');
      }
      return;
    }

    // COLLEGE DEAN BOSS 3: MERCENARY DEAN (التقنيات الهندسية، العلوم)
    if (e.type === 'dean_mercenary') {
      if (b.kind === 'money') {
        e.bribesTaken++;
        e.flash = 0.2;
        retroAudio.buyMercenary();
        spawnParticles(ex, ey, '#4ade80', 20, 190);
        if (e.bribesTaken >= e.bribesNeeded) {
          e.converted = true;
          e.hp = 0;
          e.speech = 'صفقة رابحة يا دكتور زيد! الكلية تحت أمرك! 💵🤝';
          e.speechTimer = 4.0;
          player.boughtCount++;
          addPopup(ex, e.y - 30, 'تم شراء العميد وقلبه لصالحك! 💵🤝', '#4ade80');
          resolveCollegeBoss(e, `انقلب عميد ${STAGES[stageIdx].title} لصالحك!`, 9, 40);
        } else {
          addPopup(ex, e.y - 24, `حزمة مال أخرى ويصير وياك! (${e.bribesTaken}/${e.bribesNeeded}) 💵`, '#4ade80');
        }
      } else if (b.kind === 'slipper') {
        e.hp -= b.powered ? 2 : 1;
        e.flash = 0.2; shakeTimer = 0.12;
        retroAudio.slipperSlap();
        spawnParticles(ex, ey, '#38bdf8', 16, 180);
        addPopup(ex, e.y - 24, 'طراااخ! 🩴💥', '#38bdf8');
        if (e.hp <= 0) {
          defeatEnemy(e);
          resolveCollegeBoss(e, `هزمت عميد ${STAGES[stageIdx].title}!`, 7, 90);
        }
      } else {
        retroAudio.wrongWeapon();
        addPopup(ex, e.y - 26, 'كلب فلوس! يا بالنعال 🩴 يا بحزم المال 💵', '#fde047');
      }
      return;
    }

    // COLLEGE DEAN BOSS 4: LOYALIST DEAN (كلية القانون — زعيم تابع للديكتاتور)
    if (e.type === 'dean_loyalist') {
      if (b.kind === 'slipper') {
        e.hp -= b.powered ? 2 : 1;
        e.flash = 0.18; shakeTimer = 0.14;
        retroAudio.slipperSlap();
        spawnParticles(ex, ey, '#facc15', 18, 200);
        addPopup(ex, e.y - 24, 'طراااخ للتابع! 🩴⚖️', '#facc15');
        if (e.hp <= 0) {
          defeatEnemy(e);
          resolveCollegeBoss(e, 'أسقطت عميد القانون التابع للديكتاتور!', 10, 110);
        }
      } else {
        retroAudio.wrongWeapon();
        addPopup(ex, e.y - 28, 'تابع للديكتاتور! ما يفيد وياه غير نعال أبو الإصبع 🩴', '#fca5a5');
      }
      return;
    }

    // STAGE 8 FINAL BOSS: THE DICTATOR
    if (e.type === 'boss') {
      if (b.kind === 'slipper') {
        e.hp -= b.powered ? 2 : 1;
        e.flash = 0.18; shakeTimer = 0.14;
        retroAudio.slipperSlap();
        spawnParticles(ex, ey, '#facc15', 18, 210);
        addPopup(ex, e.y - 24, b.powered ? 'طراااخ ذهبي! 🩴🔥' : 'طراااخ! 🩴', '#facc15');
        if (e.hp <= 0) defeatEnemy(e);
      } else if (b.kind === 'truth') {
        e.hp -= 1; e.flash = 0.15;
        retroAudio.shootTruth();
        spawnParticles(ex, ey, '#ff5ca8', 10, 140);
        addPopup(ex, e.y - 20, 'الحقيقة تفضحه! 💘', '#f472b6');
        if (e.hp <= 0) defeatEnemy(e);
      } else {
        retroAudio.wrongWeapon();
        addPopup(ex, e.y - 24, 'اشترِ مرتزقته بالمال مو هو! 💵', '#fde047');
      }
    }
  }

  function defeatEnemy(e) {
    const idx = entities.indexOf(e);
    if (idx !== -1) entities.splice(idx, 1);

    if (e.type === 'boss') {
      retroAudio.stopBgm();
      retroAudio.victory();
      spawnParticles(e.x + e.w / 2, e.y + 40, '#facc15', 45, 280);
      spawnParticles(e.x + e.w / 2, e.y + 40, '#4ade80', 35, 250);
      player.score += 2000;
      player.sharePct = Math.max(player.sharePct, 75);
      updateHud();
      state = 'victory';
      document.getElementById('victory-stats').innerHTML = `
        <div>الكليات المحرّرة: <strong>7 كليات + الرئاسة 🏛️</strong></div>
        <div>النقاط النهائية: <strong>${player.score}</strong></div>
        <div>حصة مجلس الإدارة: <strong>${Math.round(player.sharePct)}%</strong></div>
        <div>مغلوبون أُنقذوا: <strong>${player.rescuedCount}</strong></div>
        <div>ظالمون هُزموا: <strong>${player.defeatedCount + 1}</strong></div>
        <div>مرتزقة تم قلبهم: <strong>${player.boughtCount}</strong></div>
      `;
      showOverlay('victory');
      return;
    }

    player.defeatedCount++;
    const dropCash = e.type === 'oppressor' ? 40 : 25;
    player.money += dropCash;
    player.score += 150;
    spawnParticles(e.x + e.w / 2, e.y + 24, '#ef4444', 18, 180);
    addPopup(e.x + 15, e.y - 10, `+$${dropCash}`, '#4ade80');
    updateHud();
  }

  function updateDictatorBoss(b, dt) {
    b.x += b.vx * dt;
    if (b.x < b.minX) { b.x = b.minX; b.vx = 95; }
    if (b.x > b.maxX) { b.x = b.maxX; b.vx = -95; }
    b.facing = player.x < b.x ? -1 : 1;

    b.vy += 1100 * dt;
    b.y += b.vy * dt;
    if (b.y + b.h >= GROUND_Y) { b.y = GROUND_Y - b.h; b.vy = 0; }

    b.shootTimer -= dt;
    if (b.shootTimer <= 0) {
      b.shootTimer = 2.0;
      const dir = player.x < b.x ? -1 : 1;
      retroAudio.bossRoar();
      b.speech = ['عسكرة الجامعة!', 'اسمعوا كلامي!', 'ماكو اعتراض!'][Math.floor(Math.random() * 3)];
      b.speechTimer = 1.8;
      [-25, 0, 25].forEach(vy => {
        projectiles.push({ kind: 'enemy_wave', fromPlayer: false, x: b.x + b.w / 2 + dir * 24, y: b.y + 42, vx: dir * 280, vy, life: 2.2 });
      });
    }

    b.bossPhaseTimer -= dt;
    if (b.bossPhaseTimer <= 0 && b.y + b.h >= GROUND_Y - 2) {
      b.bossPhaseTimer = 4.2;
      b.vy = -440;
      b.vx = (player.x < b.x ? -1 : 1) * 145;
    }

    b.summonCooldown -= dt;
    if (b.summonCooldown <= 0 && entities.length < 5) {
      b.summonCooldown = 6.5;
      const spawnType = Math.random() < 0.65 ? 'mercenary' : 'oppressed';
      const sx = Math.max(120, Math.min(820, b.x - 120));
      entities.push(makeEntity(spawnType, sx, GROUND_Y - 54, { minX: 140, maxX: 860 }));
      addPopup(sx, GROUND_Y - 85, spawnType === 'mercenary' ? 'استدعى كلب فلوس! اشتره بالمال 💵' : 'موظف مغلوب! أنقذه 💘', '#fef08a');
    }

    checkEnemyTouchPlayer(b);
  }

  function draw() {
    ctx.save();
    if (shakeTimer > 0) {
      const mag = shakeTimer * 24;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    Sprites.drawBackground(ctx, stageIdx, camX, W, H, time);

    ctx.save();
    ctx.translate(-Math.round(camX), 0);

    const st = STAGES[stageIdx];
    ctx.fillStyle = '#2b303d';
    ctx.fillRect(0, GROUND_Y, st.length, 16);
    ctx.fillStyle = '#1b1f29';
    for (let gx = 0; gx < st.length; gx += 32) ctx.fillRect(gx, GROUND_Y, 2, 16);
    ctx.fillStyle = '#11141c';
    ctx.fillRect(0, GROUND_Y + 16, st.length, H - GROUND_Y - 16);
    for (let gx = 0; gx < st.length; gx += 48) {
      ctx.fillStyle = (gx / 48) % 2 === 0 ? '#a16207' : '#475569';
      ctx.fillRect(gx, GROUND_Y + 14, 48, 5);
    }

    for (const p of platforms) {
      ctx.fillStyle = '#282d3a';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = '#d4a64a';
      ctx.fillRect(p.x, p.y, p.w, 3);
      ctx.fillStyle = '#0f121a';
      ctx.fillRect(p.x, p.y + p.h - 4, p.w, 4);
    }

    if (goalGate) {
      ctx.fillStyle = bossResolved ? '#15803d' : '#1e3a8a';
      ctx.fillRect(goalGate.x, goalGate.y, goalGate.w, goalGate.h);
      ctx.strokeStyle = bossResolved ? '#4ade80' : '#facc15';
      ctx.lineWidth = 4;
      ctx.strokeRect(goalGate.x, goalGate.y, goalGate.w, goalGate.h);
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 12px Cairo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(goalGate.label, goalGate.x + goalGate.w / 2, goalGate.y - 10);
      ctx.font = '24px serif';
      ctx.fillText(bossResolved ? '🔓' : '🏛️', goalGate.x + goalGate.w / 2, goalGate.y + 64);
    }

    for (const it of pickups) Sprites.drawPickup(ctx, it, time);
    for (const e of entities) Sprites.drawEntity(ctx, e, time);
    Sprites.drawZaid(ctx, player, time);
    if (saif) Sprites.drawSaifQasim(ctx, saif, time);
    for (const b of projectiles) Sprites.drawProjectile(ctx, b, time);

    for (const pt of particles) {
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
    }

    for (const p of popups) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / (p.maxLife * 0.5));
      ctx.font = '900 15px Cairo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0f172a';
      ctx.fillText(p.text, p.x + 2, p.y + 2);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }

    ctx.restore();

    // Boss Status Bar (shown when near any College Dean Boss or Stage 8 Dictator!)
    if (stageBoss && !bossResolved && stageBoss.hp > 0 && state === 'playing' && Math.abs(player.x - stageBoss.x) < 620) {
      const bw = 460;
      const bx = (W - bw) / 2;
      const by = H - 36;
      const barColor =
        stageBoss.type === 'dean_good' ? '#22c55e' :
        stageBoss.type === 'dean_oppressed' ? '#38bdf8' :
        stageBoss.type === 'dean_mercenary' ? '#eab308' : '#dc2626';

      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.fillRect(bx - 8, by - 22, bw + 16, 42);
      ctx.strokeStyle = barColor;
      ctx.lineWidth = 2;
      ctx.strokeRect(bx - 8, by - 22, bw + 16, 42);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '900 13px Cairo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(stageBoss.bossTitle, W / 2, by - 6);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(bx, by, bw, 12);
      ctx.fillStyle = barColor;
      ctx.fillRect(bx, by, Math.max(0, bw * (stageBoss.hp / stageBoss.maxHp)), 12);
    }

    if (bannerTimer > 0 && bannerText) {
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.fillRect(60, 18, W - 120, 42);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.strokeRect(60, 18, W - 120, 42);
      ctx.fillStyle = '#fef08a';
      ctx.font = '900 15px Cairo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(bannerText, W / 2, 45);
      ctx.restore();
    }

    ctx.restore();
  }

  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
    lastTs = ts;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  // Inputs
  window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') player.jumpBuffer = 0.14;
    if (e.code === 'Digit1' || e.code === 'KeyJ') fireWeapon('truth');
    if (e.code === 'Digit2' || e.code === 'KeyK') fireWeapon('slipper');
    if (e.code === 'Digit3' || e.code === 'KeyL') fireWeapon('money');
    if ((e.code === 'KeyF' || e.code === 'Enter') && state === 'playing') fireWeapon(player.weapon);
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (state === 'playing') { state = 'paused'; showOverlay('pause'); }
      else if (state === 'paused') { state = 'playing'; showOverlay(null); }
    }
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });

  document.querySelectorAll('.weapon-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const w = btn.dataset.weapon;
      player.weapon = w;
      updateHud();
      if (state === 'playing') fireWeapon(w);
    });
  });

  function bindPad(id, prop, isJump = false) {
    const el = document.getElementById(id);
    const on = ev => { ev.preventDefault(); if (isJump) player.jumpBuffer = 0.14; else touchInput[prop] = true; };
    const off = ev => { ev.preventDefault(); if (!isJump) touchInput[prop] = false; };
    el.addEventListener('mousedown', on); el.addEventListener('mouseup', off); el.addEventListener('mouseleave', off);
    el.addEventListener('touchstart', on, { passive: false }); el.addEventListener('touchend', off, { passive: false });
  }
  bindPad('pad-left', 'left');
  bindPad('pad-right', 'right');
  bindPad('pad-jump', 'jump', true);

  document.getElementById('btn-start').addEventListener('click', () => { retroAudio.init(); startCampaignAtStage(0); });
  document.getElementById('btn-stage-go').addEventListener('click', () => {
    retroAudio.init(); showOverlay(null); state = 'playing'; retroAudio.startBgm(STAGES[stageIdx].bgm);
  });
  document.getElementById('btn-pause').addEventListener('click', () => {
    if (state === 'playing') { state = 'paused'; showOverlay('pause'); }
    else if (state === 'paused') { state = 'playing'; showOverlay(null); }
  });
  document.getElementById('btn-resume').addEventListener('click', () => { state = 'playing'; showOverlay(null); });
  document.getElementById('btn-restart-pause').addEventListener('click', () => {
    retroAudio.stopBgm();
    state = 'start';
    showOverlay('start');
  });
  document.getElementById('btn-restart-all').addEventListener('click', () => startCampaignAtStage(0));
  document.getElementById('btn-play-again').addEventListener('click', () => startCampaignAtStage(0));
  document.getElementById('btn-saif-revive').addEventListener('click', () => {
    retroAudio.init();
    triggerSaifRevive();
  });
  document.getElementById('btn-retry-stage').addEventListener('click', () => { player.hp = player.maxHp; showStageIntro(stageIdx); });
  document.getElementById('btn-mute').addEventListener('click', e => { e.currentTarget.textContent = retroAudio.toggleMute() ? '🔇' : '🔊'; });
  document.getElementById('btn-crt').addEventListener('click', () => { document.getElementById('screen-wrap').classList.toggle('crt-on'); });

  buildStage(0);
  requestAnimationFrame(loop);
})();
