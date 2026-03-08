
        const themeBtn = document.getElementById('theme-btn');
        themeBtn.addEventListener('click', () => {
            const body = document.body;
            if(body.getAttribute('data-theme') === 'dark') { body.setAttribute('data-theme', 'light'); themeBtn.innerHTML = '<i class="fas fa-moon"></i>'; }
            else { body.setAttribute('data-theme', 'dark'); themeBtn.innerHTML = '<i class="fas fa-sun"></i>'; }
        });

        const sLanding = document.getElementById('landing'); const sInput = document.getElementById('input-section'); const sDash = document.getElementById('dashboard');
        document.getElementById('btn-start').addEventListener('click', () => { sLanding.style.display = 'none'; sInput.style.display = 'flex'; setTimeout(() => sInput.classList.add('visible'), 50); });

        const dropZone = document.getElementById('drop-zone'); const fileInput = document.getElementById('inp-photo'); const previewBox = document.getElementById('preview-box'); const previewImg = document.getElementById('preview-img');
        const defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2364748b'><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/></svg>";
        let photoDataRaw = defaultAvatar;

        dropZone.addEventListener('click', (e) => { if(e.target !== document.getElementById('btn-rm-photo')) fileInput.click(); });
        dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); }); dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
        dropZone.addEventListener('drop', (e) => { e.preventDefault(); dropZone.classList.remove('dragover'); if(e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]); });
        fileInput.addEventListener('change', () => { if(fileInput.files.length) handleFile(fileInput.files[0]); });
        document.getElementById('btn-rm-photo').addEventListener('click', (e) => { e.stopPropagation(); fileInput.value = ''; photoDataRaw = defaultAvatar; previewBox.classList.remove('active'); });

        function handleFile(file) {
            if(!file.type.startsWith('image/')) return;
            const reader = new FileReader(); reader.onload = (e) => { photoDataRaw = e.target.result; previewImg.src = photoDataRaw; previewBox.classList.add('active'); }; reader.readAsDataURL(file);
        }

        let app = { name: '', dob: null, isBday: false, nextBday: null, zodiac: '', yrs: 0, mos: 0, days: 0, tMos: 0, tWks: 0, tDays: 0, cdInt: null };
        const wishes = ["May your future be filled with happiness, success, and amazing opportunities.", "Wishing you a magnificent year ahead. Keep pushing boundaries.", "May this new chapter bring you extraordinary joy."];

        document.getElementById('details-form').addEventListener('submit', (e) => {
            e.preventDefault(); const n = document.getElementById('inp-name').value.trim(); const dStr = document.getElementById('inp-dob').value;
            if(!n || !dStr) return;
            app.name = n; app.dob = new Date(dStr); app.dob.setHours(0,0,0,0);
            processData();
            sInput.style.display = 'none'; sDash.style.display = 'flex'; setTimeout(() => sDash.classList.add('visible'), 50); window.scrollTo(0,0);
        });

        function processData() {
            const today = new Date(); today.setHours(0,0,0,0);
            let y = today.getFullYear() - app.dob.getFullYear(); let m = today.getMonth() - app.dob.getMonth(); let d = today.getDate() - app.dob.getDate();
            if(d < 0) { m--; d += new Date(today.getFullYear(), today.getMonth(), 0).getDate(); } if(m < 0) { y--; m += 12; } if(y < 0) {y=0;m=0;d=0;}
            app.yrs=y; app.mos=m; app.days=d;
            app.tDays = Math.max(0, Math.floor((today.getTime() - app.dob.getTime()) / 86400000)); app.tWks = Math.floor(app.tDays / 7); app.tMos = (y * 12) + m;
            app.isBday = (app.dob.getDate() === today.getDate() && app.dob.getMonth() === today.getMonth());
            let nb = new Date(today.getFullYear(), app.dob.getMonth(), app.dob.getDate()); if(today.getTime() > nb.getTime() && !app.isBday) nb.setFullYear(today.getFullYear()+1);
            app.nextBday = nb;
            const signs = ['Capricorn','Aquarius','Pisces','Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius']; const dates = [20,19,20,20,21,21,22,23,23,23,22,22];
            let zIdx = app.dob.getMonth(); if(app.dob.getDate() < dates[zIdx]) zIdx--; if(zIdx<0) zIdx=11; app.zodiac = signs[zIdx];
            renderDashboard();
        }

        function renderDashboard() {
            document.getElementById('nav-name').textContent = app.name; document.getElementById('nav-avatar').src = photoDataRaw; document.getElementById('dash-avatar').src = photoDataRaw;
            document.getElementById('dash-name').textContent = app.name; document.getElementById('dash-dob-txt').textContent = app.dob.toLocaleDateString('en-US', {month:'long', day:'numeric', year:'numeric'}); document.getElementById('dash-zodiac').textContent = app.zodiac;
            document.getElementById('st-age').innerHTML = `${app.yrs}<span style="font-size:0.8rem;color:var(--text-muted);font-weight:400">Y</span> ${app.mos}<span style="font-size:0.8rem;color:var(--text-muted);font-weight:400">M</span> ${app.days}<span style="font-size:0.8rem;color:var(--text-muted);font-weight:400">D</span>`;
            document.getElementById('st-mo').textContent = app.tMos.toLocaleString(); document.getElementById('st-wk').textContent = app.tWks.toLocaleString(); document.getElementById('st-day').textContent = app.tDays.toLocaleString();
            document.getElementById('f-heart').textContent = (app.tDays * Math.floor(Math.random()*20000 + 90000)).toLocaleString(); document.getElementById('f-sleep').textContent = (app.yrs / 3).toFixed(1); document.getElementById('f-space').textContent = (app.yrs * 584).toLocaleString();
            
            const mTitle = document.getElementById('dash-msg-title'); const mText = document.getElementById('dash-msg-text'); const cTitle = document.getElementById('cd-title');
            if(app.isBday) { mTitle.innerHTML = `Happy Birthday ${app.name} 🎉`; mText.textContent = wishes[Math.floor(Math.random()*wishes.length)]; cTitle.textContent = "Celebration Active Unil Midnight:"; startFx(); } 
            else { mTitle.innerHTML = `Welcome to your Dashboard`; mText.textContent = "All systems operational. Tracking temporal progress towards next milestone."; cTitle.textContent = "Time Until Next Birthday:"; document.getElementById('dash-cake').style.display = 'none'; }
            
            if(app.cdInt) clearInterval(app.cdInt);
            let targetMs = app.nextBday.getTime(); if(app.isBday) { let ed = new Date(); ed.setHours(23,59,59,999); targetMs = ed.getTime(); }
            app.cdInt = setInterval(() => { const diff = targetMs - new Date().getTime(); if(diff <= 0) { clearInterval(app.cdInt); return; } document.getElementById('cd-d').textContent = Math.floor(diff/86400000).toString().padStart(2,'0'); document.getElementById('cd-h').textContent = Math.floor((diff%86400000)/3600000).toString().padStart(2,'0'); document.getElementById('cd-m').textContent = Math.floor((diff%3600000)/60000).toString().padStart(2,'0'); document.getElementById('cd-s').textContent = Math.floor((diff%60000)/1000).toString().padStart(2,'0'); }, 1000);
            initGame();
        }

        document.getElementById('dash-cake').addEventListener('click', () => { for(let i=0; i<30; i++) setTimeout(addConfetti, Math.random()*500); });
        document.getElementById('btn-wa').addEventListener('click', () => { const txt = encodeURIComponent(app.isBday ? `🎉 Celebrating ${app.name}'s ${app.yrs}th Birthday!! 🎉` : `${app.name}'s Dashboard: Age ${app.yrs}, Zodiac ${app.zodiac}.`); window.open(`https://api.whatsapp.com/send?text=${txt}`); });
        document.getElementById('btn-copy').addEventListener('click', () => { navigator.clipboard.writeText(app.isBday ? `🎉 Happy Birthday to ${app.name}!! 🎉` : `${app.name}'s Dashboard: Age ${app.yrs}`).then(()=>alert('Copied!')); });
        document.getElementById('btn-audio').addEventListener('click', () => { if('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(document.getElementById('dash-msg-text').textContent); window.speechSynthesis.speak(u); } });

        document.getElementById('btn-dl-card').addEventListener('click', () => {
            const cvs = document.getElementById('gen-canvas'); const ctx = cvs.getContext('2d');
            const grd = ctx.createLinearGradient(0,0,1200,630); grd.addColorStop(0, '#0a0514'); grd.addColorStop(0.5, '#1e1432'); grd.addColorStop(1, '#0a0514'); ctx.fillStyle = grd; ctx.fillRect(0,0,1200,630);
            ctx.strokeStyle = '#8a2be2'; ctx.lineWidth = 15; ctx.strokeRect(30,30,1140,570); ctx.strokeStyle = '#00d2ff'; ctx.lineWidth = 4; ctx.strokeRect(50,50,1100,530);
            ctx.textAlign = 'center'; ctx.fillStyle = '#ff007f'; ctx.font = 'bold 50px sans-serif'; ctx.fillText(app.isBday ? 'BIRTHDAY CELEBRATION' : 'SAAS DASHBOARD', 600, 150);
            ctx.fillStyle = '#fff'; ctx.font = 'bold 100px sans-serif'; ctx.fillText(app.name.toUpperCase(), 600, 280);
            ctx.fillStyle = '#00d2ff'; ctx.font = '40px sans-serif'; ctx.fillText(`Age: ${app.yrs} | Zodiac: ${app.zodiac} | Days Lived: ${app.tDays.toLocaleString()}`, 600, 380);
            if(app.isBday) { ctx.fillStyle = '#ffd700'; ctx.font = 'italic 40px serif'; ctx.fillText('Wishing you happiness and success!', 600, 500); }
            const link = document.createElement('a'); link.download = `BDay_Card_${app.name}.png`; link.href = cvs.toDataURL('image/png'); link.click();
        });

        let gmScore = 0, gmInt = null, gmActive = false;
        function initGame() {
            const area = document.getElementById('game-area'); const sTxt = document.getElementById('mg-score'); const msg = document.getElementById('mg-done');
            area.innerHTML=''; gmScore=0; sTxt.textContent='0/10'; msg.style.display='none'; gmActive = true;
            gmInt = setInterval(() => {
                if(!gmActive) return; const b = document.createElement('div'); b.className = 'game-balloon';
                const col = ['#8a2be2','#ff007f','#00d2ff','#ffd700'][Math.floor(Math.random()*4)]; b.style.backgroundColor = col; b.style.borderBottomColor = col;
                b.style.left = Math.random()*90 + '%'; b.style.animationDuration = (Math.random()*2+3)+'s';
                b.onmousedown = () => { if(!gmActive) return; b.remove(); gmScore++; sTxt.textContent = `${gmScore}/10`; if(gmScore>=10) { gmActive=false; clearInterval(gmInt); area.innerHTML=''; msg.style.display='block'; for(let i=0;i<15;i++) setTimeout(addConfetti, Math.random()*300); } };
                area.appendChild(b); setTimeout(()=>b.remove(), 5000);
            }, 800);
        }

        const domFx = document.getElementById('dom-fx'); const cCanvas = document.getElementById('fx-canvas'); const cCtx = cCanvas.getContext('2d'); let fwArray = [], fwReq = null;
        function startFx() { setInterval(addConfetti, 100); setInterval(addDomBalloon, 1500); initFW(); }
        function addConfetti() { const e = document.createElement('div'); e.className = 'confetti'; e.style.top = '-20px'; e.style.left = Math.random()*100+'vw'; e.style.width = (Math.random()*8+5)+'px'; e.style.height = (Math.random()*15+8)+'px'; e.style.backgroundColor = ['#8a2be2','#ff007f','#00d2ff','#ffd700'][Math.floor(Math.random()*4)]; e.style.transform = `skew(${Math.random()*20}deg)`; e.style.animationDuration = (Math.random()*3+2)+'s'; domFx.appendChild(e); setTimeout(()=>e.remove(), 5000); }
        function addDomBalloon() { const e = document.createElement('div'); e.className = 'float-balloon'; e.style.bottom = '-80px'; e.style.width = '50px'; e.style.height = '60px'; e.style.left = Math.random()*100+'vw'; const col = ['#8a2be2','#ff007f','#00d2ff'][Math.floor(Math.random()*3)]; e.style.backgroundColor = col; e.style.borderBottomColor = col; e.style.boxShadow = 'inset -5px -5px 10px rgba(0,0,0,0.2)'; e.style.animationDuration = (Math.random()*5+6)+'s'; domFx.appendChild(e); setTimeout(()=>e.remove(), 11000); }
        
        function initFW() { cCanvas.width = window.innerWidth; cCanvas.height = window.innerHeight; window.addEventListener('resize', ()=>{cCanvas.width=window.innerWidth; cCanvas.height=window.innerHeight;}); fwLoop(); }
        class FW { constructor() { this.x = Math.random()*cCanvas.width; this.y = cCanvas.height; this.tx = Math.random()*cCanvas.width; this.ty = Math.random()*cCanvas.height/2; this.ang = Math.atan2(this.ty-this.y, this.tx-this.x); this.sp = 3; this.pts = []; this.hue = Math.random()*360; this.dead = false; this.dist = Math.hypot(this.tx-this.x, this.ty-this.y); } upd() { const vx = Math.cos(this.ang)*this.sp, vy = Math.sin(this.ang)*this.sp; this.sp *= 1.05; this.x+=vx; this.y+=vy; if(Math.hypot(this.x-this.tx, this.y-this.ty) < 10) { this.dead=true; for(let i=0;i<40;i++) this.pts.push(new PT(this.x, this.y, this.hue)); } } draw() { cCtx.fillStyle=`hsl(${this.hue}, 100%, 60%)`; cCtx.beginPath(); cCtx.arc(this.x,this.y,2,0,Math.PI*2); cCtx.fill(); } }
        class PT { constructor(x,y,h) { this.x=x;this.y=y;this.h=h; this.a=Math.random()*Math.PI*2; this.s=Math.random()*6+2; this.f=0.95; this.g=0.5; this.al=1; this.d=Math.random()*0.02+0.01; } upd() { this.s*=this.f; this.x+=Math.cos(this.a)*this.s; this.y+=Math.sin(this.a)*this.s+this.g; this.al-=this.d; } draw(ctx) { ctx.fillStyle=`hsla(${this.h},100%,60%,${this.al})`; ctx.beginPath(); ctx.arc(this.x,this.y,1.5,0,Math.PI*2); ctx.fill(); } }
        
        let ptsGlob = [];
        function fwLoop() {
            fwReq = requestAnimationFrame(fwLoop); cCtx.globalCompositeOperation = 'destination-out'; cCtx.fillStyle = 'rgba(0,0,0,0.1)'; cCtx.fillRect(0,0,cCanvas.width,cCanvas.height); cCtx.globalCompositeOperation = 'lighter';
            if(Math.random()<0.03) fwArray.push(new FW());
            fwArray.forEach((f,i)=>{ f.draw(); f.upd(); if(f.dead) { ptsGlob.push(...f.pts); fwArray.splice(i,1); } });
            ptsGlob.forEach((p,i)=>{ p.draw(cCtx); p.upd(); if(p.al<=0) ptsGlob.splice(i,1); });
        }
   