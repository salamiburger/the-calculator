let currentInput = '0';
let expression = '';
let shouldResetDisplay = false;

// Internationalization
let currentLang = localStorage.getItem('lang') || 'ro';

const translations = {
    ro: {
        brand_title: '✨ SupremeCalculator',
        brand_tagline: 'Your go-to calculator website',
        nav_standard: '🔢 Standard',
        nav_health: '💪 BMI & Greutate',
        nav_finance: '💸 Finanțe (Taxe & Credite)',
        nav_math: '📐 Formule',
        nav_time: '🕒 Timp & Vârstă',
        nav_convert: '🌍 Conversii',

        section_health: '💪 Calculatoare sănătate',
        section_finance: '💸 Calculatoare finanțe, taxe & credite',
        section_math: '📐 Calculatoare formule matematice',
        section_time: '🕒 Calculatoare timp & vârstă',
        section_convert: '🌍 Calculatoare conversii',

        card_bmi_title: 'BMI (Indice Masă Corporală)',
        card_weight_target_title: 'Țintă de greutate (BMI normal)',
        card_vat_title: 'TVA (România – 19% implicit)',
        card_salary_title: 'Salariu Net / Brut (simplificat)',
        card_loan_title: 'Calculator rate credit (tip bancă)',
        card_percent_title: 'Procent',
        card_rule3_title: 'Regula de 3 simplă',
        card_quadratic_title: 'Ecuație de gradul II: ax² + bx + c = 0',
        card_age_title: 'Calculator vârstă',
        card_datediff_title: 'Diferență între două date',
        card_currency_title: 'Convertor valutar (exemplu RON / EUR / USD)',
        card_length_title: 'Convertor lungime',

        label_weight: 'Greutate (kg)',
        label_height: 'Înălțime (cm)',
        label_amount_no_vat: 'Sumă fără TVA',
        label_vat_rate: 'Cotă TVA (%)',
        label_amount: 'Sumă',
        label_salary_type: 'Tip sumă',
        label_loan_amount: 'Sumă credit (RON)',
        label_loan_rate: 'Dobândă anuală (%)',
        label_loan_years: 'Perioadă credit (ani)',
        label_loan_paid_months: 'Luni deja plătite (opțional)',
        label_value: 'Valoare',
        label_percent: 'Procent (%)',
        label_dob: 'Data nașterii',
        label_refdate: 'Data de referință (opțional, implicit azi)',
        label_start_date: 'Data de început',
        label_end_date: 'Data de sfârșit',
        label_from: 'Din',
        label_to: 'În',

        option_gross_net: 'Brut → Net (estimativ)',
        option_net_gross: 'Net → Brut (estimativ)',

        btn_calc_bmi: 'Calculează BMI',
        btn_calc_weight_target: 'Calculează interval sănătos',
        btn_calc_vat: 'Calculează TVA',
        btn_calc_generic: 'Calculează',
        btn_calc_loan: 'Calculează ratele',
        btn_calc_rule3: 'Calculează x',
        btn_calc_quadratic: 'Calculează rădăcinile',
        btn_calc_age: 'Calculează vârsta',
        btn_calc_datediff: 'Calculează diferența',
        btn_convert: 'Convertește',

        salary_disclaimer: 'Atenție: model simplificat, nu ține cont de toate deducerile legale.',
        currency_disclaimer: 'Cursuri orientative. Pentru precizie, actualizează cu date reale de la banca ta sau BNR.',

        // Premium / Donate / Newsletter
        btn_donate_footer: '💝 Susține proiectul',
        btn_newsletter_footer: '📧 Newsletter',

        premium_title: '⭐ Upgrade la Premium',
        premium_feature_scientific: '✓ Calculator științific avansat',
        premium_feature_history: '✓ Istoric calcule nelimitat',
        premium_feature_export: '✓ Export calcule în PDF',
        premium_feature_no_ads: '✓ Fără reclame',
        premium_feature_themes: '✓ Temi personalizate',
        premium_feature_support: '✓ Suport priorititar',
        premium_plan_monthly_label: 'Lunar',
        premium_plan_monthly_price: '29 RON',
        premium_plan_monthly_suffix: '/lună',
        premium_plan_yearly_label: 'Anual',
        premium_plan_yearly_price: '249 RON',
        premium_plan_yearly_suffix: '/an',
        premium_plan_savings: 'Economisești 99 RON!',
        premium_badge_popular: 'POPULAR',
        premium_btn_buy: 'Cumpără acum',
        premium_pay_monthly: '29 RON/lună',
        premium_pay_yearly: '249 RON/an',
        premium_payment_redirect: 'Redirecționare către plata pentru {plan}...\n\nIntegrează Stripe/PayPal aici!',

        donate_title: '💝 Susține proiectul',
        donate_intro: 'Dacă îți place calculatorul, consideră să susții dezvoltarea!',
        donate_ph_custom_amount: 'Sumă personalizată',
        donate_btn: 'Donează',
        donate_note: '💳 Integrează PayPal, Stripe sau Revolut',
        donate_redirect: 'Redirecționare către donație de {amount} RON...\n\nIntegrează PayPal/Revolut/Stripe aici!',
        donate_invalid_amount: 'Te rugăm să introduci o sumă validă!',

        newsletter_title: '📧 Abonează-te la Newsletter',
        newsletter_intro: 'Primește actualizări despre noi funcții și sfaturi!',
        newsletter_ph_email: 'Email-ul tău',
        newsletter_btn: 'Abonează-te',
        newsletter_privacy: '🔒 Respectăm confidențialitatea ta. Fără spam.',
        newsletter_success: 'Mulțumim! Email-ul {email} a fost înregistrat.\n\nIntegrează Mailchimp/SendGrid aici!',

        ph_weight_example: 'ex: 70',
        ph_height_example: 'ex: 175',
        ph_amount_example: 'ex: 100',
        ph_salary_example: 'ex: 5000',
        ph_loan_example: 'ex: 50 000',
        ph_rate_example: 'ex: 8.5',
        ph_years_example: 'ex: 5',
        ph_months_example: 'ex: 12',
        ph_value_example: 'ex: 200',
        ph_percent_example: 'ex: 15',
        ph_a: 'a',
        ph_b: 'b',
        ph_c: 'c',

        text_is_to: 'este la',
        text_as: 'cum',
        text_is_to_x: 'este la x',

        // Dynamic messages
        bmi_invalid: 'Te rugăm să introduci valori valide pentru greutate și înălțime.',
        bmi_result: 'BMI: {value} ({category})',
        bmi_underweight: 'Subponderal',
        bmi_normal: 'Greutate normală',
        bmi_overweight: 'Supraponderal',
        bmi_obese: 'Obezitate',

        weight_target_invalid: 'Te rugăm să introduci înălțimea.',
        weight_target_result: 'Interval recomandat: {min} kg – {max} kg (BMI 18.5 – 24.9)',

        vat_invalid: 'Te rugăm să introduci o sumă și o cotă de TVA valide.',
        vat_result: 'TVA: {vat}\nTotal cu TVA: {total}',

        salary_invalid: 'Te rugăm să introduci o sumă validă.',
        salary_result_title: 'Estimare (neoficială):',
        salary_result_body: 'Brut: {gross} RON\nNet: {net} RON',
        salary_result_note: 'Atenție: acesta este un calcul orientativ, nu unul oficial.',

        percent_invalid: 'Te rugăm să introduci o valoare și un procent valide.',
        percent_result: '{rate}% din {base} este {value}.',

        rule3_invalid: 'Completează toate valorile (a, b, c).',
        rule3_result: 'x = {x}',

        quadratic_invalid: 'Completează coeficienții a, b și c (a ≠ 0).',
        quadratic_no_real: 'Ecuația nu are soluții reale (Δ < 0).',
        quadratic_one_root: 'Δ = 0 ⇒ o singură soluție: x = {x}',
        quadratic_two_roots: 'Δ = {delta} ⇒ două soluții: x₁ = {x1}, x₂ = {x2}',

        loan_invalid: 'Te rugăm să introduci o sumă, dobândă și perioadă valide.',
        loan_monthly: 'Rată lunară estimativă: {value} RON',
        loan_total: 'Total de plată: {total} RON',
        loan_interest: 'Dobândă totală: {interest} RON',
        loan_remaining: 'Sold rămas după {months} luni: {remaining} RON',
        loan_fully_paid: 'Creditul ar fi deja achitat integral pentru numărul introdus de luni.',
        loan_note: 'Model orientativ, valorile exacte pot diferi în funcție de bancă, comisioane și tipul creditului.',

        age_dob_missing: 'Te rugăm să selectezi data nașterii.',
        age_ref_before_dob: 'Data de referință trebuie să fie după data nașterii.',
        age_result: 'Ai aproximativ {years} ani, {months} luni și {days} zile.',

        datediff_missing: 'Te rugăm să selectezi ambele date.',
        datediff_invalid: 'Data de sfârșit trebuie să fie după data de început.',
        datediff_result: 'Diferență: {days} zile\nAproximativ: {months} luni sau {years} ani.',

        currency_invalid: 'Te rugăm să introduci o sumă validă.',
        currency_unknown: 'Valută necunoscută.',
        currency_result: '≈ {value} {to}\nCursuri aproximative. Actualizează cu valori reale pentru precizie.',

        length_invalid: 'Te rugăm să introduci o valoare.',
        length_unknown: 'Unitate necunoscută.',
        length_result: '{value} {from} = {converted} {to}'
    },
    en: {
        brand_title: '✨ SupremeCalculator',
        brand_tagline: 'Your go-to calculator website',
        nav_standard: '🔢 Standard',
        nav_health: '💪 BMI & Weight',
        nav_finance: '💸 Finance (Taxes & Loans)',
        nav_math: '📐 Formulas',
        nav_time: '🕒 Time & Age',
        nav_convert: '🌍 Conversions',

        section_health: '💪 Health calculators',
        section_finance: '💸 Finance, tax & loan calculators',
        section_math: '📐 Math formula calculators',
        section_time: '🕒 Time & age calculators',
        section_convert: '🌍 Conversion calculators',

        card_bmi_title: 'BMI (Body Mass Index)',
        card_weight_target_title: 'Healthy weight range (normal BMI)',
        card_vat_title: 'VAT (Romania – 19% default)',
        card_salary_title: 'Net / Gross salary (simplified)',
        card_loan_title: 'Loan repayment calculator',
        card_percent_title: 'Percentage',
        card_rule3_title: 'Rule of three',
        card_quadratic_title: 'Quadratic equation: ax² + bx + c = 0',
        card_age_title: 'Age calculator',
        card_datediff_title: 'Date difference',
        card_currency_title: 'Currency converter (RON / EUR / USD example)',
        card_length_title: 'Length converter',

        label_weight: 'Weight (kg)',
        label_height: 'Height (cm)',
        label_amount_no_vat: 'Amount without VAT',
        label_vat_rate: 'VAT rate (%)',
        label_amount: 'Amount',
        label_salary_type: 'Amount type',
        label_loan_amount: 'Loan amount (RON)',
        label_loan_rate: 'Annual interest rate (%)',
        label_loan_years: 'Loan period (years)',
        label_loan_paid_months: 'Months already paid (optional)',
        label_value: 'Value',
        label_percent: 'Percent (%)',
        label_dob: 'Date of birth',
        label_refdate: 'Reference date (optional, defaults to today)',
        label_start_date: 'Start date',
        label_end_date: 'End date',
        label_from: 'From',
        label_to: 'To',

        option_gross_net: 'Gross → Net (estimate)',
        option_net_gross: 'Net → Gross (estimate)',

        btn_calc_bmi: 'Calculate BMI',
        btn_calc_weight_target: 'Calculate healthy range',
        btn_calc_vat: 'Calculate VAT',
        btn_calc_generic: 'Calculate',
        btn_calc_loan: 'Calculate loan',
        btn_calc_rule3: 'Calculate x',
        btn_calc_quadratic: 'Solve equation',
        btn_calc_age: 'Calculate age',
        btn_calc_datediff: 'Calculate difference',
        btn_convert: 'Convert',

        salary_disclaimer: 'Note: simplified model, does not include all legal deductions.',
        currency_disclaimer: 'Approximate rates. For accuracy, use real data from your bank or central bank.',

        // Premium / Donate / Newsletter
        btn_donate_footer: '💝 Support this project',
        btn_newsletter_footer: '📧 Newsletter',

        premium_title: '⭐ Upgrade to Premium',
        premium_feature_scientific: '✓ Advanced scientific calculator',
        premium_feature_history: '✓ Unlimited calculation history',
        premium_feature_export: '✓ Export calculations to PDF',
        premium_feature_no_ads: '✓ No ads',
        premium_feature_themes: '✓ Custom themes',
        premium_feature_support: '✓ Priority support',
        premium_plan_monthly_label: 'Monthly',
        premium_plan_monthly_price: '29 RON',
        premium_plan_monthly_suffix: '/month',
        premium_plan_yearly_label: 'Yearly',
        premium_plan_yearly_price: '249 RON',
        premium_plan_yearly_suffix: '/year',
        premium_plan_savings: 'Save 99 RON!',
        premium_badge_popular: 'POPULAR',
        premium_btn_buy: 'Buy now',
        premium_pay_monthly: '29 RON/month',
        premium_pay_yearly: '249 RON/year',
        premium_payment_redirect: 'Redirecting to payment for {plan}...\n\nIntegrate Stripe/PayPal here!',

        donate_title: '💝 Support this project',
        donate_intro: 'If you enjoy this calculator, consider supporting its development!',
        donate_ph_custom_amount: 'Custom amount',
        donate_btn: 'Donate',
        donate_note: '💳 Integrate PayPal, Stripe or Revolut',
        donate_redirect: 'Redirecting to a donation of {amount} RON...\n\nIntegrate PayPal/Revolut/Stripe here!',
        donate_invalid_amount: 'Please enter a valid amount!',

        newsletter_title: '📧 Subscribe to the Newsletter',
        newsletter_intro: 'Get updates about new features and tips!',
        newsletter_ph_email: 'Your email',
        newsletter_btn: 'Subscribe',
        newsletter_privacy: '🔒 We respect your privacy. No spam.',
        newsletter_success: 'Thank you! {email} has been registered.\n\nIntegrate Mailchimp/SendGrid here!',

        ph_weight_example: 'e.g. 70',
        ph_height_example: 'e.g. 175',
        ph_amount_example: 'e.g. 100',
        ph_salary_example: 'e.g. 5000',
        ph_loan_example: 'e.g. 50 000',
        ph_rate_example: 'e.g. 8.5',
        ph_years_example: 'e.g. 5',
        ph_months_example: 'e.g. 12',
        ph_value_example: 'e.g. 200',
        ph_percent_example: 'e.g. 15',
        ph_a: 'a',
        ph_b: 'b',
        ph_c: 'c',

        text_is_to: 'is to',
        text_as: 'as',
        text_is_to_x: 'is to x',

        bmi_invalid: 'Please enter valid values for weight and height.',
        bmi_result: 'BMI: {value} ({category})',
        bmi_underweight: 'Underweight',
        bmi_normal: 'Normal weight',
        bmi_overweight: 'Overweight',
        bmi_obese: 'Obesity',

        weight_target_invalid: 'Please enter height.',
        weight_target_result: 'Recommended range: {min} kg – {max} kg (BMI 18.5 – 24.9)',

        vat_invalid: 'Please enter a valid amount and VAT rate.',
        vat_result: 'VAT: {vat}\nTotal with VAT: {total}',

        salary_invalid: 'Please enter a valid amount.',
        salary_result_title: 'Estimate (unofficial):',
        salary_result_body: 'Gross: {gross} RON\nNet: {net} RON',
        salary_result_note: 'Note: this is an approximate calculation, not an official one.',

        percent_invalid: 'Please enter a valid value and percentage.',
        percent_result: '{rate}% of {base} is {value}.',

        rule3_invalid: 'Please fill in all values (a, b, c).',
        rule3_result: 'x = {x}',

        quadratic_invalid: 'Please fill in coefficients a, b and c (a ≠ 0).',
        quadratic_no_real: 'The equation has no real solutions (Δ < 0).',
        quadratic_one_root: 'Δ = 0 ⇒ one solution: x = {x}',
        quadratic_two_roots: 'Δ = {delta} ⇒ two solutions: x₁ = {x1}, x₂ = {x2}',

        loan_invalid: 'Please enter a valid amount, interest rate and period.',
        loan_monthly: 'Estimated monthly payment: {value} RON',
        loan_total: 'Total to pay: {total} RON',
        loan_interest: 'Total interest: {interest} RON',
        loan_remaining: 'Remaining balance after {months} months: {remaining} RON',
        loan_fully_paid: 'The loan would already be fully repaid for the given number of months.',
        loan_note: 'Approximate model, exact values depend on the bank, fees and loan type.',

        age_dob_missing: 'Please select date of birth.',
        age_ref_before_dob: 'Reference date must be after date of birth.',
        age_result: 'You are about {years} years, {months} months and {days} days old.',

        datediff_missing: 'Please select both dates.',
        datediff_invalid: 'End date must be after start date.',
        datediff_result: 'Difference: {days} days\nApprox.: {months} months or {years} years.',

        currency_invalid: 'Please enter a valid amount.',
        currency_unknown: 'Unknown currency.',
        currency_result: '≈ {value} {to}\nApproximate rates. Use real data for accuracy.',

        length_invalid: 'Please enter a value.',
        length_unknown: 'Unknown unit.',
        length_result: '{value} {from} = {converted} {to}'
    },
    fr: {
        brand_title: '✨ SupremeCalculator',
        brand_tagline: 'Votre site de calculs préféré',
        nav_standard: '🔢 Standard',
        nav_health: '💪 IMC & Poids',
        nav_finance: '💸 Finances (Taxes & Crédits)',
        nav_math: '📐 Formules',
        nav_time: '🕒 Temps & Âge',
        nav_convert: '🌍 Conversions',

        section_health: '💪 Calculatrices santé',
        section_finance: '💸 Calculatrices finances, impôts & crédits',
        section_math: '📐 Calculatrices de formules mathématiques',
        section_time: '🕒 Calculatrices de temps & âge',
        section_convert: '🌍 Calculatrices de conversion',

        card_bmi_title: 'IMC (Indice de Masse Corporelle)',
        card_weight_target_title: 'Poids santé (IMC normal)',
        card_vat_title: 'TVA (Roumanie – 19% par défaut)',
        card_salary_title: 'Salaire Net / Brut (simplifié)',
        card_loan_title: 'Calculateur de crédit',
        card_percent_title: 'Pourcentage',
        card_rule3_title: 'Règle de trois',
        card_quadratic_title: 'Équation du 2ᵉ degré : ax² + bx + c = 0',
        card_age_title: 'Calculateur d’âge',
        card_datediff_title: 'Différence entre deux dates',
        card_currency_title: 'Convertisseur de devises (ex. RON / EUR / USD)',
        card_length_title: 'Convertisseur de longueurs',

        label_weight: 'Poids (kg)',
        label_height: 'Taille (cm)',
        label_amount_no_vat: 'Montant hors TVA',
        label_vat_rate: 'Taux TVA (%)',
        label_amount: 'Montant',
        label_salary_type: 'Type de montant',
        label_loan_amount: 'Montant du crédit (RON)',
        label_loan_rate: 'Taux annuel (%)',
        label_loan_years: 'Durée du crédit (années)',
        label_loan_paid_months: 'Mois déjà payés (optionnel)',
        label_value: 'Valeur',
        label_percent: 'Pourcentage (%)',
        label_dob: 'Date de naissance',
        label_refdate: 'Date de référence (optionnelle, par défaut aujourd’hui)',
        label_start_date: 'Date de début',
        label_end_date: 'Date de fin',
        label_from: 'De',
        label_to: 'Vers',

        option_gross_net: 'Brut → Net (estimatif)',
        option_net_gross: 'Net → Brut (estimatif)',

        btn_calc_bmi: 'Calculer IMC',
        btn_calc_weight_target: 'Calculer la plage santé',
        btn_calc_vat: 'Calculer la TVA',
        btn_calc_generic: 'Calculer',
        btn_calc_loan: 'Calculer le crédit',
        btn_calc_rule3: 'Calculer x',
        btn_calc_quadratic: 'Résoudre l’équation',
        btn_calc_age: 'Calculer l’âge',
        btn_calc_datediff: 'Calculer la différence',
        btn_convert: 'Convertir',

        salary_disclaimer: 'Remarque : modèle simplifié, ne tient pas compte de toutes les déductions légales.',
        currency_disclaimer: 'Taux approximatifs. Pour la précision, utilisez les données réelles de votre banque.',

        // Premium / Donate / Newsletter
        btn_donate_footer: '💝 Soutenir le projet',
        btn_newsletter_footer: '📧 Newsletter',

        premium_title: '⭐ Passez en Premium',
        premium_feature_scientific: '✓ Calculatrice scientifique avancée',
        premium_feature_history: '✓ Historique illimité des calculs',
        premium_feature_export: '✓ Export des calculs en PDF',
        premium_feature_no_ads: '✓ Sans publicités',
        premium_feature_themes: '✓ Thèmes personnalisés',
        premium_feature_support: '✓ Support prioritaire',
        premium_plan_monthly_label: 'Mensuel',
        premium_plan_monthly_price: '29 RON',
        premium_plan_monthly_suffix: '/mois',
        premium_plan_yearly_label: 'Annuel',
        premium_plan_yearly_price: '249 RON',
        premium_plan_yearly_suffix: '/an',
        premium_plan_savings: 'Économisez 99 RON !',
        premium_badge_popular: 'POPULAIRE',
        premium_btn_buy: 'Acheter',
        premium_pay_monthly: '29 RON/mois',
        premium_pay_yearly: '249 RON/an',
        premium_payment_redirect: 'Redirection vers le paiement pour {plan}...\n\nIntégrez Stripe/PayPal ici !',

        donate_title: '💝 Soutenir le projet',
        donate_intro: 'Si vous appréciez cette calculatrice, pensez à soutenir son développement !',
        donate_ph_custom_amount: 'Montant personnalisé',
        donate_btn: 'Faire un don',
        donate_note: '💳 Intégrez PayPal, Stripe ou Revolut',
        donate_redirect: 'Redirection vers un don de {amount} RON...\n\nIntégrez PayPal/Revolut/Stripe ici !',
        donate_invalid_amount: 'Veuillez saisir un montant valide !',

        newsletter_title: '📧 Abonnez-vous à la newsletter',
        newsletter_intro: 'Recevez des mises à jour sur les nouvelles fonctionnalités et des astuces !',
        newsletter_ph_email: 'Votre e-mail',
        newsletter_btn: 'S’abonner',
        newsletter_privacy: '🔒 Nous respectons votre vie privée. Pas de spam.',
        newsletter_success: 'Merci ! L’e-mail {email} a été enregistré.\n\nIntégrez Mailchimp/SendGrid ici !',

        ph_weight_example: 'ex : 70',
        ph_height_example: 'ex : 175',
        ph_amount_example: 'ex : 100',
        ph_salary_example: 'ex : 5000',
        ph_loan_example: 'ex : 50 000',
        ph_rate_example: 'ex : 8.5',
        ph_years_example: 'ex : 5',
        ph_months_example: 'ex : 12',
        ph_value_example: 'ex : 200',
        ph_percent_example: 'ex : 15',
        ph_a: 'a',
        ph_b: 'b',
        ph_c: 'c',

        text_is_to: 'est à',
        text_as: 'comme',
        text_is_to_x: 'est à x',

        bmi_invalid: 'Veuillez saisir des valeurs valides pour le poids et la taille.',
        bmi_result: 'IMC : {value} ({category})',
        bmi_underweight: 'Insuffisance pondérale',
        bmi_normal: 'Poids normal',
        bmi_overweight: 'Surpoids',
        bmi_obese: 'Obésité',

        weight_target_invalid: 'Veuillez saisir la taille.',
        weight_target_result: 'Plage recommandée : {min} kg – {max} kg (IMC 18,5 – 24,9)',

        vat_invalid: 'Veuillez saisir un montant et un taux de TVA valides.',
        vat_result: 'TVA : {vat}\nTotal TTC : {total}',

        salary_invalid: 'Veuillez saisir un montant valide.',
        salary_result_title: 'Estimation (non officielle) :',
        salary_result_body: 'Brut : {gross} RON\nNet : {net} RON',
        salary_result_note: 'Remarque : calcul approximatif, non officiel.',

        percent_invalid: 'Veuillez saisir une valeur et un pourcentage valides.',
        percent_result: '{rate}% de {base} = {value}.',

        rule3_invalid: 'Veuillez remplir toutes les valeurs (a, b, c).',
        rule3_result: 'x = {x}',

        quadratic_invalid: 'Veuillez remplir les coefficients a, b et c (a ≠ 0).',
        quadratic_no_real: 'L’équation n’a pas de solutions réelles (Δ < 0).',
        quadratic_one_root: 'Δ = 0 ⇒ une seule solution : x = {x}',
        quadratic_two_roots: 'Δ = {delta} ⇒ deux solutions : x₁ = {x1}, x₂ = {x2}',

        loan_invalid: 'Veuillez saisir un montant, un taux et une durée valides.',
        loan_monthly: 'Mensualité estimée : {value} RON',
        loan_total: 'Total à payer : {total} RON',
        loan_interest: 'Intérêts totaux : {interest} RON',
        loan_remaining: 'Capital restant après {months} mois : {remaining} RON',
        loan_fully_paid: 'Le crédit serait déjà remboursé pour ce nombre de mois.',
        loan_note: 'Modèle approximatif, les valeurs exactes dépendent de la banque, des frais et du type de crédit.',

        age_dob_missing: 'Veuillez sélectionner la date de naissance.',
        age_ref_before_dob: 'La date de référence doit être postérieure à la date de naissance.',
        age_result: 'Vous avez environ {years} ans, {months} mois et {days} jours.',

        datediff_missing: 'Veuillez sélectionner les deux dates.',
        datediff_invalid: 'La date de fin doit être postérieure à la date de début.',
        datediff_result: 'Différence : {days} jours\nEnviron : {months} mois ou {years} ans.',

        currency_invalid: 'Veuillez saisir un montant valide.',
        currency_unknown: 'Devise inconnue.',
        currency_result: '≈ {value} {to}\nTaux approximatifs. Utilisez des données réelles pour la précision.',

        length_invalid: 'Veuillez saisir une valeur.',
        length_unknown: 'Unité inconnue.',
        length_result: '{value} {from} = {converted} {to}'
    },
    de: {
        brand_title: '✨ SupremeCalculator',
        brand_tagline: 'Deine Anlaufstelle für Online-Rechner',
        nav_standard: '🔢 Standard',
        nav_health: '💪 BMI & Gewicht',
        nav_finance: '💸 Finanzen (Steuern & Kredite)',
        nav_math: '📐 Formeln',
        nav_time: '🕒 Zeit & Alter',
        nav_convert: '🌍 Umrechnungen',

        section_health: '💪 Gesundheitsrechner',
        section_finance: '💸 Finanz-, Steuer- & Kreditrechner',
        section_math: '📐 Mathematik-Formelrechner',
        section_time: '🕒 Zeit- & Altersrechner',
        section_convert: '🌍 Umrechnungsrechner',

        card_bmi_title: 'BMI (Body-Mass-Index)',
        card_weight_target_title: 'Gesunder Gewichtsbereich (normaler BMI)',
        card_vat_title: 'MwSt. (Rumänien – 19 % Standard)',
        card_salary_title: 'Netto-/Bruttolohn (vereinfacht)',
        card_loan_title: 'Kreditratenrechner',
        card_percent_title: 'Prozent',
        card_rule3_title: 'Dreisatz',
        card_quadratic_title: 'Quadratische Gleichung: ax² + bx + c = 0',
        card_age_title: 'Altersrechner',
        card_datediff_title: 'Datumsdifferenz',
        card_currency_title: 'Währungsrechner (Beispiel RON / EUR / USD)',
        card_length_title: 'Längenrechner',

        label_weight: 'Gewicht (kg)',
        label_height: 'Größe (cm)',
        label_amount_no_vat: 'Betrag ohne MwSt.',
        label_vat_rate: 'MwSt.-Satz (%)',
        label_amount: 'Betrag',
        label_salary_type: 'Betragsart',
        label_loan_amount: 'Kreditbetrag (RON)',
        label_loan_rate: 'Jahreszins (%)',
        label_loan_years: 'Kreditlaufzeit (Jahre)',
        label_loan_paid_months: 'Bereits gezahlte Monate (optional)',
        label_value: 'Wert',
        label_percent: 'Prozent (%)',
        label_dob: 'Geburtsdatum',
        label_refdate: 'Stichtag (optional, Standard: heute)',
        label_start_date: 'Anfangsdatum',
        label_end_date: 'Enddatum',
        label_from: 'Von',
        label_to: 'Nach',

        option_gross_net: 'Brutto → Netto (Schätzung)',
        option_net_gross: 'Netto → Brutto (Schätzung)',

        btn_calc_bmi: 'BMI berechnen',
        btn_calc_weight_target: 'Gesunden Bereich berechnen',
        btn_calc_vat: 'MwSt. berechnen',
        btn_calc_generic: 'Berechnen',
        btn_calc_loan: 'Kredit berechnen',
        btn_calc_rule3: 'x berechnen',
        btn_calc_quadratic: 'Gleichung lösen',
        btn_calc_age: 'Alter berechnen',
        btn_calc_datediff: 'Differenz berechnen',
        btn_convert: 'Umrechnen',

        salary_disclaimer: 'Hinweis: vereinfachtes Modell, berücksichtigt nicht alle gesetzlichen Abzüge.',
        currency_disclaimer: 'Ungefähre Kurse. Für Genauigkeit echte Bank- oder Zentralbankdaten verwenden.',

        // Premium / Donate / Newsletter
        btn_donate_footer: '💝 Projekt unterstützen',
        btn_newsletter_footer: '📧 Newsletter',

        premium_title: '⭐ Auf Premium upgraden',
        premium_feature_scientific: '✓ Erweiterter wissenschaftlicher Rechner',
        premium_feature_history: '✓ Unbegrenzter Berechnungsverlauf',
        premium_feature_export: '✓ Berechnungen als PDF exportieren',
        premium_feature_no_ads: '✓ Keine Werbung',
        premium_feature_themes: '✓ Eigene Themes',
        premium_feature_support: '✓ Priorisierter Support',
        premium_plan_monthly_label: 'Monatlich',
        premium_plan_monthly_price: '29 RON',
        premium_plan_monthly_suffix: '/Monat',
        premium_plan_yearly_label: 'Jährlich',
        premium_plan_yearly_price: '249 RON',
        premium_plan_yearly_suffix: '/Jahr',
        premium_plan_savings: 'Spare 99 RON!',
        premium_badge_popular: 'BELIEBT',
        premium_btn_buy: 'Jetzt kaufen',
        premium_pay_monthly: '29 RON/Monat',
        premium_pay_yearly: '249 RON/Jahr',
        premium_payment_redirect: 'Weiterleitung zur Zahlung für {plan}...\n\nIntegriere Stripe/PayPal hier!',

        donate_title: '💝 Projekt unterstützen',
        donate_intro: 'Wenn dir dieser Rechner gefällt, unterstütze seine Weiterentwicklung!',
        donate_ph_custom_amount: 'Benutzerdefinierter Betrag',
        donate_btn: 'Spenden',
        donate_note: '💳 Integriere PayPal, Stripe oder Revolut',
        donate_redirect: 'Weiterleitung zu einer Spende von {amount} RON...\n\nIntegriere PayPal/Revolut/Stripe hier!',
        donate_invalid_amount: 'Bitte gib einen gültigen Betrag ein!',

        newsletter_title: '📧 Newsletter abonnieren',
        newsletter_intro: 'Erhalte Updates zu neuen Funktionen und Tipps!',
        newsletter_ph_email: 'Deine E-Mail-Adresse',
        newsletter_btn: 'Abonnieren',
        newsletter_privacy: '🔒 Wir respektieren deine Privatsphäre. Kein Spam.',
        newsletter_success: 'Danke! {email} wurde registriert.\n\nIntegriere Mailchimp/SendGrid hier!',

        ph_weight_example: 'z.B. 70',
        ph_height_example: 'z.B. 175',
        ph_amount_example: 'z.B. 100',
        ph_salary_example: 'z.B. 5000',
        ph_loan_example: 'z.B. 50 000',
        ph_rate_example: 'z.B. 8.5',
        ph_years_example: 'z.B. 5',
        ph_months_example: 'z.B. 12',
        ph_value_example: 'z.B. 200',
        ph_percent_example: 'z.B. 15',
        ph_a: 'a',
        ph_b: 'b',
        ph_c: 'c',

        text_is_to: 'steht zu',
        text_as: 'wie',
        text_is_to_x: 'steht zu x',

        bmi_invalid: 'Bitte gib gültige Werte für Gewicht und Größe ein.',
        bmi_result: 'BMI: {value} ({category})',
        bmi_underweight: 'Untergewicht',
        bmi_normal: 'Normalgewicht',
        bmi_overweight: 'Übergewicht',
        bmi_obese: 'Adipositas',

        weight_target_invalid: 'Bitte gib die Größe ein.',
        weight_target_result: 'Empfohlener Bereich: {min} kg – {max} kg (BMI 18,5 – 24,9)',

        vat_invalid: 'Bitte gib einen gültigen Betrag und MwSt.-Satz ein.',
        vat_result: 'MwSt.: {vat}\nGesamt inkl. MwSt.: {total}',

        salary_invalid: 'Bitte gib einen gültigen Betrag ein.',
        salary_result_title: 'Schätzung (inoffiziell):',
        salary_result_body: 'Brutto: {gross} RON\nNetto: {net} RON',
        salary_result_note: 'Hinweis: dies ist eine ungefähre Berechnung, nicht offiziell.',

        percent_invalid: 'Bitte gib einen gültigen Wert und Prozentsatz ein.',
        percent_result: '{rate}% von {base} sind {value}.',

        rule3_invalid: 'Bitte fülle alle Werte aus (a, b, c).',
        rule3_result: 'x = {x}',

        quadratic_invalid: 'Bitte gib die Koeffizienten a, b und c ein (a ≠ 0).',
        quadratic_no_real: 'Die Gleichung hat keine reellen Lösungen (Δ < 0).',
        quadratic_one_root: 'Δ = 0 ⇒ eine Lösung: x = {x}',
        quadratic_two_roots: 'Δ = {delta} ⇒ zwei Lösungen: x₁ = {x1}, x₂ = {x2}',

        loan_invalid: 'Bitte gib einen gültigen Betrag, Zinssatz und Zeitraum ein.',
        loan_monthly: 'Monatliche Rate (geschätzt): {value} RON',
        loan_total: 'Gesamtbetrag: {total} RON',
        loan_interest: 'Zinskosten gesamt: {interest} RON',
        loan_remaining: 'Restschuld nach {months} Monaten: {remaining} RON',
        loan_fully_paid: 'Der Kredit wäre für die angegebene Monatszahl bereits abbezahlt.',
        loan_note: 'Ungefähres Modell, exakte Werte hängen von Bank, Gebühren und Kredittyp ab.',

        age_dob_missing: 'Bitte wähle das Geburtsdatum.',
        age_ref_before_dob: 'Der Stichtag muss nach dem Geburtsdatum liegen.',
        age_result: 'Du bist ungefähr {years} Jahre, {months} Monate und {days} Tage alt.',

        datediff_missing: 'Bitte wähle beide Daten.',
        datediff_invalid: 'Das Enddatum muss nach dem Anfangsdatum liegen.',
        datediff_result: 'Differenz: {days} Tage\nCa.: {months} Monate oder {years} Jahre.',

        currency_invalid: 'Bitte gib einen gültigen Betrag ein.',
        currency_unknown: 'Unbekannte Währung.',
        currency_result: '≈ {value} {to}\nUngefähre Kurse. Verwende echte Daten für Genauigkeit.',

        length_invalid: 'Bitte gib einen Wert ein.',
        length_unknown: 'Unbekannte Einheit.',
        length_result: '{value} {from} = {converted} {to}'
    }
};

function t(key, params) {
    const pack = translations[currentLang] || translations.ro;
    let text = pack[key] || translations.ro[key] || key;
    if (params) {
        Object.keys(params).forEach((p) => {
            text = text.replace(`{${p}}`, params[p]);
        });
    }
    return text;
}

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

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        const translated = t(key);
        if (translated) el.textContent = translated;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        const translated = t(key);
        if (translated) el.placeholder = translated;
    });

    // Elements visible only for specific languages (e.g. salary calculator only in Romanian)
    document.querySelectorAll('[data-lang-only]').forEach((el) => {
        const lang = el.getAttribute('data-lang-only');
        el.style.display = currentLang === lang ? '' : 'none';
    });
}

function setupLanguageSwitcher() {
    const buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach((btn) => {
        const lang = btn.getAttribute('data-lang');
        if (lang === currentLang) {
            btn.classList.add('active');
        }
        btn.addEventListener('click', () => {
            currentLang = lang;
            localStorage.setItem('lang', currentLang);
            buttons.forEach((b) => b.classList.toggle('active', b === btn));
            applyTranslations();
        });
    });
}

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
        output.textContent = t('loan_invalid');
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
        remainingText = '<br>' + t('loan_remaining', {
            months: k,
            remaining: remainingBalance.toFixed(2)
        });
    } else if (paidMonths >= n) {
        remainingText = '<br>' + t('loan_fully_paid');
    }

    output.innerHTML = `
        ${t('loan_monthly', { value: monthly.toFixed(2) })}<br>
        ${t('loan_total', { total: totalToPay.toFixed(2) })}<br>
        ${t('loan_interest', { interest: totalInterest.toFixed(2) })}
        ${remainingText}
        <br><small>${t('loan_note')}</small>
    `;

    trackEvent('Finance', 'Loan', 'Calculated');
}

// TIME & AGE
function calculateAge() {
    const dobValue = document.getElementById('ageDob').value;
    const refValue = document.getElementById('ageRefDate').value;
    const output = document.getElementById('ageResult');

    if (!dobValue) {
        output.textContent = t('age_dob_missing');
        return;
    }

    const dob = new Date(dobValue);
    const refDate = refValue ? new Date(refValue) : new Date();

    if (refDate < dob) {
        output.textContent = t('age_ref_before_dob');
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

    output.textContent = t('age_result', { years, months, days });
    trackEvent('Time', 'Age', 'Calculated');
}

function calculateDateDiff() {
    const startValue = document.getElementById('diffStartDate').value;
    const endValue = document.getElementById('diffEndDate').value;
    const output = document.getElementById('dateDiffResult');

    if (!startValue || !endValue) {
        output.textContent = t('datediff_missing');
        return;
    }

    const start = new Date(startValue);
    const end = new Date(endValue);

    if (end < start) {
        output.textContent = t('datediff_invalid');
        return;
    }

    const msDiff = end - start;
    const days = Math.round(msDiff / (1000 * 60 * 60 * 24));
    const yearsApprox = (days / 365.25).toFixed(2);
    const monthsApprox = (days / 30.44).toFixed(1);

    output.innerHTML = t('datediff_result', {
        days,
        months: monthsApprox,
        years: yearsApprox
    }).replace('\n', '<br>');
    trackEvent('Time', 'DateDiff', 'Calculated');
}

// CONVERSIONS
function convertCurrency() {
    const amount = parseFloat(document.getElementById('currencyAmount').value);
    const from = document.getElementById('currencyFrom').value;
    const to = document.getElementById('currencyTo').value;
    const output = document.getElementById('currencyResult');

    if (!amount || amount <= 0) {
        output.innerHTML = `<small>${t('currency_invalid')}</small>`;
        return;
    }

    // Rate aproximative față de RON – de înlocuit cu date live (BNR / API)
    const ratesToRON = {
        RON: 1,
        EUR: 4.95,
        USD: 4.55
    };

    if (!ratesToRON[from] || !ratesToRON[to]) {
        output.innerHTML = `<small>${t('currency_unknown')}</small>`;
        return;
    }

    const amountInRON = amount * ratesToRON[from];
    const converted = amountInRON / ratesToRON[to];

    output.innerHTML = t('currency_result', {
        value: converted.toFixed(2),
        to
    }).replace('\n', '<br><br>');

    trackEvent('Conversion', 'Currency', `${from}-${to}`);
}

function convertLength() {
    const value = parseFloat(document.getElementById('lengthValue').value);
    const from = document.getElementById('lengthFrom').value;
    const to = document.getElementById('lengthTo').value;
    const output = document.getElementById('lengthResult');

    if (!value && value !== 0) {
        output.textContent = t('length_invalid');
        return;
    }

    const toMeters = {
        m: 1,
        cm: 0.01,
        km: 1000
    };

    if (!toMeters[from] || !toMeters[to]) {
        output.textContent = t('length_unknown');
        return;
    }

    const inMeters = value * toMeters[from];
    const converted = inMeters / toMeters[to];

    output.textContent = t('length_result', {
        value,
        from,
        converted: converted.toFixed(4),
        to
    });
    trackEvent('Conversion', 'Length', `${from}-${to}`);
}
// HEALTH CALCULATORS
function calculateBMI() {
    const weight = parseFloat(document.getElementById('bmiWeight').value);
    const heightCm = parseFloat(document.getElementById('bmiHeight').value);
    const output = document.getElementById('bmiResult');

    if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
        output.textContent = t('bmi_invalid');
        return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);
    let categoryKey = '';

    if (bmi < 18.5) categoryKey = 'bmi_underweight';
    else if (bmi < 25) categoryKey = 'bmi_normal';
    else if (bmi < 30) categoryKey = 'bmi_overweight';
    else categoryKey = 'bmi_obese';

    const category = t(categoryKey);
    output.textContent = t('bmi_result', { value: bmi.toFixed(1), category });
    trackEvent('Health', 'BMI', 'Calculated');
}

function calculateWeightTarget() {
    const heightCm = parseFloat(document.getElementById('targetHeight').value);
    const output = document.getElementById('weightTargetResult');

    if (!heightCm || heightCm <= 0) {
        output.textContent = t('weight_target_invalid');
        return;
    }

    const heightM = heightCm / 100;
    const minWeight = 18.5 * heightM * heightM;
    const maxWeight = 24.9 * heightM * heightM;

    output.textContent = t('weight_target_result', {
        min: minWeight.toFixed(1),
        max: maxWeight.toFixed(1)
    });
    trackEvent('Health', 'WeightTarget', 'Calculated');
}

// TAX CALCULATORS
function calculateVAT() {
    const base = parseFloat(document.getElementById('vatBase').value);
    const rate = parseFloat(document.getElementById('vatRate').value);
    const output = document.getElementById('vatResult');

    if (isNaN(base) || isNaN(rate)) {
        output.textContent = t('vat_invalid');
        return;
    }

    const vat = base * (rate / 100);
    const total = base + vat;

    output.innerHTML = t('vat_result', {
        vat: vat.toFixed(2),
        total: total.toFixed(2)
    }).replace('\n', '<br>');
    trackEvent('Taxes', 'VAT', 'Calculated');
}

// Simplified Romanian salary model (approximate)
function calculateSalary() {
    const amount = parseFloat(document.getElementById('salaryAmount').value);
    const type = document.getElementById('salaryType').value;
    const output = document.getElementById('salaryResult');

    if (!amount || amount <= 0) {
        output.innerHTML = `<small>${t('salary_invalid')}</small>`;
        return;
    }

    // Contribuții tipice România 2026: CAS 25%, CASS 10%, IV 10%, CAM 2.25%
    const CAS_RATE = 0.25;
    const CASS_RATE = 0.10;
    const IV_RATE = 0.10;
    const CAM_RATE = 0.0225;

    function fromGross(gross) {
        const cas = CAS_RATE * gross;
        const cass = CASS_RATE * gross;
        let taxable = gross - cas - cass;
        if (taxable < 0) taxable = 0;
        const incomeTax = IV_RATE * taxable;
        const net = gross - cas - cass - incomeTax;
        const cam = CAM_RATE * gross;
        const employerCost = gross + cam;
        return { gross, net, cas, cass, taxable, incomeTax, cam, employerCost };
    }

    let result;
    if (type === 'gross') {
        result = fromGross(amount);
    } else {
        // Net -> Brut: căutare binară pentru a aproxima brutul
        let low = amount;
        let high = amount * 3;
        for (let i = 0; i < 40; i++) {
            const mid = (low + high) / 2;
            const r = fromGross(mid);
            if (r.net < amount) {
                low = mid;
            } else {
                high = mid;
            }
            result = r;
        }
        // Forțăm netul afișat să fie exact suma introdusă
        result.net = amount;
    }

    const { gross, net, cas, cass, taxable, incomeTax, cam, employerCost } = result;

    output.innerHTML = `
        <strong>${t('salary_result_title')}</strong><br>
        <table class="salary-table">
            <tr><td>Salariu brut</td><td>${gross.toFixed(0)} RON</td></tr>
            <tr><td>CAS 25%</td><td>− ${cas.toFixed(0)} RON</td></tr>
            <tr><td>CASS 10%</td><td>− ${cass.toFixed(0)} RON</td></tr>
            <tr><td>Bază impozabilă</td><td>${taxable.toFixed(0)} RON</td></tr>
            <tr><td>Impozit pe venit 10%</td><td>− ${incomeTax.toFixed(0)} RON</td></tr>
            <tr class="salary-net"><td>Salariu net</td><td><strong>${net.toFixed(0)} RON</strong></td></tr>
            <tr><td>Contribuție muncă (CAM) 2.25%</td><td>${cam.toFixed(0)} RON</td></tr>
            <tr class="salary-employer"><td>Cost total angajator</td><td><strong>${employerCost.toFixed(0)} RON</strong></td></tr>
        </table>
        <small>${t('salary_result_note')}</small>
    `;
    trackEvent('Taxes', 'Salary', type === 'gross' ? 'GrossToNet' : 'NetToGross');
}

// MATH CALCULATORS
function calculatePercent() {
    const base = parseFloat(document.getElementById('percentBase').value);
    const rate = parseFloat(document.getElementById('percentRate').value);
    const output = document.getElementById('percentResult');

    if (isNaN(base) || isNaN(rate)) {
        output.textContent = t('percent_invalid');
        return;
    }

    const value = base * (rate / 100);
    output.textContent = t('percent_result', {
        rate,
        base,
        value: value.toFixed(2)
    });
    trackEvent('Math', 'Percent', 'Calculated');
}

function calculateRuleOfThree() {
    const a = parseFloat(document.getElementById('r3A').value);
    const b = parseFloat(document.getElementById('r3B').value);
    const c = parseFloat(document.getElementById('r3C').value);
    const output = document.getElementById('r3Result');

    if (!a || !b || !c) {
        output.textContent = t('rule3_invalid');
        return;
    }

    const x = (b * c) / a;
    output.textContent = t('rule3_result', { x: x.toFixed(2) });
    trackEvent('Math', 'RuleOfThree', 'Calculated');
}

function solveQuadratic() {
    const a = parseFloat(document.getElementById('qA').value);
    const b = parseFloat(document.getElementById('qB').value);
    const c = parseFloat(document.getElementById('qC').value);
    const output = document.getElementById('quadraticResult');

    if (!a || isNaN(b) || isNaN(c)) {
        output.textContent = t('quadratic_invalid');
        return;
    }

    const delta = b * b - 4 * a * c;

    if (delta < 0) {
        output.textContent = t('quadratic_no_real');
    } else if (delta === 0) {
        const x = -b / (2 * a);
        output.textContent = t('quadratic_one_root', {
            x: x.toFixed(4)
        });
    } else {
        const sqrtDelta = Math.sqrt(delta);
        const x1 = (-b - sqrtDelta) / (2 * a);
        const x2 = (-b + sqrtDelta) / (2 * a);
        output.textContent = t('quadratic_two_roots', {
            delta: delta.toFixed(4),
            x1: x1.toFixed(4),
            x2: x2.toFixed(4)
        });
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
    const planText = plan === 'monthly' ? t('premium_pay_monthly') : t('premium_pay_yearly');

    alert(t('premium_payment_redirect', { plan: planText }));

    // Exemplu de integrare:
    // window.location.href = `https://your-payment-link.com/premium?plan=${plan}`;
    
    // Sau folosește Stripe Checkout:
    // stripe.redirectToCheckout({ sessionId: sessionId });
    
    closeModal('premiumModal');
}

function donate(amount) {
    alert(t('donate_redirect', { amount }));
    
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
        alert(t('donate_invalid_amount'));
    }
}

function subscribeNewsletter(event) {
    event.preventDefault();
    const email = document.getElementById('emailInput').value;
    
    // Integrează cu Mailchimp, SendGrid, sau alt serviciu
    alert(t('newsletter_success', { email }));
    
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
    setupLanguageSwitcher();
    applyTranslations();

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
