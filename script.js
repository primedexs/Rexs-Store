:root {
  --bg: #07070a;
  --gold: #d4af37;
  --gold-soft: #f3e5ab;
  --ivory: #f5f0e6;
  --muted: #9a958a;
  --border: rgba(212, 175, 55, 0.25);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
[hidden] { display: none !important; }

body {
  min-height: 100vh;
  font-family: 'Inter', system-ui, sans-serif;
  color: var(--ivory);
  background: var(--bg);
  overflow-x: hidden;
}

/* Background animasi */
.bg {
  position: fixed;
  inset: 0;
  z-index: -2;
  background:
    radial-gradient(ellipse at 20% 20%, rgba(212, 175, 55, 0.18), transparent 50%),
    radial-gradient(ellipse at 80% 70%, rgba(91, 75, 181, 0.2), transparent 50%),
    linear-gradient(160deg, #07070a, #121019 60%, #07070a);
  background-size: 200% 200%;
  animation: drift 18s ease-in-out infinite alternate;
}
@keyframes drift {
  from { background-position: 0% 0%; }
  to { background-position: 100% 100%; }
}

.orb {
  position: fixed;
  z-index: -1;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.35;
  animation: float 12s ease-in-out infinite;
}
.orb.one { width: 320px; height: 320px; background: var(--gold); top: -90px; left: -90px; }
.orb.two { width: 300px; height: 300px; background: #5b4bb5; bottom: -80px; right: -80px; animation-delay: -6s; }
@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(40px, 30px) scale(1.1); }
}

/* Header */
.hero { text-align: center; padding: 90px 20px 50px; }
.logo {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.8rem, 9vw, 5rem);
  font-weight: 900;
  letter-spacing: 2px;
  background: linear-gradient(90deg, #b8860b, var(--gold-soft), var(--gold), #b8860b);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shine 6s linear infinite;
}
@keyframes shine { to { background-position: 200% center; } }
.line {
  width: 90px; height: 2px; margin: 22px auto 0;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
}
.tagline { margin-top: 16px; color: var(--muted); font-size: 0.8rem; letter-spacing: 4px; text-transform: uppercase; }

/* Konten */
main { max-width: 1000px; margin: 0 auto; padding: 0 20px 60px; }
.section-title { font-family: 'Playfair Display', serif; font-size: 1.8rem; margin-bottom: 20px; }
.section-title span { color: var(--gold); }

.add-form { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 30px; }
.add-form input {
  flex: 1; min-width: 180px;
  padding: 14px 16px;
  font: inherit; color: var(--ivory);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
  border-radius: 12px;
  outline: none;
  transition: border-color 0.3s, box-shadow 0.3s;
}
.add-form input:focus { border-color: var(--gold); box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.15); }
.btn-gold {
  padding: 14px 24px;
  font: inherit; font-weight: 600; color: #0a0a0a;
  background: linear-gradient(135deg, #b8860b, var(--gold), var(--gold-soft));
  border: none; border-radius: 12px; cursor: pointer;
  transition: transform 0.2s, box-shadow 0.3s;
}
.btn-gold:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(212, 175, 55, 0.35); }

.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 18px; }
.card {
  position: relative;
  padding: 28px 22px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border);
  border-radius: 20px;
  backdrop-filter: blur(12px);
  transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
  animation: fadeUp 0.6s ease backwards;
}
.card::after {
  content: ''; position: absolute; left: 22px; bottom: 0;
  width: 0; height: 2px;
  background: linear-gradient(90deg, var(--gold), transparent);
  transition: width 0.4s ease;
}
.card:hover {
  transform: translateY(-6px);
  border-color: var(--gold);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5), 0 0 25px rgba(212, 175, 55, 0.15);
}
.card:hover::after { width: calc(100% - 44px); }
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: none; }
}
.badge {
  width: 48px; height: 48px;
  display: grid; place-items: center;
  margin-bottom: 18px;
  font-family: 'Playfair Display', serif; font-size: 1.3rem; font-weight: 700;
  color: var(--gold-soft);
  border: 1px solid var(--gold);
  border-radius: 50%;
  box-shadow: 0 0 18px rgba(212, 175, 55, 0.2);
}
.card h3 { font-family: 'Playfair Display', serif; font-size: 1.3rem; overflow-wrap: anywhere; }
.del {
  position: absolute; top: 12px; right: 12px;
  width: 32px; height: 32px;
  color: var(--muted); background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 50%;
  cursor: pointer; transition: all 0.2s;
}
.del:hover { color: #ff6b6b; border-color: #ff6b6b; }
.empty { text-align: center; padding: 40px 0; color: var(--muted); }

footer {
  text-align: center; padding: 30px 20px;
  color: var(--muted); font-size: 0.8rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
    }
