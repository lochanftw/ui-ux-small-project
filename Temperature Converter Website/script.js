/**
 * Precise & Compact Ukiyo-e Temperature Converter Script
 */
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('temp-input');
  const unit = document.getElementById('temp-unit');
  const btn = document.getElementById('convert-btn');
  const msgArea = document.getElementById('message-container');
  const valC = document.getElementById('val-celsius');
  const valF = document.getElementById('val-fahrenheit');
  const valK = document.getElementById('val-kelvin');
  const cards = {
    C: document.getElementById('card-celsius'),
    F: document.getElementById('card-fahrenheit'),
    K: document.getElementById('card-kelvin')
  };

  const convert = () => {
    msgArea.innerHTML = '';
    const raw = input.value.trim();
    if (!raw) {
      valC.textContent = '-- °C';
      valF.textContent = '-- °F';
      valK.textContent = '-- K';
      return;
    }

    // Number format validation check
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(raw)) {
      msgArea.innerHTML = `
        <div class="message-box error">
          <div class="message-icon">!</div>
          <div class="message-content">
            <div class="message-title">Invalid Format (形式エラー)</div>
            <div class="message-text">Please enter a valid numeric value. Letters or symbols are not allowed.</div>
          </div>
        </div>`;
      valC.textContent = '-- °C';
      valF.textContent = '-- °F';
      valK.textContent = '-- K';
      return;
    }

    const val = parseFloat(raw);
    const src = unit.value;

    // Check physical limits (Absolute Zero)
    if ((src === 'C' && val < -273.15) || (src === 'F' && val < -459.67) || (src === 'K' && val < 0)) {
      const minVal = src === 'C' ? '-273.15°C' : src === 'F' ? '-459.67°F' : '0 K';
      msgArea.innerHTML = `
        <div class="message-box error">
          <div class="message-icon">!</div>
          <div class="message-content">
            <div class="message-title">Absolute Zero Violation (絶対零度違反)</div>
            <div class="message-text">Temperature cannot fall below absolute zero (${minVal}).</div>
          </div>
        </div>`;
      valC.textContent = '-- °C';
      valF.textContent = '-- °F';
      valK.textContent = '-- K';
      return;
    }

    let c, f, k;
    if (src === 'C') {
      c = val;
      f = (val * 9/5) + 32;
      k = val + 273.15;
    } else if (src === 'F') {
      c = (val - 32) * 5/9;
      f = val;
      k = c + 273.15;
    } else {
      c = val - 273.15;
      f = (c * 9/5) + 32;
      k = val;
    }

    // Format utility: rounds to 2 decimals, trims trailing zeroes
    const fmt = (v) => parseFloat(v.toFixed(2)).toString();
    valC.textContent = `${fmt(c)} °C`;
    valF.textContent = `${fmt(f)} °F`;
    valK.textContent = `${fmt(k)} K`;
  };

  const highlight = () => {
    Object.keys(cards).forEach(k => cards[k].classList.remove('is-input-source'));
    if (cards[unit.value]) cards[unit.value].classList.add('is-input-source');
  };

  btn.addEventListener('click', convert);
  input.addEventListener('input', convert);
  unit.addEventListener('change', () => {
    highlight();
    convert();
  });

  highlight(); // Initial highlight setup
});
