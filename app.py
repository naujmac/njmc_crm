import os, json, threading, sys, time, webbrowser
from flask import Flask, render_template, request, jsonify
import requests as req_lib  # use requests lib — handles redirects + encoding correctly

# ─── PATHS ────────────────────────────────────────────────────────────────────
if getattr(sys, 'frozen', False):
    BASE_DIR        = os.path.dirname(sys.executable)
    template_folder = os.path.join(sys._MEIPASS, 'templates')
    static_folder   = os.path.join(sys._MEIPASS, 'static')
    app = Flask(__name__, template_folder=template_folder, static_folder=static_folder)
else:
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    app = Flask(__name__)

CONFIG_FILE = os.path.join(BASE_DIR, 'config.json')
CACHE_FILE  = os.path.join(BASE_DIR, 'cache.json')

# ─── HELPERS ──────────────────────────────────────────────────────────────────
def get_config():
    if os.path.exists(CONFIG_FILE):
        try:
            with open(CONFIG_FILE, 'r', encoding='utf-8') as f:
                return json.load(f)
        except: pass
    return {'api_url': ''}

def save_config(cfg):
    with open(CONFIG_FILE, 'w', encoding='utf-8') as f:
        json.dump(cfg, f, ensure_ascii=False, indent=2)

def save_cache(data):
    with open(CACHE_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

def load_cache():
    if os.path.exists(CACHE_FILE):
        try:
            with open(CACHE_FILE, 'r', encoding='utf-8') as f:
                return json.load(f)
        except: pass
    return []

# ─── ROUTES ───────────────────────────────────────────────────────────────────
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/config', methods=['GET', 'POST'])
def config():
    if request.method == 'POST':
        save_config(request.json)
        return jsonify({"status": "ok"})
    return jsonify(get_config())

@app.route('/api/test', methods=['GET'])
def test_connection():
    """Endpoint to test Google Sheets connectivity and return status."""
    cfg = get_config()
    if not cfg.get('api_url'):
        return jsonify({"status": "no_url", "message": "URL não configurada"})
    try:
        r = req_lib.get(cfg['api_url'], timeout=8)
        r.encoding = 'utf-8'
        data = r.json()
        return jsonify({"status": "ok", "records": len(data)})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})

@app.route('/api/data', methods=['GET'])
def get_data():
    cfg = get_config()
    if not cfg.get('api_url'):
        return jsonify(load_cache())
    try:
        # FIX: use requests lib with explicit utf-8 encoding
        r = req_lib.get(cfg['api_url'], timeout=8)
        r.encoding = 'utf-8'          # Force UTF-8 decode
        data = r.json()
        save_cache(data)
        return jsonify(data)
    except Exception:
        return jsonify(load_cache())  # Fallback to cache

@app.route('/api/sync', methods=['POST'])
def sync_data():
    cfg    = get_config()
    payload = request.json
    cached  = load_cache()
    action  = payload.get('action', '')
    lead    = payload.get('data', {})
    lid     = payload.get('id', '')

    # Always persist locally first (offline-safe)
    if action == 'insert':
        cached.append(lead)
    elif action == 'update':
        cached = [lead if str(r.get('ID','')) == str(lid) else r for r in cached]
    elif action == 'delete':
        cached = [r for r in cached if str(r.get('ID','')) != str(lid)]
    save_cache(cached)

    # Then try cloud sync using requests lib (handles 302 redirects correctly)
    if cfg.get('api_url'):
        try:
            body = json.dumps(payload, ensure_ascii=False)
            r = req_lib.post(
                cfg['api_url'],
                data=body.encode('utf-8'),
                headers={'Content-Type': 'text/plain;charset=utf-8'},
                timeout=8
            )
            return jsonify({"status": "ok", "sheets": r.json()})
        except Exception as e:
            return jsonify({"status": "local_only", "error": str(e)})

    return jsonify({"status": "local_only"})

@app.route('/api/shutdown', methods=['POST'])
def shutdown():
    os._exit(0)

# ─── STARTUP ──────────────────────────────────────────────────────────────────
def open_browser():
    time.sleep(1.5)
    webbrowser.open('http://127.0.0.1:5051')

if __name__ == '__main__':
    threading.Thread(target=open_browser, daemon=True).start()
    app.run(port=5051, debug=False, use_reloader=False)

