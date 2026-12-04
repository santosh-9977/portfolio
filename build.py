import os

ROOT = os.path.dirname(os.path.abspath(__file__))
V = lambda n: f"assets/video/clip-{n:02d}.mp4"
P = lambda n: f"assets/poster/clip-{n:02d}.jpg"
I = lambda name: f"assets/img/{name}"

PAGES = [
    ("index.html", "Home"),
    ("reel.html", "Reel"),
    ("films.html", "Filmography"),
    ("camera.html", "Cinematography"),
    ("lookbook.html", "Lookbook"),
    ("leadership.html", "Leadership"),
    ("tech.html", "Tech"),
    ("contact.html", "Contact"),
]

def menu_items():
    out = []
    for i, (href, label) in enumerate(PAGES):
        out.append(f'<li><a href="{href}"><span class="n">0{i+1}</span><span class="t">{label}</span></a></li>')
    return "\n".join(out)

def head(title, extra_scripts=""):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>{title} · Vintunnnaa</title>
<meta name="description" content="Vintunnnaa, Kotha Sai Santosh: director, actor, cinematographer, community leader and software developer. Every Frame tells a story." />
<meta name="theme-color" content="#FFF21A" />
<link rel="stylesheet" href="fonts.css" />
<link rel="stylesheet" href="style.css" />
<link rel="stylesheet" href="pages.css" />
<link rel="preload" href="assets/fonts/bebas-neue-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin />
</head>
<body>
<svg id="shutter" class="shutter" aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio="none">
  <defs><mask id="apMask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="900">
    <rect id="apWhite" x="0" y="0" width="1440" height="900" fill="#fff"/>
    <polygon id="apHole" points="720,450 720,450 720,450 720,450 720,450 720,450" fill="#000"/>
  </mask></defs>
  <rect id="apBlack" x="0" y="0" width="1440" height="900" fill="#171717" mask="url(#apMask)"/>
</svg>
<div class="flash" id="flash" aria-hidden="true"></div>
<div class="grain" aria-hidden="true"></div>
<a class="corner-logo" href="index.html">VINTUNNNAA<span>.</span></a>
<button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu"><span class="dot"><i></i><i></i></span><span class="lbl">Menu</span></button>
<nav class="menu" id="menu" aria-label="Pages">
  <ol>
{menu_items()}
  </ol>
  <p class="menu-foot">Every Frame tells a story. · Hyderabad</p>
</nav>
{extra_scripts}
"""

def tail(page_scripts=""):
    return f"""
<div class="lightbox" id="lightbox" hidden style="position:fixed;inset:0;background:rgba(255,242,26,.94);z-index:950;display:grid;place-items:center;padding:40px">
  <img id="lbImg" alt="" style="max-width:min(900px,92vw);max-height:86vh;border-radius:20px;box-shadow:0 30px 80px rgba(23,23,23,.35)" />
</div>
<footer class="foot3">
  <p class="foot3-kicker">Follow the frames</p>
  <a class="foot3-handle mag" href="https://www.instagram.com/vintunnnaa_santosh" target="_blank" rel="noopener" data-cursor="OPEN"><span class="at">@</span>vintunnnaa_santosh<span class="arr">↗</span></a>
  <div class="foot3-bottom">
    <span>© <span id="year"></span> Vintunnnaa · Kotha Sai Santosh</span>
    <span>Hyderabad</span>
  </div>
</footer>
<script src="assets/js/gsap.min.js"></script>
<script src="assets/js/ScrollTrigger.min.js"></script>
<script src="assets/js/lenis.min.js"></script>
{page_scripts}
<script src="app.js"></script>
</body>
</html>
"""

MARQUEE = """<div class="marquee" aria-hidden="true"><div class="marquee-track">
""" + "".join(f'<span>{w}</span><i>✦</i>' for w in ["Direction","Acting","Cinematography","Drone","Modelling","Community","MERN","Power BI"]) * 2 + """
</div></div>"""

# ---------------- HOME ----------------
HOME = head("Home") + f"""
<div id="intro" aria-hidden="true">
  <div class="leader">
    <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" class="ring-bg" /><circle cx="100" cy="100" r="90" class="ring-fg" id="ringFg" /></svg>
    <div class="leader-num" id="leaderNum">3</div>
    <div class="leader-label"><span class="rec"></span>REC · VINTUNNNAA</div>
  </div>
  <div class="intro-tag" id="introTag">Every Frame <b>tells a story.</b></div>
</div>

<main>
<section class="hero" id="hero">
  <video src="{V(7)}" poster="{P(7)}" autoplay muted loop playsinline></video>
  <div class="hero-body">
    <div class="hero-kicker rv"><span class="eyebrow">Kotha Sai Santosh · Hyderabad</span><i></i></div>
    <h1 class="wordmask rv" data-bg="{P(10)}" aria-label="Vintunnnaa">VINTUNNNAA</h1>
    <p class="hero-tag rv">Every Frame <b>tells a story.</b></p>
    <p class="hero-sub rv">Director · Actor · Cinematographer · Community leader · Software engineer</p>
    <div class="hero-cta rv">
      <a class="pill pill-black mag" href="reel.html">Enter the reel →</a>
      <a class="pill pill-line" href="contact.html" style="color:#FFF21A;box-shadow:inset 0 0 0 2px #FFF21A">Work with me</a>
    </div>
  </div>
  <div class="hero-scroll"><span></span>SCROLL</div>
</section>

<section class="statement" aria-label="Statement">
  <div class="stm-stick">
    <div class="stm-inner">
      <p class="eyebrow stm-eyebrow">Why I make things</p>
      <p class="stm-line">I don't just point a camera.</p>
      <p class="stm-line">I hold a frame until it <em>speaks.</em></p>
      <p class="stm-line stm-big">Every frame <em>tells a story.</em></p>
    </div>
  </div>
</section>

{MARQUEE}

<section class="now">
  <div class="now-card rv-s">
    <div class="k">01</div>
    <div>
      <p class="chip purple" style="background:#171717;color:#FFF21A;margin-bottom:14px">NOW</p>
      <h3>Founder, Taara Community</h3>
    </div>
    <div class="tag"><p>Filmmaking community and OTT platform in Hyderabad. Since June 2026.</p></div>
  </div>
</section>

<section class="chapters sec-y">
  <div class="wrap">
    <div class="chapters-head rv-s">
      <div><p class="eyebrow">Chapters</p><h2 class="display" style="font-size:clamp(60px,9vw,150px);margin-top:12px">Seven <em>scenes.</em></h2></div>
      <p class="muted">Each page is its own story. Pick a scene to enter it.</p>
    </div>
    <div class="chapter-grid">
      <a class="chapter" href="reel.html" data-flip data-cursor="VIEW"><div class="media hover-play" data-cursor="PLAY"><video src="{V(16)}" poster="{P(16)}" muted loop playsinline data-auto></video></div><div class="shade"></div><div class="meta"><div><div class="num">02 · REEL</div><h3>The Reel</h3></div><span class="arrow">↗</span></div></a>
      <a class="chapter" href="films.html" data-flip data-cursor="VIEW"><div class="media hover-play" data-cursor="PLAY"><video src="{V(5)}" poster="{P(5)}" muted loop playsinline data-auto></video></div><div class="shade"></div><div class="meta"><div><div class="num">03 · FILMS</div><h3>Filmography</h3></div><span class="arrow">↗</span></div></a>
      <a class="chapter" href="camera.html" data-flip data-cursor="VIEW"><div class="media hover-play" data-cursor="PLAY"><video src="{V(13)}" poster="{P(13)}" muted loop playsinline data-auto></video></div><div class="shade"></div><div class="meta"><div><div class="num">04 · CAMERA</div><h3>Cinematography</h3></div><span class="arrow">↗</span></div></a>
      <a class="chapter" href="lookbook.html" data-flip data-cursor="VIEW"><div class="media"><img src="{I('22.08.34.jpg')}" alt="" /></div><div class="shade"></div><div class="meta"><div><div class="num">05 · LOOKBOOK</div><h3>Modelling</h3></div><span class="arrow">↗</span></div></a>
      <a class="chapter" href="leadership.html" data-flip data-cursor="VIEW"><div class="media"><img src="{I('22.08.46__1_.jpg')}" alt="" /></div><div class="shade"></div><div class="meta"><div><div class="num">06 · LEADERSHIP</div><h3>Community</h3></div><span class="arrow">↗</span></div></a>
      <a class="chapter" href="tech.html" data-flip data-cursor="VIEW"><div class="media"><img src="{I('22.08.37__1_.jpg')}" alt="" /></div><div class="shade"></div><div class="meta"><div><div class="num">07 · TECH</div><h3>Code</h3></div><span class="arrow">↗</span></div></a>
    </div>
  </div>
</section>
<div class="marquee marquee-2" aria-hidden="true"><div class="marquee-track rev">
<span class="ol">Every frame</span><i>✦</i><span class="ol">Tells a story</span><i>✦</i><span class="ol">Hyderabad</span><i>✦</i><span class="ol">Cinematographer</span><i>✦</i><span class="ol">Director</span><i>✦</i><span class="ol">Actor</span><i>✦</i><span class="ol">Every frame</span><i>✦</i><span class="ol">Tells a story</span><i>✦</i><span class="ol">Hyderabad</span><i>✦</i><span class="ol">Cinematographer</span><i>✦</i><span class="ol">Director</span><i>✦</i><span class="ol">Actor</span><i>✦</i>
</div></div>
</main>
""" + tail("")

# ---------------- REEL ----------------
REEL_SCENES = [
    (1, False, "Campus", "Day", "The first <em>frame</em>", "Walking the campus at day, where the story starts."),
    (11, True, "Aerial", "Bus lane", "Above the <em>lane</em>", "Drone above the bus lane. Shot from the sky to show the scale."),
    (9, False, "Café", "Row", "Street <em>life</em>", "Caught mid-laugh on the café row, the real moments before the cut."),
    (13, True, "Clouds", "Cover", "Under the <em>cloud</em>", "The sky opens up. Aerial frames as a scene transition."),
    (5, False, "Open", "Field", "Open <em>field</em>", "A slow walk across the field, framed for the open."),
    (15, True, "Drone", "Flags", "Flags and <em>drone</em>", "Aerial rise over the flag avenue, following the subject."),
    (4, False, "Golden", "Hour", "Golden <em>hour</em>", "A portrait frame, the light warm and low."),
    (16, True, "Gate", "Long take", "The <em>long take</em>", "One unbroken take through the gate, held for the last scene."),
]

def reel_scene(i, s):
    n, flip, tag, sub, title, cap = s
    cls = "scene" + (" flip" if flip else "") + (" k" if i % 3 == 1 else "") + (" p" if i % 3 == 2 else "")
    portrait = n in (4, 9, 10, 3, 8)
    if portrait: cls += " portrait"
    return f"""
<section class="{cls}">
  <div class="counter">{i+1:02d} / 08 · {tag} · {sub}</div>
  <div class="frame" data-cursor="PLAY"><video src="{V(n)}" poster="{P(n)}" muted loop playsinline data-auto></video></div>
  <div class="copy rv-s">
    <h2 class="big">{title}</h2>
    <p class="cap">{cap}</p>
  </div>
</section>"""

mosaic_nums = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]
mosaic_tiles = "".join(f'<div class="media"><video src="{V(n)}" poster="{P(n)}" muted loop playsinline data-auto></video></div>' for n in mosaic_nums)

REEL = head("Reel") + f"""
<main>
<section class="mosaic" id="mosaic">
  <div class="mosaic-grid">{mosaic_tiles}</div>
  <div class="mosaic-title"><h1>Moving <span>frames</span>,<br/>one cut at a time.</h1></div>
</section>
<section class="sec-y" style="padding-top:60px">
  <div class="wrap rv-s" style="padding-bottom:30px"><p class="eyebrow">01 · The reel</p><p class="muted" style="margin-top:14px">Scroll slowly. Each frame is a scene, and each scene cuts to the next.</p></div>
</section>
{''.join(reel_scene(i, s) for i, s in enumerate(REEL_SCENES))}
<section class="sec-k" style="padding:140px 6vw;text-align:center">
  <h2 class="display" style="font-size:clamp(70px,13vw,220px)" data-scramble="NEXT: FILMS">NEXT: FILMS</h2>
  <div style="margin-top:36px"><a class="pill" href="films.html" style="background:#A66BFF;color:#171717">See the filmography →</a></div>
</section>
</main>
""" + tail("")

# ---------------- FILMS ----------------
FILMS = [
    ("direction", 5, "Director", "Short Film No. 01", "Written, directed and edited by Vintunnnaa. A first story, shot on campus."),
    ("direction", 6, "Director", "Short Film No. 02", "Camera, direction and cuts by Vintunnnaa. The second story, with a tighter frame."),
    ("acting", 1, "Actor", "Short Film No. 01", "Lead performance on campus locations, where the scene lives in the light."),
    ("acting", 2, "Actor", "Short Film No. 02", "A close-up driven performance, built around the eyes."),
    ("acting", 7, "Actor", "Short Film No. 03", "An open-air ensemble piece, with the field as the set."),
]

def slam(i, f):
    group, n, role, title, desc = f
    hidden = "" if group == "direction" else " hidden"
    return f"""
<article class="slam rv-3d" data-group="{group}"{hidden} style="--i:{i}">
  <div class="media hover-play" data-cursor="PLAY"><video src="{V(n)}" poster="{P(n)}" muted loop playsinline data-auto></video></div>
  <div class="info">
    <span class="idx">{i+1:02d}</span>
    <div><span class="role">{role.upper()}</span></div>
    <div>
      <h2>{title}</h2>
      <p style="margin-top:18px">{desc}</p>
    </div>
  </div>
</article>"""

FILMS_PAGE = head("Filmography") + f"""
<main>
<section class="films-head sec-y">
  <h1 data-split>Direct<span>.</span><br/>Act<span>.</span></h1>
  <p class="muted rv">Two short films directed. Three acted. Here is the filmography, one slam at a time.</p>
</section>
<section class="sec-y">
  <div class="tabs rv" role="tablist">
    <button class="tab active" data-tab="direction" role="tab" aria-selected="true">Direction<small>2</small></button>
    <button class="tab" data-tab="acting" role="tab" aria-selected="false">Acting<small>3</small></button>
  </div>
  <div class="slam-list">
    {''.join(slam(i, f) for i, f in enumerate(FILMS))}
  </div>
</section>
<section class="sec-p" style="padding:110px 6vw;text-align:center">
  <h2 class="display" style="font-size:clamp(70px,12vw,200px)" data-scramble="NEXT: CAMERA">NEXT: CAMERA</h2>
  <div style="margin-top:34px"><a class="pill pill-black" href="camera.html">Into the camera →</a></div>
</section>
</main>
""" + tail("")

# ---------------- CAMERA ----------------
CAMERA = head("Cinematography") + f"""
<main>
<section class="cam-hero">
  <video src="{V(12)}" poster="{P(12)}" autoplay muted loop playsinline></video>
  <div class="txt"><p class="eyebrow rv" style="color:#A66BFF">04 · Cinematography</p>
    <h1 data-split>Shot from<br/>the <span>sky.</span></h1></div>
</section>
<section class="chapter-full">
  <video src="{V(15)}" poster="{P(15)}" muted loop playsinline data-auto class="parallax"></video>
  <div class="shadeL"></div>
  <div class="label rv-s"><p class="eyebrow" style="color:#A66BFF">Chapter 01 · Aerial</p><h2>The <span>flyover.</span></h2><p>A drone rising over the flags, following the subject across the avenue.</p></div>
</section>
<section class="chapter-full right">
  <img src="{I('22.08.37.jpg')}" alt="Gimbal on campus" class="parallax" style="object-position:center 30%" />
  <div class="shadeL"></div>
  <div class="label rv-s"><p class="eyebrow" style="color:#A66BFF">Chapter 02 · Handheld</p><h2>The <span>gimbal.</span></h2><p>Handheld on a stabiliser, moving with the scene instead of around it.</p></div>
</section>
<section class="chapter-full">
  <video src="{V(11)}" poster="{P(11)}" muted loop playsinline data-auto class="parallax"></video>
  <div class="shadeL"></div>
  <div class="label rv-s"><p class="eyebrow" style="color:#A66BFF">Chapter 03 · Lane</p><h2>Bus <span>lane.</span></h2><p>The aerial frame above the lane, a single shot held for the full length.</p></div>
</section>
<section class="chapter-full right">
  <video src="{V(16)}" poster="{P(16)}" muted loop playsinline data-auto class="parallax"></video>
  <div class="shadeL"></div>
  <div class="label rv-s"><p class="eyebrow" style="color:#A66BFF">Chapter 04 · Long take</p><h2>Through <span>the gate.</span></h2><p>An unbroken take through the gate, the camera holding while the frame moves.</p></div>
</section>
<section class="sec-k" style="padding:130px 6vw;text-align:center">
  <h2 class="display" style="font-size:clamp(70px,12vw,200px)" data-scramble="NEXT: LOOKBOOK">NEXT: LOOKBOOK</h2>
  <div style="margin-top:34px"><a class="pill" href="lookbook.html" style="background:#A66BFF;color:#171717">Open the lookbook →</a></div>
</section>
</main>
""" + tail("")

# ---------------- LOOKBOOK ----------------
LOOK = head("Lookbook", '<script src="assets/js/three.min.js"></script>\n<script src="assets/photos.js"></script>') + f"""
<main>
<section class="lb-head sec-y">
  <h1 data-split>Model<span>.</span><br/>Frame<span>.</span></h1>
</section>
<section class="ring-stage">
  <div id="reel3d" class="reel3d" aria-label="3D photo ring. Drag to spin, click a photo to view it."></div>
</section>
<section class="sec-k" style="padding:130px 6vw;text-align:center">
  <h2 class="display" style="font-size:clamp(70px,12vw,200px)" data-scramble="NEXT: LEADERSHIP">NEXT: LEADERSHIP</h2>
  <div style="margin-top:34px"><a class="pill" href="leadership.html" style="background:#FFF21A;color:#171717">Community and leadership →</a></div>
</section>
</main>
""" + tail('<script src="app.js"></script>') .replace('<script src="app.js"></script>\n</body>', '</body>').replace('<script src="app.js"></script>', '<script src="app.js"></script>')

# ---------------- LEADERSHIP ----------------
LEAD = head("Leadership") + f"""
<main>
<section class="lead-head sec-y">
  <h1 data-split>Lead<span>.</span><br/>The room.</h1>
</section>
<section class="lead-grid sec-y">
  <div class="lead-photo rv-s">
    <div class="media"><img src="{I('22.08.46__1_.jpg')}" alt="Stage portrait" /></div>
    <div class="lead-stats">
      <div><strong data-count="30">0</strong><span>+ events coordinated</span></div>
      <div><strong data-count="30">0</strong><span>K+ attendees</span></div>
      <div><strong data-count="100">0</strong><span>+ students led</span></div>
    </div>
  </div>
  <ol class="tl">
    <li class="taara rv-3d"><span class="flag">FEATURED</span><time>Jun 2026 · Now</time><h3>Founder, Taara Community</h3><p>A filmmaking community and OTT platform in Hyderabad. The next chapter, built around stories from the people in it.</p></li>
    <li class="rv-3d"><time>Sep 2024 · Now</time><h3>Founder & Lead Coordinator, MRU Film Club</h3><p>Built a student community, its processes and its website. Ran guest sessions and workshops.</p></li>
    <li class="rv-3d"><time>Aug 2023 · Now</time><h3>IT Department Student Coordinator</h3><p>Hackathons and technical workshops, from registration to speaker outreach and on-day execution.</p></li>
    <li class="rv-3d"><time>Jan 2023 · Now</time><h3>Technical Events Organizer</h3><p>Entrepreneurship sessions, AR/VR demos and innovation workshops.</p></li>
    <li class="rv-3d"><time>Sep 2021 – Mar 2022</time><h3>Direction Lead, Netflix</h3><p>Direction lead role for the Netflix program.</p></li>
  </ol>
</section>
<section class="sec-k" style="padding:130px 6vw;text-align:center">
  <h2 class="display" style="font-size:clamp(70px,12vw,200px)" data-scramble="NEXT: TECH">NEXT: TECH</h2>
  <div style="margin-top:34px"><a class="pill" href="tech.html" style="background:#A66BFF;color:#171717">Tech and code →</a></div>
</section>
</main>
""" + tail("")

# ---------------- TECH ----------------
TECH = head("Tech") + f"""
<main>
<section class="tech-head sec-y">
  <h1 data-split>Code<span>.</span><br/>Behind the frame.</h1>
</section>
<section class="sec-y">
  <div class="proj-grid">
    <article class="proj rv-3d"><span class="badge">Full-stack</span><div><h3 data-scramble="Film Information Platform">Film Information Platform</h3><p style="margin-top:14px">User authentication, search and REST APIs across the backend.</p></div><div class="tags"><i>React</i><i>Node.js</i><i>MongoDB</i></div></article>
    <article class="proj rv-3d"><span class="badge">Analytics</span><div><h3 data-scramble="Netflix Ratings & UX">Netflix Ratings & UX</h3><p style="margin-top:14px">An interactive dashboard analysing overall ratings and user experience.</p></div><div class="tags"><i>Power BI</i></div></article>
    <article class="proj rv-3d"><span class="badge">Analytics</span><div><h3 data-scramble="Hospitality Analysis">Hospitality Analysis</h3><p style="margin-top:14px">Compares user experiences across different hotels.</p></div><div class="tags"><i>Power BI</i><i>Excel</i></div></article>
    <article class="proj rv-3d"><span class="badge">In progress</span><div><h3 data-scramble="Creator Platform">Creator Platform</h3><p style="margin-top:14px">Showcases full-stack projects and leadership work. This site is part of it.</p></div><div class="tags"><i>HTML</i><i>CSS</i><i>JS</i><i>GSAP</i></div></article>
  </div>
</section>
<section class="sec-y">
  <div class="skills">
    <div class="skill rv-s"><div class="lbl"><span>Java</span><span>70</span></div><div class="bar"><b data-level="70"></b></div></div>
    <div class="skill rv-s"><div class="lbl"><span>Python</span><span>75</span></div><div class="bar"><b data-level="75"></b></div></div>
    <div class="skill rv-s"><div class="lbl"><span>JavaScript</span><span>80</span></div><div class="bar"><b data-level="80"></b></div></div>
    <div class="skill rv-s"><div class="lbl"><span>SQL</span><span>75</span></div><div class="bar"><b data-level="75"></b></div></div>
    <div class="skill rv-s"><div class="lbl"><span>MERN stack</span><span>78</span></div><div class="bar"><b data-level="78"></b></div></div>
    <div class="skill rv-s"><div class="lbl"><span>Power BI</span><span>80</span></div><div class="bar"><b data-level="80"></b></div></div>
  </div>
  <div class="edu">
    <div class="rv-3d"><span>B.Tech · IT</span><h4>Malla Reddy University</h4><p>2023 – Present · CGPA 8.96</p></div>
    <div class="rv-3d"><span>Intermediate</span><h4>Resonance Junior College</h4><p>Khammam · 89.1%</p></div>
    <div class="rv-3d"><span>Secondary</span><h4>Vignan Group of Institutions</h4><p>Huzurnagar · CGPA 10.0</p></div>
    <div class="rv-3d"><span>Certification</span><h4>Cambridge English B2</h4><p>English (Professional) · Telugu (Native) · Hindi (Professional)</p></div>
  </div>
</section>
<section class="sec-y armil-sec">
  <div class="wrap armil-wrap">
    <div class="armil-copy rv-s">
      <p class="eyebrow">How it fits together</p>
      <h2 data-split>Four orbits, <em>one</em> practice.</h2>
      <p class="muted">Each ring is a skill set. Each dot is a project I have built with it.</p>
    </div>
    <div class="armil rv-s" aria-hidden="true">
      <div class="armil-core"></div>
      <div class="ring r1"><div class="spin s1"><i style="--a:0deg"></i><i style="--a:120deg"></i><i style="--a:240deg"></i></div></div>
      <div class="ring r2"><div class="spin s2"><i style="--a:60deg"></i><i style="--a:200deg"></i></div></div>
      <div class="ring r3"><div class="spin s3"><i style="--a:30deg"></i><i style="--a:150deg"></i><i style="--a:270deg"></i></div></div>
      <div class="ring r4"><div class="spin s4"><i style="--a:90deg"></i><i style="--a:300deg"></i></div></div>
    </div>
  </div>
  <ul class="armil-legend wrap rv-s">
    <li><b>Full-stack</b> React · Node · MongoDB</li>
    <li><b>Analytics</b> Power BI · Excel · SQL</li>
    <li><b>Code</b> Python · Java · JavaScript</li>
    <li><b>Film</b> Direction · Acting · Drone</li>
  </ul>
</section>
<section class="sec-k" style="padding:130px 6vw;text-align:center">
  <h2 class="display" style="font-size:clamp(70px,12vw,200px)" data-scramble="NEXT: CONTACT">NEXT: CONTACT</h2>
  <div style="margin-top:34px"><a class="pill" href="contact.html" style="background:#FFF21A;color:#171717">Let's talk →</a></div>
</section>
</main>
""" + tail("")

# ---------------- CONTACT ----------------
CONTACT = head("Contact") + f"""
<main>
<section class="contact-wrap sec-y">
  <div class="rv">
    <p class="eyebrow">07 · Contact</p>
    <h1 data-split style="margin-top:14px">Let's make <span>a frame.</span></h1>
    <p class="muted" style="margin-top:24px">Direction, acting, drone and camera work, community events, or a software build. Send a note.</p>
    <div class="socials">
      <a href="https://www.instagram.com/vintunnnaa_santosh" target="_blank" rel="noopener">@vintunnnaa_santosh</a>
      <a href="https://www.instagram.com/marquee_film_club" target="_blank" rel="noopener">@marquee_film_club</a>
      <a href="https://linkedin.com/in/vintunnnaa-santosh-5492052a0" target="_blank" rel="noopener">LinkedIn</a>
      <a href="https://github.com/santosh-9977" target="_blank" rel="noopener">GitHub</a>
      <a href="mailto:kothasaisantosh69@gmail.com">Email</a>
    </div>
    <a class="pill pill-black mag" href="assets/docs/Kotha_Sai_Santosh_Resume.pdf" download>Download resume (PDF) ↓</a>
  </div>
  <form class="form rv" id="contactForm" novalidate>
    <div class="field"><label for="fName">Name</label><input id="fName" name="name" required autocomplete="name" /></div>
    <div class="field"><label for="fEmail">Email</label><input id="fEmail" name="email" type="email" required autocomplete="email" /></div>
    <div class="field"><label for="fTopic">I'm reaching out about</label>
      <select id="fTopic" name="topic"><option>Direction / acting</option><option>Cinematography / drone</option><option>Event or community</option><option>Software project</option><option>Something else</option></select>
    </div>
    <div class="field"><label for="fMsg">Message</label><textarea id="fMsg" name="message" rows="4" required></textarea></div>
    <button class="pill" type="submit" style="background:#FFF21A;color:#171717">Send →</button>
    <p class="form-status" id="formStatus" role="status"></p>
  </form>
</section>
<section class="endcard">
  <h2>Let's make <span>something.</span></h2>
</section>
</main>
""" + tail("")

PAGE_HTML = {
    "index.html": HOME,
    "reel.html": REEL,
    "films.html": FILMS_PAGE,
    "camera.html": CAMERA,
    "lookbook.html": LOOK,
    "leadership.html": LEAD,
    "tech.html": TECH,
    "contact.html": CONTACT,
}

for name, html in PAGE_HTML.items():
    with open(os.path.join(ROOT, name), "w", encoding="utf-8") as f:
        f.write(html)
    print("wrote", name, len(html)//1024, "KB")
