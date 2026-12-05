"use client";

import { useEffect } from "react";

/**
 * Drawdown Calculator for Forex & XAUUSD
 *
 * The markup, scoped CSS (#dd) and calculator logic below are kept unchanged
 * from the supplied finished page. Only the wrapper element is converted from
 * <main> to <section> so the page keeps a single <main> element, and the IIFE
 * script is wrapped in useEffect so it runs after the DOM is mounted.
 */

const CALCULATOR_STYLE = `
#dd{
  --bg:#0b1020;--card:#121a30;--tx:#e8ecf6;--mu:#9aa6c4;--ac:#f5b942;--bd:#25304f;--bad:#ff6b6b;
  color-scheme:dark;
  max-width:900px;margin:0 auto;padding:24px 16px 40px;
  background:var(--bg);color:var(--tx);
  font:16px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
}
@media(prefers-color-scheme:light){
  #dd{--bg:#f6f8fc;--card:#fff;--tx:#14192b;--mu:#566080;--ac:#b7791f;--bd:#d9dfee;--bad:#c53030;color-scheme:light}
}
#dd *{box-sizing:border-box}
#dd a{color:var(--ac)}
#dd p{margin:.6em 0}
#dd ul{margin:.6em 0;padding-left:1.5em;list-style:disc}
#dd li{margin:.3em 0}
#dd strong{color:var(--tx)}
#dd h1{font-size:clamp(1.7rem,4.5vw,2.4rem);line-height:1.2;margin:.4em 0;font-weight:800}
#dd h2{margin-top:2em;font-size:1.45rem;font-weight:700}
#dd h3{font-size:1.1rem;font-weight:700}
#dd .crumb{font-size:14px;color:var(--mu)}
#dd .lead{color:var(--mu)}
#dd .tabs{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 0}
#dd .tabs button{flex:1 1 140px;padding:10px;border:1px solid var(--bd);background:var(--card);color:var(--tx);border-radius:10px;font:600 14px system-ui,sans-serif;cursor:pointer}
#dd .tabs button[aria-selected=true]{background:var(--ac);color:#111;border-color:var(--ac)}
#dd .card{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:18px;margin-top:12px}
#dd .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
#dd label{display:block;font-size:13px;color:var(--mu);font-weight:600}
#dd input,#dd textarea{width:100%;margin-top:4px;padding:10px;border:1px solid var(--bd);border-radius:8px;background:var(--bg);color:var(--tx);font:16px system-ui,sans-serif}
#dd textarea{min-height:90px;resize:vertical}
#dd .res{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:16px}
#dd .r{border:1px solid var(--bd);border-radius:10px;padding:12px}
#dd .r span{display:block;font-size:13px;color:var(--mu)}
#dd .r b{font-size:1.25rem;font-weight:700}
#dd .hl{border-color:var(--ac)}
#dd .hl b{color:var(--ac)}
#dd .bad b{color:var(--bad);font-size:1rem}
#dd .tw{overflow-x:auto}
#dd table{border-collapse:collapse;width:100%;margin-top:10px}
#dd th,#dd td{padding:8px 10px;border-bottom:1px solid var(--bd);text-align:left;font-size:15px}
#dd th{color:var(--mu)}
#dd details{border-bottom:1px solid var(--bd);padding:10px 0}
#dd summary{cursor:pointer;font-weight:600}
#dd .note{font-size:14px;color:var(--mu)}
#dd .cta{display:inline-block;margin-top:8px;padding:10px 18px;background:var(--ac);color:#111;border-radius:8px;font-weight:700;text-decoration:none}
#dd sup{font-size:.75em;vertical-align:super}
#dd small{font-size:.85em;color:var(--mu);font-weight:400}
`;

const CALCULATOR_SCRIPT = `
var $=function(i){return document.getElementById(i)},n=function(i){return parseFloat($(i).value)},
f=function(x,d){d=d==null?2:d;return isFinite(x)?x.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d}):"\\u2014"},
b=function(t,v,c){return '<div class="r'+(c?" "+c:"")+'"><span>'+t+"</span><b>"+v+"</b></div>"},
err=function(){return b("Check your inputs","Enter valid positive numbers","bad")};
function c1(){var p=n("a1"),d=n("b1"),r=n("c1"),o=$("o1");
if(!(p>0)||!(d>=0&&d<100)){o.innerHTML=err();return}
var cur=p*(1-d/100),g=d/(100-d)*100,h=b("Balance after drawdown","$"+f(cur))+b("Loss from peak","$"+f(p-cur))+b("Gain needed to recover",f(g)+"%","hl")+b("Profit needed","$"+f(p-cur));
if(r>0&&d>0)h+=b("Months to recover at "+f(r,1)+"%/mo",f(Math.log(1/(1-d/100))/Math.log(1+r/100),1));
o.innerHTML=h}
function c2(){var s=n("a2"),o=$("o2"),t=$("b2").value.split(/[\\s,;]+/).map(parseFloat).filter(isFinite);
if(!(s>0)||!t.length){o.innerHTML=err();return}
var e=s,pk=s,md=0,mu=0,w=0,l=0,x,i,dd;
for(i=0;i<t.length;i++){x=t[i];e+=x;if(x>0)w++;else if(x<0)l++;if(e>pk)pk=e;dd=(pk-e)/pk;if(dd>md){md=dd;mu=pk-e}}
var cd=(pk-e)/pk,net=e-s;
o.innerHTML=b("Max drawdown",f(md*100)+"%","hl")+b("Max drawdown ($)","$"+f(mu))+b("Gain to recover max DD",md<1?f(md/(1-md)*100)+"%":"\\u2014")+b("Current drawdown",f(cd*100)+"%")+b("Net profit","$"+f(net))+b("Ending balance","$"+f(e))+b("Trades / win rate",t.length+" / "+(w+l?f(w/(w+l)*100,1):"0")+"%")+b("Recovery factor",mu>0?f(net/mu):"\\u2014")}
function c3(){var B=n("a3"),r=n("b3")/100,N=Math.floor(n("c3")),o=$("o3"),t=$("t3");
if(!(B>0)||!(r>0&&r<1)||!(N>=1&&N<=1000)){o.innerHTML=err();t.innerHTML="";return}
var k=Math.pow(1-r,N);
o.innerHTML=b("Balance after "+N+" losses","$"+f(B*k))+b("Drawdown",f((1-k)*100)+"%","hl")+b("Gain needed to recover",k>0?f((1/k-1)*100)+"%":"\\u2014");
var rows="",a=[3,5,10,15,20],i,q;
for(i=0;i<a.length;i++){q=Math.pow(1-r,a[i]);rows+="<tr><td>"+a[i]+"</td><td>$"+f(B*q)+"</td><td>"+f((1-q)*100)+"%</td><td>"+f((1/q-1)*100)+"%</td></tr>"}
t.innerHTML="<table><thead><tr><th>Losses in a row</th><th>Balance</th><th>Drawdown</th><th>Gain to recover</th></tr></thead><tbody>"+rows+"</tbody></table>"}
function c4(){var S=n("a4"),L=n("b4")/100,D=n("c4")/100,r=n("d4")/100,o=$("o4");
if(!(S>0)||!(L>0&&L<1)||!(r>0&&r<1)||!(D>=0&&D<1)){o.innerHTML=err();return}
o.innerHTML=b("Equity floor (static limit)","$"+f(S*(1-L)))+b("Max loss allowed","$"+f(S*L),"hl")+b("Daily loss allowed","$"+f(S*D))+b("Risk per trade","$"+f(S*r))+b("Full losses to hit max limit",Math.ceil(Math.log(1-L)/Math.log(1-r)-1e-9))+(D>0?b("Full losses to hit daily limit",Math.ceil(Math.log(1-D)/Math.log(1-r)-1e-9)):"")}
var fn={1:c1,2:c2,3:c3,4:c4};
function all(){c1();c2();c3();c4()}
document.querySelectorAll(".tabs button").forEach(function(btn){btn.addEventListener("click",function(){
document.querySelectorAll(".tabs button").forEach(function(x){x.setAttribute("aria-selected",x===btn)});
for(var i=1;i<=4;i++)$("p"+i).hidden=String(i)!==btn.dataset.t})});
document.querySelectorAll("#dd input,#dd textarea").forEach(function(el){el.addEventListener("input",all)});
all();
`;

export function DrawdownCalculator() {
  useEffect(() => {
    // Only run once on the client after the calculator markup is mounted.
    // The IIFE contents are preserved unchanged; they just run inside useEffect.
    const run = new Function(CALCULATOR_SCRIPT);
    run();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CALCULATOR_STYLE }} />
      <section id="dd" aria-label="Drawdown Calculator">
        <p className="crumb">
          <a href="/">Home</a> / <a href="/tools/">Tools</a> / Drawdown Calculator
        </p>
        <h1>Drawdown Calculator for Forex &amp; XAUUSD</h1>
        <p className="lead">
          Find out how much gain you need to recover from a drawdown, measure the max drawdown in your trade history, see what a losing streak does to your account and check your prop firm drawdown limit. Free, instant and runs in your browser with no signup.
        </p>

        <div className="tabs" role="tablist">
          <button type="button" role="tab" aria-selected="true" data-t="1">Recovery</button>
          <button type="button" role="tab" aria-selected="false" data-t="2">Max Drawdown</button>
          <button type="button" role="tab" aria-selected="false" data-t="3">Losing Streak</button>
          <button type="button" role="tab" aria-selected="false" data-t="4">Prop Firm Limit</button>
        </div>

        <section className="card" id="p1">
          <div className="g">
            <label>Peak balance ($)
              <input id="a1" type="number" min="0" step="any" defaultValue={10000} inputMode="decimal" />
            </label>
            <label>Drawdown (%)
              <input id="b1" type="number" min="0" max="99.99" step="any" defaultValue={20} inputMode="decimal" />
            </label>
            <label>Avg monthly return (%) <small>optional</small>
              <input id="c1" type="number" min="0" step="any" defaultValue={5} inputMode="decimal" />
            </label>
          </div>
          <div className="res" id="o1" />
        </section>

        <section className="card" id="p2" hidden>
          <div className="g">
            <label>Starting balance ($)
              <input id="a2" type="number" min="0" step="any" defaultValue={10000} inputMode="decimal" />
            </label>
          </div>
          <label style={{ marginTop: "12px", display: "block" }}>
            Trade results in $ (separate with commas, spaces or new lines; losses as negative numbers)
            <textarea id="b2" defaultValue="120, -80, 150, -200, -150, 90, 300, -100, -120, 250" />
          </label>
          <div className="res" id="o2" />
        </section>

        <section className="card" id="p3" hidden>
          <div className="g">
            <label>Account balance ($)
              <input id="a3" type="number" min="0" step="any" defaultValue={10000} inputMode="decimal" />
            </label>
            <label>Risk per trade (%)
              <input id="b3" type="number" min="0" max="99" step="any" defaultValue={2} inputMode="decimal" />
            </label>
            <label>Consecutive losses
              <input id="c3" type="number" min="1" max="1000" step="1" defaultValue={10} inputMode="numeric" />
            </label>
          </div>
          <div className="res" id="o3" />
          <div className="tw" id="t3" />
        </section>

        <section className="card" id="p4" hidden>
          <div className="g">
            <label>Account size ($)
              <input id="a4" type="number" min="0" step="any" defaultValue={100000} inputMode="decimal" />
            </label>
            <label>Max drawdown limit (%)
              <input id="b4" type="number" min="0" max="99" step="any" defaultValue={10} inputMode="decimal" />
            </label>
            <label>Daily loss limit (%)
              <input id="c4" type="number" min="0" max="99" step="any" defaultValue={5} inputMode="decimal" />
            </label>
            <label>Risk per trade (%)
              <input id="d4" type="number" min="0" max="99" step="any" defaultValue={1} inputMode="decimal" />
            </label>
          </div>
          <div className="res" id="o4" />
        </section>
        <p className="note">
          Educational estimates only. Spreads, slippage, commissions and gaps change real results. Check your broker or prop firm rules for how drawdown is measured.
        </p>

        <h2>What Is Drawdown in Trading?</h2>
        <p>
          Drawdown is the fall in your account from a peak to a later low, shown as a percentage of that peak. It is the most common way to measure risk in forex and gold (XAUUSD) trading, because it shows how much pain a strategy puts you through before it recovers. <strong>Max drawdown</strong> is the largest peak-to-trough fall in a period, and <strong>current drawdown</strong> is how far you are below your latest peak right now.
        </p>

        <h2>Drawdown Formulas</h2>
        <ul>
          <li><strong>Drawdown %</strong> = (Peak &minus; Current) &divide; Peak &times; 100</li>
          <li><strong>Gain needed to recover %</strong> = Drawdown &divide; (1 &minus; Drawdown) &times; 100</li>
          <li><strong>Balance after N losses</strong> = Balance &times; (1 &minus; Risk)<sup>N</sup></li>
          <li><strong>Losses to hit a limit</strong> = ln(1 &minus; Limit) &divide; ln(1 &minus; Risk)</li>
        </ul>

        <h2>Drawdown Recovery Table</h2>
        <p>Recovery is not linear. The deeper the hole, the disproportionately larger the gain required.</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Drawdown</th><th>Gain needed to recover</th></tr>
            </thead>
            <tbody>
              <tr><td>5%</td><td>5.26%</td></tr>
              <tr><td>10%</td><td>11.11%</td></tr>
              <tr><td>15%</td><td>17.65%</td></tr>
              <tr><td>20%</td><td>25.00%</td></tr>
              <tr><td>25%</td><td>33.33%</td></tr>
              <tr><td>30%</td><td>42.86%</td></tr>
              <tr><td>40%</td><td>66.67%</td></tr>
              <tr><td>50%</td><td>100.00%</td></tr>
              <tr><td>60%</td><td>150.00%</td></tr>
              <tr><td>70%</td><td>233.33%</td></tr>
              <tr><td>80%</td><td>400.00%</td></tr>
              <tr><td>90%</td><td>900.00%</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Worked Example: A $10,000 Gold Account</h2>
        <p>
          This is an educational example, not a trade recommendation. An XAUUSD account grows to $10,000, then a run of losing trades takes it to $7,500. Drawdown is ($10,000 &minus; $7,500) &divide; $10,000 = <strong>25%</strong>. To get back to $10,000 you need $2,500 on $7,500, which is a <strong>33.33%</strong> gain, not 25%. At 5% a month that is about 6 months. Risking 1% per trade instead of 3% would have made a 25% drawdown far less likely. See our <a href="/blog/forex-risk-management-for-beginners/">forex risk management guide</a> for position sizing basics.
        </p>

        <h2>How to Keep Drawdown Under Control</h2>
        <ul>
          <li>Risk a fixed small percentage per trade, commonly 0.5&ndash;2%. Use the <a href="/xauusd-lot-size/">XAUUSD Lot Size Calculator</a> or <a href="/tools/forex-position-size-calculator/">Forex Position Size Calculator</a>.</li>
          <li>Only take trades with enough reward. Check them with the <a href="/tools/risk-reward-calculator/">Risk Reward Calculator</a>.</li>
          <li>Understand how likely a bad run is with the <a href="/tools/risk-of-ruin-calculator/">Risk of Ruin &amp; Losing Streak Calculator</a>.</li>
          <li>Project growth after recovery with the <a href="/tools/forex-compounding-calculator/">Forex Compounding Calculator</a>.</li>
          <li>On funded accounts, also check the <a href="/tools/prop-firm-consistency-calculator/">Prop Firm Consistency Rule Calculator</a>.</li>
        </ul>

        <h2>Drawdown Calculator FAQ</h2>
        <details open>
          <summary>How do you calculate drawdown?</summary>
          <p>Subtract your current balance from your peak balance, divide by the peak, then multiply by 100. A peak of $10,000 and a current balance of $8,000 is a 20% drawdown.</p>
        </details>
        <details>
          <summary>How much gain do I need to recover from a drawdown?</summary>
          <p>Divide the drawdown by (1 &minus; drawdown). A 10% drawdown needs about 11.1%, 20% needs 25%, 50% needs 100% and 80% needs 400%.</p>
        </details>
        <details>
          <summary>What is a good max drawdown for forex trading?</summary>
          <p>There is no universal figure. Many traders aim to keep max drawdown under 10&ndash;20%, and prop firms commonly set limits of 5&ndash;12%. Lower risk per trade keeps drawdown smaller.</p>
        </details>
        <details>
          <summary>What is the difference between balance drawdown and equity drawdown?</summary>
          <p>Balance drawdown counts closed trades only. Equity drawdown also includes floating profit and loss on open trades, so it can be deeper intraday. Prop firms often measure equity.</p>
        </details>
        <details>
          <summary>How many losses in a row does it take to hit my drawdown limit?</summary>
          <p>Use ln(1 &minus; limit) &divide; ln(1 &minus; risk). Risking 1% per trade, about 11 consecutive losses reach a 10% drawdown. The Losing Streak and Prop Firm Limit tabs calculate this for you.</p>
        </details>
        <details>
          <summary>Is this drawdown calculator free?</summary>
          <p>Yes. It is free, needs no registration and runs entirely in your browser. Your numbers are never sent to a server.</p>
        </details>

        <p>
          <a className="cta" href="https://t.me/ForexWizzz">Join Free Telegram</a>
        </p>
        <p className="note">
          Risk Disclaimer: Forex and other financial markets involve significant risk of loss and are not suitable for all investors. This tool is for educational purposes only and is not financial advice.
        </p>
      </section>
    </>
  );
}
