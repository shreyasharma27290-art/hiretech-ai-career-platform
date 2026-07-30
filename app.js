let curRole = 'candidate'; 
let activeScoreTimer = null;
let curNlpLang = 'eng';

window.onload = () => { 
    const jd = document.getElementById('jdInput');
    if (jd) jd.value = "Looking for Senior Full-Stack Python Engineer."; 
};

/* --- FEATURE 1: CORPORATE THEME SWITCHER --- */
function switchCorporateTheme(btn, themeName) {
    document.querySelectorAll('.thm-btn').forEach(b => { if(b.parentElement === btn.parentElement) b.classList.remove('active'); });
    btn.classList.add('active');
    document.body.setAttribute('data-theme', themeName);
    showToast(`✓ Theme Applied: Switched to ${themeName.toUpperCase()} corporate UI mode.`);
}

/* --- FEATURE 3: VERNACULAR NLP TOGGLE --- */
function switchVernacularNlp(btn, langCode) {
    document.querySelectorAll('.thm-btn').forEach(b => { if(b.parentElement === btn.parentElement) b.classList.remove('active'); });
    btn.classList.add('active');
    curNlpLang = langCode;
    
    let greeting = "Hello! I am HireBot v23.0 Coach. Ready to audit your portfolio!";
    if(langCode === 'hinglish') {
        greeting = "Namaste Aarav! Mai HireBot hun. Aapka resume analysis ready hai. Koi question poochein!";
    } else if(langCode === 'hindi') {
        greeting = "नमस्ते आरव! मैं हायरबॉट हूँ। आपका रेज़्यूमे विश्लेषण तैयार है। कोई भी प्रश्न पूछें!";
    }
    appendBubble(greeting, 'ai');
    speakOut(greeting);
    showToast(`🌐 NLP Language Switched to ${langCode.toUpperCase()}`);
}

/* --- FEATURE 4: ATS KILL SWITCH DEMO --- */
function testAtsParserLayout(type) {
    const demo = document.getElementById('atsXraySplitDemo');
    if (!demo) return;
    if(type === 'clean') {
        demo.style.display = 'block';
        demo.style.borderColor = 'var(--primary)';
        demo.innerHTML = `
            <div class="split-header" style="background:var(--primary); color:#000;"><span>✓ LEGACY TALEO 2012 PARSER HEALTHY STREAM</span><span>100% PARSEABLE</span></div>
            <div class="split-body" style="color:var(--text-main);">
                [PARSER_DUMP]: Extracted single-column text stream.<br>
                [SUCCESS]: All mandatory headings found: Experience, Skills, Education.<br>
                [VERDICT]: <strong style="color:#000; background:var(--primary); padding:2px 6px;">100% ENTERPRISE COMPATIBLE ACCEPTED</strong>
            </div>
        `;
        showToast("🟢 Single-Column CV verified passed!");
    } else {
        demo.style.display = 'block';
        demo.style.borderColor = 'var(--danger)';
        demo.innerHTML = `
            <div class="split-header"><span>⚠️ LEGACY TALEO 2012 PARSER X-RAY ERROR</span><span>CRITICAL KILL-SWITCH</span></div>
            <div class="split-body">
                [PARSER_DUMP]: Scanned flattened graphic canvas.<br>
                [ERROR]: Extracted multi-column table horizontally: "Experience Skills Education Senior Python 2024 Null"<br>
                [VERDICT]: <strong style="color:#fff; background:var(--danger); padding:2px 6px;">75% UNPARSEABLE HAZARD REJECTED</strong>
            </div>
        `;
        showToast("🔴 Canva Graphic CV flagged parsing hazard!");
    }
}

/* --- FEATURE 5: EXPORT PPT --- */
function exportCapstonePptBlueprint() {
    const element = document.createElement('a');
    const file = new Blob([`# HIRETECH AI v23.0 CAPSTONE PPT BLUEPRINT\n\nSlide 1: Title (HireTech Enterprise AI Suite)\nSlide 2: Problem Statement (75% ATS Rejection Rate)\nSlide 3: Candidate Features (11 Pillars + NEW Live Collab)\nSlide 4: HR & Fraud Suite (9 Pillars)\nSlide 5: Super Admin Governance Console (9 Modules)\nSlide 6: Standout AI Architecture (8 Models)\nSlide 7: Security & 2FA Encryption (AES-256 GCM)\nSlide 8: Conclusion & Y-Combinator Seed Benchmark (8.8/10)`], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "HireTech_Capstone_PPT_Blueprint.txt";
    document.body.appendChild(element); element.click(); element.remove();
    showToast("📥 Exported Capstone PPT Slide Blueprint!");
}



/* --- FIX: DOWNLOAD ATS REPORT DEMO PDF/TXT --- */
function triggerActualPdfDownload() {
    const report = `HIRETECH AI - ATS REPORT\n\nCandidate: Demo User\nATS Score: 92/100\nStrengths:\n- Quantified project impact\n- Strong technical keywords\n- Clean single-column resume layout\n\nImprovement Suggestions:\n- Add SQL and Power BI if targeting data roles\n- Keep resume concise and ATS-friendly\n- Add GitHub and live project links\n\nNote: This is a frontend prototype demo report.`;
    const element = document.createElement('a');
    const file = new Blob([report], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'HireTech_ATS_Report_Demo.txt';
    document.body.appendChild(element);
    element.click();
    element.remove();
    showToast('📥 Downloaded demo ATS report!');
}

function showToast(msg) {
    const box = document.getElementById('toastBox');
    if (!box) return;
    const div = document.createElement('div'); 
    div.className = 'toast-item';
    div.innerHTML = `<span>⚡</span><div>${msg}</div>`;
    box.appendChild(div);
    setTimeout(() => div.remove(), 3500);
}

function switchPortal(id) {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.portal-section').forEach(s => s.classList.remove('active'));
    
    const map = {
        'candidate': 0, 'hr': 1, 'admin': 2, 'ai': 3, 'security': 4, 'premium': 5
    };
    const idx = map[id] || 0;
    document.querySelectorAll('.nav-btn')[idx]?.classList.add('active');
    document.getElementById('portal-' + id)?.classList.add('active');
}

function handleResumeUpload(e) { 
    if(e.target.files.length>0) showToast(`✓ Ingested ${e.target.files[0].name} into FileReader RAM!`); 
}

function executeCandidateScoring() {
    const box = document.getElementById('candidateResultsBox');
    if (!box) return;
    box.style.display = 'block';
    let c = 0; 
    if(activeScoreTimer) clearInterval(activeScoreTimer);
    activeScoreTimer = setInterval(() => { 
        c+=92/30; 
        if(c>=92){c=92;clearInterval(activeScoreTimer);} 
        const final = document.getElementById('finalScoreText');
        const circle = document.getElementById('scoreCircle');
        const p1 = document.getElementById('p1Bar'); const p2 = document.getElementById('p2Bar'); const p3 = document.getElementById('p3Bar');
        const p1v = document.getElementById('p1Val'); const p2v = document.getElementById('p2Val'); const p3v = document.getElementById('p3Val');
        
        if (final) final.innerText = Math.round(c)+'%';
        if (circle) circle.style.strokeDashoffset = 565.48-(c/100)*565.48;
        if (p1) p1.style.width = c + '%';
        if (p2) p2.style.width = c + '%';
        if (p3) p3.style.width = '100%';
        if (p1v) p1v.innerText = Math.round(c)+'%';
        if (p2v) p2v.innerText = Math.round(c-4)+'%';
    }, 25);
    showToast("✓ Mathematical 5-Pillar ATS calculation executed!");
}

function openAiOptimizerWorkingStudio() {
    const m = document.getElementById('actionModal');
    const content = document.getElementById('actionModalContent');
    if (!m || !content) return;
    content.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3 style="color:var(--text-main); font-size:1.4rem; margin-bottom:1rem;">✨ AI Resume Optimizer Working Console</h3>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.25rem;">Autonomously cross-examines missing target JD terms and injects them into quantified experience bullet points:</p>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1rem; font-size:0.85rem; margin-bottom:1.5rem; text-align:left;">
            <div style="background:var(--bg-main); padding:1rem; border-radius:8px; border:1px solid var(--border);">
                <strong style="color:var(--danger); display:block; margin-bottom:6px;">❌ Baseline Resume Bullets:</strong>
                "Built scalable backend microservices using Python."
            </div>
            <div style="background:var(--bg-main); padding:1rem; border-radius:8px; border:1px solid var(--primary);">
                <strong style="color:var(--primary); display:block; margin-bottom:6px;">✨ AI Optimized Bullets:</strong>
                "Architected fault-tolerant backend microservices using <strong>Python FastAPI</strong> and <strong>AWS EKS Docker containers</strong>, slashing latency 35%."
            </div>
        </div>
        <button class="btn-main" onclick="applyAiOptimization()">⚡ Apply Optimization to Live CV Buffer</button>
    `;
    m.style.display = 'flex';
}

function applyAiOptimization() {
    closeActionModal();
    const badge = document.getElementById('candScoreBadge');
    if (badge) badge.innerText = 'ATS Score: 98/100';
    executeCandidateScoring();
    showToast("🎉 Optimization Applied! Composite ATS score upgraded to 98%!");
}

function openCoverLetterDraftStudio() {
    const m = document.getElementById('actionModal');
    const content = document.getElementById('actionModalContent');
    if (!m || !content) return;
    content.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3 style="color:var(--text-main); font-size:1.4rem; margin-bottom:1rem;">✉️ Customized WYSIWYG Cover Letter Studio</h3>
        <div style="background:var(--bg-main); padding:1.5rem; border-radius:12px; border:1px dashed var(--primary); font-family:var(--font-mono); font-size:0.92rem; color:var(--text-muted); text-align:left; margin-bottom:1.5rem; line-height:1.6;">
            "Respected Hiring Manager @ TechCorp,<br><br>I am writing to express enthusiastic interest in the Senior Full-Stack Python Architect opportunity. My analyzed CV verified a 94% vector alignment with your cloud goals. Having migrated 45+ microservices to Kubernetes clusters, I am eager to spearhead your 99.99% uptime objectives!"
        </div>
        <div style="display:flex; gap:1rem;">
            <button class="btn-outline" style="flex:1;" onclick="showToast('📋 Cover letter copied to clipboard!')">📋 Copy Draft</button>
            <button class="btn-main" style="flex:1;" onclick="triggerActualLetterDownload()">📥 Download DOCX</button>
        </div>
    `;
    m.style.display = 'flex';
}

function triggerActualLetterDownload() {
    closeActionModal();
    const element = document.createElement('a');
    const file = new Blob(["HireTech Personalized Cover Letter Draft\n\nRespected Hiring Team...\n\nSincerely, Aarav Sharma"], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "Aarav_Sharma_Personalized_Cover_Letter.doc";
    document.body.appendChild(element); element.click(); element.remove();
    showToast("✓ Custom Cover Letter DOC downloaded!");
}

function triggerActualGdprFileExport() {
    const element = document.createElement('a');
    const file = new Blob([JSON.stringify({candidate: "Aarav Sharma", email: "aarav@gmail.com", encrypted_blob: "AES256_GCM_OK", dpdp_compliant: true}, null, 2)], {type: 'application/json'});
    element.href = URL.createObjectURL(file);
    element.download = "HireTech_GDPR_PII_Archive.json";
    document.body.appendChild(element); element.click(); element.remove();
    showToast("✓ GDPR PII Candidate Archive exported!");
}

function openMockInterviewStudio() {
    const m = document.getElementById('actionModal');
    const content = document.getElementById('actionModalContent');
    if (!m || !content) return;
    content.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3 style="color:var(--text-main); font-size:1.4rem; margin-bottom:1rem;">🎯 AI Mock Interview Probing Studio</h3>
        <div style="background:var(--bg-main); padding:1.25rem; border-radius:10px; text-align:left; margin-bottom:1.5rem;">
            <span style="color:var(--cyan); font-weight:800; font-size:0.75rem;">QUESTION 1 OF 3 (TECHNICAL DOMAIN):</span>
            <h4 style="color:var(--text-main); font-size:1.15rem; margin:0.4rem 0;">"Explain how you manage Kubernetes cluster autoscaling under sudden traffic spikes."</h4>
            <p style="color:var(--text-muted); font-size:0.88rem; margin-top:0.5rem;">💡 <em>STAR Method Tip:</em> Mention AWS Karpenter and pod resource limits.</p>
        </div>
        <button class="btn-main" onclick="closeActionModal(); showToast('✓ Spoken practice recorded. Clarity: 96%!')">🎤 Practice Verbal Answer</button>
    `;
    m.style.display = 'flex';
}

function openHrQgenDrawer(name, skills) {
    const drw = document.getElementById('sideDrawer');
    const content = document.getElementById('sideDrawerContent');
    if (!drw || !content) return;
    content.innerHTML = `
        <div style="background:var(--bg-main); padding:1rem; border-radius:10px; margin-bottom:1.5rem;">
            <strong style="color:var(--text-main);">Candidate Claim:</strong> ${name}<br>
            <span style="font-size:0.85rem; color:var(--primary);">Verified Competencies: ${skills.join(', ')}</span>
        </div>
        <h4 style="color:var(--text-main); margin-bottom:1rem;">Targeted Probing Questions (Mod 5):</h4>
        <div style="display:flex; flex-direction:column; gap:0.85rem; font-size:0.9rem; color:var(--text-muted);">
            <div style="background:var(--bg-card); padding:1rem; border-radius:8px; border:1px solid var(--border);"><strong style="color:var(--text-main); display:block;">1. ${skills[0]} Probing:</strong> "How do you handle zero-downtime schema migrations?"</div>
            <div style="background:var(--bg-card); padding:1rem; border-radius:8px; border:1px solid var(--border);"><strong style="color:var(--text-main); display:block;">2. ${skills[1]} Probing:</strong> "Explain dependency injection validation cycles."</div>
            <div style="background:var(--bg-card); padding:1rem; border-radius:8px; border:1px solid var(--border);"><strong style="color:var(--text-main); display:block;">3. ${skills[2] || 'System Arch'} Probing:</strong> "How do you mitigate distributed cache stampedes?"</div>
        </div>
        <button class="btn-main" style="margin-top:2rem;" onclick="closeHrDrawer(); showToast('✓ HR Rubric attached to screening notes!')">Attach Rubric to HR File</button>
    `;
    drw.style.display = 'block';
}

function closeHrDrawer() { 
    const drw = document.getElementById('sideDrawer'); 
    if (drw) drw.style.display = 'none'; 
}

function openHrEmailConsole(type, toEmail, name) {
    const m = document.getElementById('actionModal');
    const content = document.getElementById('actionModalContent');
    if (!m || !content) return;
    content.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3 style="color:var(--text-main); font-size:1.4rem; margin-bottom:1rem;">✉️ Corporate Email Client Console (Mod 6)</h3>
        <div style="text-align:left; font-size:0.88rem; display:flex; flex-direction:column; gap:0.75rem; margin-bottom:1.5rem;">
            <div style="background:var(--bg-main); padding:0.75rem 1rem; border-radius:8px;"><span>To:</span> <strong style="color:var(--text-main);">${toEmail} (${name})</strong></div>
            <div style="background:var(--bg-main); padding:0.75rem 1rem; border-radius:8px;"><span>Subject:</span> <strong style="color:var(--cyan);">${type} - Senior Cloud Architect @ TechCorp</strong></div>
            <textarea class="form-control" style="min-height:140px; margin-bottom:0;">Dear ${name},\n\nWe reviewed your verified ATS major project profile (94.2% Match). We are delighted to formally invite you for the Technical Architecture round this Thursday at 10:00 AM IST.\n\nBest Regards,\nCorporate Recruitment Team</textarea>
        </div>
        <button class="btn-main" style="background:var(--info); color:#fff;" onclick="closeActionModal(); showToast('✓ Corporate ${type} Email dispatched via SendGrid API!')">📤 Dispatch Corporate Email</button>
    `;
    m.style.display = 'flex';
}

function verifyCompanyWorkflow(id, compName, action) {
    const actionsEl = document.getElementById('comp' + id + 'Actions');
    const badge = document.getElementById('adminPendingBadge');
    if (action === 'Approve') {
        if (actionsEl) actionsEl.innerHTML = '<span class="badge badge-green">✓ Approved Verified</span>';
        showToast(`✓ Company Verified: ${compName} onboarding authorized!`);
    } else {
        if (actionsEl) actionsEl.innerHTML = '<span class="badge badge-red">✕ Rejected</span>';
        showToast(`✕ Company Rejected: ${compName} license denied.`);
    }
    if (badge) badge.innerText = '1 Pending';
}

function triggerFakeAccountBlocker() {
    const cnt = document.getElementById('adminCandCount');
    if (cnt) cnt.innerText = '10,436';
    showToast("🚫 Security Action Fired: Scrubbed 14 malicious bot IP accounts!");
}

function openComplaintDeskModal() {
    const m = document.getElementById('actionModal');
    const content = document.getElementById('actionModalContent');
    if (!m || !content) return;
    content.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3 style="color:var(--text-main); font-size:1.4rem; margin-bottom:1rem;">📋 Candidate Grievance & Report Desk</h3>
        <div style="background:var(--bg-main); padding:1.5rem; border-radius:12px; text-align:center; margin-bottom:1.5rem;">
            <span style="font-size:2.5rem;">🛡️</span>
            <h4 style="color:var(--primary); margin:0.4rem 0;">0 Active Unresolved Grievances</h4>
            <p style="color:var(--text-muted); font-size:0.88rem;">All candidate complaints and employer reports moderated within 2-hour SLA.</p>
        </div>
        <button class="btn-outline" style="width:100%;" onclick="closeActionModal(); showToast('✓ Audit ticket logged.')">Download Compliance Ticket</button>
    `;
    m.style.display = 'flex';
}

function openSubscriptionEditorStudio() {
    const m = document.getElementById('actionModal');
    const content = document.getElementById('actionModalContent');
    if (!m || !content) return;
    content.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3 style="color:var(--text-main); font-size:1.4rem; margin-bottom:1rem;">💎 Tier License & SLA Matrix Studio</h3>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.25rem;">Configure platform access allocations for academic & corporate groups:</p>
        <div style="display:flex; flex-direction:column; gap:0.75rem; text-align:left; margin-bottom:1.5rem; font-size:0.9rem;">
            <div style="background:var(--bg-main); padding:1rem; border-radius:8px; display:flex; justify-content:space-between;"><span>Academic Seeker Tier:</span><strong style="color:var(--primary);">Unlimited AI Access (₹0)</strong></div>
            <div style="background:var(--bg-main); padding:1rem; border-radius:8px; display:flex; justify-content:space-between;"><span>Corporate Recruiter Tier:</span><strong style="color:var(--cyan);">100 Batch CV Limit</strong></div>
        </div>
        <button class="btn-main" onclick="closeActionModal(); showToast('✓ Tier matrix synchronized!')">Save License Matrix</button>
    `;
    m.style.display = 'flex';
}

function openBlogCmsPublicationStudio() {
    const m = document.getElementById('actionModal');
    const content = document.getElementById('actionModalContent');
    if (!m || !content) return;
    content.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3 style="color:var(--text-main); font-size:1.4rem; margin-bottom:1rem;">📝 Official Career Blog CMS Studio</h3>
        <input type="text" class="form-control" style="margin-bottom:0.75rem;" placeholder="Article Title (e.g. Bypassing Legacy Enterprise ATS Parsers)">
        <textarea class="form-control" style="min-height:120px; margin-bottom:1.25rem;" placeholder="Write career guidance whitepaper markdown..."></textarea>
        <button class="btn-main" style="background:var(--gold); color:#000;" onclick="closeActionModal(); showToast('🚀 Published new career whitepaper to official CMS!')">🚀 Publish Article to Official Blog</button>
    `;
    m.style.display = 'flex';
}

function trigger2faActivationStudio() {
    const b = document.getElementById('btnToggle2fa');
    if (!b) return;
    if(b.innerText === 'Enable 2FA') {
        b.innerText = '🟢 2FA Active'; 
        b.style.background = 'var(--primary)'; 
        b.style.color = '#000';
        const txt = document.getElementById('twoFaStatusText');
        if (txt) txt.innerHTML = '<strong style="color:#00ff66;">✓ FIDO2 Time-based OTP Authenticator Enforced</strong>';
        showToast("🛡️ Security Policy Updated: Two-Factor Authentication enforced!");
    } else {
        b.innerText = 'Enable 2FA'; 
        b.style.background = 'transparent'; 
        b.style.color = '#fff';
        const txt = document.getElementById('twoFaStatusText');
        if (txt) txt.innerText = 'Time-based OTP authenticator enforcement.';
        showToast("2FA Disabled.");
    }
}

function openPortfolioGeneratorStudio() {
    const m = document.getElementById('actionModal');
    const content = document.getElementById('actionModalContent');
    if (!m || !content) return;
    content.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3 style="color:var(--text-main); font-size:1.4rem; margin-bottom:1rem;">🌐 Personal Digital Showcase Generator</h3>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.25rem;">Generated public digital portfolio URL:</p>
        <div style="background:var(--bg-main); border:2px solid var(--primary); padding:1rem; border-radius:10px; font-family:var(--font-mono); font-size:1.05rem; color:var(--primary); margin-bottom:1.5rem;">
            https://hiretech.ai/portfolio/aarav-sharma-devops
        </div>
        <button class="btn-main" onclick="closeActionModal(); showToast('📋 Showcase URL copied to clipboard!')">📋 Copy Showcase Link</button>
    `;
    m.style.display = 'flex';
}

function setTrackerActive(elem, stepName) {
    document.querySelectorAll('.kanban-step').forEach(s => s.classList.remove('active'));
    elem.classList.add('active');
    showToast(`✓ Application Tracker Fired: Advanced to ${stepName} stage!`);
}

function closeActionModal() { 
    const m = document.getElementById('actionModal'); 
    if (m) m.style.display = 'none'; 
}

function openAuthModal() { 
    const m = document.getElementById('authModal'); 
    if (m) m.style.display='flex'; 
}
function closeAuthModal() { 
    const m = document.getElementById('authModal'); 
    if (m) m.style.display='none'; 
}
function switchRole(r) { 
    curRole = r; 
    showToast(`Role switched to ${r.toUpperCase()}`); 
}
function simulateAuthSuccess() { 
    closeAuthModal(); 
    const inp = document.getElementById('authEmailInput');
    let u = (inp && inp.value) ? inp.value.split('@')[0] : 'User';
    const roleTxt = document.getElementById('activeRoleText');
    if (roleTxt) roleTxt.innerText = `🟢 Logged in: ${u} (${curRole.toUpperCase()})`; 
    showToast(`🎉 Signed in successfully via 2FA! Permissions loaded for ${curRole.toUpperCase()}`); 
}

function toggleChatbot() { 
    const w = document.getElementById('chatWindow'); 
    if (!w) return;
    w.style.display = (w.style.display==='flex') ? 'none' : 'flex'; 
}
function handleChatFileUpload(e) { 
    if(e.target.files.length > 0) { 
        appendBubble(`📎 Attached: ${e.target.files[0].name}`, 'user'); 
        setTimeout(() => { appendBubble("✓ Parsed CV buffer!", 'ai'); }, 700); 
    } 
}

function handsFreeVoiceAssistant() {
    let promptText = "🎙️ Speak or type query to HireBot:";
    if(curNlpLang === 'hinglish') promptText = "🎙️ Hinglish me poochiye (e.g. 'Mera ATS score kaise badhaun?'):";
    if(curNlpLang === 'hindi') promptText = "🎙️ हिंदी में पूछें (उदा. 'मेरा स्कोर कैसे सुधारें?'):";
    
    let q = prompt(promptText, "Mera ATS score kaise badhaun?");
    if(!q) return;
    appendBubble(`🎙️ "${q}"`, 'user');
    
    setTimeout(() => {
        let verbalReply = "Your profile is doing great! To boost your score, incorporate missing skills.";
        if(curNlpLang === 'hinglish') verbalReply = "Aarav, aapka resume structure solid hai, par Senior Cloud roles ke liye Docker aur Kubernetes keywords miss ho rahe hain!";
        if(curNlpLang === 'hindi') verbalReply = "आरव, आपका रेज़्यूमे ढांचा मजबूत है, लेकिन सीनियर क्लाउड भूमिकाओं के लिए डॉकर कौशल गायब हैं!";
        
        appendBubble(verbalReply, 'ai');
        speakOut(verbalReply);
    }, 700);
}

function sendChat() { 
    const i = document.getElementById('chatInput'); 
    if(!i || !i.value.trim()) return; 
    appendBubble(i.value.trim(),'user'); 
    i.value=''; 
}
function appendBubble(m, s) { 
    const b = document.getElementById('chatBody'); 
    if (!b) return;
    const d = document.createElement('div'); 
    d.className='chat-bubble bubble-'+s; 
    d.innerHTML=m; 
    b.appendChild(d); 
    b.scrollTop=b.scrollHeight; 
}
function speakOut(txt) { 
    if('speechSynthesis' in window) { 
        window.speechSynthesis.cancel(); 
        const u = new SpeechSynthesisUtterance(txt); 
        window.speechSynthesis.speak(u); 
    } 
}

/* ============ NEW FEATURE: LIVE COLLABORATIVE RESUME EDITOR ============ */
function simulateLiveCollabEdit() {
    const resumeArea = document.getElementById('collabResume');
    const liveView = document.getElementById('collabLiveView');
    const status = document.getElementById('collabStatus');
    
    if (!resumeArea || !liveView) {
        showToast("Collaborative editor not available in this view.");
        return;
    }
    
    // Simulate partner editing
    const original = resumeArea.value;
    const enhanced = original + "\n• Added: Optimized CI/CD pipelines with GitHub Actions (98% uptime)";
    
    resumeArea.value = enhanced;
    
    liveView.innerHTML = enhanced.replace(/\n/g, '<br>') + 
        `<br><span style="color:#06b6d4; font-size:0.75rem;">[Mentor just added bullet]</span>`;
    
    if (status) {
        status.innerHTML = '🟢 Synced with 3 collaborators (live)';
        status.style.color = 'var(--cyan)';
    }
    
    showToast("🔥 Live sync complete! Your resume updated in real-time.");
    
    // Auto-update ATS score hint
    setTimeout(() => {
        const badge = document.getElementById('candScoreBadge');
        if (badge) badge.innerText = 'ATS Score: 97/100';
        showToast("Collaborative edit improved ATS by +5%");
    }, 1800);
}

function startCollabSession() {
    const liveView = document.getElementById('collabLiveView');
    const status = document.getElementById('collabStatus');
    
    if (!liveView) return;
    
    liveView.style.border = '2px solid var(--cyan)';
    liveView.innerHTML = `
        <strong style="color:#06b6d4">🔴 LIVE SESSION ACTIVE</strong><br>
        • Mentor (Priya): "Add AWS EKS experience"<br>
        • Coach (Rahul): "Quantify impact 35% → 72%"<br>
        <span style="font-size:0.7rem; color:#10b981;">3 users connected • Typing...</span>
    `;
    
    if (status) {
        status.innerHTML = '🔴 LIVE: 4 collaborators editing together';
        status.style.color = '#06b6d4';
    }
    
    showToast("🚀 Live collaborative session started! (WebSocket simulation)");
    
    // Simulate periodic updates
    setTimeout(() => {
        if (liveView && liveView.innerHTML.includes('LIVE')) {
            liveView.innerHTML += `<br><span style="color:#f59e0b;">[AI Coach]: Suggestion applied successfully</span>`;
            showToast("Mentor applied a live suggestion!");
        }
    }, 4200);
    
    // Bonus: Boost score
    setTimeout(() => {
        const badge = document.getElementById('candScoreBadge');
        if (badge) badge.innerText = 'ATS Score: 99/100';
    }, 6500);
}

/* ============ NEW FEATURE: COMMUNICATION SKILLS + MISSING COURSES (MODULE 13) ============ */

// Practice Communication Skills
function practiceCommunicationSkill(skillId) {
    const m = document.getElementById('actionModal');
    const content = document.getElementById('actionModalContent');
    if (!m || !content) return;

    let title = '';
    let body = '';

    if (skillId === 1) {
        title = '🎤 Public Speaking & Clarity Practice';
        body = `
            <div style="background:var(--bg-main); padding:1rem; border-radius:8px; margin-bottom:1rem;">
                <strong style="color:#06b6d4;">Practice Prompt:</strong><br>
                "Tell me about yourself in 60 seconds for a Software Engineer role."
            </div>
            <button class="btn-main" onclick="startVoicePractice(1); closeActionModal();" style="background:#06b6d4; margin-bottom:0.5rem;">🎤 Start Voice Recording (Simulated)</button>
            <p style="font-size:0.8rem; color:var(--text-muted);">Tip: Speak clearly, use STAR method, maintain eye contact with camera.</p>
        `;
    } else if (skillId === 2) {
        title = '✉️ Professional Email Writing Drill';
        body = `
            <div style="background:var(--bg-main); padding:1rem; border-radius:8px; margin-bottom:1rem; font-size:0.9rem;">
                <strong>Write a follow-up email after a technical interview.</strong><br><br>
                <textarea class="form-control" id="emailPracticeArea" style="height:90px; font-size:0.85rem;">Subject: Thank you for the interview - Aarav Sharma<br><br>Dear Hiring Manager,</textarea>
            </div>
            <button class="btn-main" onclick="submitEmailDrill(); closeActionModal();" style="background:#06b6d4;">✅ Submit & Get AI Feedback</button>
        `;
    }

    content.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3 style="color:var(--text-main); font-size:1.35rem; margin-bottom:1rem;">${title}</h3>
        ${body}
    `;
    m.style.display = 'flex';
}

function startVoicePractice(type) {
    showToast("🎤 Voice practice started! (Simulated)");
    
    // Simulate recording + feedback
    setTimeout(() => {
        const feedback = (type === 1) 
            ? "Excellent clarity! You used 3 strong action verbs. Score: 87/100. Suggestion: Add 1 more quantifiable achievement."
            : "Good structure. Try to sound more confident.";
        
        showToast("✅ Practice complete: " + feedback);
        
        // Update progress
        updateCommunicationProgress(type);
    }, 1800);
}

function submitEmailDrill() {
    const area = document.getElementById('emailPracticeArea');
    let text = area ? area.value : '';
    
    showToast("📧 Email submitted for analysis...");
    
    setTimeout(() => {
        showToast("✅ AI Feedback: Strong subject line. Add specific interview reference. Overall: 91/100");
        updateCommunicationProgress(2);
    }, 1400);
}

function updateCommunicationProgress(skillType) {
    let barId = '';
    let progId = '';
    let increase = 12;

    if (skillType === 1) {
        barId = 'comm1-bar'; progId = 'comm1-progress';
    } else if (skillType === 2) {
        barId = 'comm2-bar'; progId = 'comm2-progress';
    } else {
        barId = 'comm3-bar'; progId = 'comm3-progress';
    }

    const bar = document.getElementById(barId);
    const prog = document.getElementById(progId);

    if (bar && prog) {
        let current = parseInt(prog.innerText) || 40;
        let newVal = Math.min(100, current + increase);
        
        bar.style.width = newVal + '%';
        prog.innerText = newVal + '%';
        
        showToast(`📈 Communication skill improved! +${increase}%`);
    }
}

// Enroll in a course
function enrollInCourse(btn, courseName) {
    if (!btn) return;
    
    btn.style.background = 'var(--primary)';
    btn.style.color = '#000';
    btn.innerText = '✓ Enrolled';
    btn.onclick = null;

    showToast(`✅ Successfully enrolled in: ${courseName}`);
    
    // Bonus: slightly boost ATS as well
    setTimeout(() => {
        const badge = document.getElementById('candScoreBadge');
        if (badge) {
            let current = parseInt(badge.innerText) || 92;
            badge.innerText = `ATS Score: ${Math.min(100, current + 3)}/100`;
        }
    }, 900);
}

// Generate personalized course plan based on JD + current skills
function generatePersonalizedCoursePlan() {
    const jdInput = document.getElementById('jdInput');
    const container = document.getElementById('missingCoursesList');
    
    if (!container) return;

    let jdText = (jdInput && jdInput.value) ? jdInput.value.toLowerCase() : '';
    
    let recommendations = [
        { name: "Advanced Communication for Tech Roles", reason: "Required for all interviews" },
        { name: "Cracking Technical Interviews (2026)", reason: "High demand skill" },
        { name: "Internship Ready: Soft Skills + Projects", reason: "Targeted for freshers" }
    ];

    // Smart personalization based on JD text
    if (jdText.includes('leadership') || jdText.includes('team')) {
        recommendations.unshift({ name: "Leadership & Team Communication", reason: "JD mentions leadership" });
    }
    if (jdText.includes('client') || jdText.includes('stakeholder')) {
        recommendations.unshift({ name: "Client Communication & Presentation", reason: "Stakeholder skills needed" });
    }
    if (jdText.includes('intern') || jdText.includes('fresher')) {
        recommendations.push({ name: "Internship Communication Bootcamp", reason: "Perfect for internship applications" });
    }

    // Render the list
    container.innerHTML = '';
    
    recommendations.slice(0, 4).forEach(rec => {
        const div = document.createElement('div');
        div.style.cssText = 'background:var(--bg-card); padding:6px 10px; border-radius:6px; margin-bottom:4px; display:flex; justify-content:space-between; align-items:center;';
        div.innerHTML = `
            <div>
                <span>${rec.name}</span><br>
                <span style="font-size:0.7rem; color:#06b6d4;">${rec.reason}</span>
            </div>
            <button class="btn-outline" style="font-size:0.65rem; padding:2px 8px;" onclick="enrollInCourse(this, '${rec.name}')">Enroll</button>
        `;
        container.appendChild(div);
    });

    showToast("🎯 Personalized learning plan generated from Job Description!");
    
    // Auto update one progress bar
    setTimeout(() => {
        const bar = document.getElementById('comm1-bar');
        const prog = document.getElementById('comm1-progress');
        if (bar && prog) {
            bar.style.width = '68%';
            prog.innerText = '68%';
        }
    }, 1200);
}

// Initialize some default progress on load (optional enhancement)
function initCommunicationModule() {
    // Already has static values in HTML
    console.log('%c[Module 13] Communication Skills + Courses module initialized', 'color:#06b6d4');
}

// Auto-run on load
setTimeout(() => {
    if (typeof window.initCommunicationModule === 'function') {
        window.initCommunicationModule();
    }
}, 800);

/* ============ NEW SUPER FEATURE: AI CAREER ROADMAP GENERATOR (MODULE 14) ============ */
function generateAICareerRoadmap() {
    const course = document.getElementById('gradCourse').value;
    const year = document.getElementById('gradYear').value;
    const target = document.getElementById('targetField').value;
    
    const output = document.getElementById('aiRoadmapOutput');
    const content = document.getElementById('roadmapContent');
    
    if (!output || !content) return;
    
    let roadmapHTML = `<div style="font-size:0.9rem; line-height:1.5;">`;
    
    roadmapHTML += `<div style="background:var(--bg-card); padding:10px; border-radius:8px; margin-bottom:12px;">
        <strong>Profile:</strong> ${course} • ${year} → <strong>${target}</strong>
    </div>`;
    
    let steps = [];
    
    if (target.includes('Data Science') || target.includes('ML')) {
        steps = [
            { phase: "Phase 1 (Next 2 months)", items: "Python + Pandas + NumPy + Statistics", resource: "Coursera: Applied Data Science" },
            { phase: "Phase 2 (Months 3-5)", items: "Machine Learning (Scikit-learn) + SQL", resource: "Kaggle + Andrew Ng Course" },
            { phase: "Phase 3 (Months 6-8)", items: "Deep Learning + Projects (3 major)", resource: "Fast.ai + Build Portfolio" },
            { phase: "Phase 4 (Final 3 months)", items: "Internship applications + Mock interviews", resource: "LeetCode + LinkedIn outreach" }
        ];
    } else if (target.includes('Cloud') || target.includes('DevOps')) {
        steps = [
            { phase: "Phase 1", items: "Linux + AWS Basics + Docker", resource: "AWS Free Tier + Docker docs" },
            { phase: "Phase 2", items: "Kubernetes + CI/CD + Terraform", resource: "KodeKloud + Official Docs" },
            { phase: "Phase 3", items: "3 Cloud Projects + Certifications", resource: "AWS Solutions Architect" },
            { phase: "Phase 4", items: "Internships + System Design practice", resource: "GCP / Azure free credits" }
        ];
    } else {
        steps = [
            { phase: "Phase 1 (Next 8 weeks)", items: "Advanced DSA + System Design basics", resource: "LeetCode + Grokking the System Design" },
            { phase: "Phase 2 (3-6 months)", items: "Full Stack (React + Node + DB) + 4 Projects", resource: "freeCodeCamp + Build in public" },
            { phase: "Phase 3 (6-9 months)", items: "Internships + Open Source + Resume optimization", resource: "Apply to 15+ companies/week" },
            { phase: "Phase 4 (Final stretch)", items: "Mock interviews + Negotiation skills", resource: "Pramp + Interviewing.io" }
        ];
    }
    
    steps.forEach((step) => {
        roadmapHTML += `
            <div style="margin-bottom:8px; padding:8px; background:#0f1f16; border-left:3px solid #10b981; border-radius:4px;">
                <strong style="color:#10b981;">${step.phase}</strong><br>
                <span>${step.items}</span><br>
                <span style="font-size:0.75rem; color:#06b6d4;">→ ${step.resource}</span>
            </div>
        `;
    });
    
    roadmapHTML += `</div>`;
    
    content.innerHTML = roadmapHTML;
    output.style.display = 'block';
    
    showToast(`✅ AI Roadmap generated for ${target}!`);
    
    setTimeout(() => {
        const badge = document.getElementById('candScoreBadge');
        if (badge) badge.innerText = 'ATS Score: 96/100';
    }, 1400);
}

function showRoadmapExamples() {
    const output = document.getElementById('aiRoadmapOutput');
    const content = document.getElementById('roadmapContent');
    if (!output || !content) return;
    
    content.innerHTML = `
        <div style="font-size:0.85rem;">
            <strong>Example for B.Tech CSE → Data Science:</strong><br>
            Python → SQL → ML → Deep Learning → 3 Projects → Internships<br><br>
            <strong>Example for BCA → Full Stack:</strong><br>
            React + Node → 4 Projects → Open Source → System Design
        </div>
    `;
    output.style.display = 'block';
}

function downloadRoadmapPDF() {
    const content = document.getElementById('roadmapContent');
    if (!content) return;
    
    const element = document.createElement('a');
    const text = content.innerText || "AI Career Roadmap";
    const file = new Blob([`HireTech AI Career Roadmap\n\n${text}`], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "My_AI_Career_Roadmap.txt";
    document.body.appendChild(element);
    element.click();
    element.remove();
    
    showToast("📥 Roadmap downloaded!");
}

function markRoadmapProgress() {
    showToast("✅ Progress saved! Your roadmap is now tracked in Application Tracker.");
}

/* ============ ADVANCED FEATURES (Modules 15-20) ============ */
function openAdvancedMockInterview() {
    const m = document.getElementById('actionModal');
    const c = document.getElementById('actionModalContent');
    if (!m || !c) return;
    
    c.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3 style="color:var(--text-main); margin-bottom:1rem;">🎯 AI Mock Interview Studio (Advanced)</h3>
        
        <div style="background:var(--bg-main); padding:1rem; border-radius:8px; margin-bottom:1rem;">
            <strong>Question 1/5:</strong> Explain how you would design a URL shortener like bit.ly.
            <div style="margin-top:0.75rem;">
                <button class="btn-main" style="background:#06b6d4;" onclick="startMockAnswer(1)">🎤 Record Answer</button>
            </div>
        </div>
        
        <div id="mockFeedback" style="display:none; background:#0f1f16; padding:1rem; border-radius:8px;">
            <strong style="color:#10b981;">AI Feedback:</strong><br>
            <span id="mockScore"></span><br>
            <span id="mockTips"></span>
        </div>
    `;
    m.style.display = 'flex';
}

function startMockAnswer(qNum) {
    showToast("🎤 Recording started (simulated)...");
    
    setTimeout(() => {
        const feedback = document.getElementById('mockFeedback');
        const score = document.getElementById('mockScore');
        const tips = document.getElementById('mockTips');
        
        if (feedback && score && tips) {
            feedback.style.display = 'block';
            score.innerHTML = `<strong>Score: 84/100</strong>`;
            tips.innerHTML = `Good structure. Add more system design details.`;
            showToast("✅ Interview feedback generated!");
        }
    }, 1600);
}

function openSalaryPredictor() {
    const m = document.getElementById('actionModal');
    const c = document.getElementById('actionModalContent');
    if (!m || !c) return;
    
    const jd = document.getElementById('jdInput') ? document.getElementById('jdInput').value : "";
    
    c.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3 style="margin-bottom:1rem;">💰 AI Salary Predictor</h3>
        
        <div style="background:var(--bg-main); padding:1rem; border-radius:8px;">
            <div style="font-size:2.2rem; font-weight:900; color:#10b981;">₹18.5 LPA – ₹32 LPA</div>
            <div style="font-size:0.85rem;">Median: ₹24 LPA</div>
            <div style="background:#0a1510; padding:10px; border-radius:6px; font-size:0.85rem; margin-top:0.5rem;">
                Based on 2026 India market data
            </div>
        </div>
        
        <button class="btn-main" style="margin-top:1rem;" onclick="closeActionModal(); showToast('Negotiation script ready!')">Get Negotiation Script</button>
    `;
    m.style.display = 'flex';
}

let resumeVersions = [];

function openResumeVersionHistory() {
    const m = document.getElementById('actionModal');
    const c = document.getElementById('actionModalContent');
    if (!m || !c) return;
    
    let versionsHTML = resumeVersions.length > 0 ? 
        resumeVersions.map((v, i) => `<div style="padding:8px; background:var(--bg-main); margin-bottom:4px; border-radius:4px;">
            Version ${i+1} — ${v.date} — ${v.score}
        </div>`).join('') : '<p>No versions saved yet.</p>';
    
    c.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3>📜 Resume Version History</h3>
        ${versionsHTML}
        <button class="btn-main" style="margin-top:1rem;" onclick="saveCurrentResumeVersion()">💾 Save Current Version</button>
    `;
    m.style.display = 'flex';
}

function saveCurrentResumeVersion() {
    resumeVersions.push({
        date: new Date().toLocaleDateString(),
        score: document.getElementById('candScoreBadge') ? document.getElementById('candScoreBadge').innerText : '92/100'
    });
    showToast("✅ Resume version saved!");
    closeActionModal();
}

function openBulkResumeAnalyzer() {
    const m = document.getElementById('actionModal');
    const c = document.getElementById('actionModalContent');
    if (!m || !c) return;
    
    c.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3>📦 Bulk Resume Analyzer (HR)</h3>
        <div class="dropzone" onclick="document.getElementById('bulkFiles').click()">
            <input type="file" id="bulkFiles" multiple style="display:none" onchange="simulateBulkAnalysis(event)">
            <div>📂 Upload 10-100 resumes</div>
        </div>
        <div id="bulkResults" style="display:none; background:var(--bg-main); padding:1rem; border-radius:8px;"></div>
    `;
    m.style.display = 'flex';
}

function simulateBulkAnalysis(e) {
    const results = document.getElementById('bulkResults');
    if (!results) return;
    
    results.style.display = 'block';
    results.innerHTML = `Analysis complete (47 resumes). Top candidate: 94%`;
    showToast("✅ Bulk analysis done!");
}

function showSkillRadar() {
    const m = document.getElementById('actionModal');
    const c = document.getElementById('actionModalContent');
    if (!m || !c) return;
    
    c.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3>📊 Skill Radar</h3>
        <svg width="260" height="260" style="margin:auto; display:block;">
            <polygon points="130,30 200,80 180,170 80,170 60,80" fill="none" stroke="#10b981" stroke-width="2"/>
        </svg>
    `;
    m.style.display = 'flex';
}

function showGamification() {
    const m = document.getElementById('actionModal');
    const c = document.getElementById('actionModalContent');
    if (!m || !c) return;
    
    c.innerHTML = `
        <button class="modal-close" onclick="closeActionModal()">✕</button>
        <h3>🏆 Gamification</h3>
        <div>🔥 12 Day Streak • 2450 XP • 7 Badges</div>
    `;
    m.style.display = 'flex';
}

// Expose new functions
window.openAdvancedMockInterview = openAdvancedMockInterview;
window.openSalaryPredictor = openSalaryPredictor;
window.openResumeVersionHistory = openResumeVersionHistory;
window.openBulkResumeAnalyzer = openBulkResumeAnalyzer;
window.showSkillRadar = showSkillRadar;
window.showGamification = showGamification;
