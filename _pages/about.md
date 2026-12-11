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
    <p class="typing"><span id="typed" data-words="Trustworthy LLMs|LLM Agents|Natural Language Processing">Trustworthy LLMs</span></p>
    <p class="where">Previously: Computer Science, Nanyang Technological University (NTU), Singapore</p>
    <div class="links">
      <a href="mailto:zhan010@e.ntu.edu.sg">Email</a>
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

<p>I am a PhD student at UNSW Sydney, working on Natural Language Processing and Trustworthy Large Language Models. My goal is to understand what LLMs and LLM-based agents can and cannot do, and to turn that understanding into AI systems that people can safely rely on.</p>

<h2 data-reveal>Research Focus</h2>
<div class="cards">
  <div class="card" data-reveal><h3>Trustworthy LLMs</h3><p>Probing the limits of model reasoning and safety, including how models fail under adversarial prompting.</p></div>
  <div class="card" data-reveal><h3>LLM Agents</h3><p>Understanding why agent systems fail, which step is responsible, and how agents can improve from experience.</p></div>
  <div class="card" data-reveal><h3>High-Stakes Applications</h3><p>Making LLM-assisted judgments more transparent in areas such as health, law and decision-making.</p></div>
</div>

<h2 data-reveal>Experience</h2>
<ul class="timeline" data-reveal>
  <li><time>2025 – 2026</time><span>Student Researcher, CNRS@CREATE, Singapore</span></li>
  <li><time>2024 – 2025</time><span>National Central University, Taiwan · Digital Trust Centre, NTU</span></li>
  <li><time>2024</time><span>Aalto University, Finland · A*STAR I2R, Singapore</span></li>
  <li><time>2023 – 2024</time><span>The University of Hong Kong · A*STAR IHPC, Singapore</span></li>
</ul>

<p>I am grateful to have been supervised by <a href="https://i.cs.hku.hk/~heming/">Prof. Cui</a>, <a href="https://sites.google.com/view/yutingsong/home">Dr. Song</a>, <a href="https://thomaslin1990.github.io">Dr. Lin</a> and <a href="https://ambientintelligence.aalto.fi/team_stephan.php">Prof. Stephan</a>, and to have met incredible people all over the world.</p>

<h2 data-reveal>Beyond Research</h2>
<p>AI, coding, hiking, politics, history, K-pop and anime.</p>

<script>
// Numbers come from the daily "Update Scholar stats" GitHub Action.
fetch('https://raw.githubusercontent.com/Justinhhhh/Justinhhhh.github.io/scholar-stats/scholar.json', {cache: 'no-cache'})
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(d => {
    countUp(document.getElementById('citations'), d.citedby);
    countUp(document.getElementById('hindex'), d.hindex);
    document.getElementById('scholar-stats').hidden = false;
  })
  .catch(() => {});
</script>
