'use strict';

/* =========================================================
   2026 TAX CONFIGURATION
   Update these values from official IRS/state tables each year.
========================================================= */
const CONFIG = {
  year: 2026,
  federal: {
    ssRate: 0.062,
    ssWageBase: 184500,
    medicareRate: 0.0145,
    addMedicareRate: 0.009,
    addMedicareThreshold: 200000,
    futaWageBase: 7000,
    standardDeduction: { single: 16100, married: 32200, hoh: 24150 },
    brackets: {
      single: [
        [0, 12400, 0.10], [12400, 50400, 0.12], [50400, 105700, 0.22], [105700, 201775, 0.24],
        [201775, 256225, 0.32], [256225, 640600, 0.35], [640600, Infinity, 0.37]
      ],
      married: [
        [0, 24800, 0.10], [24800, 100800, 0.12], [100800, 211400, 0.22], [211400, 403550, 0.24],
        [403550, 512450, 0.32], [512450, 768700, 0.35], [768700, Infinity, 0.37]
      ],
      hoh: [
        [0, 17700, 0.10], [17700, 67450, 0.12], [67450, 105700, 0.22], [105700, 201775, 0.24],
        [201775, 256200, 0.32], [256200, 640600, 0.35], [640600, Infinity, 0.37]
      ]
    },
    supplementalRate: 0.22,
    highSupplementalRate: 0.37
  },
  mn: {
    standardDeduction: { single: 15300, married: 30600, hoh: 23000 },
    allowanceValue: 5300,
    supplementalRate: 0.0625,
    paidLeaveWageBase: 184500,
    paidLeaveEmployeeRate: 0.0044,
    paidLeaveEmployerStandardRate: 0.0044,
    paidLeaveEmployerSmallRate: 0.0022,
    uiWageBase: 44000,
    // UI tax rate input should come from the employer's MN Tax Rate Determination.
    // It includes the base tax rate + experience/new-employer rate, but it does not include assessments/fees.
    uiBaseTaxRate: 0.004,
    uiAdditionalAssessmentRate: 0.14,
    uiFederalLoanInterestAssessmentRate: 0,
    uiWorkforceDevelopmentFeeRate: 0.001,
    brackets: {
      single: [[0,33310,0.0535],[33310,109430,0.068],[109430,203150,0.0785],[203150,Infinity,0.0985]],
      married: [[0,48700,0.0535],[48700,193480,0.068],[193480,337930,0.0785],[337930,Infinity,0.0985]],
      hoh: [[0,41010,0.0535],[41010,164800,0.068],[164800,270060,0.0785],[270060,Infinity,0.0985]]
    }
  },
  ny: {
    // NYS-50-T-NYS Method II annual rate schedules after deduction and exemption allowances.
    exemptionBase: { single: 7400, married: 7950, hoh: 7400 },
    exemptionPerAllowance: 1000,
    stateSupplementalRate: 0.117,
    uiWageBase: 17600,
    pflRate: 0.00432,
    pflAnnualCap: 411.91,
    dblWeeklyCap: 0.60,
    dblRate: 0.005,
    nysAnnualMethodII: {
      single: [
        [0,8500,0,0.039,0], [8500,11700,8500,0.044,332], [11700,13900,11700,0.0515,472],
        [13900,80650,13900,0.054,586], [80650,96800,80650,0.059,4190], [96800,107650,96800,0.0703,5143],
        [107650,157650,107650,0.0753,5906], [157650,215400,157650,0.064,9673], [215400,265400,215400,0.1144,13369],
        [265400,1077550,265400,0.0735,19091]
      ],
      married: [
        [0,8500,0,0.039,0], [8500,11700,8500,0.044,332], [11700,13900,11700,0.0515,472],
        [13900,80650,13900,0.054,586], [80650,96800,80650,0.059,4190], [96800,107650,96800,0.0657,5143],
        [107650,157650,107650,0.0707,5855], [157650,211550,157650,0.0801,9388], [211550,323200,211550,0.064,13708],
        [323200,373200,323200,0.1349,20854], [373200,1077550,373200,0.0735,27600], [1077550,2155350,1077550,0.0765,79369]
      ],
      hoh: null
    },
    nycExemptionBase: { single: 5000, married: 5500, hoh: 5000 },
    nycExemptionPerAllowance: 1000,
    nycSupplementalRate: 0.0425,
    nycAnnualMethodII: {
      single: [[0,8000,0,0.0205,0],[8000,8700,8000,0.028,164],[8700,15000,8700,0.0325,184],[15000,25000,15000,0.0395,388],[25000,60000,25000,0.0415,783],[60000,Infinity,60000,0.0425,2236]],
      married: [[0,8000,0,0.0205,0],[8000,8700,8000,0.028,164],[8700,15000,8700,0.0325,184],[15000,25000,15000,0.0395,388],[25000,60000,25000,0.0415,783],[60000,Infinity,60000,0.0425,2236]],
      hoh: [[0,8000,0,0.0205,0],[8000,8700,8000,0.028,164],[8700,15000,8700,0.0325,184],[15000,25000,15000,0.0395,388],[25000,60000,25000,0.0415,783],[60000,Infinity,60000,0.0425,2236]]
    },
    mctmtThreshold: 312500,
    mctmtRates: {
      zone1: [[0,375000,0.00055],[375000,437500,0.00115],[437500,2500000,0.006],[2500000,Infinity,0.00895]],
      zone2: [[0,375000,0.00055],[375000,437500,0.00115],[437500,2500000,0.0034],[2500000,Infinity,0.00635]]
    }
  },
  garnishment: {
    federalMinWage: 7.25
  }
};
CONFIG.ny.nysAnnualMethodII.hoh = CONFIG.ny.nysAnnualMethodII.single;

/* =========================================================
   DOM + FORM HELPERS
========================================================= */
function $(id) { return document.getElementById(id); }
function val(id) { return $(id).value; }
function num(id) { const x = parseFloat($(id).value); return Number.isFinite(x) ? x : 0; }
function checked(id) { return $(id).checked; }
function money(x) { return (Number.isFinite(x) ? x : 0).toLocaleString('en-US', {style:'currency', currency:'USD'}); }
function pct(x) { return (x * 100).toFixed(3).replace(/\.0+$/, '') + '%'; }
function round2(x) { return Math.round((Number.isFinite(x) ? x : 0) * 100) / 100; }
function clamp(x, min = 0, max = Infinity) { return Math.max(min, Math.min(max, x)); }

/* =========================================================
   PAY SCHEDULE + DATE HELPERS
========================================================= */
function payPeriods(schedule) {
  return ({ weekly: 52, biweekly: 26, semimonthly: 24, monthly: 12, quarterly: 4, annual: 1 })[schedule] || 12;
}
function scheduleWeeks(schedule) {
  return ({ weekly: 1, biweekly: 2, semimonthly: 52/24, monthly: 52/12, quarterly: 13, annual: 52 })[schedule] || 52/12;
}
function dateFmt(v) {
  if (!v) return '—';
  const d = new Date(v + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
}

/* =========================================================
   TAX MATH HELPERS
========================================================= */
function progressiveTax(taxable, brackets, scaleThresholds = 1) {
  let tax = 0;
  const income = Math.max(0, taxable);
  for (const [lower, upper, rate] of brackets) {
    const lo = lower * scaleThresholds;
    const hi = upper === Infinity ? Infinity : upper * scaleThresholds;
    if (income > lo) tax += (Math.min(income, hi) - lo) * rate;
    if (income <= hi) break;
  }
  return tax;
}

function tableTax(taxable, rows) {
  const income = Math.max(0, taxable);
  for (const [lower, upper, subtract, rate, add] of rows) {
    if (income >= lower && income < upper) return (income - subtract) * rate + add;
  }
  const last = rows[rows.length - 1];
  return (income - last[2]) * last[3] + last[4];
}

function ytdTaxable(current, ytdBefore, wageBase) {
  return clamp(Math.min(current, wageBase - Math.max(0, ytdBefore)), 0, current);
}

/* =========================================================
   EARNINGS CALCULATION
========================================================= */
function grossPay() {
  const periods = payPeriods(val('paySchedule'));
  const payType = val('payType');
  let salary = 0, regular = 0, overtime = 0, doubleOvertime = 0;
  if (payType === 'salary') {
    salary = val('salaryBasis') === 'annual' ? num('salaryAmount') / periods : num('salaryAmount');
  } else {
    regular = num('regularHours') * num('hourlyRate');
    overtime = num('overtimeHours') * num('hourlyRate') * num('otMultiplier');
    doubleOvertime = num('doubleOvertimeHours') * num('hourlyRate') * num('doubleOtMultiplier');
  }
  const bonus = num('bonus');
  const commission = num('commission');
  const otherPay = num('otherPay');
  const supplemental = bonus + commission + otherPay;
  const regularTaxableEarnings = salary + regular + overtime + doubleOvertime;
  return {
    salary: round2(salary), regular: round2(regular), overtime: round2(overtime), doubleOvertime: round2(doubleOvertime),
    bonus: round2(bonus), commission: round2(commission), otherPay: round2(otherPay), supplemental: round2(supplemental),
    regularTaxableEarnings: round2(regularTaxableEarnings), gross: round2(regularTaxableEarnings + supplemental)
  };
}

/* =========================================================
   FEDERAL TAX FUNCTIONS
========================================================= */
function federalIncomeTax(taxableIncomeWages, supplemental, periods, warnings) {
  if (checked('fedExempt')) return 0;
  const status = val('fedStatus');
  const step2 = checked('fedStep2');
  const scale = step2 ? 0.5 : 1;
  const std = CONFIG.federal.standardDeduction[status] * scale;
  const regularAnnual = Math.max(0, taxableIncomeWages * periods + num('fedOtherIncome') - num('fedDeductions') - std);
  let annualTax = progressiveTax(regularAnnual, CONFIG.federal.brackets[status], scale);
  annualTax = Math.max(0, annualTax - num('fedDependents'));
  let perPay = annualTax / periods + num('fedExtra');
  if (checked('separateSupplemental') && supplemental > 0) {
    perPay += supplemental * CONFIG.federal.supplementalRate;
  }
  if (val('w4Version') === 'legacy') {
    warnings.push('Legacy 2019-or-earlier W-4 is selected. This demo does not implement the old allowance worksheet. Use a converted 2020+ W-4 setup or add the legacy method before production.');
  }
  return round2(Math.max(0, perPay));
}

/* =========================================================
   MINNESOTA TAX FUNCTIONS
========================================================= */
function mnIncomeTax(taxableIncomeWages, supplemental, periods) {
  if (checked('stateExempt')) return 0;
  const status = val('stateStatus');
  const std = CONFIG.mn.standardDeduction[status] || CONFIG.mn.standardDeduction.single;
  const allowance = Math.max(0, Math.floor(num('stateAllowances'))) * CONFIG.mn.allowanceValue;
  const annualTaxable = Math.max(0, taxableIncomeWages * periods - std - allowance);
  let tax = progressiveTax(annualTaxable, CONFIG.mn.brackets[status] || CONFIG.mn.brackets.single) / periods + num('stateExtra');
  if (checked('separateSupplemental') && supplemental > 0) tax += supplemental * CONFIG.mn.supplementalRate;
  return round2(Math.max(0, tax));
}

/* =========================================================
   NEW YORK / NYC TAX FUNCTIONS
========================================================= */
function nyStateTax(taxableIncomeWages, supplemental, periods, warnings) {
  if (checked('stateExempt')) return 0;
  let status = val('stateStatus');
  if (status === 'hoh') {
    status = 'single';
    warnings.push('NY withholding status supports Single or Married in NYS-50-T. Head of household is mapped to Single in this demo.');
  }
  const allowances = Math.max(0, Math.floor(num('stateAllowances')));
  const exemption = (CONFIG.ny.exemptionBase[status] || CONFIG.ny.exemptionBase.single) + allowances * CONFIG.ny.exemptionPerAllowance;
  const annualTaxable = Math.max(0, taxableIncomeWages * periods - exemption);
  const rows = CONFIG.ny.nysAnnualMethodII[status] || CONFIG.ny.nysAnnualMethodII.single;
  const maxExact = status === 'married' ? 2155350 : 1077550;
  if (annualTaxable >= maxExact) warnings.push('NYS taxable wages exceed the Method II high-income limit in this frontend demo. Add NYS Method III top income tax rates before production for this employee.');
  let tax = tableTax(annualTaxable, rows) / periods + num('stateExtra');
  if (checked('separateSupplemental') && supplemental > 0) tax += supplemental * CONFIG.ny.stateSupplementalRate;
  return round2(Math.max(0, tax));
}

function nyCityTax(taxableIncomeWages, supplemental, periods) {
  if (val('residentCity') !== 'nyc') return 0;
  let status = val('stateStatus') === 'married' ? 'married' : 'single';
  const allowances = Math.max(0, Math.floor(num('stateAllowances')));
  const exemption = (CONFIG.ny.nycExemptionBase[status] || CONFIG.ny.nycExemptionBase.single) + allowances * CONFIG.ny.nycExemptionPerAllowance;
  const annualTaxable = Math.max(0, taxableIncomeWages * periods - exemption);
  let tax = tableTax(annualTaxable, CONFIG.ny.nycAnnualMethodII[status]) / periods;
  if (checked('separateSupplemental') && supplemental > 0) tax += supplemental * CONFIG.ny.nycSupplementalRate;
  return round2(Math.max(0, tax));
}

function mctmtTax(currentGross) {
  if (val('statePackage') !== 'NYC') return 0;
  const quarterTotal = num('mctdQuarterPayroll') + currentGross;
  if (quarterTotal <= CONFIG.ny.mctmtThreshold) return 0;
  const zone = val('mctmtZone');
  const rateRow = CONFIG.ny.mctmtRates[zone].find(r => quarterTotal > r[0] && quarterTotal <= r[1]) || CONFIG.ny.mctmtRates[zone].at(-1);
  return round2(currentGross * rateRow[2]);
}

function pctInput(id, fallbackRate) {
  const el = $(id);
  if (!el) return fallbackRate;
  const x = parseFloat(el.value);
  return Number.isFinite(x) ? Math.max(0, x) / 100 : fallbackRate;
}

function mnUnemploymentTax(currentGross) {
  const taxable = ytdTaxable(currentGross, num('mnUiYtd'), CONFIG.mn.uiWageBase);

  // Use the actual UI Tax Rate from MN Tax Rate Determination here.
  // Do not enter the 14% additional assessment in this field.
  const uiRate = pctInput('mnUiRate', CONFIG.mn.uiBaseTaxRate);
  const additionalAssessmentRate = pctInput('mnUiAdditionalAssessmentRate', CONFIG.mn.uiAdditionalAssessmentRate);
  const federalLoanInterestAssessmentRate = pctInput('mnUiFederalLoanInterestRate', CONFIG.mn.uiFederalLoanInterestAssessmentRate);
  const workforceDevelopmentRate = pctInput('mnUiWorkforceDevelopmentRate', CONFIG.mn.uiWorkforceDevelopmentFeeRate);

  const uiEmployer = round2(taxable * uiRate);
  const additionalAssessment = round2(uiEmployer * additionalAssessmentRate);
  const federalLoanInterestAssessment = round2((uiEmployer + additionalAssessment) * federalLoanInterestAssessmentRate);
  const workforceDevelopmentFee = round2(taxable * workforceDevelopmentRate);
  const total = round2(uiEmployer + additionalAssessment + federalLoanInterestAssessment + workforceDevelopmentFee);

  return {
    taxable,
    uiRate,
    additionalAssessmentRate,
    federalLoanInterestAssessmentRate,
    workforceDevelopmentRate,
    uiEmployer,
    additionalAssessment,
    federalLoanInterestAssessment,
    workforceDevelopmentFee,
    total
  };
}

/* =========================================================
   MAIN PAYROLL ENGINE
========================================================= */
function payrollCalculation() {
  const warnings = [];
  const errors = [];
  const periods = payPeriods(val('paySchedule'));
  const weeks = scheduleWeeks(val('paySchedule'));
  const g = grossPay();

  if (!val('employeeName').trim()) errors.push('Employee name is required.');
  if (g.gross <= 0) errors.push('Gross pay must be greater than zero.');
  if (num('preTaxIncome') > g.gross || num('preTaxFica') > g.gross) errors.push('Pre-tax deductions cannot exceed gross pay.');

  const incomeTaxableRegular = Math.max(0, g.regularTaxableEarnings - num('preTaxIncome'));
  const incomeTaxableTotal = Math.max(0, g.gross - num('preTaxIncome'));
  const ficaWages = Math.max(0, g.gross - num('preTaxFica'));
  const regularForWithholding = checked('separateSupplemental') ? incomeTaxableRegular : incomeTaxableTotal;
  const supplementalForWithholding = checked('separateSupplemental') ? g.supplemental : 0;

  const fit = federalIncomeTax(regularForWithholding, supplementalForWithholding, periods, warnings);
  const ssTaxable = ytdTaxable(ficaWages, num('ssYtd'), CONFIG.federal.ssWageBase);
  const ssEE = round2(ssTaxable * CONFIG.federal.ssRate);
  const ssER = ssEE;
  const medEE = round2(ficaWages * CONFIG.federal.medicareRate);
  const medER = medEE;
  const addMedBase = Math.max(0, num('medicareYtd') + ficaWages - CONFIG.federal.addMedicareThreshold) - Math.max(0, num('medicareYtd') - CONFIG.federal.addMedicareThreshold);
  const addMed = round2(Math.max(0, addMedBase) * CONFIG.federal.addMedicareRate);
  const futaTaxable = ytdTaxable(g.gross, num('futaYtd'), CONFIG.federal.futaWageBase);
  const futa = round2(futaTaxable * (num('futaRate') / 100));

  let stateTax = 0, localTax = 0, pfl = 0, dbl = 0, mnPLEE = 0, mnPLER = 0, ui = 0, mctmt = 0;
  let mnUi = {
    taxable: 0,
    uiRate: 0,
    additionalAssessmentRate: 0,
    federalLoanInterestAssessmentRate: 0,
    workforceDevelopmentRate: 0,
    uiEmployer: 0,
    additionalAssessment: 0,
    federalLoanInterestAssessment: 0,
    workforceDevelopmentFee: 0,
    total: 0
  };

  if (val('statePackage') === 'MN') {
    stateTax = mnIncomeTax(regularForWithholding, supplementalForWithholding, periods);
    if (checked('mnPaidLeave')) {
      const plTaxable = ytdTaxable(g.gross, num('mnPlYtd'), CONFIG.mn.paidLeaveWageBase);
      mnPLEE = round2(plTaxable * CONFIG.mn.paidLeaveEmployeeRate);
      const erRate = checked('mnSmallEmployer') ? CONFIG.mn.paidLeaveEmployerSmallRate : CONFIG.mn.paidLeaveEmployerStandardRate;
      mnPLER = round2(plTaxable * erRate);
    }
    mnUi = mnUnemploymentTax(g.gross);
    ui = mnUi.uiEmployer;
  } else {
    stateTax = nyStateTax(regularForWithholding, supplementalForWithholding, periods, warnings);
    localTax = nyCityTax(regularForWithholding, supplementalForWithholding, periods);
    if (checked('nyCollectPFL')) {
      const remainingPFL = Math.max(0, CONFIG.ny.pflAnnualCap - num('nyPflYtd'));
      pfl = round2(Math.min(remainingPFL, g.gross * CONFIG.ny.pflRate));
    }
    if (checked('nyCollectDBL')) {
      dbl = round2(Math.min(g.gross * CONFIG.ny.dblRate, CONFIG.ny.dblWeeklyCap * weeks));
    }
    const nyUiTaxable = ytdTaxable(g.gross, num('nyUiYtd'), CONFIG.ny.uiWageBase);
    ui = round2(nyUiTaxable * (num('nyUiRate') / 100));
    mctmt = mctmtTax(g.gross);
  }

  const mandatoryDeductionsBeforeGarnishment = fit + ssEE + medEE + addMed + stateTax + localTax + pfl + dbl + mnPLEE;
  const disposable = Math.max(0, g.gross - mandatoryDeductionsBeforeGarnishment);
  let garnishmentAllowed = 0;
  if (num('garnishment') > 0) {
    if (val('garnishmentType') === 'consumer') {
      const ccpa25 = disposable * 0.25;
      const ccpa30MinWage = Math.max(0, disposable - (30 * CONFIG.garnishment.federalMinWage * weeks));
      garnishmentAllowed = Math.min(ccpa25, ccpa30MinWage);
    } else {
      garnishmentAllowed = disposable * (num('garnishmentPct') / 100);
    }
  }
  const garnishment = round2(Math.min(num('garnishment'), Math.max(0, garnishmentAllowed)));
  if (num('garnishment') > garnishment) warnings.push('Garnishment was capped by the selected disposable-income limit. Support orders, levies, and bankruptcy orders can use different legal limits.');

  const postTax = round2(num('postTaxDeduction'));
  const employeeTotal = round2(mandatoryDeductionsBeforeGarnishment + garnishment + postTax);
  const netPay = round2(g.gross - employeeTotal);
  if (netPay < 0) errors.push('Net pay is negative. Reduce deductions/garnishment or verify inputs.');

  if (val('statePackage') === 'MN' && num('mnUiRate') === 14) {
    warnings.push('MN UI rate is set to 14%. The 14% value is the Additional Assessment, not the MN UI Tax Rate. Put the employer UI Tax Rate from the MN Tax Rate Determination in the MN UI rate field.');
  }

  const mnUiEmployerTotal = val('statePackage') === 'MN' ? mnUi.total : ui;
  const employerTaxes = round2(ssER + medER + futa + mnUiEmployerTotal + mnPLER + mctmt);

  return {
    errors, warnings, periods, weeks, g,
    bases: {
      incomeTaxableRegular,
      incomeTaxableTotal,
      ficaWages,
      ssTaxable,
      futaTaxable,
      mnUiTaxable: mnUi.taxable,
      disposable
    },
    employeeTaxes: { fit, ssEE, medEE, addMed, stateTax, localTax, pfl, dbl, mnPLEE, garnishment, postTax, employeeTotal },
    employerTaxes: {
      ssER,
      medER,
      futa,
      ui,
      mnUiAdditionalAssessment: mnUi.additionalAssessment,
      mnUiFederalLoanInterestAssessment: mnUi.federalLoanInterestAssessment,
      mnUiWorkforceDevelopmentFee: mnUi.workforceDevelopmentFee,
      mnUiTotal: mnUi.total,
      mnUiRates: {
        uiRate: mnUi.uiRate,
        additionalAssessmentRate: mnUi.additionalAssessmentRate,
        federalLoanInterestAssessmentRate: mnUi.federalLoanInterestAssessmentRate,
        workforceDevelopmentRate: mnUi.workforceDevelopmentRate
      },
      mnPLER,
      mctmt,
      employerTaxes
    },
    netPay
  };
}

/* =========================================================
   UI RENDERING FUNCTIONS
========================================================= */
function renderTable(id, headers, rows, totalLabel, totalValue) {
  let html = '<thead><tr>' + headers.map(h => `<th class="${h.num ? 'num' : ''}">${h.label}</th>`).join('') + '</tr></thead><tbody>';
  for (const row of rows) {
    html += '<tr>' + headers.map(h => `<td class="${h.num ? 'num' : ''}">${row[h.key] ?? ''}</td>`).join('') + '</tr>';
  }
  if (totalLabel) {
    html += `<tr class="total-row"><td colspan="${headers.length - 1}">${totalLabel}</td><td class="num">${money(totalValue)}</td></tr>`;
  }
  html += '</tbody>';
  $(id).innerHTML = html;
}

function render(calc) {
  $('errors').classList.toggle('hidden', calc.errors.length === 0);
  $('warnings').classList.toggle('hidden', calc.warnings.length === 0);
  $('errors').innerHTML = calc.errors.join('<br>');
  $('warnings').innerHTML = calc.warnings.join('<br>');
  $('outName').textContent = val('employeeName') || '—';
  $('outAddress').textContent = val('employeeAddress') || '—';
  $('outPayDate').textContent = dateFmt(val('payDate'));
  $('outPeriod').textContent = `${dateFmt(val('periodStart'))} to ${dateFmt(val('periodEnd'))}`;
  $('outPaidFrom').textContent = val('paidFrom') || '—';
  $('outPaidBy').textContent = `${val('paidBy') || '—'} (${money(calc.netPay)})`;
  $('outState').textContent = val('statePackage') === 'MN' ? 'Minnesota' : 'New York City';
  $('outNetPay').textContent = money(calc.netPay);

  const g = calc.g;
  renderTable('payTable', [
    {key:'type', label:'Type'}, {key:'hours', label:'Hours', num:true}, {key:'rate', label:'Rate', num:true}, {key:'current', label:'Current', num:true}, {key:'ytd', label:'YTD', num:true}
  ], [
    {type:'Salary', hours:'', rate:'', current: money(g.salary), ytd: money(g.salary)},
    {type:'Regular Pay', hours: num('regularHours').toFixed(2), rate: money(num('hourlyRate')), current: money(g.regular), ytd: money(g.regular)},
    {type:'Overtime Pay', hours: num('overtimeHours').toFixed(2), rate: money(num('hourlyRate') * num('otMultiplier')), current: money(g.overtime), ytd: money(g.overtime)},
    {type:'Double Overtime Pay', hours: num('doubleOvertimeHours').toFixed(2), rate: money(num('hourlyRate') * num('doubleOtMultiplier')), current: money(g.doubleOvertime), ytd: money(g.doubleOvertime)},
    {type:'Bonus', hours:'', rate:'', current: money(g.bonus), ytd: money(g.bonus)},
    {type:'Commission', hours:'', rate:'', current: money(g.commission), ytd: money(g.commission)}
  ].filter(r => !['$0.00','0.00'].includes(r.current) || ['Salary','Overtime Pay','Double Overtime Pay','Bonus','Commission'].includes(r.type)), 'Total', g.gross);

  renderTable('otherPayTable', [
    {key:'type', label:'Type'}, {key:'current', label:'Current', num:true}, {key:'ytd', label:'YTD', num:true}
  ], [
    {type:'Other taxable pay', current: money(g.otherPay), ytd: money(g.otherPay)},
    {type:'Pre-tax income-tax deduction', current: '-' + money(num('preTaxIncome')), ytd: '-' + money(num('preTaxIncome'))},
    {type:'Pre-tax FICA deduction', current: '-' + money(num('preTaxFica')), ytd: '-' + money(num('preTaxFica'))}
  ], 'Total other taxable pay', g.otherPay);

  const et = calc.employeeTaxes;
  const empRows = [
    {type:'Federal Income Tax', current: money(et.fit), ytd: money(et.fit)},
    {type:'Social Security', current: money(et.ssEE), ytd: money(et.ssEE)},
    {type:'Medicare', current: money(et.medEE), ytd: money(et.medEE)},
    {type:'Additional Medicare', current: money(et.addMed), ytd: money(et.addMed)},
    {type: val('statePackage') === 'MN' ? 'MN Income Tax' : 'NY State Income Tax', current: money(et.stateTax), ytd: money(et.stateTax)},
    {type:'NYC Resident Tax', current: money(et.localTax), ytd: money(et.localTax)},
    {type:'NY Paid Family Leave', current: money(et.pfl), ytd: money(num('nyPflYtd') + et.pfl)},
    {type:'NY Disability Benefits', current: money(et.dbl), ytd: money(et.dbl)},
    {type:'MN Paid Leave - Employee', current: money(et.mnPLEE), ytd: money(et.mnPLEE)},
    {type:'Post-tax deduction', current: money(et.postTax), ytd: money(et.postTax)},
    {type:'Garnishment', current: money(et.garnishment), ytd: money(et.garnishment)}
  ].filter(r => r.current !== '$0.00' || ['Federal Income Tax','Social Security','Medicare'].includes(r.type));
  renderTable('employeeTaxTable', [
    {key:'type', label:'Type'}, {key:'current', label:'Current', num:true}, {key:'ytd', label:'YTD', num:true}
  ], empRows, 'Total', et.employeeTotal);

  const er = calc.employerTaxes;
  const isMN = val('statePackage') === 'MN';
  const erRows = [
    {type:'FUTA Employer', current: money(er.futa), ytd: money(er.futa)},
    {type:'Social Security Employer', current: money(er.ssER), ytd: money(er.ssER)},
    {type:'Medicare Employer', current: money(er.medER), ytd: money(er.medER)},
    {type: isMN ? 'MN UI Employer' : 'NY UI Employer', current: money(er.ui), ytd: money(er.ui)},
    {type:'MN Workforce Development Fee', current: money(er.mnUiWorkforceDevelopmentFee), ytd: money(er.mnUiWorkforceDevelopmentFee)},
    {type:'MN Federal Loan Interest Assessment', current: money(er.mnUiFederalLoanInterestAssessment), ytd: money(er.mnUiFederalLoanInterestAssessment)},
    {type:'MN Additional Assessment', current: money(er.mnUiAdditionalAssessment), ytd: money(er.mnUiAdditionalAssessment)},
    {type:'MN Paid Leave - Employer', current: money(er.mnPLER), ytd: money(er.mnPLER)},
    {type:'MCTMT Employer', current: money(er.mctmt), ytd: money(er.mctmt)}
  ].filter(r => {
    if (['Social Security Employer','Medicare Employer'].includes(r.type)) return true;
    if (!isMN && r.type.startsWith('MN ')) return false;
    if (isMN && r.type === 'MN Federal Loan Interest Assessment') return true;
    return r.current !== '$0.00';
  });
  renderTable('employerTaxTable', [
    {key:'type', label:'Type'}, {key:'current', label:'Current', num:true}, {key:'ytd', label:'YTD', num:true}
  ], erRows, 'Total', er.employerTaxes);

  const journalRows = buildJournal(calc);
  renderTable('journalTable', [
    {key:'entry', label:'Entry'}, {key:'account', label:'Account'}, {key:'debit', label:'Debit', num:true}, {key:'credit', label:'Credit', num:true}
  ], journalRows, null, 0);
  $('auditTrail').textContent = JSON.stringify({
    gross: calc.g,
    taxableBases: calc.bases,
    employeeTaxes: calc.employeeTaxes,
    employerTaxes: calc.employerTaxes,
    netPay: calc.netPay,
    configYear: CONFIG.year,
    statePackage: val('statePackage'),
    paySchedule: val('paySchedule')
  }, null, 2);
}

/* =========================================================
   JOURNAL ENTRY FUNCTIONS
========================================================= */
function row(entry, account, debit, credit) {
  return { entry, account, debit: debit ? money(debit) : '', credit: credit ? money(credit) : '' };
}

function buildJournal(calc) {
  const e = calc.employeeTaxes, er = calc.employerTaxes, rows = [];
  rows.push(row('Payroll accrual', 'Salaries and wages expense', calc.g.gross, 0));
  if (e.fit) rows.push(row('Payroll accrual', 'Federal income tax payable', 0, e.fit));
  if (e.ssEE) rows.push(row('Payroll accrual', 'Social Security tax payable - employee', 0, e.ssEE));
  if (e.medEE) rows.push(row('Payroll accrual', 'Medicare tax payable - employee', 0, e.medEE));
  if (e.addMed) rows.push(row('Payroll accrual', 'Additional Medicare tax payable', 0, e.addMed));
  if (e.stateTax) rows.push(row('Payroll accrual', val('statePackage') === 'MN' ? 'Minnesota income tax payable' : 'New York State income tax payable', 0, e.stateTax));
  if (e.localTax) rows.push(row('Payroll accrual', 'New York City income tax payable', 0, e.localTax));
  if (e.pfl) rows.push(row('Payroll accrual', 'NY Paid Family Leave payable', 0, e.pfl));
  if (e.dbl) rows.push(row('Payroll accrual', 'NY Disability Benefits payable', 0, e.dbl));
  if (e.mnPLEE) rows.push(row('Payroll accrual', 'MN Paid Leave payable - employee', 0, e.mnPLEE));
  if (e.postTax) rows.push(row('Payroll accrual', 'Post-tax deduction payable', 0, e.postTax));
  if (e.garnishment) rows.push(row('Payroll accrual', 'Garnishment payable', 0, e.garnishment));
  rows.push(row('Payroll accrual', 'Wages payable / Cash', 0, calc.netPay));

  if (er.employerTaxes > 0) {
    rows.push(row('Employer tax accrual', 'Payroll tax expense', er.employerTaxes, 0));
    if (er.ssER) rows.push(row('Employer tax accrual', 'Social Security tax payable - employer', 0, er.ssER));
    if (er.medER) rows.push(row('Employer tax accrual', 'Medicare tax payable - employer', 0, er.medER));
    if (er.futa) rows.push(row('Employer tax accrual', 'FUTA payable', 0, er.futa));
    if (er.ui) rows.push(row('Employer tax accrual', val('statePackage') === 'MN' ? 'MN unemployment insurance payable' : 'NY unemployment insurance payable', 0, er.ui));
    if (er.mnUiWorkforceDevelopmentFee) rows.push(row('Employer tax accrual', 'MN Workforce Development Fee payable', 0, er.mnUiWorkforceDevelopmentFee));
    if (er.mnUiFederalLoanInterestAssessment) rows.push(row('Employer tax accrual', 'MN Federal Loan Interest Assessment payable', 0, er.mnUiFederalLoanInterestAssessment));
    if (er.mnUiAdditionalAssessment) rows.push(row('Employer tax accrual', 'MN Additional Assessment payable', 0, er.mnUiAdditionalAssessment));
    if (er.mnPLER) rows.push(row('Employer tax accrual', 'MN Paid Leave payable - employer', 0, er.mnPLER));
    if (er.mctmt) rows.push(row('Employer tax accrual', 'MCTMT payable', 0, er.mctmt));
  }
  if (calc.netPay > 0) {
    rows.push(row('Net pay release', 'Wages payable', calc.netPay, 0));
    rows.push(row('Net pay release', 'Cash / Bank', 0, calc.netPay));
  }
  if (e.garnishment > 0) {
    rows.push(row('Garnishment remittance', 'Garnishment payable', e.garnishment, 0));
    rows.push(row('Garnishment remittance', 'Cash / Bank', 0, e.garnishment));
  }
  return rows;
}

/* =========================================================
   APP EVENTS + SAMPLE DATA
========================================================= */
function calculateAndRender() {
  const calc = payrollCalculation();
  render(calc);
}

function loadSampleMN() {
  $('statePackage').value = 'MN';
  $('employeeName').value = 'Ab. Rahim Babu';
  $('employeeAddress').value = '3106 65th Ave N, Minneapolis, MN 55429-4217';
  $('paySchedule').value = 'monthly';
  $('payType').value = 'salary';
  $('salaryAmount').value = '40000';
  $('salaryBasis').value = 'perPay';
  $('fedStatus').value = 'single';
  $('stateStatus').value = 'single';
  $('stateAllowances').value = '2';
  $('residentCity').value = 'none';
  $('nyUiYtd').value = '0';
  $('mnUiYtd').value = '0';
  // Use the actual MN UI Tax Rate from the employer's Tax Rate Determination.
  // 0.44% matches the QBO screenshot. Use 1.08% only if that is the employer's assigned rate.
  $('mnUiRate').value = '0.44';
  $('mnUiAdditionalAssessmentRate').value = '14';
  $('mnUiFederalLoanInterestRate').value = '0';
  $('mnUiWorkforceDevelopmentRate').value = '0.10';
  $('bonus').value = '0';
  $('commission').value = '0';
  calculateAndRender();
}

function loadSampleNYC() {
  $('statePackage').value = 'NYC';
  $('employeeName').value = 'Abid Israk Ragib';
  $('employeeAddress').value = '500 S Franklin St, Syracuse, NY 13202';
  $('paySchedule').value = 'monthly';
  $('payType').value = 'salary';
  $('salaryAmount').value = '40000';
  $('salaryBasis').value = 'perPay';
  $('fedStatus').value = 'single';
  $('stateStatus').value = 'single';
  $('stateAllowances').value = '0';
  $('residentCity').value = 'none';
  $('nyUiRate').value = '4.1';
  $('mctdQuarterPayroll').value = '350000';
  $('mctmtZone').value = 'zone1';
  $('bonus').value = '40';
  $('commission').value = '0';
  calculateAndRender();
}

$('calculateBtn').addEventListener('click', calculateAndRender);
$('sampleMnBtn').addEventListener('click', loadSampleMN);
$('sampleNycBtn').addEventListener('click', loadSampleNYC);
$('payrollForm').addEventListener('input', calculateAndRender);
$('payrollForm').addEventListener('change', calculateAndRender);
$('payrollForm').addEventListener('reset', () => setTimeout(calculateAndRender, 0));
calculateAndRender();