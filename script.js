function analyzeIdea(){
const idea=document.getElementById('idea').value;
if(!idea){alert('Enter a startup idea');return;}
document.getElementById('results').style.display='block';
document.getElementById('output').innerHTML=`
<h3>Market Demand</h3><p>Moderate to High potential market demand.</p>
<h3>Competitor Analysis</h3><p>Existing competitors may exist. Focus on differentiation.</p>
<h3>Revenue Model</h3><p>Subscription, Freemium, Enterprise Licensing.</p>
<h3>SWOT Analysis</h3>
<ul>
<li><b>Strength:</b> Innovative concept</li>
<li><b>Weakness:</b> Early-stage validation needed</li>
<li><b>Opportunity:</b> Growing digital market</li>
<li><b>Threat:</b> Established competitors</li>
</ul>
<p><b>Your Idea:</b> ${idea}</p>`;
}