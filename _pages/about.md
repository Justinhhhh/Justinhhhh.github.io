---
layout: clean
title: "About Me"
permalink: /
redirect_from:
  - /about/
  - /about.html
---
<header class="hero">
  <div class="avatar"><img src="/images/profile.png" alt="Zhiguang (Justin) Han"></div>
  <div>
    <h1>Zhiguang (Justin) Han</h1>
    <p class="role">PhD Student, UNSW Sydney</p>
    <p class="typing"><span id="typed" data-words="AI Agents|AI Safety|Recursive Self-Improvement|AI for Science">AI Agents</span></p>
    <p class="where">Previously: B.Comp. in Computer Science, Nanyang Technological University, Singapore</p>
    <div class="links">
      <a href="mailto:z5777347@ad.unsw.edu.au">Email</a>
      <a href="https://scholar.google.com/citations?user=ape5ZyUAAAAJ&amp;hl=en">Google Scholar</a>
      <a href="https://github.com/Justinhhhh">GitHub</a>
      <a href="https://www.linkedin.com/in/hanzhiguang">LinkedIn</a>
      <a href="/assets/CV.pdf">CV</a>
    </div>
    <div class="stats" id="scholar-stats" hidden>
      <span class="pill">Citations <b id="citations"></b></span>
      <span class="pill">h-index <b id="hindex"></b></span>
    </div>
  </div>
</header>

<p data-reveal>I am a PhD student in Computer Science and Engineering at UNSW Sydney, supervised by Prof. Jingling Xue, Dr. Qinghua Lu and Dr. Shiping Chen. I received my Bachelor of Computing (Computer Science) from Nanyang Technological University (NTU), where my thesis was supervised by Prof. Yang Liu.</p>

<p data-reveal>Along the way I have been fortunate to work with Prof. Jiaxuan You (University of Illinois Urbana-Champaign), Prof. Farah Benamara (CNRS@CREATE), <a href="https://ambientintelligence.aalto.fi/team_stephan.php">Prof. Stephan Sigg</a> (Aalto University), <a href="https://thomaslin1990.github.io">Dr. Lin Dongyun</a> (A*STAR I2R), Dr. Gao Fei (A*STAR IHPC), <a href="https://i.cs.hku.hk/~heming/">Prof. Heming Cui</a> (HKU) and Dr. Ziyao Liu (NTU Digital Trust Centre).</p>

<h2 data-reveal>Research Interests</h2>
<p data-reveal>I aim to build AI agents that are capable, safe and able to improve over time. My current interests include:</p>
<div class="cards">
  <div class="card" data-reveal><h3>Reliable LLM Agents</h3><ul><li>Failure observability, attribution and recovery</li><li>Agent safety</li><li>Routing across tools and agents</li></ul></div>
  <div class="card" data-reveal><h3>Self-Improving AI</h3><ul><li>Recursive self-improvement (RSI)</li><li>Agents that learn from experience</li></ul></div>
  <div class="card" data-reveal><h3>AI for Software and Science</h3><ul><li>AI for software engineering (AI4SE)</li><li>AI for science</li></ul></div>
</div>

<p data-reveal>Feel free to <a href="mailto:z5777347@ad.unsw.edu.au">contact me</a> if you are interested in collaborating.</p>

<h2 data-reveal>Beyond Research</h2>
<p>Travelling, working out, history, economics, politics, K-pop and anime.</p>

<script>
// Numbers come from the weekly "Update Scholar stats" GitHub Action.
fetch('https://raw.githubusercontent.com/Justinhhhh/Justinhhhh.github.io/scholar-stats/scholar.json', {cache: 'no-cache'})
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(d => {
    countUp(document.getElementById('citations'), d.citedby);
    countUp(document.getElementById('hindex'), d.hindex);
    document.getElementById('scholar-stats').hidden = false;
  })
  .catch(() => {});
</script>
