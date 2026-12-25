// Tiny i18n layer: a string dictionary + localized number/unit formatters +
// localized body names. Static DOM text uses data-i18n / data-i18n-html
// attributes; dynamic strings go through t(key, vars).
import { C, AU, YEAR } from './physics/constants.js';

export const NAMES = {
  ru: {
    Sun: 'Солнце', Mercury: 'Меркурий', Venus: 'Венера', Earth: 'Земля', Moon: 'Луна',
    Mars: 'Марс', Phobos: 'Фобос', Deimos: 'Деймос', Jupiter: 'Юпитер', Io: 'Ио',
    Europa: 'Европа', Ganymede: 'Ганимед', Callisto: 'Каллисто', Saturn: 'Сатурн',
    Titan: 'Титан', Uranus: 'Уран', Neptune: 'Нептун', Triton: 'Тритон',
  },
  en: {},
};

const DICT = {
  en: {
    // --- start screen ---
    'start.sub': 'Relativistic first-person flight · real solar system',
    'start.short': `You start in <b>orbit around Earth</b>. Move the mouse to look, hold <b>W</b> to fly — everything else you'll pick up as you go (press <b>H</b> anytime for the full rundown).`,
    'start.details.summary': 'All the controls, spelled out',
    'start.intro': `You start in <b>orbit around Earth</b>. Space has no air and no
      "down". Your ship coasts on its own — fire the engine and it keeps going
      until you fire the other way. To slow down you turn around and thrust, or
      just press <b>X</b> to stop. Gravity is real: drift too close and slow to a
      planet and you'll fall toward it.`,
    'start.controls': `
      <div class="cline"><b>Move the mouse</b> — look around / aim the nose of the ship.</div>
      <div class="cline"><b>W</b> — fire engine forward (speed up). &nbsp; <b>S</b> — fire backward (slow down / reverse).</div>
      <div class="cline"><b>A · D</b> — slide left / right. &nbsp; <b>R · F</b> — slide up / down.</div>
      <div class="cline"><b>1…9</b> — set engine power, log scale (1≈1 g … 9≈1000 g in arcade; realistic clamps to the ship's thrust limit ≈3–15 g, <b>0</b> = engine off). &nbsp; <b>[ · ]</b> — trim power down / up. &nbsp; <b>Q · E</b> — tilt (roll).</div>
      <div class="cline"><b>X</b> — <b>STOP</b>: cancel all drifting and stop spinning (your "brake"). &nbsp; <b>K</b> — circularize your orbit around the nearest body.</div>
      <div class="cline"><b>N</b> — <b>autopilot</b>: fly the engine for you into a round orbit. &nbsp; <b>Shift+N</b> — transfer to your target's orbit radius. Touching the <b>flight</b> controls switches it off (opening a panel or pausing doesn't); press <b>N</b> again to cancel.</div>
      <div class="cline"><b>Tab</b> — pick somewhere to go (Sun / planet / moon). &nbsp; <b>G</b> — instantly jump next to it.</div>
      <div class="cline"><b>.</b> / <b>,</b> — speed up / slow down time (to watch planets move or cross huge distances). &nbsp; <b>P</b> — pause.</div>
      <div class="cline"><b>M</b> — switch unlimited ↔ realistic limited fuel. &nbsp; <b>⌫ Backspace</b> — start over at Earth.</div>
      <div class="cline"><b>I</b> — cockpit frame on/off (off by default; simplifies itself on a slow machine). &nbsp; <b>Z</b> — sound on/off (engine hum, cockpit clicks, impacts — off by default).</div>`,
    'start.controls.touch': `
      <div class="cline"><b>Drag</b> anywhere on the screen — look around / aim the nose. &nbsp; <b>Left stick</b> — move (forward/back/left/right).</div>
      <div class="cline"><b>▲ ▼</b> (bottom-right) — thrust up / down. &nbsp; <b>✖</b> — STOP: cancel drift and spin.</div>
      <div class="cline"><b>⇆ target</b> — pick somewhere to go. &nbsp; <b>⤓ jump</b> — instantly jump next to it. &nbsp; <b>« »</b> — slow down / speed up time.</div>
      <div class="cline"><b>☰</b> opens a panel with the features that only had a keyboard shortcut before — tap outside the panel (or ☰ again) to close it; if it doesn't all fit, it scrolls. What each button does:</div>
      <div class="cline"><b>AP ○</b> autopilot: circularize orbit &nbsp; <b>AP ⇗</b> autopilot: Hohmann transfer to your target &nbsp; <b>MAP</b> system map &nbsp; <b>TGT</b> target list</div>
      <div class="cline"><b>MSN</b> missions &nbsp; <b>CPT</b> cockpit frame &nbsp; <b>SND</b> sound &nbsp; <b>CUBE</b> cubemap aberration path &nbsp; <b>BLM</b> bloom glow &nbsp; <b>REL</b> relativistic optics</div>`,
    'start.tip': `<b>Never flown before? Try this:</b> press <b>Tab</b> until the
      target says the Moon, then press <b>G</b> to jump beside it. Or aim at Earth,
      hold <b>W</b>, and watch the clocks: near light speed your ship-clock ticks
      slower than the system clock — that's real physics.`,
    'start.launch': '▶ Launch (click to capture the mouse)',
    'start.short.touch': `You start in <b>orbit around Earth</b>. Drag on the screen to look around, push the <b>left stick</b> to fly — the buttons on the right and the <b>☰</b> menu do the rest (<b>?</b> brings this screen back).`,
    'start.tip.touch': `<b>Never flown before? Try this:</b> tap <b>⇆ target</b> until it says the Moon, then <b>⤓ jump</b> to land beside it. Or push the stick forward and watch the clocks: near light speed your ship-clock ticks slower than the system clock — that's real physics.`,
    'start.launch.touch': '▶ Launch',
    'ev.online.touch': 'Systems online · orbiting Earth. Tap Launch to start.',
    'hub.summary': 'Tools · other pages of the site',
    'hub.accel.t': 'Acceleration & braking', 'hub.accel.d': "Flip-and-burn vs flyby to Proxima and Barnard's Star",
    'hub.accuracy.t': 'How accurate is it?', 'hub.accuracy.d': '34 checks against closed-form relativity',
    'hub.comms.t': 'Ship communications', 'hub.comms.d': 'Signal delay and Doppler shift by distance and speed',
    'hub.drake.t': 'Drake equation', 'hub.drake.d': 'How many civilisations? Monte-Carlo with honest ranges',
    'hub.dust.t': 'Dust & shield', 'hub.dust.d': 'What interstellar dust does to a craft at 0.05–0.5 c',
    'hub.engines.t': 'Engines compared', 'hub.engines.d': 'Seven propulsion types on the same trip',
    'hub.laser-sail.t': 'Laser sail', 'hub.laser-sail.d': 'Light sail to Proxima: mass, laser power, sail area',
    'hub.mission.t': 'Mission builder', 'hub.mission.d': 'Pick a star, engine, payload and energy budget',
    'hub.neighbors.t': 'Galactic neighbours', 'hub.neighbors.d': '50 nearest stars: flight time by ship and Earth clocks',
    'hub.physics-verification.t': 'Physics verification', 'hub.physics-verification.d': 'The tests and tolerances behind every claim',
    'hub.porthole.t': 'Porthole view', 'hub.porthole.d': 'The starry sky at relativistic speed: aberration, Doppler',
    'hub.relativistic-flight.t': 'Relativistic flight', 'hub.relativistic-flight.d': 'Constant 1 g: gamma and clocks to the nearest stars',
    'hub.twins.t': 'Twin paradox', 'hub.twins.d': 'How much less the travelling twin ages',
    'hub.where-we-reach.t': 'Where we reach', 'hub.where-we-reach.d': 'How far in one lifetime at constant acceleration',
    'start.cta': 'The physics under the hood — orbits, gravity, special relativity — is the same physics taught in IB, AP and SAT courses. I\'m the physicist who built this and who teaches it: <a href="https://tutor.podlevskikh.com" target="_blank" rel="noopener" style="color:#7fb3ff;text-decoration:none;border-bottom:1px dotted rgba(127,179,255,.5)">tutor.podlevskikh.com</a> — <a href="physics-verification.html" style="color:#7fb3ff;text-decoration:none;border-bottom:1px dotted rgba(127,179,255,.5)">how we verify the physics</a> — <a href="where-we-reach.html" style="color:#7fb3ff;text-decoration:none;border-bottom:1px dotted rgba(127,179,255,.5)">how far could we fly in a lifetime?</a> — <a href="relativistic-flight.html" style="color:#7fb3ff;text-decoration:none;border-bottom:1px dotted rgba(127,179,255,.5)">relativistic flight</a>',

    // --- HUD labels ---
    'hud.speed': 'SPEED', 'hud.gamma': 'γ (time-stretch)', 'hud.dilation': 'TIME DILATION',
    'hud.accel': 'FELT G-FORCE', 'hud.mode': 'MODE', 'hud.throttle': 'ENGINE POWER',
    'hud.fuel': 'FUEL', 'hud.ref': 'NEAREST BODY', 'hud.alt': 'ALTITUDE', 'hud.atmo': 'AIR',
    'nav.target': 'TARGET', 'nav.distance': 'DISTANCE', 'nav.eta': 'TIME TO REACH',
    'nav.simtime': 'WORLD TIME', 'nav.shiptime': 'YOUR TIME', 'nav.warp': 'TIME SPEED', 'nav.fps': 'FPS',
    'nav.periapsis': 'PERIAPSIS', 'nav.apoapsis': 'APOAPSIS', 'nav.closespeed': 'CLOSING SPEED',
    'nav.closedist': 'CLOSEST APPROACH', 'nav.closeeta': 'TIME TO CLOSEST',
    'nav.impact': 'impact', 'nav.escape': 'escape', 'nav.receding': 'receding',
    'hud.landing': 'LANDING RADAR',
    'nav.landing': '↓ {vv} · touchdown in {t} · ~{imp}',
    'nav.landingCrash': '↓ {vv} · CRASH in {t} · ~{imp}',

    // --- dynamic ---
    'mode.arcade': 'ARCADE · unlimited fuel', 'mode.realistic': 'REALISTIC · limited fuel',
    'val.infinite': 'unlimited',
    'dyn.dilation': '1 s for you = {g} s for the world',
    'dyn.atmoIn': '{rho} kg/m³ (in the air)', 'dyn.vacuum': 'vacuum (no air)',
    'dyn.dvleft': '· speed budget {v}',
    'st.coasting': 'COASTING (engine off)', 'st.burning': 'ENGINE ON · {g} g',
    'st.atmo': 'FLYING THROUGH AIR', 'st.ref': 'near {name}',
    'st.landed': 'LANDED on {name} · press W / Space to take off',
    'st.crashed': 'CRASHED on {name} · press W / Space to take off',
    'st.warpHeld': 'time auto-slowed (close to a body / engine on)',
    'ev.online': 'Systems online · orbiting Earth. Click to start.',
    'ev.mode': 'Fuel: {m}', 'ev.target': 'Target: {name}', 'ev.jumped': 'Jumped to {name}',
    'ev.warp': 'Time speed {x}×', 'ev.drift': 'Stopped — matched {name}', 'ev.stopped': 'Stopped',
    'ev.reset': 'Reset to Earth', 'ev.orbits': 'Orbit lines {s}', 'ev.labels': 'Labels {s}',
    'ev.bloom': 'Glow {s}', 'ev.relfx': 'Relativistic optics {s}', 'ev.liftoff': 'Lift-off from {name}',
    'ev.cube': 'Cube aberration {s}',
    'ev.sound': 'Sound {s}',
    'ev.cubeAuto': 'Cube aberration off — low FPS. Press U to re-enable.',
    'ev.cockpit': 'Cockpit frame {s}',
    'ev.cockpitAuto': 'Cockpit frame off — low FPS. Press I to re-enable.',
    'ev.pause': 'Paused', 'ev.resume': 'Resumed', 'ev.circularize': 'Circularized around {name}',
    'ev.touchdown': '🛬 Touchdown on {name} · {spd} — press W / Space to take off',
    'ev.crash': '💥 CRASHED into {name} at {spd} — press W / Space to take off, ⌫ to reset',
    'ev.bloomAuto': 'Glow turned off (slow frame-rate) — press B to force on',
    'ev.enterAtmo': 'Entering {name}’s atmosphere', 'ev.leftAtmo': 'Left {name}’s atmosphere',
    'w.on': 'on', 'w.off': 'off',
    // --- autopilot (N / Shift+N) — keep this block contiguous in BOTH dicts ---
    'hud.autopilot': 'AUTOPILOT',
    'ap.phase.idle': 'standing by',
    'ap.phase.wait': 'waiting for burn point · {t}',
    'ap.phase.burn': 'BURNING · Δv {dv} to go',
    'ap.phase.trim': 'trimming ({n}/3)',
    'ap.phase.done': 'DONE · e {e}',
    'ap.phase.cancelled': 'cancelled by pilot',
    'ap.phase.refused': 'can’t do it: {why}',
    'ap.phase.failed': 'gave up: {why}',
    'ap.reason.landed': 'on the surface',
    'ap.reason.no-body': 'no body to orbit',
    'ap.reason.relativistic': 'relativistic speed (β > 1%)',
    'ap.reason.atmosphere': 'inside the atmosphere',
    'ap.reason.perturbed': 'two bodies pull too evenly (or the target lies beyond this body\'s dominance)',
    'ap.reason.unbound': 'orbit is not closed',
    'ap.reason.target-unreachable': 'target radius unreachable',
    'ap.reason.no-fuel': 'not enough Δv',
    'ap.reason.ref-changed': 'reference body changed',
    'ap.reason.no-convergence': 'cannot hit the tolerance',
    'ap.reason.timeout': 'took too long',
    'ap.goal.circular': 'circularize',
    'ap.goal.hohmann': 'transfer to {r}',
    'ev.apEngaged': 'Autopilot: {what} around {name}',
    'ev.apDone': 'Autopilot: orbit reached',
    'ev.apCancelled': 'Autopilot off — you have control',
    'ev.apRefused': 'Autopilot won’t take it: {why}',
    'ev.apFailed': 'Autopilot gave up: {why}',
    'ev.apLap': 'Autopilot: burn point missed — going round again',
    // --- system map (V) ---
    'map.title': 'SYSTEM MAP', 'map.target': 'Target: {name}',
    'map.legend': 'Yellow ring = target · triangle = ship · arrow = velocity',
    'map.hint': 'Scroll to zoom · V to close',
    // --- target list (T) ---
    'tlist.title': 'SELECT TARGET',
    'tlist.hint': 'Click a row or press 1-9 · Esc / T to close',
    // --- missions (J) ---
    'mission.panel.title': 'MISSIONS',
    'mission.hint': 'Press J to close',
    'mission.status.done': '✓ done',
    'mission.status.pending': 'pending',
    'mission.event.complete': '🎯 Mission complete: {name}',
    'mission.marsOrbit.title': 'Circularize at Mars',
    'mission.marsOrbit.desc': 'Achieve a near-circular orbit (e < 0.05) around Mars.',
    'mission.jupiterFlyby.title': 'Gravity assist at Jupiter',
    'mission.jupiterFlyby.desc': 'Fly a close hyperbolic pass by Jupiter that measurably changes your heliocentric speed.',
    'mission.moonLanding.title': 'Land on the Moon',
    'mission.moonLanding.desc': 'Touch down softly (no crash) on the Moon.',
    'mission.cta': 'That was real orbital mechanics, not a cutscene. If you want to actually understand the equations behind it, I teach IB / AP / SAT physics and maths: <a href="https://tutor.podlevskikh.com" target="_blank" rel="noopener" style="color:#7fb3ff;text-decoration:none;border-bottom:1px dotted rgba(127,179,255,.5)">tutor.podlevskikh.com</a>',
    // --- onboarding (first 30s) ---
    'onboard.hint1.desktop': 'Move the mouse to look around · hold <b>W</b> to fly',
    'onboard.hint1.touch': 'Drag anywhere to look around · push the stick to fly',
    'onboard.hint2.desktop': 'Press <b>G</b> to jump beside your target — an instant close-up',
    'onboard.hint2.touch': 'Tap <b>⤓ jump</b> for an instant close-up',
    'onboard.skip': 'skip',
    'help.html': `<b>CONTROLS</b> &nbsp;·&nbsp; <span>X</span> = STOP (brake) &nbsp;·&nbsp; <span>H</span> full help
      <div class="keys"><span>Mouse</span> look &nbsp; <span>W/S</span> forward/back &nbsp; <span>A D R F</span> slide &nbsp; <span>Q/E</span> roll &nbsp; <span>1–9/0</span> power (log, 1≈1g…9≈1000g arcade; realistic ≈3–15g) &nbsp; <span>[ ]</span> trim &nbsp; <span>Tab</span> target &nbsp; <span>G</span> jump &nbsp; <span>,/.</span> time &nbsp; <span>P</span> pause &nbsp; <span>K</span> circularize &nbsp; <span>N</span> autopilot (Shift+N transfer) &nbsp; <span>M</span> fuel &nbsp; <span>⌫</span> reset &nbsp; <span>O/L/B/C</span> orbits/labels/glow/relativity &nbsp; <span>U</span> cube aberration (~6-7× frame cost — may auto-disable on a slow machine) &nbsp; <span>I</span> cockpit frame (off by default — may auto-simplify on a slow machine) &nbsp; <span>Z</span> sound (off by default)</div>`,
    // units
    'u.m': ' m', 'u.km': ' km', 'u.AU': ' AU', 'u.ly': ' ly', 'u.ms': ' m/s', 'u.kms': ' km/s',
    'u.s': ' s', 'u.min': ' min', 'u.h': ' h', 'u.d': ' d', 'u.yr': ' yr',
  },

  ru: {
    'start.sub': 'Релятивистский полёт от первого лица · настоящая Солнечная система',
    'start.short': `Вы на орбите вокруг <b>Земли</b>. Двигайте мышью, чтобы осмотреться, держите <b>W</b>, чтобы лететь — остальное освоите по ходу (полная справка — в любой момент по <b>H</b>).`,
    'start.details.summary': 'Всё управление подробно',
    'start.intro': `Вы начинаете на <b>орбите вокруг Земли</b>. В космосе нет воздуха
      и нет «низа». Корабль летит сам по инерции — дали тягу, и он летит, пока вы
      не дадите тягу в другую сторону. Чтобы затормозить — развернитесь и дайте
      тягу, или просто нажмите <b>X</b> (стоп). Гравитация настоящая: подлетите
      слишком близко и медленно к планете — упадёте на неё.`,
    'start.controls': `
      <div class="cline"><b>Двигайте мышью</b> — осмотреться / навести нос корабля.</div>
      <div class="cline"><b>W</b> — двигатель вперёд (разгон). &nbsp; <b>S</b> — двигатель назад (торможение / задний ход).</div>
      <div class="cline"><b>A · D</b> — сместиться влево / вправо. &nbsp; <b>R · F</b> — вверх / вниз.</div>
      <div class="cline"><b>1…9</b> — мощность двигателя, логарифмическая шкала (1≈1 g … 9≈1000 g в аркаде; в реализме упирается в предел тяги корабля ≈3–15 g, <b>0</b> = выключен). &nbsp; <b>[ · ]</b> — подстройка мощности вниз / вверх. &nbsp; <b>Q · E</b> — крен (наклон вбок).</div>
      <div class="cline"><b>X</b> — <b>СТОП</b>: погасить весь дрейф и вращение (это ваш «тормоз»). &nbsp; <b>K</b> — выйти на круговую орбиту вокруг ближайшего тела.</div>
      <div class="cline"><b>N</b> — <b>автопилот</b>: сам отработает двигателем и выведет на круговую орбиту. &nbsp; <b>Shift+N</b> — перелёт на радиус орбиты вашей цели. Любое касание <b>рулей</b> его выключает (открыть панель или поставить паузу — нет); повторное <b>N</b> — отмена.</div>
      <div class="cline"><b>Tab</b> — выбрать, куда лететь (Солнце / планета / луна). &nbsp; <b>G</b> — мгновенно перенестись к ней.</div>
      <div class="cline"><b>.</b> / <b>,</b> — ускорить / замедлить время (смотреть, как движутся планеты, или покрывать огромные расстояния). &nbsp; <b>P</b> — пауза.</div>
      <div class="cline"><b>M</b> — переключить бесконечное ↔ реальное ограниченное топливо. &nbsp; <b>⌫ Backspace</b> — начать заново у Земли.</div>
      <div class="cline"><b>I</b> — рамка кокпита вкл/выкл (по умолчанию выключена; на слабой машине упрощается сама). &nbsp; <b>Z</b> — звук вкл/выкл (гул двигателя, щелчки приборов, удары — по умолчанию выключен).</div>`,
    'start.controls.touch': `
      <div class="cline"><b>Проведите пальцем</b> где угодно по экрану — осмотреться / навести нос. &nbsp; <b>Левый стик</b> — движение (вперёд/назад/влево/вправо).</div>
      <div class="cline"><b>▲ ▼</b> (справа внизу) — тяга вверх / вниз. &nbsp; <b>✖</b> — СТОП: погасить дрейф и вращение.</div>
      <div class="cline"><b>⇆ target</b> — выбрать, куда лететь. &nbsp; <b>⤓ jump</b> — мгновенно перенестись к цели. &nbsp; <b>« »</b> — замедлить / ускорить время.</div>
      <div class="cline"><b>☰</b> открывает панель с функциями, у которых раньше была только клавиша — тап мимо панели (или снова ☰) закрывает её; если всё не помещается, она прокручивается. Что означают кнопки:</div>
      <div class="cline"><b>AP ○</b> автопилот: круговая орбита &nbsp; <b>AP ⇗</b> автопилот: перелёт Хомана к цели &nbsp; <b>MAP</b> карта системы &nbsp; <b>TGT</b> список целей</div>
      <div class="cline"><b>MSN</b> миссии &nbsp; <b>CPT</b> рамка кокпита &nbsp; <b>SND</b> звук &nbsp; <b>CUBE</b> кубмап-аберрация &nbsp; <b>BLM</b> свечение (bloom) &nbsp; <b>REL</b> релятивистская оптика</div>`,
    'start.tip': `<b>Никогда не летали? Попробуйте так:</b> нажимайте <b>Tab</b>, пока
      цель не станет «Луна», затем <b>G</b> — перенесётесь к ней. Или наведитесь на
      Землю, держите <b>W</b> и следите за часами: у скорости света ваши часы идут
      медленнее «мировых» — это настоящая физика.`,
    'start.launch': '▶ Старт (клик — захватить мышь)',
    'start.short.touch': `Вы на орбите вокруг <b>Земли</b>. Проведите пальцем по экрану — осмотреться, толкните <b>левый стик</b> — лететь; остальное — кнопки справа и меню <b>☰</b> (кнопка <b>?</b> вернёт этот экран).`,
    'start.tip.touch': `<b>Никогда не летали? Попробуйте так:</b> нажимайте <b>⇆ target</b>, пока цель не станет «Луна», затем <b>⤓ jump</b> — перенесётесь к ней. Или толкните стик вперёд и следите за часами: у скорости света часы корабля идут медленнее системных — это настоящая физика.`,
    'start.launch.touch': '▶ Старт',
    'ev.online.touch': 'Системы в норме · орбита Земли. Нажмите «Старт».',
    'hub.summary': 'Инструменты · другие страницы сайта',
    'hub.accel.t': 'Разгон и торможение', 'hub.accel.d': 'Разворот с торможением или пролёт — до Проксимы и звезды Барнарда',
    'hub.accuracy.t': 'Насколько это точно?', 'hub.accuracy.d': '34 проверки по замкнутым формулам СТО',
    'hub.comms.t': 'Связь с кораблём', 'hub.comms.d': 'Задержка сигнала и доплеровский сдвиг от расстояния и скорости',
    'hub.drake.t': 'Уравнение Дрейка', 'hub.drake.d': 'Сколько цивилизаций? Монте-Карло с честными диапазонами',
    'hub.dust.t': 'Пыль и щит', 'hub.dust.d': 'Что межзвёздная пыль делает с кораблём на 0,05–0,5 c',
    'hub.engines.t': 'Сравнение двигателей', 'hub.engines.d': 'Семь типов тяги на одном маршруте',
    'hub.laser-sail.t': 'Лазерный парус', 'hub.laser-sail.d': 'Парус к Проксиме: масса, мощность лазера, площадь',
    'hub.mission.t': 'Конструктор миссии', 'hub.mission.d': 'Звезда, двигатель, нагрузка и бюджет энергии',
    'hub.neighbors.t': 'Соседи по галактике', 'hub.neighbors.d': '50 ближайших звёзд: время полёта по часам корабля и Земли',
    'hub.physics-verification.t': 'Проверка физики', 'hub.physics-verification.d': 'Тесты и допуски за каждым утверждением',
    'hub.porthole.t': 'Вид из иллюминатора', 'hub.porthole.d': 'Звёздное небо на релятивистской скорости: аберрация, доплер',
    'hub.relativistic-flight.t': 'Релятивистский полёт', 'hub.relativistic-flight.d': 'Постоянные 1 g: гамма-фактор и часы до ближайших звёзд',
    'hub.twins.t': 'Парадокс близнецов', 'hub.twins.d': 'Насколько меньше стареет летящий близнец',
    'hub.where-we-reach.t': 'Докуда долетим', 'hub.where-we-reach.d': 'Как далеко за одну жизнь при постоянном ускорении',
    'start.cta': 'Физика под капотом — орбиты, гравитация, специальная теория относительности — та же, что в курсах IB, AP и SAT. Я физик, который это построил и который её преподаёт: <a href="https://tutor.podlevskikh.com" target="_blank" rel="noopener" style="color:#7fb3ff;text-decoration:none;border-bottom:1px dotted rgba(127,179,255,.5)">tutor.podlevskikh.com</a> — <a href="physics-verification.html" style="color:#7fb3ff;text-decoration:none;border-bottom:1px dotted rgba(127,179,255,.5)">как мы проверяем физику</a> — <a href="where-we-reach.html" style="color:#7fb3ff;text-decoration:none;border-bottom:1px dotted rgba(127,179,255,.5)">куда долетим за жизнь?</a> — <a href="relativistic-flight.html" style="color:#7fb3ff;text-decoration:none;border-bottom:1px dotted rgba(127,179,255,.5)">релятивистский полёт</a>',

    'hud.speed': 'СКОРОСТЬ', 'hud.gamma': 'γ (растяжение времени)', 'hud.dilation': 'ЗАМЕДЛЕНИЕ ВРЕМЕНИ',
    'hud.accel': 'ПЕРЕГРУЗКА', 'hud.mode': 'РЕЖИМ', 'hud.throttle': 'МОЩНОСТЬ',
    'hud.fuel': 'ТОПЛИВО', 'hud.ref': 'БЛИЖАЙШЕЕ ТЕЛО', 'hud.alt': 'ВЫСОТА', 'hud.atmo': 'ВОЗДУХ',
    'nav.target': 'ЦЕЛЬ', 'nav.distance': 'РАССТОЯНИЕ', 'nav.eta': 'ВРЕМЯ В ПУТИ',
    'nav.simtime': 'ВРЕМЯ МИРА', 'nav.shiptime': 'ВАШЕ ВРЕМЯ', 'nav.warp': 'СКОРОСТЬ ВРЕМЕНИ', 'nav.fps': 'FPS',
    'nav.periapsis': 'ПЕРИГЕЙ', 'nav.apoapsis': 'АПОГЕЙ', 'nav.closespeed': 'СКОРОСТЬ СБЛИЖЕНИЯ',
    'nav.closedist': 'МИН. СБЛИЖЕНИЕ', 'nav.closeeta': 'ВРЕМЯ ДО СБЛИЖЕНИЯ',
    'nav.impact': 'падение', 'nav.escape': 'уход', 'nav.receding': 'удаляется',
    'hud.landing': 'ПОСАДКА',
    'nav.landing': '↓ {vv} · касание через {t} · ~{imp}',
    'nav.landingCrash': '↓ {vv} · УДАР через {t} · ~{imp}',

    'mode.arcade': 'АРКАДА · бесконечное топливо', 'mode.realistic': 'РЕАЛИЗМ · ограниченное топливо',
    'val.infinite': 'бесконечно',
    'dyn.dilation': '1 с у вас = {g} с в мире',
    'dyn.atmoIn': '{rho} кг/м³ (в воздухе)', 'dyn.vacuum': 'вакуум (воздуха нет)',
    'dyn.dvleft': '· запас скорости {v}',
    'st.coasting': 'ПОЛЁТ ПО ИНЕРЦИИ (двигатель выкл.)', 'st.burning': 'ДВИГАТЕЛЬ ВКЛ. · {g} g',
    'st.atmo': 'ПОЛЁТ В ВОЗДУХЕ', 'st.ref': 'рядом {name}',
    'st.landed': 'ПОСАДКА на {name} · нажмите W / Space для взлёта',
    'st.crashed': 'КРУШЕНИЕ на {name} · нажмите W / Space для взлёта',
    'st.warpHeld': 'время авто-замедлено (близко к телу / двигатель вкл.)',
    'ev.online': 'Системы в норме · орбита Земли. Кликните, чтобы начать.',
    'ev.mode': 'Топливо: {m}', 'ev.target': 'Цель: {name}', 'ev.jumped': 'Перенос к {name}',
    'ev.warp': 'Скорость времени {x}×', 'ev.drift': 'Стоп — уравнялись с {name}', 'ev.stopped': 'Стоп',
    'ev.reset': 'Сброс к Земле', 'ev.orbits': 'Линии орбит {s}', 'ev.labels': 'Подписи {s}',
    'ev.bloom': 'Свечение {s}', 'ev.relfx': 'Релятивистская оптика {s}', 'ev.liftoff': 'Взлёт с {name}',
    'ev.cube': 'Кубическая аберрация {s}',
    'ev.sound': 'Звук {s}',
    'ev.cubeAuto': 'Кубическая аберрация выключена — низкий FPS. Нажмите U, чтобы вернуть.',
    'ev.cockpit': 'Рамка кокпита {s}',
    'ev.cockpitAuto': 'Рамка кокпита выключена — низкий FPS. Нажмите I, чтобы вернуть.',
    'ev.pause': 'Пауза', 'ev.resume': 'Продолжено', 'ev.circularize': 'Орбита скруглена вокруг {name}',
    'ev.touchdown': '🛬 Посадка на {name} · {spd} — нажмите W / Space для взлёта',
    'ev.crash': '💥 КРУШЕНИЕ о {name} на {spd} — нажмите W / Space для взлёта, ⌫ для сброса',
    'ev.bloomAuto': 'Свечение выключено (низкий FPS) — нажмите B, чтобы вернуть',
    'ev.enterAtmo': 'Вход в атмосферу: {name}', 'ev.leftAtmo': 'Покинули атмосферу: {name}',
    'w.on': 'вкл.', 'w.off': 'выкл.',
    // --- автопилот (N / Shift+N) — блок держать смежным в ОБОИХ словарях ---
    'hud.autopilot': 'АВТОПИЛОТ',
    'ap.phase.idle': 'ожидание команды',
    'ap.phase.wait': 'ожидание точки жжения · {t}',
    'ap.phase.burn': 'ЖЖЕНИЕ · осталось Δv {dv}',
    'ap.phase.trim': 'коррекция ({n}/3)',
    'ap.phase.done': 'ГОТОВО · e {e}',
    'ap.phase.cancelled': 'отменён пилотом',
    'ap.phase.refused': 'не берусь: {why}',
    'ap.phase.failed': 'прервано: {why}',
    'ap.reason.landed': 'корабль на поверхности',
    'ap.reason.no-body': 'нет опорного тела',
    'ap.reason.relativistic': 'релятивистская скорость (β > 1%)',
    'ap.reason.atmosphere': 'внутри атмосферы',
    'ap.reason.perturbed': 'слишком сильное влияние второго тела (или цель вне зоны влияния этого тела)',
    'ap.reason.unbound': 'орбита незамкнута',
    'ap.reason.target-unreachable': 'целевой радиус недостижим',
    'ap.reason.no-fuel': 'не хватает Δv',
    'ap.reason.ref-changed': 'сменилось опорное тело',
    'ap.reason.no-convergence': 'не сходится в допуск',
    'ap.reason.timeout': 'слишком долго',
    'ap.goal.circular': 'круговая орбита',
    'ap.goal.hohmann': 'переход к {r}',
    'ev.apEngaged': 'Автопилот: {what} у {name}',
    'ev.apDone': 'Автопилот: орбита достигнута',
    'ev.apCancelled': 'Автопилот выключен — управление у вас',
    'ev.apRefused': 'Автопилот не берётся: {why}',
    'ev.apFailed': 'Автопилот прервал: {why}',
    'ev.apLap': 'Автопилот: точка жжения пропущена — идём на второй виток',
    // --- карта системы (V) ---
    'map.title': 'КАРТА СИСТЕМЫ', 'map.target': 'Цель: {name}',
    'map.legend': 'Жёлтое кольцо = цель · треугольник = корабль · стрелка = скорость',
    'map.hint': 'Колесо мыши — зум · V — закрыть',
    // --- список целей (T) ---
    'tlist.title': 'ВЫБОР ЦЕЛИ',
    'tlist.hint': 'Клик по строке или 1-9 · Esc / T — закрыть',
    // --- миссии (J) ---
    'mission.panel.title': 'МИССИИ',
    'mission.hint': 'J — закрыть',
    'mission.status.done': '✓ выполнено',
    'mission.status.pending': 'в процессе',
    'mission.event.complete': '🎯 Миссия выполнена: {name}',
    'mission.marsOrbit.title': 'Круговая орбита у Марса',
    'mission.marsOrbit.desc': 'Выйдите на почти круговую орбиту (e < 0.05) вокруг Марса.',
    'mission.jupiterFlyby.title': 'Гравитационный манёвр у Юпитера',
    'mission.jupiterFlyby.desc': 'Пролетите близко гиперболической траекторией мимо Юпитера так, чтобы заметно изменить гелиоцентрическую скорость.',
    'mission.moonLanding.title': 'Посадка на Луну',
    'mission.moonLanding.desc': 'Совершите мягкую посадку (без крушения) на Луну.',
    'mission.cta': 'Это была настоящая небесная механика, а не заставка. Если хочется по-настоящему разобраться в уравнениях за этим — я преподаю физику и математику IB / AP / SAT: <a href="https://tutor.podlevskikh.com" target="_blank" rel="noopener" style="color:#7fb3ff;text-decoration:none;border-bottom:1px dotted rgba(127,179,255,.5)">tutor.podlevskikh.com</a>',
    // --- онбординг (первые 30 сек) ---
    'onboard.hint1.desktop': 'Двигайте мышью — осмотреться · держите <b>W</b> — лететь',
    'onboard.hint1.touch': 'Проведите пальцем — осмотреться · толкните стик — лететь',
    'onboard.hint2.desktop': 'Нажмите <b>G</b> — телепорт к цели, мгновенное сближение',
    'onboard.hint2.touch': 'Нажмите <b>⤓ jump</b> — мгновенное сближение',
    'onboard.skip': 'пропустить',
    'help.html': `<b>УПРАВЛЕНИЕ</b> &nbsp;·&nbsp; <span>X</span> = СТОП (тормоз) &nbsp;·&nbsp; <span>H</span> вся справка
      <div class="keys"><span>Мышь</span> обзор &nbsp; <span>W/S</span> вперёд/назад &nbsp; <span>A D R F</span> сдвиг &nbsp; <span>Q/E</span> крен &nbsp; <span>1–9/0</span> мощность (лог., 1≈1g…9≈1000g аркада; реализм ≈3–15g) &nbsp; <span>[ ]</span> подстройка &nbsp; <span>Tab</span> цель &nbsp; <span>G</span> прыжок &nbsp; <span>,/.</span> время &nbsp; <span>P</span> пауза &nbsp; <span>K</span> круговая орбита &nbsp; <span>N</span> автопилот (Shift+N перелёт) &nbsp; <span>M</span> топливо &nbsp; <span>⌫</span> сброс &nbsp; <span>O/L/B/C</span> орбиты/подписи/свечение/релятивизм &nbsp; <span>U</span> кубическая аберрация (~6-7× цена кадра — может выключиться сама на слабой машине) &nbsp; <span>I</span> рамка кокпита (по умолчанию выкл. — может упроститься сама на слабой машине) &nbsp; <span>Z</span> звук (по умолчанию выключен)</div>`,
    'u.m': ' м', 'u.km': ' км', 'u.AU': ' а.е.', 'u.ly': ' св.лет', 'u.ms': ' м/с', 'u.kms': ' км/с',
    'u.s': ' с', 'u.min': ' мин', 'u.h': ' ч', 'u.d': ' дн', 'u.yr': ' лет',
  },
};

// Defensive against localStorage/navigator being entirely inaccessible (some
// private-mode browsers throw on ACCESS, not just on write; Node has neither
// global at all). An unhandled exception here is top-level-module-fatal — it
// takes down every importer (main.js dies on its first line) — so every touch
// of these two host globals is wrapped.
function safeGet(key) { try { return localStorage.getItem(key); } catch { return null; } }
function safeNavLang() { try { return (typeof navigator !== 'undefined' && navigator.language) || 'en'; } catch { return 'en'; } }
let lang = safeGet('iss_lang') || safeNavLang().slice(0, 2);
if (!DICT[lang]) lang = 'en';

export function getLang() { return lang; }
export function bodyName(n) { return (NAMES[lang] && NAMES[lang][n]) || n; }

export function t(key, vars) {
  let s = (DICT[lang] && DICT[lang][key]);
  if (s == null) s = DICT.en[key] != null ? DICT.en[key] : key;
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}

// Строже, чем isTouch в main.js (тот включает тач-UI). Node-тесты (нет matchMedia/window) — не сенсорные.
export function isTouchDevice() {
  try {
    // Текст стартового экрана меняем только если ОСНОВНОЙ указатель — палец. Ноутбук с тачскрином
    // (мышь/тачпад + hover) остаётся с клавиатурными подсказками (verify-находка 25.12).
    const mm = typeof matchMedia === 'function';
    if (mm && matchMedia('(pointer: coarse)').matches) return true;
    const touch = (typeof window !== 'undefined' && 'ontouchstart' in window) ||
      (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
    return touch && !(mm && matchMedia('(hover: hover)').matches);
  } catch { return false; }
}

export function applyStatic() {
  document.documentElement.lang = lang;
  const touch = isTouchDevice();
  // data-i18n-touch="<key>" — другая формулировка для сенсорного устройства (без мыши/W).
  const pick = (el, key) => (touch && el.dataset.i18nTouch) ? el.dataset.i18nTouch : key;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(pick(el, el.dataset.i18n)); });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(pick(el, el.dataset.i18nHtml)); });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); });
  document.querySelectorAll('[data-lang]').forEach((el) => el.classList.toggle('active', el.dataset.lang === lang));
}

export function setLang(l) {
  if (!DICT[l]) return;
  lang = l;
  try { localStorage.setItem('iss_lang', l); } catch { /* storage disabled */ }
  applyStatic();
}

// ---- localized formatters (shared by HUD + overlay) ----
export function fmtDist(m) {
  const a = Math.abs(m);
  if (a < 1e3) return m.toFixed(0) + t('u.m');
  if (a < 0.01 * AU) return (m / 1e3).toFixed(0) + t('u.km');
  if (a < 1000 * AU) return (m / AU).toFixed(3) + t('u.AU');
  return (m / (C * YEAR)).toExponential(2) + t('u.ly');
}
export function fmtSpeed(v) {
  const a = Math.abs(v);
  if (a < 1e3) return v.toFixed(1) + t('u.ms');
  if (a < 1e6) return (v / 1e3).toFixed(1) + t('u.kms');
  return (v / C * 100).toFixed(4) + ' %c';
}
export function fmtTime(s) {
  const a = Math.abs(s);
  if (a < 120) return s.toFixed(1) + t('u.s');
  if (a < 7200) return (s / 60).toFixed(1) + t('u.min');
  if (a < 2 * 86400) return (s / 3600).toFixed(2) + t('u.h');
  if (a < 2 * YEAR) return (s / 86400).toFixed(2) + t('u.d');
  return (s / YEAR).toFixed(3) + t('u.yr');
}
