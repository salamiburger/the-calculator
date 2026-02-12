let currentInput = '0';
let expression = '';
let shouldResetDisplay = false;

const resultDisplay = document.getElementById('result');
const expressionDisplay = document.getElementById('expression');

// Theme toggle
document.querySelector('.theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('.theme-icon');
    icon.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// Keyboard support for standard calculator only
document.addEventListener('keydown', (e) => {
    const activeSection = document.querySelector('.calculator-section.active');
    if (!activeSection || activeSection.id !== 'calc-basic') return;

    if (e.key >= '0' && e.key <= '9') {
        appendNumber(e.key);
    } else if (e.key === '.') {
        appendDecimal();
    } else if (['+', '-', '*', '/'].includes(e.key)) {
        appendOperator(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Escape') {
        clearAll();
    } else if (e.key === 'Backspace') {
        clearEntry();
    }
});

// Switch between calculator sections
function switchCalculator(sectionId) {
    const sections = document.querySelectorAll('.calculator-section');
    const tabs = document.querySelectorAll('.nav-tab');

    sections.forEach(sec => {
        sec.classList.toggle('active', sec.id === sectionId);
    });

    tabs.forEach(tab => {
        const target = tab.getAttribute('data-target');
        tab.classList.toggle('active', target === sectionId);
    });

    // Track event
    trackEvent('Navigation', 'SwitchCalculator', sectionId);
}

function updateDisplay() {
    resultDisplay.textContent = currentInput;
    expressionDisplay.textContent = expression;
    
    // Animation effect
    resultDisplay.classList.add('active');
    setTimeout(() => {
        resultDisplay.classList.remove('active');
    }, 200);
}

function appendNumber(number) {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }
    
    if (currentInput === '0') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    
    updateDisplay();
}

function appendDecimal() {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }
    
    if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    
    updateDisplay();
}

function appendOperator(operator) {
    if (expression && !shouldResetDisplay) {
        calculate();
    }
    
    const operatorSymbols = {
        '+': '+',
        '-': '−',
        '*': '×',
        '/': '÷',
        '%': '%'
    };
    
    expression = currentInput + ' ' + operatorSymbols[operator] + ' ';
    currentInput = '0';
    shouldResetDisplay = false;
    updateDisplay();
}

function calculate() {
    if (!expression) return;
    
    try {
        // Replace display symbols with actual operators
        let calculation = expression + currentInput;
        calculation = calculation.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
        
        // Handle percentage
        calculation = calculation.replace(/(\d+(\.\d+)?)\s*%/g, (match, num) => {
            return `(${num} / 100)`;
        });
        
        // Evaluate safely
        const result = Function('"use strict"; return (' + calculation + ')')();
        
        if (isNaN(result) || !isFinite(result)) {
            throw new Error('Invalid calculation');
        }
        
        currentInput = parseFloat(result.toFixed(10)).toString();
        expression = '';
        shouldResetDisplay = true;
        updateDisplay();
        
        // Celebration effect
        celebrate();
    } catch (error) {
        currentInput = 'Error';
        expression = '';
        shouldResetDisplay = true;
        updateDisplay();
        
        setTimeout(() => {
            clearAll();
        }, 2000);
    }
}

function clearAll() {
    currentInput = '0';
    expression = '';
    shouldResetDisplay = false;
    updateDisplay();
}

function clearEntry() {
    currentInput = '0';
    shouldResetDisplay = false;
    updateDisplay();
}

function celebrate() {
    const calculator = document.querySelector('.calculator');
    calculator.style.animation = 'none';
    setTimeout(() => {
        calculator.style.animation = 'celebrate 0.5s ease';
    }, 10);
}

// Add celebration animation
const style = document.createElement('style');
style.textContent = `
    @keyframes celebrate {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
`;
document.head.appendChild(style);

// Initialize display
updateDisplay();

// FINANCE: LOAN / CREDIT
function calculateLoan() {
    const amount = parseFloat(document.getElementById('loanAmount').value);
    const annualRate = parseFloat(document.getElementById('loanRate').value);
    const years = parseFloat(document.getElementById('loanYears').value);
    const paidMonths = parseFloat(document.getElementById('loanPaidMonths').value) || 0;
    const output = document.getElementById('loanResult');

    if (!amount || !annualRate || !years || amount <= 0 || annualRate <= 0 || years <= 0) {
        output.textContent = 'Te rugăm să introduci o sumă, dobândă și perioadă valide.';
        return;
    }

    const n = Math.round(years * 12); // număr total de luni
    const r = (annualRate / 100) / 12; // dobândă lunară

    // Rata lunară în sistem de anuități
    const monthly = amount * r / (1 - Math.pow(1 + r, -n));

    const totalToPay = monthly * n;
    const totalInterest = totalToPay - amount;

    let remainingText = '';
    if (paidMonths > 0 && paidMonths < n) {
        const k = paidMonths;
        const remainingBalance =
            amount * Math.pow(1 + r, k) -
            monthly * (Math.pow(1 + r, k) - 1) / r;
        remainingText = `<br>Sold rămas după ${k} luni: ${remainingBalance.toFixed(2)} RON`;
    } else if (paidMonths >= n) {
        remainingText = '<br>Creditul ar fi deja achitat integral pentru numărul introdus de luni.';
    }

    output.innerHTML = `
        Rată lunară estimativă: <strong>${monthly.toFixed(2)} RON</strong><br>
        Total de plată: ${totalToPay.toFixed(2)} RON<br>
        Dobândă totală: ${totalInterest.toFixed(2)} RON
        ${remainingText}
        <br><small>Model orientativ, valorile exacte pot diferi în funcție de bancă, comisioane și tipul creditului.</small>
    `;

    trackEvent('Finance', 'Loan', 'Calculated');
}

// TIME & AGE
function calculateAge() {
    const dobValue = document.getElementById('ageDob').value;
    const refValue = document.getElementById('ageRefDate').value;
    const output = document.getElementById('ageResult');

    if (!dobValue) {
        output.textContent = 'Te rugăm să selectezi data nașterii.';
        return;
    }

    const dob = new Date(dobValue);
    const refDate = refValue ? new Date(refValue) : new Date();

    if (refDate < dob) {
        output.textContent = 'Data de referință trebuie să fie după data nașterii.';
        return;
    }

    let years = refDate.getFullYear() - dob.getFullYear();
    let months = refDate.getMonth() - dob.getMonth();
    let days = refDate.getDate() - dob.getDate();

    if (days < 0) {
        months -= 1;
        const prevMonth = new Date(refDate.getFullYear(), refDate.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years -= 1;
        months += 12;
    }

    output.textContent = `Ai aproximativ ${years} ani, ${months} luni și ${days} zile.`;
    trackEvent('Time', 'Age', 'Calculated');
}

function calculateDateDiff() {
    const startValue = document.getElementById('diffStartDate').value;
    const endValue = document.getElementById('diffEndDate').value;
    const output = document.getElementById('dateDiffResult');

    if (!startValue || !endValue) {
        output.textContent = 'Te rugăm să selectezi ambele date.';
        return;
    }

    const start = new Date(startValue);
    const end = new Date(endValue);

    if (end < start) {
        output.textContent = 'Data de sfârșit trebuie să fie după data de început.';
        return;
    }

    const msDiff = end - start;
    const days = Math.round(msDiff / (1000 * 60 * 60 * 24));
    const yearsApprox = (days / 365.25).toFixed(2);
    const monthsApprox = (days / 30.44).toFixed(1);

    output.innerHTML = `
        Diferență: <strong>${days} zile</strong><br>
        Aproximativ: ${monthsApprox} luni sau ${yearsApprox} ani.
    `;
    trackEvent('Time', 'DateDiff', 'Calculated');
}

// CONVERSIONS
function convertCurrency() {
    const amount = parseFloat(document.getElementById('currencyAmount').value);
    const from = document.getElementById('currencyFrom').value;
    const to = document.getElementById('currencyTo').value;
    const output = document.getElementById('currencyResult');

    if (!amount || amount <= 0) {
        output.innerHTML = '<small>Te rugăm să introduci o sumă validă.</small>';
        return;
    }

    // Rate aproximative față de RON – de înlocuit cu date live (BNR / API)
    const ratesToRON = {
        RON: 1,
        EUR: 4.95,
        USD: 4.55
    };

    if (!ratesToRON[from] || !ratesToRON[to]) {
        output.innerHTML = '<small>Valută necunoscută.</small>';
        return;
    }

    const amountInRON = amount * ratesToRON[from];
    const converted = amountInRON / ratesToRON[to];

    output.innerHTML = `
        ≈ <strong>${converted.toFixed(2)} ${to}</strong>
        <br><small>Cursuri aproximative. Actualizează cu valori reale pentru precizie.</small>
    `;

    trackEvent('Conversion', 'Currency', `${from}-${to}`);
}

function convertLength() {
    const value = parseFloat(document.getElementById('lengthValue').value);
    const from = document.getElementById('lengthFrom').value;
    const to = document.getElementById('lengthTo').value;
    const output = document.getElementById('lengthResult');

    if (!value && value !== 0) {
        output.textContent = 'Te rugăm să introduci o valoare.';
        return;
    }

    const toMeters = {
        m: 1,
        cm: 0.01,
        km: 1000
    };

    if (!toMeters[from] || !toMeters[to]) {
        output.textContent = 'Unitate necunoscută.';
        return;
    }

    const inMeters = value * toMeters[from];
    const converted = inMeters / toMeters[to];

    output.textContent = `${value} ${from} = ${converted.toFixed(4)} ${to}`;
    trackEvent('Conversion', 'Length', `${from}-${to}`);
}
// HEALTH CALCULATORS
function calculateBMI() {
    const weight = parseFloat(document.getElementById('bmiWeight').value);
    const heightCm = parseFloat(document.getElementById('bmiHeight').value);
    const output = document.getElementById('bmiResult');

    if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
        output.textContent = 'Te rugăm să introduci valori valide pentru greutate și înălțime.';
        return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);
    let category = '';

    if (bmi < 18.5) category = 'Subponderal';
    else if (bmi < 25) category = 'Greutate normală';
    else if (bmi < 30) category = 'Supraponderal';
    else category = 'Obezitate';

    output.textContent = `BMI: ${bmi.toFixed(1)} (${category})`;
    trackEvent('Health', 'BMI', 'Calculated');
}

function calculateWeightTarget() {
    const heightCm = parseFloat(document.getElementById('targetHeight').value);
    const output = document.getElementById('weightTargetResult');

    if (!heightCm || heightCm <= 0) {
        output.textContent = 'Te rugăm să introduci înălțimea.';
        return;
    }

    const heightM = heightCm / 100;
    const minWeight = 18.5 * heightM * heightM;
    const maxWeight = 24.9 * heightM * heightM;

    output.textContent = `Interval recomandat: ${minWeight.toFixed(1)} kg – ${maxWeight.toFixed(1)} kg (BMI 18.5 – 24.9)`;
    trackEvent('Health', 'WeightTarget', 'Calculated');
}

// TAX CALCULATORS
function calculateVAT() {
    const base = parseFloat(document.getElementById('vatBase').value);
    const rate = parseFloat(document.getElementById('vatRate').value);
    const output = document.getElementById('vatResult');

    if (isNaN(base) || isNaN(rate)) {
        output.textContent = 'Te rugăm să introduci o sumă și o cotă de TVA valide.';
        return;
    }

    const vat = base * (rate / 100);
    const total = base + vat;

    output.innerHTML = `
        TVA: ${vat.toFixed(2)}<br>
        Total cu TVA: ${total.toFixed(2)}
    `;
    trackEvent('Taxes', 'VAT', 'Calculated');
}

// Simplified Romanian salary model (approximate)
function calculateSalary() {
    const amount = parseFloat(document.getElementById('salaryAmount').value);
    const type = document.getElementById('salaryType').value;
    const output = document.getElementById('salaryResult');

    if (!amount || amount <= 0) {
        output.innerHTML = '<small>Te rugăm să introduci o sumă validă.</small>';
        return;
    }

    // Approximate contributions: CAS 25%, CASS 10%, impozit 10% pe baza impozabilă
    let gross, net;

    if (type === 'gross') {
        gross = amount;
        const cas = 0.25 * gross;
        const cass = 0.10 * gross;
        const taxable = gross - cas - cass;
        const incomeTax = 0.10 * taxable;
        net = gross - cas - cass - incomeTax;
    } else {
        // Reverse calculation (very rough)
        net = amount;
        gross = net / 0.585; // aproximare inversă
    }

    output.innerHTML = `
        <strong>Estimare (neoficială):</strong><br>
        Brut: ${gross.toFixed(0)} RON<br>
        Net: ${net.toFixed(0)} RON<br>
        <small>Atenție: acesta este un calcul orientativ, nu unul oficial.</small>
    `;
    trackEvent('Taxes', 'Salary', type === 'gross' ? 'GrossToNet' : 'NetToGross');
}

// MATH CALCULATORS
function calculatePercent() {
    const base = parseFloat(document.getElementById('percentBase').value);
    const rate = parseFloat(document.getElementById('percentRate').value);
    const output = document.getElementById('percentResult');

    if (isNaN(base) || isNaN(rate)) {
        output.textContent = 'Te rugăm să introduci o valoare și un procent valide.';
        return;
    }

    const value = base * (rate / 100);
    output.textContent = `${rate}% din ${base} este ${value.toFixed(2)}.`;
    trackEvent('Math', 'Percent', 'Calculated');
}

function calculateRuleOfThree() {
    const a = parseFloat(document.getElementById('r3A').value);
    const b = parseFloat(document.getElementById('r3B').value);
    const c = parseFloat(document.getElementById('r3C').value);
    const output = document.getElementById('r3Result');

    if (!a || !b || !c) {
        output.textContent = 'Completează toate valorile (a, b, c).';
        return;
    }

    const x = (b * c) / a;
    output.textContent = `x = ${x.toFixed(2)}`;
    trackEvent('Math', 'RuleOfThree', 'Calculated');
}

function solveQuadratic() {
    const a = parseFloat(document.getElementById('qA').value);
    const b = parseFloat(document.getElementById('qB').value);
    const c = parseFloat(document.getElementById('qC').value);
    const output = document.getElementById('quadraticResult');

    if (!a || isNaN(b) || isNaN(c)) {
        output.textContent = 'Completează coeficienții a, b și c (a ≠ 0).';
        return;
    }

    const delta = b * b - 4 * a * c;

    if (delta < 0) {
        output.textContent = 'Ecuația nu are soluții reale (Δ < 0).';
    } else if (delta === 0) {
        const x = -b / (2 * a);
        output.textContent = `Δ = 0 ⇒ o singură soluție: x = ${x.toFixed(4)}`;
    } else {
        const sqrtDelta = Math.sqrt(delta);
        const x1 = (-b - sqrtDelta) / (2 * a);
        const x2 = (-b + sqrtDelta) / (2 * a);
        output.textContent = `Δ = ${delta.toFixed(4)} ⇒ două soluții: x₁ = ${x1.toFixed(4)}, x₂ = ${x2.toFixed(4)}`;
    }

    trackEvent('Math', 'Quadratic', 'Calculated');
}

// Monetization Functions
function closeAd(adId) {
    const el = document.getElementById(adId);
    if (!el) return;
    el.style.display = 'none';
    // Salvează preferința în localStorage
    localStorage.setItem(adId + '_closed', 'true');
}

function showPremium() {
    document.getElementById('premiumModal').style.display = 'block';
}

function showDonate() {
    document.getElementById('donateModal').style.display = 'block';
}

function showNewsletter() {
    document.getElementById('newsletterModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function buyPremium(plan) {
    // Integrează cu Stripe, PayPal sau alt serviciu de plată
    const prices = {
        monthly: 29,
        yearly: 249
    };
    
    alert(`Redirecționare către plata pentru ${plan === 'monthly' ? '29 RON/lună' : '249 RON/an'}...\n\nIntegrează Stripe/PayPal aici!`);
    
    // Exemplu de integrare:
    // window.location.href = `https://your-payment-link.com/premium?plan=${plan}`;
    
    // Sau folosește Stripe Checkout:
    // stripe.redirectToCheckout({ sessionId: sessionId });
    
    closeModal('premiumModal');
}

function donate(amount) {
    alert(`Redirecționare către donație de ${amount} RON...\n\nIntegrează PayPal/Revolut/Stripe aici!`);
    
    // Exemplu:
    // window.location.href = `https://paypal.me/yourusername/${amount}`;
    // sau
    // stripe.redirectToCheckout({ amount: amount * 100, currency: 'RON' });
    
    closeModal('donateModal');
}

function donateCustom() {
    const amount = document.getElementById('customAmount').value;
    if (amount && amount > 0) {
        donate(amount);
    } else {
        alert('Te rugăm să introduci o sumă validă!');
    }
}

function subscribeNewsletter(event) {
    event.preventDefault();
    const email = document.getElementById('emailInput').value;
    
    // Integrează cu Mailchimp, SendGrid, sau alt serviciu
    alert(`Mulțumim! Email-ul ${email} a fost înregistrat.\n\nIntegrează Mailchimp/SendGrid aici!`);
    
    // Exemplu cu fetch:
    // fetch('https://your-api.com/newsletter', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ email: email })
    // });
    
    document.getElementById('emailInput').value = '';
    closeModal('newsletterModal');
}

// Verifică dacă utilizatorul a închis banner-urile anterior
window.addEventListener('load', () => {
    const top = document.getElementById('adBannerTop');
    const bottom = document.getElementById('adBannerBottom');

    if (top && localStorage.getItem('adBannerTop_closed') === 'true') {
        top.style.display = 'none';
    }
    if (bottom && localStorage.getItem('adBannerBottom_closed') === 'true') {
        bottom.style.display = 'none';
    }
});

// Închide modal-urile când se apasă în afara lor
window.onclick = function(event) {
    const modals = ['premiumModal', 'donateModal', 'newsletterModal'];
    modals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if (event.target === modal) {
            closeModal(modalId);
        }
    });
}

// Analytics tracking (exemplu cu Google Analytics)
function trackEvent(category, action, label) {
    // Integrează Google Analytics sau alt serviciu
    // gtag('event', action, {
    //     'event_category': category,
    //     'event_label': label
    // });
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Track când se calculează ceva
const originalCalculate = calculate;
calculate = function() {
    originalCalculate();
    trackEvent('Calculator', 'Calculation', 'Performed');
}

// Track premium clicks
const originalShowPremium = showPremium;
showPremium = function() {
    originalShowPremium();
    trackEvent('Monetization', 'Premium', 'Modal Opened');
}
