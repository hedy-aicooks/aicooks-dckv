/* AICOOKS kitchen ventilation savings estimator.
   Screening estimate using the fan affinity law (P proportional to n cubed).
   Not a project commitment. All assumptions are visible to the visitor. */
(function () {
  'use strict';
  var form = document.getElementById('savings-calculator');
  if (!form) return;

  var CURRENCIES = {
    CNY:{v:0.85,s:'¥'}, HKD:{v:1.3,s:'HK$'}, JPY:{v:16,s:'¥'}, KRW:{v:120,s:'₩'},
    TWD:{v:3.2,s:'NT$'}, SGD:{v:0.28,s:'S$'}, MYR:{v:0.55,s:'RM'}, THB:{v:4.2,s:'฿'},
    VND:{v:2200,s:'₫'}, IDR:{v:1500,s:'Rp'}, PHP:{v:6.0,s:'₱'}, INR:{v:8.5,s:'₹'},
    AED:{v:0.38,s:'د.إ'}, SAR:{v:0.38,s:'﷼'}, QAR:{v:0.36,s:'﷼'}, TRY:{v:1.6,s:'₺'},
    ILS:{v:0.45,s:'₪'}, USD:{v:0.16,s:'$'}, CAD:{v:0.17,s:'C$'}, EUR:{v:0.22,s:'€'},
    GBP:{v:0.24,s:'£'}, AUD:{v:0.32,s:'A$'}, NZD:{v:0.34,s:'NZ$'}, SEK:{v:1.6,s:'kr'},
    PLN:{v:0.85,s:'zł'}, ZAR:{v:2.2,s:'R'}, BRL:{v:0.9,s:'R$'}, CUSTOM:{v:0.20,s:'$'}
  };
  // Realistic recoverable fraction by current control method.
  var CONTROL_FACTOR = {
    fixed:1.0, damper:0.92, 'vfd-manual':0.62, timer:0.70, 'dckv-existing':0.30
  };
  var VFD_FACTOR = { no:1.0, yes:0.72, partial:0.88 };

  var country = document.getElementById('calc-country');
  var priceInput = document.getElementById('calc-price');
  var symbolInput = document.getElementById('calc-currency-symbol');
  var priceHint = document.getElementById('price-hint');

  function num(id){ var el=document.getElementById(id); if(!el) return 0; var v=parseFloat(el.value); return isNaN(v)?0:v; }
  function money(v, sym){
    var digits = (Math.abs(v)>=1000) ? 0 : 2;
    return sym + v.toLocaleString('en-US', {minimumFractionDigits:digits, maximumFractionDigits:digits});
  }
  function currencySymbol(){
    if (country.value === 'CUSTOM') return (symbolInput && symbolInput.value.trim()) || '$';
    return CURRENCIES[country.value].s;
  }
  function syncCountry(){
    if (country.value !== 'CUSTOM') {
      priceInput.value = CURRENCIES[country.value].v;
      symbolInput.value = CURRENCIES[country.value].s;
    }
    priceHint.textContent = 'Indicative commercial tariff — replace with your own electricity bill.';
  }

  function calculate(){
    var exKW = num('calc-exhaust-kw');
    var suKW = num('calc-supply-kw');
    var makeupPct = num('calc-makeup-ratio')/100;
    if (suKW <= 0) suKW = exKW * makeupPct;
    var hours = num('calc-hours');
    var days = num('calc-days');
    var low = Math.max(0, num('load-low'))/100;
    var med = Math.max(0, num('load-med'))/100;
    var high = Math.max(0, num('load-high'))/100;
    var loadSum = low+med+high || 1;
    low/=loadSum; med/=loadSum; high/=loadSum;
    // Average airflow fraction: low 55%, medium 70%, peak 100%.
    var avgFlow = low*0.55 + med*0.70 + high*1.00;
    var cube = Math.pow(avgFlow,3);
    var controlFactor = CONTROL_FACTOR[document.getElementById('calc-current').value] || 1;
    var vfdFactor = VFD_FACTOR[document.getElementById('calc-has-vfd').value] || 1;
    var recover = controlFactor * vfdFactor;

    var runHours = hours*days*52;
    var baselineEx = exKW*runHours;
    var baselineSu = suKW*runHours;
    var exhaustSaved = baselineEx*(1-cube)*recover;
    var supplySaved = baselineSu*(1-cube)*recover;

    var conditioned = num('calc-conditioned')/100;
    var cop = num('calc-cop') || 3;
    var coolingSaved = (supplySaved*conditioned*1.8)/cop;
    var totalKWh = exhaustSaved + supplySaved + coolingSaved;

    var tariff = num('calc-price');
    var sym = currencySymbol();
    var grid = num('calc-grid') || 0.5;
    var costSaved = totalKWh*tariff;
    var capex = num('calc-capex') + num('calc-install');
    var maint = num('calc-maint');
    var netSaving = costSaved - maint;
    var payback = netSaving>0 ? capex/netSaving : 0;
    var baselineKWh = baselineEx + baselineSu + (baselineSu*conditioned*1.8)/cop;
    var pct = baselineKWh>0 ? (totalKWh/baselineKWh)*100 : 0;
    var co2 = totalKWh*grid/1000;

    document.getElementById('out-kwh').textContent = Math.round(totalKWh).toLocaleString('en-US') + ' kWh';
    document.getElementById('out-cost').textContent = money(costSaved, sym);
    document.getElementById('out-co2').textContent = co2.toFixed(1) + ' t CO₂e';
    document.getElementById('out-pct').textContent = pct.toFixed(0) + '% of baseline';
    var pb = document.getElementById('out-payback');
    pb.textContent = netSaving>0 ? (payback.toFixed(1) + ' years') : 'n/a';

    var bars = [
      {label:'Exhaust fan motors', value:exhaustSaved},
      {label:'Supply / make-up fans', value:supplySaved},
      {label:'Cooling and dehumidification', value:coolingSaved}
    ];
    var max = Math.max(1, exhaustSaved, supplySaved, coolingSaved);
    bars.forEach(function(b,i){
      var row=document.getElementById('bar-'+i);
      if(!row) return;
      row.querySelector('.bar-label span:first-child').textContent=b.label;
      row.querySelector('.bar-label span:last-child').textContent=Math.round(b.value).toLocaleString('en-US')+' kWh';
      row.querySelector('.bar-fill').style.width=(b.value/max*100)+'%';
    });

    var caption=document.getElementById('result-caption');
    if(caption){
      caption.textContent='Based on '+exKW+' kW exhaust and '+suKW.toFixed(1)+' kW supply fans, '+hours+' h/day, '+days+' days/week, average airflow '+Math.round(avgFlow*100)+'% ('+Math.round(low*100)+'/'+Math.round(med*100)+'/'+Math.round(high*100)+'% low/medium/peak load), '+document.getElementById('calc-current').value+' control.';
    }

    var rf=document.getElementById('calc-email-results');
    if(rf){
      rf.value=[
        'AICOOKS DCKV — preliminary kitchen energy estimate (not a commitment)','',
        'INPUTS',
        'Country/currency: '+country.value,
        'Tariff: '+tariff+' '+sym+'/kWh',
        'Exhaust nameplate: '+exKW+' kW',
        'Supply nameplate: '+suKW.toFixed(1)+' kW',
        'Hours: '+hours+' h/day, '+days+' days/week',
        'Load shares low/medium/peak: '+Math.round(low*100)+'% / '+Math.round(med*100)+'% / '+Math.round(high*100)+'%',
        'Current control: '+document.getElementById('calc-current').value,
        'Existing VFD: '+document.getElementById('calc-has-vfd').value,
        'Conditioned make-up air: '+num('calc-conditioned')+'%',
        'Cooling COP: '+cop,
        'Grid factor: '+grid+' kg CO2e/kWh',
        'Investment: '+money(num('calc-capex'),sym)+' + install '+money(num('calc-install'),sym),
        'Annual maintenance: '+money(maint,sym),'',
        'RESULTS',
        'Estimated annual electricity saved: '+Math.round(totalKWh).toLocaleString('en-US')+' kWh',
        'Estimated annual cost saving: '+money(costSaved,sym),
        'Estimated simple payback: '+(netSaving>0?payback.toFixed(1)+' years':'n/a'),
        'CO2 avoided: '+co2.toFixed(1)+' t',
        'Saving by source — exhaust '+Math.round(exhaustSaved)+' kWh, supply '+Math.round(supplySaved)+' kWh, cooling '+Math.round(coolingSaved)+' kWh','',
        'Screening estimate only. Verified savings require site survey and measured baseline.'
      ].join('\n');
    }
  }

  var emailForm=document.getElementById('calc-email-form');
  if(emailForm){
    emailForm.addEventListener('submit',function(e){
      e.preventDefault(); calculate();
      var btn=document.getElementById('calc-send-btn');
      var status=document.getElementById('calc-send-status');
      if(btn){btn.disabled=true;btn.textContent='Sending…';}
      var data=new FormData(emailForm);
      fetch('https://api.web3forms.com/submit',{method:'POST',body:data})
        .then(function(r){return r.json();})
        .then(function(j){ if(!j||!j.success) throw new Error('failed');
          if(status){status.style.color='#137a59';status.textContent='Sent — check your inbox.';} emailForm.reset(); })
        .catch(function(){ if(status){status.style.color='#b45309';status.textContent='Could not send right now — please use the contact form.';} })
        .then(function(){ if(btn){btn.disabled=false;btn.textContent='Send results to my email';} });
    });
  }

  form.addEventListener('change',function(e){ if(e.target===country) syncCountry(); calculate(); });
  form.addEventListener('input',calculate);
  form.addEventListener('submit',function(e){e.preventDefault();calculate();});
  syncCountry();
  calculate();
})();
