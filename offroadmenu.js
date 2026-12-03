(function(){
var pf=document.getElementById('pkf');
if(!pf||document.getElementById('pkor'))return;
var b=document.createElement('button');
b.className='gpick';b.id='pkor';b.type='button';b.textContent='🛻 OFF-ROAD';
pf.parentNode.appendChild(b);
b.addEventListener('click',function(){location.href='offroad.html'});
})();
