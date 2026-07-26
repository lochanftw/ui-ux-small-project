document.addEventListener('DOMContentLoaded', () => {
  let exprParts = [];
  let currentInput = '';
  let isShowingResult = false;
  let lastResult = null;
  let audioCtx = null;
  const MAX_DISPLAY_LENGTH = 15;

  const exprDisplay = document.getElementById('calc-expr');
  const mainDisplay = document.getElementById('calc-display');
  const keypad = document.querySelector('.pb-keypad');
  const soundToggle = document.getElementById('sound-toggle');
  const themePicker = document.getElementById('theme-picker');
  const historyList = document.getElementById('history-list');
  const clearHistoryBtn = document.getElementById('btn-clear-history');

  function playKeyClickSound() {
    if (!soundToggle || !soundToggle.checked) return;

    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const time = audioCtx.currentTime;

      const osc1 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(140, time);
      osc1.frequency.exponentialRampToValueAtTime(650, time + 0.008);
      osc1.frequency.exponentialRampToValueAtTime(90, time + 0.035);

      gain1.gain.setValueAtTime(0.25, time);
      gain1.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

      osc1.connect(gain1);
      gain1.connect(audioCtx.destination);
      osc1.start(time);
      osc1.stop(time + 0.045);

      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(2800, time);
      osc2.frequency.exponentialRampToValueAtTime(1200, time + 0.01);

      gain2.gain.setValueAtTime(0.06, time);
      gain2.gain.exponentialRampToValueAtTime(0.001, time + 0.012);

      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);
      osc2.start(time);
      osc2.stop(time + 0.012);

    } catch (e) {
      console.warn('Web Audio click synth failed:', e);
    }
  }

  function tokenize(str) {
    const tokens = [];
    let i = 0;
    while (i < str.length) {
      let char = str[i];
      if (char === ' ') {
        i++;
        continue;
      }

      if (char === '-' && (tokens.length === 0 || 
          (tokens[tokens.length - 1].type === 'OPERATOR' && tokens[tokens.length - 1].value !== ')'))) {
        
        let numStr = '-';
        i++;
        while (i < str.length && /[0-9.]/.test(str[i])) {
          numStr += str[i];
          i++;
        }
        if (numStr === '-') {
          tokens.push({ type: 'UNARY_MINUS', value: 'u-' });
        } else {
          tokens.push({ type: 'NUMBER', value: parseFloat(numStr) });
        }
      } else if (/[0-9.]/.test(char)) {
        let numStr = '';
        while (i < str.length && /[0-9.]/.test(str[i])) {
          numStr += str[i];
          i++;
        }
        tokens.push({ type: 'NUMBER', value: parseFloat(numStr) });
      } else if ('+-*/()'.includes(char)) {
        tokens.push({ type: 'OPERATOR', value: char });
        i++;
      } else {
        i++;
      }
    }
    return tokens;
  }

  function infixToPostfix(tokens) {
    const outputQueue = [];
    const operatorStack = [];
    
    const precedence = {
      'u-': 4,
      '*': 3,
      '/': 3,
      '+': 2,
      '-': 2
    };

    const associativity = {
      'u-': 'right',
      '*': 'left',
      '/': 'left',
      '+': 'left',
      '-': 'left'
    };

    for (let token of tokens) {
      if (token.type === 'NUMBER') {
        outputQueue.push(token);
      } else if (token.type === 'UNARY_MINUS' || (token.type === 'OPERATOR' && token.value !== '(' && token.value !== ')')) {
        const op = token.value;
        while (operatorStack.length > 0) {
          const topOp = operatorStack[operatorStack.length - 1];
          if (topOp === '(') break;

          const pOp = precedence[op];
          const pTop = precedence[topOp];

          if ((associativity[op] === 'left' && pOp <= pTop) || (associativity[op] === 'right' && pOp < pTop)) {
            outputQueue.push({ type: 'OPERATOR', value: operatorStack.pop() });
          } else {
            break;
          }
        }
        operatorStack.push(op);
      } else if (token.value === '(') {
        operatorStack.push('(');
      } else if (token.value === ')') {
        let foundBracket = false;
        while (operatorStack.length > 0) {
          const op = operatorStack.pop();
          if (op === '(') {
            foundBracket = true;
            break;
          }
          outputQueue.push({ type: 'OPERATOR', value: op });
        }
        if (!foundBracket) {
          throw new Error('Parenthesis Mismatch');
        }
      }
    }

    while (operatorStack.length > 0) {
      const op = operatorStack.pop();
      if (op === '(' || op === ')') {
        throw new Error('Parenthesis Mismatch');
      }
      outputQueue.push({ type: 'OPERATOR', value: op });
    }

    return outputQueue;
  }

  function evaluatePostfix(postfix) {
    const stack = [];
    
    for (let token of postfix) {
      if (token.type === 'NUMBER') {
        stack.push(token.value);
      } else if (token.value === 'u-') {
        if (stack.length < 1) throw new Error('Format Error');
        const val = stack.pop();
        stack.push(-val);
      } else {
        if (stack.length < 2) throw new Error('Format Error');
        const b = stack.pop();
        const a = stack.pop();
        let result;

        switch (token.value) {
          case '+': result = a + b; break;
          case '-': result = a - b; break;
          case '*': result = a * b; break;
          case '/':
            if (b === 0) {
              throw new Error('Division by Zero');
            }
            result = a / b;
            break;
          default:
            throw new Error('Invalid Operator');
        }
        stack.push(result);
      }
    }

    if (stack.length !== 1) {
      throw new Error('Format Error');
    }
    return stack[0];
  }

  function calculate(exprString) {
    let computationalExpr = exprString
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-');

    try {
      const tokens = tokenize(computationalExpr);
      const postfix = infixToPostfix(tokens);
      const val = evaluatePostfix(postfix);
      return { success: true, value: val };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  function formatResult(value) {
    if (typeof value !== 'number' || isNaN(value)) return 'Error';
    if (!isFinite(value)) return 'Error';

    let str = value.toString();
    if (str.includes('e') || str.includes('E')) {
      return value.toPrecision(8);
    }

    let rounded = parseFloat(value.toFixed(12));
    let roundedStr = rounded.toString();

    if (roundedStr.length > MAX_DISPLAY_LENGTH) {
      return rounded.toExponential(6);
    }
    return roundedStr;
  }

  function updateScreen() {
    let visualExpr = exprParts.join(' ');
    
    if (currentInput !== '') {
      visualExpr += (visualExpr ? ' ' : '') + currentInput;
    }
    
    exprDisplay.textContent = visualExpr;

    if (isShowingResult && lastResult !== null) {
      if (typeof lastResult === 'string') {
        mainDisplay.textContent = lastResult;
        mainDisplay.classList.add('error');
      } else {
        mainDisplay.textContent = formatResult(lastResult);
        mainDisplay.classList.remove('error');
      }
    } else {
      mainDisplay.classList.remove('error');
      if (currentInput === '') {
        if (exprParts.length > 0) {
          const lastItem = exprParts[exprParts.length - 1];
          mainDisplay.textContent = lastItem;
        } else {
          mainDisplay.textContent = '0';
        }
      } else {
        mainDisplay.textContent = currentInput;
      }
    }

    adjustDisplayFontSize();
  }

  function adjustDisplayFontSize() {
    const textLength = mainDisplay.textContent.length;
    if (textLength > 12) {
      mainDisplay.style.fontSize = '1.6rem';
    } else if (textLength > 8) {
      mainDisplay.style.fontSize = '2rem';
    } else {
      mainDisplay.style.fontSize = '2.5rem';
    }
  }

  function handleDigit(digit) {
    if (isShowingResult) {
      resetCalculator();
    }

    if (currentInput === '0' && digit === '0') return;

    if (currentInput === '0') {
      currentInput = digit;
    } else {
      currentInput += digit;
    }
    updateScreen();
  }

  // Handle decimal
  function handleDecimal() {
    if (isShowingResult) {
      resetCalculator();
      currentInput = '0.';
      updateScreen();
      return;
    }

    if (currentInput === '') {
      currentInput = '0.';
    } else if (!currentInput.includes('.')) {
      currentInput += '.';
    }
    updateScreen();
  }

  function handleOperator(op) {
    if (isShowingResult && lastResult !== null && typeof lastResult !== 'string') {
      exprParts = [formatResult(lastResult), op];
      currentInput = '';
      isShowingResult = false;
      updateScreen();
      return;
    }

    if (isShowingResult) {
      resetCalculator();
    }

    if (currentInput !== '') {
      exprParts.push(currentInput);
      exprParts.push(op);
      currentInput = '';
    } else {
      if (exprParts.length > 0) {
        const last = exprParts[exprParts.length - 1];
        if (['+', '−', '×', '÷'].includes(last)) {
          exprParts[exprParts.length - 1] = op;
        } else if (last !== '(') {
          exprParts.push(op);
        }
      } else {
        exprParts.push('0');
        exprParts.push(op);
      }
    }
    updateScreen();
  }

  function handleBracket(bracket) {
    if (isShowingResult) {
      resetCalculator();
    }

    if (bracket === '(') {
      if (currentInput !== '') {
        exprParts.push(currentInput);
        exprParts.push('×');
        currentInput = '';
      } else if (exprParts.length > 0) {
        const last = exprParts[exprParts.length - 1];
        if (last === ')' || (!isNaN(last) && last !== '')) {
          exprParts.push('×');
        }
      }
      exprParts.push('(');
    } else {
      const openCount = exprParts.filter(x => x === '(').length;
      const closeCount = exprParts.filter(x => x === ')').length;

      if (openCount > closeCount) {
        if (currentInput !== '') {
          exprParts.push(currentInput);
          currentInput = '';
        }
        exprParts.push(')');
      }
    }
    updateScreen();
  }

  function handleDelete() {
    if (isShowingResult) {
      resetCalculator();
      return;
    }

    if (currentInput !== '') {
      currentInput = currentInput.slice(0, -1);
    } else if (exprParts.length > 0) {
      const removed = exprParts.pop();
      if (!['+', '−', '×', '÷', '(', ')'].includes(removed)) {
        currentInput = removed;
      }
    }
    updateScreen();
  }

  function resetCalculator() {
    exprParts = [];
    currentInput = '';
    isShowingResult = false;
    lastResult = null;
    updateScreen();
  }

  function handleEvaluate() {
    if (currentInput !== '') {
      exprParts.push(currentInput);
      currentInput = '';
    }

    if (exprParts.length === 0) return;

    const openCount = exprParts.filter(x => x === '(').length;
    const closeCount = exprParts.filter(x => x === ')').length;
    const missingCloses = openCount - closeCount;
    for (let j = 0; j < missingCloses; j++) {
      exprParts.push(')');
    }

    const fullExprString = exprParts.join(' ');
    const outcome = calculate(fullExprString);

    if (outcome.success) {
      lastResult = outcome.value;
      
      exprDisplay.textContent = fullExprString + ' =';
      mainDisplay.textContent = formatResult(lastResult);
      mainDisplay.classList.remove('error');
      
      logToHistory(fullExprString, formatResult(lastResult));

      exprParts = [];
      isShowingResult = true;
    } else {
      lastResult = outcome.error;
      mainDisplay.textContent = lastResult;
      mainDisplay.classList.add('error');
      isShowingResult = true;
    }
    adjustDisplayFontSize();
  }
  
  function logToHistory(expr, result) {
    let history = [];
    try {
      history = JSON.parse(localStorage.getItem('brutal_calc_history')) || [];
    } catch (e) {
      history = [];
    }

    history.unshift({ expr, result });

    if (history.length > 20) {
      history.pop();
    }

    localStorage.setItem('brutal_calc_history', JSON.stringify(history));
    renderHistory();
  }

  function renderHistory() {
    if (!historyList) return;

    let history = [];
    try {
      history = JSON.parse(localStorage.getItem('brutal_calc_history')) || [];
    } catch (e) {
      history = [];
    }

    if (history.length === 0) {
      historyList.innerHTML = '<div class="history-empty">No logged calculations</div>';
      return;
    }

    historyList.innerHTML = history.map((item, idx) => `
      <div class="history-item" data-index="${idx}" tabindex="0" role="button" aria-label="Use previous calculation ${item.expr} equals ${item.result}">
        <span class="history-item__expr pb-mono">${item.expr} =</span>
        <span class="history-item__result">${item.result}</span>
      </div>
    `).join('');

    const items = historyList.querySelectorAll('.history-item');
    items.forEach(el => {
      el.addEventListener('click', (e) => {
        playKeyClickSound();
        const index = parseInt(el.getAttribute('data-index'));
        const selected = history[index];
        if (selected) {
          resetCalculator();
          currentInput = selected.result;
          updateScreen();
        }
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          el.click();
        }
      });
    });
  }

  function clearHistory() {
    localStorage.removeItem('brutal_calc_history');
    renderHistory();
  }

  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener('click', () => {
      playKeyClickSound();
      clearHistory();
    });
  }

  function initTheme() {
    const savedTheme = localStorage.getItem('brutal_calc_theme') || 'default';
    setTheme(savedTheme);
  }

  function setTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('brutal_calc_theme', themeName);

    if (themePicker) {
      const swatches = themePicker.querySelectorAll('.theme-swatch');
      swatches.forEach(swatch => {
        const isCurrent = swatch.getAttribute('data-theme-name') === themeName;
        swatch.classList.toggle('is-active', isCurrent);
        swatch.setAttribute('aria-checked', isCurrent ? 'true' : 'false');
      });
    }
  }

  if (themePicker) {
    themePicker.addEventListener('click', (e) => {
      const target = e.target.closest('.theme-swatch');
      if (target) {
        playKeyClickSound();
        const theme = target.getAttribute('data-theme-name');
        setTheme(theme);
      }
    });
  }

  if (keypad) {
    keypad.addEventListener('click', (e) => {
      const btn = e.target.closest('.pb-btn');
      if (!btn) return;

      playKeyClickSound();

      const keyVal = btn.getAttribute('data-key');
      const actionClass = btn.className;

      if (actionClass.includes('pb-key--num')) {
        handleDigit(keyVal);
      } else if (actionClass.includes('pb-key--operator')) {
        handleOperator(btn.textContent.trim());
      } else if (keyVal === '.') {
        handleDecimal();
      } else if (keyVal === '(' || keyVal === ')') {
        handleBracket(keyVal);
      } else if (keyVal === 'Clear') {
        resetCalculator();
      } else if (keyVal === 'Backspace') {
        handleDelete();
      } else if (keyVal === '=') {
        handleEvaluate();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    let buttonId = null;

    if (e.key >= '0' && e.key <= '9') {
      buttonId = `btn-${e.key}`;
    } else if (e.key === '.') {
      buttonId = 'btn-dot';
    } else if (e.key === '+') {
      buttonId = 'btn-add';
    } else if (e.key === '-') {
      buttonId = 'btn-subtract';
    } else if (e.key === '*') {
      buttonId = 'btn-multiply';
    } else if (e.key === '/') {
      e.preventDefault();
      buttonId = 'btn-divide';
    } else if (e.key === '(') {
      buttonId = 'btn-open-bracket';
    } else if (e.key === ')') {
      buttonId = 'btn-close-bracket';
    } else if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault();
      buttonId = 'btn-equals';
    } else if (e.key === 'Backspace') {
      buttonId = 'btn-delete';
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
      buttonId = 'btn-clear';
    }

    if (buttonId) {
      const btnEl = document.getElementById(buttonId);
      if (btnEl) {
        btnEl.classList.add('is-active');
        btnEl.click();
        
        setTimeout(() => {
          btnEl.classList.remove('is-active');
        }, 120);
      }
    }
  });

  initTheme();
  renderHistory();
  updateScreen();
});
