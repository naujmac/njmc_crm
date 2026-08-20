const fs = require('fs');
const { JSDOM } = require('jsdom');
const html = fs.readFileSync('C:/Users/nauj/.gemini/antigravity/scratch/cflow_web/templates/index.html', 'utf8');
const dom = new JSDOM(html);
global.document = dom.window.document;
global.window = dom.window;

let globalData = [{"CPF":"a234135215421","Credito":23432,"Data":"2026-08-19T03:00:00.000Z","Data de Retorno":"2026-08-28T03:00:00.000Z","E-mail":234123,"Historico":"","ID":"mt0c4gexirgy","Nome":"Jaasdasd","Observacoes":"dfsda","Origem":"Indica\u00e7\u00e3o","Parcela":0,"Prazo":40,"Score":0,"Status":"Vendido (Fechado)","Tipo de Consorcio":"Im\u00f3vel","Vendedor":"Equipe CFlow","WhatsApp":3443234324},{"CPF":"w21413","Credito":34245,"Data":"2026-08-19T03:00:00.000Z","Data de Retorno":"2026-08-28T03:00:00.000Z","E-mail":4353245243,"Historico":"","ID":"mt0c8gqf2zlz","Nome":"asfdsdaf","Observacoes":21413,"Origem":"Indica\u00e7\u00e3o","Parcela":0,"Prazo":435243,"Score":0,"Status":"Em Atendimento","Tipo de Consorcio":"Auto","Vendedor":"Equipe CFlow","WhatsApp":341431254352435}]
;

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ STATE Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
let globalData = [];
let simPrazo = 180;
let simTaxa = 0.17;
let comPagoSet = new Set(); // BUG 4 FIX: track paid commissions

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ INIT Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
document.addEventListener('DOMContentLoaded', () => {
    // SPA Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', e => {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            item.classList.add('active');
            document.getElementById(item.dataset.target).classList.add('active');
            renderData();
        });
    });

    // BUG 1 FIX: Prazo buttons functional
    document.getElementById('prazo-group')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-prazo]');
        if (!btn) return;
        document.querySelectorAll('#prazo-group .btn-outline').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        simPrazo = parseInt(btn.dataset.prazo);
        updateSim();
    });

    // BUG 2 FIX: Category buttons with real tax rates
    document.getElementById('cat-group')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-taxa]');
        if (!btn) return;
        document.querySelectorAll('#cat-group .btn-outline').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        simTaxa = parseFloat(btn.dataset.taxa);
        document.getElementById('sim-taxa-label').innerText = `Taxa admin (${(simTaxa*100).toFixed(0)}%)`;
        updateSim();
    });

    // Simulador sliders
    document.getElementById('sim-slider')?.addEventListener('input', () => {
        document.getElementById('sim-credito').value = document.getElementById('sim-slider').value;
        updateSim();
    });
    document.getElementById('sim-credito')?.addEventListener('input', () => {
        document.getElementById('sim-slider').value = document.getElementById('sim-credito').value;
        updateSim();
    });
    document.getElementById('sim-pct')?.addEventListener('input', updateSim);

    // Global search
    document.getElementById('global-search')?.addEventListener('keyup', e => {
        const val = e.target.value;
        const s = document.getElementById('kanban-search');
        if (s) { s.value = val; renderKanban(); }
        document.querySelector('.nav-item[data-target="kanban"]')?.click();
    });
    document.getElementById('kanban-search')?.addEventListener('keyup', renderKanban);

    // Comissoes % global
    document.getElementById('com-pct-global')?.addEventListener('input', renderComissoes);

    updateSim();
    fetchConfig();
    fetchData();
});

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ SIMULADOR (BUG 1 + 2 FIX) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function selectCat(btn) {}  // handled by event delegation above
function selectPrazo(btn) {} // handled by event delegation above

function updateSim() {
    const val = parseFloat(document.getElementById('sim-credito')?.value || 0);
    const pct = parseFloat(document.getElementById('sim-pct')?.value || 3);
    document.getElementById('sim-pct-val').innerText = pct.toFixed(1) + '%';

    const tx = val * simTaxa;
    const fundo = val * 0.02;
    const total = val + tx + fundo;
    const parc = total / simPrazo;
    const comissao = val * (pct / 100);

    document.getElementById('sim-parcela').innerText = formatMoney(parc);
    document.getElementById('sim-taxa').innerText = formatMoney(tx);
    document.getElementById('sim-fundo').innerText = formatMoney(fundo);
    document.getElementById('sim-comissao').innerText = formatMoney(comissao);
    document.getElementById('sim-resumo-cred').innerText = formatMoney(val);
    document.getElementById('sim-resumo-total').innerText = formatMoney(total);
    document.getElementById('sim-resumo-com').innerText = formatMoney(comissao);
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ FORMAT HELPERS Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function formatMoney(num) {
    if (isNaN(num) || num === null) return 'R$ 0,00';
    return Number(num).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// BUG 5 FIX: robust parseMoney for Brazilian formatted strings
function parseMoney(str) {
    if (!str && str !== 0) return 0;
    if (typeof str === 'number') return str;
    // Handle "1.250,50" Ã¢â€ â€™ 1250.50 and "1250.50" Ã¢â€ â€™ 1250.50
    const s = String(str).trim();
    // Remove currency symbol and spaces
    const clean = s.replace(/[R$\s]/g, '');
    // If has comma and dot, it's Brazilian format: 1.250,50
    if (clean.includes(',') && clean.includes('.')) {
        return parseFloat(clean.replace(/\./g, '').replace(',', '.')) || 0;
    }
    // If only comma, treat as decimal separator: 250,50
    if (clean.includes(',')) {
        return parseFloat(clean.replace(',', '.')) || 0;
    }
    return parseFloat(clean) || 0;
}

function formatCPF(v) {
    return v.replace(/\D/g,'').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2');
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ TOAST NOTIFICATIONS (BUG 6 FIX: replaces alert()) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function toast(msg, type = 'success', duration = 3000) {
    const icons = { success: 'Ã¢Å“â€œ', error: 'Ã¢Å“â€¢', info: 'Ã¢â€žÂ¹' };
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<span>${icons[type]}</span> ${msg}`;
    document.getElementById('toast-container').appendChild(t);
    setTimeout(() => {
        t.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => t.remove(), 300);
    }, duration);
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ CONFIG Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
async function fetchConfig() {
    try {
        const res = await fetch('/api/config');
        const cfg = await res.json();
        document.getElementById('cfg-url').value = cfg.api_url || '';
    } catch(e) { console.error('Config error:', e); }
}

async function salvarConfig() {
    const url = document.getElementById('cfg-url').value.trim();
    try {
        await fetch('/api/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ api_url: url })
        });
        toast('ConfiguraÃƒÂ§ÃƒÂµes salvas! Reconectando...', 'success');
        fetchData();
    } catch(e) { toast('Erro ao salvar configuraÃƒÂ§ÃƒÂµes.', 'error'); }
}

async function desligarServidor() {
    if (confirm('Isso vai desligar o servidor local. Tem certeza?')) {
        await fetch('/api/shutdown', { method: 'POST' });
        document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:Inter,sans-serif;flex-direction:column;gap:20px;"><h1 style="font-size:32px;">Servidor Desligado Ã¢Å“â€œ</h1><p style="color:#6B7280;">Pode fechar esta janela do navegador.</p></div>';
    }
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ DATA FETCH Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function setConnStatus(status, text) {
    const el = document.getElementById('conn-status');
    if (!el) return;
    el.className = `conn-status ${status}`;
    el.querySelector('.text').innerText = text;
}

async function fetchData() {
    const chip = document.getElementById('alert-chip');
    if(chip) chip.style.display = 'block';
    setConnStatus('syncing', 'Sincronizando...');
    
    try {
        const res = await fetch('/api/data');
        globalData = await res.json() || [];
        if(chip) chip.style.display = 'none';
        renderData();
    } catch(e) {
        if(chip) chip.innerText = 'âŒ Erro ao carregar dados. Usando cache local.';
        setConnStatus('disconnected', 'Sem conexÃ£o');
        return;
    }

    try {
        const test = await fetch('/api/test');
        const result = await test.json();
        if (result.status === 'ok') {
            setConnStatus('connected', `Conectado Â· ${result.records} registros`);
        } else if (result.status === 'no_url') {
            setConnStatus('disconnected', 'Configure a URL');
        } else {
            setConnStatus('disconnected', 'Erro na planilha');
        }
    } catch(e) {
        setConnStatus('disconnected', 'Modo Offline');
    }
}

// BUG 9 FIX: only render charts when dashboard is visible
function renderData() {
    if (!globalData || !globalData.length) return;
    const activePage = document.querySelector('.page.active')?.id;
    if (activePage === 'dashboard' || !activePage) {
        renderDashboard();
    }
    renderKanban();
    renderComissoes();
    renderFinanceiro();
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ DASHBOARD Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function renderDashboard() {
    const d = globalData;
    const leads    = d.filter(r => r.Status === 'Novo').length;
    const emAten   = d.filter(r => r.Status === 'Em Atendimento').length;
    const pipe     = d.filter(r => ['Em Atendimento','SimulaÃƒÂ§ÃƒÂ£o','Proposta Enviada'].includes(r.Status))
                      .reduce((a, r) => a + parseMoney(r.Credito), 0);
    const fechados = d.filter(r => r.Status === 'Vendido (Fechado)').length;
    const volF     = d.filter(r => r.Status === 'Vendido (Fechado)')
                      .reduce((a, r) => a + parseMoney(r.Credito), 0);
    const ticket   = fechados > 0 ? volF / fechados : 0;

    document.getElementById('kpi-leads').innerText = leads;
    document.getElementById('kpi-leads-sub').innerText = `${emAten} em atendimento`;
    document.getElementById('kpi-pipe').innerText = formatMoney(pipe);
    document.getElementById('kpi-pipe-sub').innerText = `${d.filter(r => r.Status === 'Proposta Enviada').length} propostas enviadas`;
    document.getElementById('kpi-fechados').innerText = fechados;
    document.getElementById('kpi-fechados-sub').innerText = formatMoney(volF) + ' em crÃƒÂ©dito';
    document.getElementById('kpi-ticket').innerText = formatMoney(ticket);
    document.getElementById('kpi-ticket-sub').innerText = `${d.length} clientes total`;

    renderCharts(volF, d);
}

let chartGauge = null, chartStatus = null, chartTipo = null;
function renderCharts(vol, d) {
    const meta = 500000;
    const pct = Math.min(vol / meta, 1.0) * 100;
    document.getElementById('gauge-pct').innerText = pct.toFixed(1) + '%';

    // Gauge
    const ctxG = document.getElementById('gaugeChart').getContext('2d');
    if (chartGauge) chartGauge.destroy();
    chartGauge = new Chart(ctxG, {
        type: 'doughnut',
        data: { datasets: [{ data: [pct, 100-pct], backgroundColor: ['#10B981','#F3F4F6'], borderWidth: 0, circumference: 180, rotation: 270 }] },
        options: { cutout: '78%', responsive: true, maintainAspectRatio: false, plugins: { tooltip: { enabled: false } } }
    });

    // Status chart
    const statusLabels = ['Novo','Em Atendimento','SimulaÃƒÂ§ÃƒÂ£o','Proposta Enviada','Vendido (Fechado)'];
    const statusColors = ['#6B7280','#2563EB','#8B5CF6','#F59E0B','#10B981'];
    const statusData = statusLabels.map(s => d.filter(r => (r.Status||'Novo') === s).length);
    const ctxS = document.getElementById('statusChart').getContext('2d');
    if (chartStatus) chartStatus.destroy();
    chartStatus = new Chart(ctxS, {
        type: 'bar',
        data: { labels: statusLabels.map(l => l.length > 12 ? l.substring(0,12)+'Ã¢â‚¬Â¦' : l), datasets: [{ data: statusData, backgroundColor: statusColors, borderRadius: 6, borderSkipped: false }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } }, x: { grid: { display: false } } } }
    });

    // Tipo chart
    const tipos = [...new Set(d.map(r => r['Tipo de Consorcio'] || 'Outro'))];
    const tipoData = tipos.map(t => d.filter(r => (r['Tipo de Consorcio']||'Outro') === t).reduce((a,r) => a + parseMoney(r.Credito), 0));
    const ctxT = document.getElementById('tipoChart').getContext('2d');
    if (chartTipo) chartTipo.destroy();
    chartTipo = new Chart(ctxT, {
        type: 'doughnut',
        data: { labels: tipos, datasets: [{ data: tipoData, backgroundColor: ['#2563EB','#10B981','#F59E0B','#8B5CF6','#EF4444'], borderWidth: 2, borderColor: '#fff' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { boxWidth: 12, font: { size: 12 } } } } }
    });
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ KANBAN Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const ETAPAS = [
    { id: 'Novo', cor: '#6B7280' },
    { id: 'Em Atendimento', cor: '#2563EB' },
    { id: 'SimulaÃƒÂ§ÃƒÂ£o', cor: '#8B5CF6' },
    { id: 'Proposta Enviada', cor: '#F59E0B' },
    { id: 'Vendido (Fechado)', cor: '#10B981' }
];

function renderKanban() {
    const board = document.getElementById('kanban-board');
    if (!board) return;
    board.innerHTML = '';
    const search = (document.getElementById('kanban-search')?.value || '').toLowerCase();

    ETAPAS.forEach(etapa => {
        let leads = globalData.filter(r => (r.Status || 'Novo') === etapa.id);
        if (search) leads = leads.filter(r =>
            String(r.Nome||'').toLowerCase().includes(search) ||
            String(r.CPF||'').includes(search) ||
            String(r.WhatsApp||'').includes(search)
        );

        const col = document.createElement('div');
        col.className = 'kanban-col';
        col.innerHTML = `
            <div class="col-header" style="border-top-color:${etapa.cor}">
                <span>${etapa.id}</span>
                <span class="col-count">${leads.length}</span>
            </div>
            <div class="col-body" data-status="${etapa.id}" ondragover="allowDrop(event)" ondrop="drop(event)" ondragenter="dragEnter(event)" ondragleave="dragLeave(event)">
                ${leads.map(l => {
                    const fone = String(l.WhatsApp||'').replace(/\D/g,'');
                    const waLink = fone ? `https://wa.me/55${fone}` : '#';
                    return `<div class="kanban-card" draggable="true" ondragstart="drag(event,'${l.ID}')">
                        <div class="card-title">${l.Nome || 'Sem Nome'}</div>
                        <div class="card-val">${formatMoney(parseMoney(l.Credito))}</div>
                        <div class="card-detail">
                            Ã°Å¸â€œÂ± ${l.WhatsApp || '--'}<br>
                            Ã°Å¸ÂÂ¢ ${l['Tipo de Consorcio'] || '--'}<br>
                            Ã°Å¸â€˜Â¤ ${l.Vendedor || '--'}
                        </div>
                        <div class="card-actions">
                            <button class="card-btn" onclick="abrirEdicao('${l.ID}')">Ã¢Å“ÂÃ¯Â¸Â Editar</button>
                            <a href="${waLink}" target="_blank"><button class="card-btn whats">Ã°Å¸â€™Â¬ WhatsApp</button></a>
                        </div>
                    </div>`;
                }).join('')}
            </div>`;
        board.appendChild(col);
    });
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ DRAG & DROP Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
let draggedId = null;
function drag(ev, id) { draggedId = id; }
function dragEnter(ev) { ev.preventDefault(); ev.target.closest('.col-body')?.classList.add('drag-over'); }
function dragLeave(ev) { ev.target.closest('.col-body')?.classList.remove('drag-over'); }
function allowDrop(ev) { ev.preventDefault(); }
function drop(ev) {
    ev.preventDefault();
    const tgt = ev.target.closest('.col-body');
    document.querySelectorAll('.col-body').forEach(el => el.classList.remove('drag-over'));
    if (!tgt || !draggedId) return;
    const newStatus = tgt.getAttribute('data-status');
    const lead = globalData.find(r => r.ID === draggedId);
    if (lead && lead.Status !== newStatus) {
        lead.Status = newStatus;
        renderData();
        syncLead('update', lead);
        toast(`${lead.Nome} movido para "${newStatus}"`, 'success');
    }
    draggedId = null;
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ COMISSÃƒâ€¢ES (BUG 3 + 4 FIX) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function renderComissoes() {
    const tbody = document.querySelector('#table-comissoes tbody');
    if (!tbody) return;
    const pctGlobal = parseFloat(document.getElementById('com-pct-global')?.value || 2.5);
    const fechados = globalData.filter(r => r.Status === 'Vendido (Fechado)');
    let totalCom = 0, totalPago = 0, totalPend = 0;

    tbody.innerHTML = '';
    fechados.forEach(l => {
        const venda = parseMoney(l.Credito);
        const pct = pctGlobal;
        const comissao = venda * (pct / 100);
        const isPago = comPagoSet.has(l.ID);
        totalCom += comissao;
        if (isPago) totalPago += comissao; else totalPend += comissao;

        tbody.innerHTML += `<tr>
            <td><strong>${l.Nome || 'Sem Nome'}</strong><br><span style="font-size:11px;color:#6B7280;">${l.CPF||''}</span></td>
            <td><span class="badge info">${l.Vendedor || 'Equipe CFlow'}</span></td>
            <td>${l['Tipo de Consorcio'] || '--'}</td>
            <td style="font-weight:700;">${formatMoney(venda)}</td>
            <td>${pct.toFixed(2)}%</td>
            <td style="color:#059669; font-weight:700;">${formatMoney(comissao)}</td>
            <td><span class="badge ${isPago ? 'success' : 'warning'}">${isPago ? 'Pago' : 'Pendente'}</span></td>
            <td>
                <button class="card-btn" onclick="togglePago('${l.ID}')">
                    ${isPago ? 'Ã¢â€ Â© Reabrir' : 'Ã¢Å“â€œ Marcar Pago'}
                </button>
            </td>
        </tr>`;
    });

    document.getElementById('com-total').innerText = formatMoney(totalCom);
    document.getElementById('com-mes').innerText = formatMoney(totalCom);
    document.getElementById('com-pago').innerText = formatMoney(totalPago);
    document.getElementById('com-pend').innerText = formatMoney(totalPend);
}

function togglePago(id) {
    if (comPagoSet.has(id)) comPagoSet.delete(id);
    else comPagoSet.add(id);
    renderComissoes();
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ FINANCEIRO (BUG 7 FIX: PDF real) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function renderFinanceiro() {
    const fechados = globalData.filter(r => r.Status === 'Vendido (Fechado)');
    const pctGlobal = parseFloat(document.getElementById('com-pct-global')?.value || 2.5);
    const vendas = fechados.reduce((a, r) => a + parseMoney(r.Credito), 0);
    const receita = vendas * (pctGlobal / 100);
    const custoVend = receita * 0.60;
    const margem = receita - custoVend;
    const impostos = receita * 0.06;
    const liquido = receita - custoVend - impostos;

    document.getElementById('fin-receita').innerText = formatMoney(receita);
    document.getElementById('fin-custo').innerText = formatMoney(custoVend);
    document.getElementById('fin-margem').innerText = formatMoney(margem);
    document.getElementById('fin-vendas').innerText = formatMoney(vendas);
    document.getElementById('line-receita').innerText = formatMoney(receita);
    document.getElementById('line-custo').innerText = '- ' + formatMoney(custoVend);
    document.getElementById('line-margem').innerText = formatMoney(margem);
    document.getElementById('dre-receita').innerText = formatMoney(receita);
    document.getElementById('dre-imposto').innerText = '- ' + formatMoney(impostos);
    document.getElementById('dre-custo').innerText = '- ' + formatMoney(custoVend);
    document.getElementById('dre-liquido').innerText = formatMoney(liquido);
}

function exportarPDF() {
    const area = document.getElementById('fin-pdf-area');
    const win = window.open('', '_blank');
    win.document.write(`<html><head><title>Financeiro CFlow</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
        <style>
            body { font-family: Inter, sans-serif; padding: 40px; color: #111827; }
            h1 { font-size: 24px; margin-bottom: 5px; }
            p.sub { color: #6B7280; margin-bottom: 30px; font-size: 14px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            td, th { padding: 12px; border-bottom: 1px solid #E5E7EB; font-size: 14px; }
            th { font-size: 11px; text-transform: uppercase; color: #6B7280; font-weight: 700; }
        </style>
    </head><body>
        <h1>Ã°Å¸â€œÅ  RelatÃƒÂ³rio Financeiro Ã¢â‚¬â€ CFlow CRM</h1>
        <p class="sub">Gerado em ${new Date().toLocaleDateString('pt-BR', {dateStyle:'full'})}</p>
        ${area.innerHTML}
    </body></html>`);
    win.document.close();
    setTimeout(() => win.print(), 500);
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ MODAL NOVO CLIENTE (BUG 6 FIX: limpa campos) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function abrirModalLead() {
    // Limpar todos os campos antes de abrir
    ['nl-nome','nl-cpf','nl-whats','nl-email','nl-cred','nl-prazo','nl-obs'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    document.getElementById('nl-vend').value = 'Equipe CFlow';
    document.getElementById('nl-retorno').value = '';
    document.getElementById('modal-lead').showModal();
}

function fecharModal() {
    document.getElementById('modal-lead').close();
}

function fecharModalConfig() {
    document.getElementById('modal-config').close();
}

// â”€â”€â”€ MASKS & VALIDATION â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
window.maskCPF = function(input) {
    let v = input.value.toUpperCase().replace(/[^0-9X]/g, '');
    if (v.length > 11) v = v.substring(0, 11);
    
    if (v.length > 9) v = v.replace(/^(\d{3})(\d{3})(\d{3})([\dX]{1,2})$/, '$1.$2.$3-$4');
    else if (v.length > 6) v = v.replace(/^(\d{3})(\d{3})([\dX]{1,3})$/, '$1.$2.$3');
    else if (v.length > 3) v = v.replace(/^(\d{3})([\dX]{1,3})$/, '$1.$2');
    
    input.value = v;
}

window.maskPhone = function(input) {
    let v = input.value.replace(/\D/g, '');
    if (v.length > 11) v = v.substring(0, 11);
    
    if (v.length > 10) v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    else if (v.length > 6) v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    else if (v.length > 2) v = v.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    else if (v.length > 0) v = v.replace(/^(\d*)$/, '($1');
    
    input.value = v;
}

// BUG 10 FIX: ID generation with timestamp to avoid collision
function gerarID() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
}

// â”€â”€â”€ ACTIONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function salvarNovo() {
    const id = document.getElementById('n-id').value;
    const nome = document.getElementById('n-nome').value.trim();
    if (!nome) return toast('Nome Ã© obrigatÃ³rio!', 'error');

    // ValidaÃ§Ã£o de E-mail
    const email = document.getElementById('n-email').value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return toast('E-mail invÃ¡lido! Digite no formato correto.', 'error');
    }

    // ValidaÃ§Ã£o de WhatsApp
    const whats = document.getElementById('n-whats').value.trim();
    if (whats && whats.replace(/\D/g, '').length < 10) {
        return toast('WhatsApp incompleto! MÃ­nimo 10 nÃºmeros (com DDD).', 'error');
    }

    // ValidaÃ§Ã£o de CPF
    const cpf = document.getElementById('n-cpf').value.trim();
    if (cpf && cpf.replace(/[^0-9X]/g, '').length < 11) {
        return toast('CPF incompleto! Precisa ter 11 dÃ­gitos.', 'error');
    }

    const isEdit = !!id;
    if (isEdit) {
        // UPDATE: ...
    }
}

async function salvarNovoLead() {
    const nome = document.getElementById('nl-nome').value.trim();
    if (!nome) { toast('Nome Ã© obrigatÃ³rio!', 'error'); return; }

    const email = document.getElementById('nl-email').value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast('E-mail invÃ¡lido!', 'error'); return;
    }

    const whats = document.getElementById('nl-whats').value.trim();
    if (whats && whats.replace(/\D/g, '').length < 10) {
        toast('WhatsApp incompleto! MÃ­nimo 10 nÃºmeros com DDD.', 'error'); return;
    }

    const cpf = document.getElementById('nl-cpf').value.trim();
    if (cpf && cpf.replace(/[^0-9X]/g, '').length < 11) {
        toast('CPF incompleto! Precisa ter 11 dÃ­gitos.', 'error'); return;
    }

    const nLead = {
        ID: document.getElementById('nl-id').value || gerarID(),
        Nome: nome,
        CPF: cpf,
        'E-mail': email,
        WhatsApp: whats,
        'Tipo de Consorcio': document.getElementById('nl-tipo').value,
        Credito: parseFloat((document.getElementById('nl-cred').value || "0").replace(/\./g,'').replace(',','.')),
        Prazo: parseInt(document.getElementById('nl-prazo').value || 180),
        Status: 'Novo',
        Origem: document.getElementById('nl-origem').value,
        Vendedor: document.getElementById('nl-vend').value,
        'Data de Retorno': document.getElementById('nl-retorno').value,
        Observacoes: document.getElementById('nl-obs').value,
        Data: new Date().toLocaleDateString('pt-BR'),
        Score: 0,
        Historico: ''
    };

    globalData.push(nLead);
    fecharModal();
    renderData();
    toast(`Cliente "${nome}" adicionado ÃƒÂ  esteira!`, 'success');
    syncLead('insert', nLead);
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ EDITAR CLIENTE Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function abrirEdicao(id) {
    const l = globalData.find(r => r.ID === id);
    if (!l) return;
    document.getElementById('ed-id').value = l.ID;
    document.getElementById('ed-nome').value = l.Nome || '';
    document.getElementById('ed-cpf').value = l.CPF || '';
    document.getElementById('ed-whats').value = l.WhatsApp || '';
    document.getElementById('ed-email').value = l['E-mail'] || '';
    document.getElementById('ed-tipo').value = l['Tipo de Consorcio'] || 'ImÃƒÂ³vel';
    document.getElementById('ed-cred').value = parseMoney(l.Credito) || '';
    document.getElementById('ed-prazo').value = l.Prazo || '';
    document.getElementById('ed-vend').value = l.Vendedor || '';
    document.getElementById('ed-status').value = l.Status || 'Novo';
    document.getElementById('ed-retorno').value = l['Data de Retorno'] || '';
    document.getElementById('ed-obs').value = l.Observacoes || '';
    document.getElementById('modal-editar').showModal();
}

function salvarEdicao() {
    const id = document.getElementById('ed-id').value;
    const lead = globalData.find(r => r.ID === id);
    if (!lead) return;

    const nome = document.getElementById('ed-nome').value.trim();
    if (!nome) { toast('Nome Ã© obrigatÃ³rio!', 'error'); return; }

    const email = document.getElementById('ed-email').value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast('E-mail invÃ¡lido!', 'error'); return;
    }

    const whats = document.getElementById('ed-whats').value.trim();
    if (whats && whats.replace(/\D/g, '').length < 10) {
        toast('WhatsApp incompleto! MÃ­nimo 10 nÃºmeros com DDD.', 'error'); return;
    }

    const cpf = document.getElementById('ed-cpf').value.trim();
    if (cpf && cpf.replace(/[^0-9X]/g, '').length < 11) {
        toast('CPF incompleto! Precisa ter 11 dÃ­gitos.', 'error'); return;
    }

    lead.Nome = nome;
    lead.CPF = cpf;
    lead.WhatsApp = whats;
    lead['E-mail'] = email;
    lead['Tipo de Consorcio'] = document.getElementById('ed-tipo').value;
    lead.Credito = parseFloat(document.getElementById('ed-cred').value || 0);
    lead.Prazo = parseInt(document.getElementById('ed-prazo').value || 180);
    lead.Vendedor = document.getElementById('ed-vend').value;
    lead.Status = document.getElementById('ed-status').value;
    lead['Data de Retorno'] = document.getElementById('ed-retorno').value;
    lead.Observacoes = document.getElementById('ed-obs').value;

    document.getElementById('modal-editar').close();
    renderData();
    toast(`Cliente "${lead.Nome}" atualizado!`, 'success');
    syncLead('update', lead);
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ SYNC Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function syncLead(action, lead) {
    fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, id: lead.ID, data: lead })
    }).catch(() => toast('Erro ao sincronizar com a nuvem.', 'error'));
}


try {
    renderData();
    console.log('SUCCESS');
} catch(e) {
    console.error('ERROR: ', e);
}
