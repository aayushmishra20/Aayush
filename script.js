(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile navigation
  const menu = $('.menu-toggle');
  const nav = $('.nav');
  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  $$('.nav a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false');
  }));

  // Accessible project filtering
  $$('.filter').forEach(button => button.addEventListener('click', () => {
    const flipState = window.Flip && window.gsap ? Flip.getState($$('.project-card')) : null;
    $$('.filter').forEach(item => item.classList.toggle('active', item === button));
    const filter = button.dataset.filter;
    $$('.project-card').forEach(card => {
      const visible = filter === 'all' || card.dataset.category.split(' ').includes(filter);
      card.hidden = !visible;
      if (visible && !reduceMotion && window.gsap && !window.Flip) gsap.fromTo(card, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .45, ease: 'power2.out' });
    });
    if (flipState && !reduceMotion) Flip.from(flipState, { duration: .55, ease: 'power2.inOut', absolute: false, scale: true, stagger: .015, onEnter: elements => gsap.fromTo(elements, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .35, stagger: .02 }) });
    window.dispatchEvent(new Event('projects:filtered'));
  }));

  // Curated case-study data. Readiness labels are conservative and distinguish prototypes
  // from production-certified systems; no deployment claims are inferred.
  const caseStudies = {
    'AgriNUE–IntelliFarm': { languages:["Python", "C / C++ (embedded firmware)"],
      overview:'An edge-to-cloud precision-agriculture system that combines in-field soil sensing, weather context and machine-learning recommendations to help growers make better-timed nutrient decisions. The concept connects sensor nodes and gateways to a data pipeline, then turns measurements into field-level insights and prescriptive guidance.',
      usecases:['Nutrient-use-efficiency monitoring across plots','Weather-aware fertilizer planning and risk alerts','Research trials comparing soil conditions and crop response','Decision support for extension teams and smallholder programmes'],
      readiness:'Field-validation prototype / research-stage system. The project context includes field surveys and a substantial sensor-reading dataset. It should not be represented as a certified agronomy product: calibration traceability, multi-season validation, independent agronomist review and controlled field trials remain necessary before commercial deployment.',
      architecture:'Soil and environmental sensors connect through ESP32 / LoRa nodes to a gateway. Time-stamped observations are normalized, stored and joined with meteorological context. ML models estimate nutrient or crop-condition patterns; a recommendation layer presents actionable insights with confidence, provenance and human review.',
      stack:['Raspberry Pi 4B','ESP32','LoRa / RFM95','Soil NPK / pH / moisture sensors','Python','Machine Learning','PostgreSQL','Weather APIs','Streamlit'],
      production:'Validate each sensor against accredited laboratory measurements; document calibration drift; run replicated multi-season trials; add device provisioning, secure OTA updates, offline buffering, role-based access, model monitoring and agronomist sign-off.'
    },
    'DataVIO': { languages:["TypeScript", "JavaScript", "Python"],
      overview:'A data-to-API platform that accepts heterogeneous business files such as Excel, CSV and JSON, infers their structure and data types, and helps expose the resulting dataset through generated API interfaces. It is intended to reduce repetitive integration work between operational data and software products.',
      usecases:['Rapidly exposing spreadsheet-based operational data as APIs','Internal tooling and proof-of-concept integrations','Data onboarding for small teams without a dedicated integration layer','Creating a structured starting point for analytics and downstream applications'],
      readiness:'Working local prototype. The known implementation supports file ingestion, type understanding and API generation; dashboarding and hardened enterprise operations are not yet established. Production readiness requires security, schema governance, scale testing and observability.',
      architecture:'Upload and validation layer → schema and type inference → normalized internal representation → API route generation → consumer integration. A production version should add versioned schemas, validation contracts, authentication and audit trails.',
      stack:['MERN','Node.js','Express','MongoDB','React','TypeScript','Python','Tailwind CSS','REST APIs'],
      production:'Add tenant isolation, RBAC, OAuth/API keys, rate limiting, schema versioning, large-file streaming, background jobs, OpenAPI export, audit logs, test coverage and deployment monitoring.'
    },
    'P.E.K.K.A.': { languages:["JavaScript", "TypeScript", "Python"],
      overview:'Predictive Enhanced Knowledge & Kinematics Analysis explores space situational awareness by combining orbital data with analytical workflows for conjunction screening, risk assessment and maneuver-planning support. The goal is to help operators interpret close-approach events rather than simply display orbital objects.',
      usecases:['Visualizing satellite and debris orbital context','Screening potential close approaches for analyst review','Exploring conjunction-risk indicators and scenario comparisons','Educational and research workflows in orbital mechanics'],
      readiness:'Exploratory software prototype / research concept. It is not an operational collision-avoidance service. Any real-world maneuver decision requires validated orbit determination, authoritative tracking data, uncertainty propagation and review by qualified flight-dynamics personnel.',
      architecture:'Orbital element ingestion (for example TLE sources) → propagation and coordinate/time normalization → conjunction candidate screening → risk and uncertainty presentation → analyst-reviewed scenario exploration.',
      stack:['MERN','React','Node.js','Python','TLE / orbital data','Orbital propagation','Data visualization','REST APIs'],
      production:'Integrate authoritative and regularly updated catalogs; quantify covariance and uncertainty; validate propagators against trusted references; implement data provenance, alert thresholds, reproducible scenario logs and expert operational review.'
    },
    'HospitalFlow OS': { languages:["JavaScript", "TypeScript", "Python", "SQL"],
      overview:'A hospital operations orchestration concept designed to bring operational signals into one interface, surface capacity pressure and coordinate human-supervised workflows. It focuses on operational visibility and decision support rather than autonomous clinical diagnosis.',
      usecases:['Bed and resource capacity visibility','Operational queue and department coordination','Demand and workload forecasting experiments','Management dashboards for hospital administrators'],
      readiness:'Prototype / product concept. Clinical, privacy and interoperability requirements have not been established as production-certified. Deployment would require hospital workflow validation, security assessment and integration approvals.',
      architecture:'Operational data connectors → normalization and role-aware service layer → workflow and forecasting services → dashboard and exception queues. Clinical decisions remain with authorized professionals.',
      stack:['React','Node.js','Python','PostgreSQL','REST APIs','Forecasting / AI','Dashboard visualization'],
      production:'Complete workflow discovery with hospital teams; integrate standards-based systems where applicable; add granular access control, encryption, audit trails, disaster recovery, uptime targets and privacy/security reviews.'
    },
    'Visitor Management System': { languages:["JavaScript", "SQL"],
      overview:'A digital visitor-management workflow for registering visitors, capturing visit details, managing approvals and maintaining a searchable record of site entry. The system is designed to replace fragmented paper registers with a traceable front-desk process.',
      usecases:['Corporate and industrial reception desks','Visitor pre-registration and host approval','Entry / exit recordkeeping and audit support','Daily visitor reporting for facility teams'],
      readiness:'Commercially deployed project context has been described. Readiness for another organization depends on its access-control policies, privacy requirements, hardware integration and operational acceptance.',
      architecture:'Reception UI → visitor identity and visit record capture → host / security approval workflow → persistent database → searchable logs and reports. Optional integrations can connect badge printers or access-control devices.',
      stack:['Web application','JavaScript','Node.js / Express','Database','AWS deployment','HTML / CSS','REST APIs'],
      production:'Review identity-data retention, consent and access policies; add SSO, role-based permissions, tamper-evident audit logs, backup/restore testing and integrations with the target facility systems.'
    },
    'Invoice Management System': { languages:["JavaScript", "Python", "SQL"],
      overview:'An invoice-processing application intended to digitize document intake, extract key fields from invoices and organize records for review and downstream finance workflows. The interface combines document/PDF handling with structured invoice data.',
      usecases:['Accounts-payable invoice intake','PDF scanning and field extraction','Human verification of supplier, date, tax and amount fields','Searchable invoice records and review queues'],
      readiness:'Commercially deployed project context has been described. OCR accuracy, accounting integrations and compliance controls must be evaluated for each customer environment; extracted fields should remain reviewable before posting.',
      architecture:'Document upload → PDF/image preprocessing → OCR and field extraction → validation and human correction → structured invoice store → export or accounting integration.',
      stack:['Web application','JavaScript','Node.js / Express','PDF processing','OCR / document extraction','Database','AWS deployment'],
      production:'Add confidence scores, duplicate detection, approval trails, tax-rule validation, encrypted document storage, retention policies, malware scanning and integrations with the customer ERP/accounting system.'
    },
    'Competency-Based Resume Analyzer': { languages:["JavaScript", "Python"],
      overview:'A resume-analysis workflow that compares candidate evidence with role competencies, extracts skills and experience signals, and presents structured gaps to support more consistent resume review. It should assist human evaluation rather than make hiring decisions autonomously.',
      usecases:['Candidate-to-role competency mapping','Resume feedback for job seekers','Skill-gap identification and learning recommendations','Recruiter pre-screening support with human oversight'],
      readiness:'Prototype / decision-support application. Before organizational use, it needs bias evaluation, explainability, privacy controls and validation across diverse resume formats and candidate groups.',
      architecture:'Resume ingestion → text extraction → skill and evidence normalization → competency taxonomy mapping → gap analysis → explainable report with source snippets.',
      stack:['Python','NLP / LLM APIs','JavaScript','React','Node.js','PDF parsing','REST APIs'],
      production:'Evaluate false positives and disparate impact; show evidence for every score; support candidate consent and deletion; secure uploaded documents; version competency frameworks and retain human review.'
    },
    'Research Agents & Question-Bank Automation': { languages:["Python", "JavaScript"],
      overview:'An agent-assisted research and assessment workflow that helps gather source material, organize findings and transform structured knowledge into question-bank content. Generated questions should be traceable to sources and reviewed before use.',
      usecases:['Research literature triage and synthesis','Drafting topic-wise question banks','Generating quiz variants from approved source material','Supporting educators and research teams with repeatable content workflows'],
      readiness:'Prototype / productivity tool. Generated content requires source verification, subject-matter review, citation checks and safeguards against hallucinated facts before classroom or formal assessment use.',
      architecture:'Source ingestion → document parsing and chunking → retrieval / context assembly → agent orchestration → question generation → validation and reviewer approval → export.',
      stack:['Python','LLM APIs','Retrieval / embeddings','Agent workflows','JavaScript','Web UI','Document parsing'],
      production:'Add citation-level grounding, evaluation datasets, prompt/version control, role-based approvals, plagiarism checks, secure document handling and audit logs for generated items.'
    },
    'Hackathon Team Finder / TeamSync': { languages:["JavaScript", "TypeScript"],
      overview:'A team-discovery platform for hackathons that helps participants present their skills, interests and availability, then discover potential teammates and form balanced teams around project ideas.',
      usecases:['Hackathon participant discovery','Finding complementary technical and design skills','Team formation around shared interests','Organizer visibility into participant profiles and team status'],
      readiness:'Prototype / early product. Real deployment requires identity verification, moderation, privacy controls and event-specific onboarding.',
      architecture:'Participant profile and skill taxonomy → preference and availability capture → discovery / matching logic → team invitations → team workspace or status tracking.',
      stack:['React','Node.js','Express','MongoDB','JavaScript','Matching logic','REST APIs'],
      production:'Add verified event membership, reporting/blocking, privacy settings, rate limits, organizer tools and matching-quality feedback.'
    }
  };
  const defaultDetail = (card, title, tags) => {
    const type = $('.project-type', card)?.textContent.trim() || 'Software / Technology';
    const description = $('p', $('.project-info', card))?.textContent.trim() || 'A focused engineering project.';
    const category = card.dataset.category || 'software';
    const usecases = category.includes('iot') ? ['Connected-device monitoring and telemetry','Embedded-system prototyping','Operational alerts and remote visibility'] :
      category.includes('research') ? ['Research experimentation and reproducible analysis','Academic evaluation and technical exploration','Evidence-backed reporting'] :
      ['Workflow automation and digital service delivery','Operational dashboards and structured data handling','Rapid prototyping for domain-specific problems'];
    return {
      overview:description,
      usecases,
      readiness:'Prototype / project implementation. The supplied portfolio material does not establish independent certification, production-scale load testing or a formal security review. Treat this as an engineering build whose deployment readiness depends on validation in the target environment.',
      architecture:`The project is categorized as ${type}. Its visible workflow and supplied implementation context indicate a ${category.replaceAll(' ',' / ')} solution. A production architecture should separate presentation, business logic, persistence and external integrations, with clear validation and observability boundaries.`,
      stack:tags.length ? tags : ['HTML5','CSS3','JavaScript','APIs'],
      languages:['Not explicitly documented in the current project materials'],
      production:'Document functional requirements and acceptance criteria; add automated tests, secure configuration, access control, error handling, logging, backups and deployment monitoring. Validate performance and usability with representative users before production rollout.'
    };
  };
  // Cinematic project detail modal: content is sourced from each real project card.
  const modal = $('#project-modal'), modalImage = $('#modal-image');
  let lastFocusedElement = null;
  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open', 'is-opening');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    const finishClose = () => {
      modal.hidden = true;
      if (lastFocusedElement && document.contains(lastFocusedElement)) lastFocusedElement.focus();
      lastFocusedElement = null;
    };
    if (window.gsap && !reduceMotion) {
      gsap.killTweensOf('.modal-shell');
      gsap.to('.modal-shell', {
        scale: .96, y: 24, opacity: 0, duration: .25,
        ease: 'power2.in',
        onComplete: finishClose
      });
    } else {
      finishClose();
    }
  };
  const openModal = card => {
    const title = $('h3', card)?.textContent.trim() || 'Project';
    const image = $('.project-screenshot', card);
    $('#modal-title').textContent = title;
    $('#modal-type').textContent = $('.project-type', card)?.textContent.trim() || 'PROJECT';
    $('#modal-description').textContent = $('p', $('.project-info', card))?.textContent.trim() || '';
    const tagValues = $$('.tags span', card).map(tag => tag.textContent.trim());
    $('#modal-tags').replaceChildren(...tagValues.map(value => { const el = document.createElement('span'); el.textContent = value; return el; }));
    const details = caseStudies[title] || defaultDetail(card, title, tagValues);
    $('#detail-overview').textContent = details.overview;
    $('#detail-readiness').textContent = details.readiness;
    $('#detail-architecture').textContent = details.architecture;
    $('#detail-production').textContent = details.production;
    $('#detail-usecases').replaceChildren(...details.usecases.map(value => { const li = document.createElement('li'); li.textContent = value; return li; }));
    $('#detail-stack').replaceChildren(...details.stack.map(value => { const span = document.createElement('span'); span.textContent = value; return span; }));
    $('#detail-languages').replaceChildren(...(details.languages || ['Not explicitly documented in the current project materials']).map(value => { const span = document.createElement('span'); span.textContent = value; return span; }));
    if (image) { modalImage.src = image.currentSrc || image.src; modalImage.alt = image.alt; modalImage.hidden = false; }
    else { modalImage.removeAttribute('src'); modalImage.alt = ''; modalImage.hidden = true; }
    modal.hidden = false; modal.setAttribute('aria-hidden', 'false'); modal.classList.add('is-open', 'is-opening'); document.body.classList.add('modal-open');
    const shell = $('.modal-shell', modal); shell?.classList.remove('is-assembling'); void shell?.offsetWidth; shell?.classList.add('is-assembling');
    window.setTimeout(() => modal.classList.remove('is-opening'), 520);
    if (window.gsap && !reduceMotion) gsap.fromTo('.modal-shell', { scale: .92, y: 34, opacity: 0, rotateX: 3 }, { scale: 1, y: 0, opacity: 1, rotateX: 0, duration: .65, ease: 'power4.out' });
    $('.modal-close')?.focus();
  };
  $$('.project-card').forEach(card => {
    card.setAttribute('tabindex', '0'); card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `View ${$('h3', card)?.textContent.trim() || 'project'} details`);
    card.addEventListener('click', event => { if (!event.target.closest('a')) openModal(card); });
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openModal(card); } });
  });
  $('.modal-close')?.addEventListener('click', closeModal);
  $('.modal-backdrop')?.addEventListener('click', closeModal);
  document.addEventListener('keydown', event => {
    if (!modal || modal.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); closeModal(); return; }
    if (event.key === 'Tab') {
      const focusable = $$('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])', modal)
        .filter(el => !el.hidden && el.getClientRects().length);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // Magnetic controls and custom cursor (fine pointers only).
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (finePointer && !reduceMotion) {
    const cursor = $('.custom-cursor'), glow = $('.cursor-glow');
    let pointerX = innerWidth / 2, pointerY = innerHeight / 2;
    window.addEventListener('pointermove', event => {
      pointerX = event.clientX; pointerY = event.clientY;
      document.documentElement.style.setProperty('--lens-x', `${pointerX}px`);
      document.documentElement.style.setProperty('--lens-y', `${pointerY}px`);
      if (cursor) cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      if (glow) { glow.style.left = `${pointerX}px`; glow.style.top = `${pointerY}px`; }
    }, { passive: true });
    $$('a, button, .project-card').forEach(el => {
      el.addEventListener('pointerenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('pointerleave', () => document.body.classList.remove('cursor-hover'));
    });
    $$('.button, .nav-cta, .filter').forEach(el => {
      el.addEventListener('pointermove', event => {
        const r = el.getBoundingClientRect(), dx = event.clientX - (r.left + r.width / 2), dy = event.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * .12}px, ${dy * .18}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  // GSAP scroll choreography. Native scrolling remains intact on every device.
  const initGSAP = () => {
    if (!window.gsap || !window.ScrollTrigger || reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero-copy > *', { y: 28, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out', delay: .15 });
    gsap.from('.hero-visual', { y: 45, opacity: 0, rotateY: -8, duration: 1.2, ease: 'power3.out', delay: .25 });
    $$('.section').forEach(section => {
      const targets = section.querySelectorAll('.section-kicker, h2, .about-text, .project-card, .research-item, .experience-row, .skill-columns > div, .contact-grid > *');
      if (!targets.length) return;
      gsap.from(targets, { y: 34, z: -42, opacity: 0, transformPerspective: 1000, duration: .75, stagger: .065, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 78%', once: true } });
      section.classList.add('motion-ready');
    });
    $$('.project-card').forEach((card, i) => {
      card.addEventListener('pointermove', event => {
        if (innerWidth < 900) return;
        const r = card.getBoundingClientRect(), x = (event.clientX - r.left) / r.width - .5, y = (event.clientY - r.top) / r.height - .5;
        gsap.to(card, { rotateY: x * 3.5, rotateX: -y * 3.5, transformPerspective: 900, duration: .35, ease: 'power2.out' });
      });
      card.addEventListener('pointerleave', () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: .5, ease: 'power2.out' }));
    });
    // Glitch-like section entrance accent.
    $$('.section-kicker').forEach(kicker => kicker.addEventListener('animationend', () => kicker.classList.remove('glitch-in')));
    ScrollTrigger.refresh();
  };
  if (document.readyState === 'complete') initGSAP(); else window.addEventListener('load', initGSAP, { once: true });

  // Lightweight Three.js particle field; graceful fallback if CDN/WebGL is unavailable.
  const canvas = $('#space-canvas');
  if (canvas && window.THREE && !reduceMotion) {
    try {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
      const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, .1, 100);
      camera.position.z = 15;
      const count = innerWidth < 700 ? 420 : 900, positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) { positions[i * 3] = (Math.random() - .5) * 34; positions[i * 3 + 1] = (Math.random() - .5) * 24; positions[i * 3 + 2] = (Math.random() - .5) * 25; }
      const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({ color: 0x8ee8dc, size: .025, transparent: true, opacity: .62, sizeAttenuation: true });
      const stars = new THREE.Points(geometry, material); scene.add(stars);
      const resize = () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight, false); };
      resize(); window.addEventListener('resize', resize, { passive: true });
      let scrollY = 0, pointer = 0;
      window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });
      window.addEventListener('pointermove', e => { pointer = (e.clientX / innerWidth - .5) * .3; }, { passive: true });
      const render = () => { stars.rotation.y += .00025; stars.rotation.x = Math.sin(performance.now() * .00008) * .025 + scrollY * .000012; camera.position.x += (pointer - camera.position.x) * .015; renderer.render(scene, camera); requestAnimationFrame(render); };
      render();
    } catch (error) { canvas.hidden = true; console.warn('3D background unavailable; continuing with CSS ambience.', error); }
  } else if (canvas) canvas.hidden = true;


  // Cursor gravity: orbit vectors lag toward the pointer, then spring back.
  const orbital = $$('.hero-visual .orbit, .hero-visual .float-tag, .hero-visual .orbit-vector');
  if (finePointer && orbital.length) {
    let ox = innerWidth * .5, oy = innerHeight * .5;
    window.addEventListener('pointermove', e => { ox=e.clientX; oy=e.clientY; }, {passive:true});
    const orbitFrame = () => {
      const hero = $('.hero-visual');
      if (hero) {
        const r=hero.getBoundingClientRect(), near=ox>r.left-100&&ox<r.right+100&&oy>r.top-100&&oy<r.bottom+100;
        const dx=(ox-(r.left+r.width/2))/Math.max(r.width,1), dy=(oy-(r.top+r.height/2))/Math.max(r.height,1);
        orbital.forEach((el,i)=>{
          const strength=el.classList.contains('orbit')?12:7, lag=(i+1)*.13;
          el.style.translate=`${near?dx*strength*lag:0}px ${near?dy*strength*lag:0}px`;
          if(el.classList.contains('orbit')) el.style.rotate=`${near?dx*dy*5:0}deg`;
        });
      }
      requestAnimationFrame(orbitFrame);
    };
    requestAnimationFrame(orbitFrame);
  }

  // Kinetic magnetic controls use a damped spring rather than a direct cursor lock.
  if (finePointer && !reduceMotion) {
    $$('.button, .nav-cta, .filter').forEach(el => {
      let tx=0,ty=0,x=0,y=0,raf=0;
      const tick=()=>{ x+=(tx-x)*.22; y+=(ty-y)*.22; el.style.translate=`${x}px ${y}px`; if(Math.abs(tx-x)+Math.abs(ty-y)>.08) raf=requestAnimationFrame(tick); else {el.style.translate='';raf=0;} };
      el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();tx=(e.clientX-r.left-r.width/2)*.14;ty=(e.clientY-r.top-r.height/2)*.18;if(!raf)raf=requestAnimationFrame(tick);});
      el.addEventListener('pointerleave',()=>{tx=0;ty=0;if(!raf)raf=requestAnimationFrame(tick);});
    });
  }

  // Scroll velocity drives a restrained RGB split only while the page is moving quickly.
  let previousY=window.scrollY, previousT=performance.now(), velocity=0, velocityTimer=0;
  window.addEventListener('scroll',()=>{
    const now=performance.now(), dt=Math.max(1,now-previousT);
    velocity=Math.abs(window.scrollY-previousY)/dt*16;
    previousY=window.scrollY; previousT=now;
    document.body.classList.toggle('velocity-warp',velocity>18);
    document.documentElement.style.setProperty('--telemetry-shift',`${(window.scrollY*.12)%80}px`);
    clearTimeout(velocityTimer); velocityTimer=setTimeout(()=>{document.body.classList.remove('velocity-warp');velocity=0;},110);
  },{passive:true});

  // Character decryption: one-shot, low-cost reveal as text enters the lower viewport band.
  const decryptTargets=$$('p, .hero-meta span, .footer > span, .section-kicker');
  const glyphs='01アイウエオ<>/{}[]#$%';
  const decryptObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      const el=entry.target; decryptObserver.unobserve(el);
      if(reduceMotion){el.classList.add('decrypted');return;}
      const original=el.textContent; if(!original.trim())return;
      const chars=[...original]; let frame=0; const total=Math.min(24,Math.max(10,chars.length*.32));
      const reveal=()=>{
        const progress=frame/total;
        el.textContent=chars.map((ch,i)=>{
          if(ch===' '||ch==='\n')return ch;
          if(i/chars.length<progress)return ch;
          return glyphs[Math.floor(Math.random()*glyphs.length)];
        }).join('');
        frame++;
        if(frame<=total)requestAnimationFrame(reveal);else{el.textContent=original;el.classList.add('decrypted');}
      };
      requestAnimationFrame(reveal);
    });
  },{rootMargin:'0px 0px -18% 0px',threshold:.08});
  decryptTargets.forEach(el=>decryptObserver.observe(el));

  // Horizontal case-study track: glitch the digital rail as a card crosses its center.
  const track=document.querySelector('.project-grid');
  if(track){
    const trackObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.remove('track-hit');void entry.target.offsetWidth;entry.target.classList.add('track-hit');}
    }),{root:track,rootMargin:'0px -38% 0px -38%',threshold:.55});
    $$('.project-card',track).forEach(card=>trackObserver.observe(card));
  }

  // GLSL digital fog: cursor lens clears the grid and exposes faint telemetry beneath it.
  const fogCanvas=$('#digital-fog');
  if(fogCanvas&&!reduceMotion){
    const gl=fogCanvas.getContext('webgl',{alpha:true,antialias:false});
    if(gl){
      const vertex='attribute vec2 p; void main(){gl_Position=vec4(p,0.0,1.0);}';
      const fragment=`precision mediump float;
        uniform vec2 resolution; uniform vec2 mouse; uniform float time; uniform float scrollV;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        void main(){
          vec2 uv=gl_FragCoord.xy/resolution.xy; vec2 aspect=vec2(resolution.x/resolution.y,1.0);
          vec2 m=mouse; float d=length((uv-m)*aspect);
          float lens=smoothstep(.25,.015,d);
          vec2 grid=abs(fract(uv*vec2(42.0,24.0))-0.5);
          float lines=1.0-smoothstep(.475,.5,min(grid.x,grid.y));
          float noise=hash(floor(uv*resolution*.18)+floor(time*18.0));
          float fog=lines*(.02+noise*.012)*(1.0-lens*.96);
          float telemetry=step(.997,hash(floor(vec2(uv.x*160.0,uv.y*90.0+time*2.0))))*.025;
          float scan=step(.997,fract(uv.y*90.0-time*.2))*.012;
          float alpha=clamp(fog+telemetry+scan+lens*.004+scrollV*.00008,0.0,.035);
          vec3 col=mix(vec3(.17,.47,.48),vec3(.34,.31,.54),uv.x);
          gl_FragColor=vec4(col,alpha);
        }`;
      const compile=(type,source)=>{const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){gl.deleteShader(sh);return null;}return sh;};
      const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);
      if(vs&&fs){
        const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
        if(gl.getProgramParameter(program,gl.LINK_STATUS)){
          gl.useProgram(program);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
          const loc=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
          const uniforms={resolution:gl.getUniformLocation(program,'resolution'),mouse:gl.getUniformLocation(program,'mouse'),time:gl.getUniformLocation(program,'time'),scrollV:gl.getUniformLocation(program,'scrollV')};
          let mx=.5,my=.5,sv=0;window.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth;my=1-e.clientY/innerHeight;},{passive:true});
          const resize=()=>{const dpr=Math.min(devicePixelRatio||1,1.35);fogCanvas.width=Math.floor(innerWidth*dpr);fogCanvas.height=Math.floor(innerHeight*dpr);gl.viewport(0,0,fogCanvas.width,fogCanvas.height);};
          resize();window.addEventListener('resize',resize,{passive:true});
          const draw=t=>{sv+=(velocity-sv)*.08;gl.uniform2f(uniforms.resolution,fogCanvas.width,fogCanvas.height);gl.uniform2f(uniforms.mouse,mx,my);gl.uniform1f(uniforms.time,t*.001);gl.uniform1f(uniforms.scrollV,sv);gl.drawArrays(gl.TRIANGLES,0,6);requestAnimationFrame(draw);};requestAnimationFrame(draw);
        }
      }
    }
  }

  
  // ---------------------------------------------------------------------------
  // HOLO-DRUM: Three.js cylindrical archive. The original HTML cards remain
  // in the DOM as the accessible content source and non-WebGL fallback.
  // ---------------------------------------------------------------------------
  const showHoloFallback = (reason) => {
    const stage=$('#holodrum-stage'), grid=$('#project-grid'), viewport=$('#holodrum-viewport');
    if(viewport) viewport.classList.add('is-fallback');
    if(stage) {
      stage.classList.add('is-fallback');
      stage.setAttribute('aria-label','Project gallery fallback');
      stage.innerHTML='<div class="holodrum-fallback-note"><span>PROJECT ARCHIVE / 2D FALLBACK</span><strong>Interactive project gallery</strong><p>The 3D renderer could not start in this browser. Browse the original project cards below.</p></div>';
    }
    if(reason) console.warn('Holo-Drum fallback:',reason);
  };

  const initHoloDrum = () => {
    const canvas=$('#holodrum-canvas'), stage=$('#holodrum-stage'), grid=$('#project-grid');
    const cards=grid ? $$('.project-card',grid) : [];
    if(!canvas||!stage||!cards.length) { showHoloFallback('Required gallery elements are missing.'); return; }
    if(!window.THREE) { showHoloFallback('Three.js library did not load.'); return; }
    const THREE=window.THREE;
    const fogColor=0x05070b, cardW=5.0, cardH=4.0, cardGap=0.70, count=cards.length;
    const drumRadius=count*(cardW+cardGap)/(Math.PI*2);
    let currentRadius=drumRadius;
    const baseStep=(cardW+cardGap)/drumRadius;
    let renderer,scene,camera,group,raycaster,mouse,raf=0,scrollTrigger=null,activeIndex=0,hovered=null;
    const meshes=[], textureCanvases=[], reduced=reduceMotion;
    const state={rotation:0,velocity:0};
    try {
      renderer=new THREE.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
      renderer.setSize(stage.clientWidth,stage.clientHeight,false);
      renderer.outputColorSpace=THREE.SRGBColorSpace;
      renderer.toneMapping=THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure=1.05;
      scene=new THREE.Scene();
      scene.background=new THREE.Color(fogColor);
      scene.fog=new THREE.FogExp2(fogColor,.014);
      camera=new THREE.PerspectiveCamera(22,stage.clientWidth/stage.clientHeight,.1,120);
      camera.position.set(0,0,0);
      camera.lookAt(0,0,-1);
      group=new THREE.Group(); scene.add(group);
      raycaster=new THREE.Raycaster(); mouse=new THREE.Vector2(2,2);

      const updateCamera = () => {
        const w = Math.max(1, stage.clientWidth);
        const h = Math.max(1, stage.clientHeight);
        const aspect = w / h;
        // Ensure active card fills at least 60% of container height (targeting ~62% in focus).
        // Since active card has focusScale 1.13, base height fraction is set to 0.62 / 1.13 = ~0.5487.
        const targetActiveFracH = 0.62;
        const focusScale = 1.13;
        const baseFracH = targetActiveFracH / focusScale;
        const tanHalfYFromH = cardH / (2 * currentRadius * baseFracH);

        // Keep card width within ~85% on narrow portrait screens
        const maxActiveFracW = 0.85;
        const baseFracW = maxActiveFracW / focusScale;
        const tanHalfYFromW = cardW / (2 * currentRadius * baseFracW * aspect);

        const tanHalfY = Math.max(tanHalfYFromH, tanHalfYFromW);
        camera.fov = (2 * Math.atan(tanHalfY) * 180) / Math.PI;
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h, false);
      };
      updateCamera();

      const vertexShader=`
        varying vec2 vUv;
        varying float vDepth;
        uniform float uBend;
        void main(){
          vUv=uv;
          vec3 p=position;
          float curve=sin(p.x*0.22)*uBend;
          p.z += curve + sin(p.x*0.08)*uBend*0.35;
          vec4 mv=modelViewMatrix*vec4(p,1.0);
          vDepth=length(mv.xyz);
          gl_Position=projectionMatrix*mv;
        }`;
      const fragmentShader=`
        uniform sampler2D uMap;
        uniform vec3 uFogColor;
        uniform float uFocus;
        uniform float uOpacity;
        uniform float uFogDensity;
        varying vec2 vUv;
        varying float vDepth;
        void main(){
          vec4 tex=texture2D(uMap,vUv);
          float fog=1.0-exp(-uFogDensity*uFogDensity*vDepth*vDepth*1.442695);
          vec3 color=mix(tex.rgb,uFogColor,clamp(fog,0.0,.94));
          float peripheral=mix(.48,1.0,uFocus);
          color*=peripheral;
          float vignette=smoothstep(0.0,.16,vUv.x)*smoothstep(0.0,.16,1.0-vUv.x);
          vignette*=smoothstep(0.0,.12,vUv.y)*smoothstep(0.0,.12,1.0-vUv.y);
          // Self-contained output transform: avoid Three.js internal shader-chunk
          // includes, which are version-dependent and were breaking compilation.
          vec3 displayColor = color / (vec3(1.0) + max(color, vec3(0.0)));
          displayColor = pow(max(displayColor, vec3(0.0)), vec3(0.45454545));
          gl_FragColor = vec4(displayColor, tex.a * uOpacity * vignette);
        }`;

      const rounded=(ctx,x,y,w,h,r)=>{
        ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);
        ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
      };
      const drawTexture=(card,canvas2d,index,onTextureUpdate)=>{
        const ctx=canvas2d.getContext('2d'),w=canvas2d.width,h=canvas2d.height;
        const title=$('h3',card)?.textContent.trim()||'Engineering Project';
        const type=$('.project-type',card)?.textContent.trim()||'PROJECT ARCHIVE';
        const desc=$('p',card)?.textContent.trim()||'Software, AI and connected systems.';
        const img=$('.project-screenshot',card);
        const drawImage=()=>{
          ctx.clearRect(0,0,w,h);
          const bg=ctx.createLinearGradient(0,0,w,h);
          bg.addColorStop(0,'#111b27');bg.addColorStop(.58,'#09111b');bg.addColorStop(1,'#05080e');
          ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
          ctx.strokeStyle='rgba(104,207,200,.48)';ctx.lineWidth=2;rounded(ctx,2,2,w-4,h-4,18);ctx.stroke();
          ctx.fillStyle='#68cfc8';ctx.font='500 14px monospace';
          ctx.fillText(String(index+1).padStart(2,'0')+' / '+type.toUpperCase().slice(0,46),28,42);
          ctx.save();rounded(ctx,24,58,w-48,360,13);ctx.clip();
          ctx.fillStyle='#0c1420';ctx.fillRect(24,58,w-48,360);
          if(img&&img.complete&&img.naturalWidth){
            // Contain the full supplied screenshot: no arbitrary cropping of dashboards.
            const boxW=w-48,boxH=360;
            const scale=Math.min(boxW/img.naturalWidth,boxH/img.naturalHeight);
            const dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;
            ctx.drawImage(img,24+(boxW-dw)/2,58+(boxH-dh)/2,dw,dh);
          } else {
            ctx.strokeStyle='rgba(104,207,200,.16)';ctx.lineWidth=1;
            for(let x=42;x<w-42;x+=30){ctx.beginPath();ctx.moveTo(x,76);ctx.lineTo(x,400);ctx.stroke();}
            ctx.fillStyle='rgba(104,207,200,.16)';ctx.font='bold 68px sans-serif';ctx.fillText('A.M',48,265);
            ctx.fillStyle='#8394a7';ctx.font='12px monospace';ctx.fillText('LOADING PROJECT PREVIEW',48,292);
          }
          const overlay=ctx.createLinearGradient(0,330,0,418);
          overlay.addColorStop(0,'rgba(5,8,14,0)');overlay.addColorStop(1,'rgba(5,8,14,.7)');
          ctx.fillStyle=overlay;ctx.fillRect(24,58,w-48,360);
          ctx.restore();
          ctx.fillStyle='#f0f4f8';ctx.font='700 31px sans-serif';
          let displayTitle=title;
          while(ctx.measureText(displayTitle).width>w-64&&displayTitle.length>8)displayTitle=displayTitle.slice(0,-2)+'…';
          ctx.fillText(displayTitle,28,462);
          ctx.fillStyle='#93a2b4';ctx.font='14px sans-serif';
          let summary=desc;
          while(ctx.measureText(summary).width>w-64&&summary.length>16)summary=summary.slice(0,-3)+'…';
          ctx.fillText(summary,28,491);
          const tags=$$('.tags span',card).slice(0,3).map(el=>el.textContent.trim());
          let tx=28;ctx.font='11px monospace';
          tags.forEach(tag=>{
            const tw=Math.min(ctx.measureText(tag).width+20,w-56);
            ctx.fillStyle='rgba(104,207,200,.12)';rounded(ctx,tx,516,tw,27,6);ctx.fill();
            ctx.fillStyle='#b6d7d6';ctx.fillText(tag,tx+10,534);tx+=tw+8;
          });
          ctx.fillStyle='rgba(183,223,96,.85)';ctx.font='11px monospace';
          ctx.fillText('VIEW PROJECT  ↗',28,584);
          if(onTextureUpdate)onTextureUpdate();
        };
        drawImage();
        if(img){img.addEventListener('load',drawImage,{once:true});img.addEventListener('error',drawImage,{once:true});}
      };

      let visibleMeshes=[];
      let visibleCount=count;
      cards.forEach((card,i)=>{
        const texCanvas=document.createElement('canvas');texCanvas.width=768;texCanvas.height=620;textureCanvases.push(texCanvas);
        const texture=new THREE.CanvasTexture(texCanvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),4);
        drawTexture(card,texCanvas,i,()=>{texture.needsUpdate=true;});
        const material=new THREE.ShaderMaterial({
          uniforms:{uMap:{value:texture},uFogColor:{value:new THREE.Color(fogColor)},uFocus:{value:0},uOpacity:{value:1},uFogDensity:{value:.014},uBend:{value:.035}},
          vertexShader,fragmentShader,transparent:true,side:THREE.DoubleSide,toneMapped:false
        });
        const geometry=new THREE.PlaneGeometry(cardW,cardH,24,16);
        const mesh=new THREE.Mesh(geometry,material);
        mesh.userData={index:i,card,baseX:0,baseZ:0,baseScale:1,theta:0};
        group.add(mesh);meshes.push(mesh);
      });

      const updateHUD=(index)=>{
        activeIndex=(index+count)%count;
        const card=cards[activeIndex];
        const title=$('h3',card)?.textContent.trim()||'Project';
        $('#holodrum-title').textContent=title;
        $('#holodrum-type').textContent=$('.project-type',card)?.textContent.trim()||'PROJECT ARCHIVE';
        const curVis = visibleMeshes.findIndex(m=>m.userData.index===activeIndex);
        const curDisplay = curVis >= 0 ? curVis + 1 : 1;
        $('#holodrum-counter').textContent=String(curDisplay).padStart(2,'0')+' / '+String(visibleCount).padStart(2,'0');
        $('#holodrum-progress-fill').style.width=((curDisplay)/visibleCount*100)+'%';
      };
      const warmedImages=new WeakSet();
      const warmProjectImage=mesh=>{
        const img=$('.project-screenshot',mesh.userData.card);
        if(!img||img.complete||warmedImages.has(img))return;
        warmedImages.add(img);
        img.loading='eager';
        img.fetchPriority='high';
      };
      const updateRotation=progress=>{
        if(!visibleCount)return;
        const totalSpan = visibleCount === count ? Math.PI * 2 : (visibleCount - 1) * baseStep;
        const target = progress * totalSpan;
        state.velocity=target-state.rotation;
        state.rotation=target;
        group.rotation.y=target;
        const activeVisibleIndex = visibleCount === count
          ? (((Math.round(progress * visibleCount) % visibleCount) + visibleCount) % visibleCount)
          : Math.min(visibleCount - 1, Math.max(0, Math.round(progress * (visibleCount - 1))));
        const activeMesh=visibleMeshes[activeVisibleIndex];
        if(activeMesh)updateHUD(activeMesh.userData.index);
        // Progressive image loading: active project + two neighbours on each side.
        for(let offset=-2;offset<=2;offset++){
          const warmIndex=((activeVisibleIndex+offset)%visibleCount+visibleCount)%visibleCount;
          if(visibleMeshes[warmIndex])warmProjectImage(visibleMeshes[warmIndex]);
        }
        visibleMeshes.forEach((mesh,i)=>{
          const delta=Math.atan2(Math.sin(mesh.userData.theta-target),Math.cos(mesh.userData.theta-target));
          const focus=Math.max(0,1-Math.abs(delta)/(baseStep*1.35));
          mesh.material.uniforms.uFocus.value=focus;
          mesh.material.uniforms.uBend.value=.02+Math.min(Math.abs(state.velocity)*.10,.12);
          mesh.visible=true;
          const scale=1+focus*.13;
          mesh.scale.set(scale,scale,1);
        });
        meshes.forEach(mesh=>{if(mesh.userData.card.hidden)mesh.visible=false;});
      };
      const relayoutVisible=()=>{
        visibleMeshes=meshes.filter(mesh=>!mesh.userData.card.hidden);
        visibleCount=visibleMeshes.length;
        if(!visibleCount){meshes.forEach(mesh=>mesh.visible=false);return;}
        // Maintain consistent drum geometry and step so cards always retain their size and gap without overlapping
        currentRadius=drumRadius;
        const step=baseStep;
        visibleMeshes.forEach((mesh,index)=>{
          const theta=index*step;
          mesh.userData.theta=theta;
          mesh.userData.baseX=currentRadius*Math.sin(theta);
          mesh.userData.baseZ=-currentRadius*Math.cos(theta);
          mesh.position.set(mesh.userData.baseX,0,mesh.userData.baseZ);
          mesh.rotation.set(0,-theta,0);
          mesh.scale.set(1,1,1);
          mesh.visible=true;
          mesh.material.uniforms.uFogDensity.value=.014;
        });
        meshes.filter(mesh=>mesh.userData.card.hidden).forEach(mesh=>mesh.visible=false);
        state.rotation=0;
        group.rotation.y=0;
        updateRotation(0);
        if(scrollTrigger){
          scrollTrigger.scroll(scrollTrigger.start);
          ScrollTrigger.update();
        }
      };
      relayoutVisible();
      const triggerUpdate=self=>updateRotation(self.progress);
      if(window.gsap&&window.ScrollTrigger){
        gsap.registerPlugin(ScrollTrigger);
        scrollTrigger=ScrollTrigger.create({trigger:'#work',start:()=>`top+=${Math.max(0,($('#holodrum-viewport').offsetTop||0)-86)} top`,end:'bottom bottom',scrub:1,onUpdate:triggerUpdate,onRefresh:triggerUpdate});
      } else {
        const onScroll=()=>{const r=$('#work').getBoundingClientRect(),range=Math.max(1,$('#work').offsetHeight-innerHeight),progress=Math.max(0,Math.min(1,-r.top/range));updateRotation(progress);};
        window.addEventListener('scroll',onScroll,{passive:true});onScroll();
      }
      updateRotation(scrollTrigger?scrollTrigger.progress:0);

      const moveToIndex=index=>{
        if(!visibleCount)return;
        index=(index+visibleCount)%visibleCount;
        const maxIndex = visibleCount === count ? visibleCount : Math.max(1, visibleCount - 1);
        const progress = index / maxIndex;
        if(scrollTrigger){
          const y=scrollTrigger.start+progress*(scrollTrigger.end-scrollTrigger.start);
          window.scrollTo({top:y,behavior:'smooth'});
        } else {
          const work=$('#work'),r=work.getBoundingClientRect();
          window.scrollTo({top:window.scrollY+r.top+progress*Math.max(1,work.offsetHeight-innerHeight),behavior:'smooth'});
        }
      };
      const currentVisibleIndex=()=>Math.max(0,visibleMeshes.findIndex(mesh=>mesh.userData.index===activeIndex));
      $('#holodrum-prev')?.addEventListener('click',()=>moveToIndex(currentVisibleIndex()-1));
      $('#holodrum-next')?.addEventListener('click',()=>moveToIndex(currentVisibleIndex()+1));

      const getIntersections=event=>{
        const rect=canvas.getBoundingClientRect();
        mouse.x=((event.clientX-rect.left)/rect.width)*2-1;
        mouse.y=-((event.clientY-rect.top)/rect.height)*2+1;
        raycaster.setFromCamera(mouse,camera);
        return raycaster.intersectObjects(meshes,false);
      };
      const resetHover=()=>{
        if(!hovered)return;
        const m=hovered;hovered=null;
        if(window.gsap&&!reduced){
          gsap.to(m.position,{x:m.userData.baseX,z:m.userData.baseZ,duration:.38,ease:'back.out(1.7)'});
          gsap.to(m.scale,{x:1,y:1,z:1,duration:.35,ease:'power2.out'});
          gsap.to(m.material.uniforms.uFocus,{value:.0,duration:.25});
        } else {m.position.x=m.userData.baseX;m.position.z=m.userData.baseZ;m.scale.setScalar(1);}
        canvas.style.cursor='grab';
      };
      canvas.addEventListener('pointermove',event=>{
        const hit=getIntersections(event).find(h=>!cards[h.object.userData.index].hidden);
        if(!hit){resetHover();return;}
        const mesh=hit.object;
        if(hovered!==mesh){resetHover();hovered=mesh;canvas.style.cursor='pointer';
          if(window.gsap&&!reduced){
            gsap.to(mesh.position,{x:mesh.userData.baseX-Math.sin(mesh.userData.theta)*1.25,z:mesh.userData.baseZ+Math.cos(mesh.userData.theta)*1.25,duration:.42,ease:'back.out(1.8)'});
            gsap.to(mesh.scale,{x:1.055,y:1.055,z:1.055,duration:.42,ease:'back.out(1.8)'});
            gsap.to(mesh.material.uniforms.uFocus,{value:1,duration:.25});
          }else{mesh.position.x=mesh.userData.baseX-Math.sin(mesh.userData.theta)*1.25;mesh.position.z=mesh.userData.baseZ+Math.cos(mesh.userData.theta)*1.25;mesh.scale.setScalar(1.055);}
        }
      },{passive:true});
      canvas.addEventListener('pointerleave',resetHover);
      const burstAndOpen=mesh=>{
        const card=cards[mesh.userData.index];
        if(window.gsap&&!reduced){
          const particleCount=950,positions=new Float32Array(particleCount*3),velocities=[];
          const origin=new THREE.Vector3();
          mesh.updateMatrixWorld(true);
          for(let i=0;i<particleCount;i++){
            const x=(Math.random()-.5)*cardW,y=(Math.random()-.5)*cardH;
            const p=new THREE.Vector3(x,y,.08).applyMatrix4(mesh.matrixWorld);
            positions.set([p.x,p.y,p.z],i*3);
            velocities.push(new THREE.Vector3((Math.random()-.5)*.18,(Math.random()-.5)*.18,(Math.random()*.22+.04)));
          }
          const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
          const mat=new THREE.PointsMaterial({color:0x68cfc8,size:.035,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false});
          const particles=new THREE.Points(geo,mat);scene.add(particles);
          mesh.visible=false;
          const start=performance.now(),duration=720;
          const animateBurst=now=>{
            const t=Math.min(1,(now-start)/duration),attr=geo.attributes.position;
            for(let i=0;i<particleCount;i++){
              const k=i*3,v=velocities[i];
              attr.array[k]+=v.x*(1+t*2.8);attr.array[k+1]+=v.y*(1+t*2.8);attr.array[k+2]+=v.z*(1+t*2.8);
            }
            attr.needsUpdate=true;mat.opacity=1-t;
            if(t<1)requestAnimationFrame(animateBurst);
            else{scene.remove(particles);geo.dispose();mat.dispose();mesh.visible=true;openModal(card);}
          };
          requestAnimationFrame(animateBurst);
        } else {openModal(card);}
      };
      canvas.addEventListener('click',event=>{
        const hit=getIntersections(event).find(h=>!cards[h.object.userData.index].hidden);
        if(hit)burstAndOpen(hit.object);
      });

      const resize=()=>{
        updateCamera();
      };
      window.addEventListener('resize',resize,{passive:true});
      const clock=new THREE.Clock();
      const render=()=>{
        raf=requestAnimationFrame(render);
        const dt=Math.min(clock.getDelta(),.04);
        if(hovered)hovered.material.uniforms.uFocus.value=Math.min(1,hovered.material.uniforms.uFocus.value+dt*2);
        renderer.render(scene,camera);
      };
      const visibility=()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else if(!raf)render();};
      document.addEventListener('visibilitychange',visibility);
      render();
      updateHUD(0);
      stage.dataset.webgl='ready';
      // Keep filtering coherent with the WebGL meshes.
      window.addEventListener('projects:filtered',()=>{
        relayoutVisible();
        if(scrollTrigger)ScrollTrigger.refresh();
      });
      window.addEventListener('beforeunload',()=>{
        cancelAnimationFrame(raf);scrollTrigger?.kill();
        meshes.forEach(m=>{m.geometry.dispose();m.material.uniforms.uMap.value.dispose();m.material.dispose();});
        renderer.dispose();
      },{once:true});
    } catch(error) {
      console.error('Holo-Drum initialization failed; revealing semantic project cards.',error);
      try { renderer?.dispose(); } catch (_) {}
      showHoloFallback(error);
    }
  };
  const bootHoloDrum = () => {
    if(window.THREE) { initHoloDrum(); return; }
    // Retry Three.js from an independent CDN before degrading to the semantic gallery.
    const retry=document.createElement('script');
    retry.src='https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.min.js';
    retry.onload=()=>initHoloDrum();
    retry.onerror=()=>showHoloFallback('Three.js could not be loaded from the primary or backup CDN.');
    document.head.appendChild(retry);
    window.setTimeout(()=>{if(!window.THREE&&!$('#holodrum-viewport')?.classList.contains('is-fallback'))showHoloFallback('Three.js loading timed out.');},9000);
  };
  if(document.readyState==='complete')bootHoloDrum();
  else window.addEventListener('load',bootHoloDrum,{once:true});

    const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
})();
