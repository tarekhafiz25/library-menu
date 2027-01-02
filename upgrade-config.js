window.MENU_UPGRADE_CONFIG={
client:"library",
name:"مكتبة الغندور",
instapay:"01024690017",
vodafone:"01024690017",
hideVodafone:false,
freeDeliveryThreshold:0,
announcement:"أهلاً بكم في مكتبة الغندور — اطلبوا الآن واستمتعوا بمنتجاتنا"
};









(function(){function clean(){try{var re=/عروض|كومبو|offers|combo/i;document.querySelectorAll('.mu-section').forEach(function(s){if(/عروض|كومبو/.test(s.textContent))s.remove();});document.querySelectorAll('h1,h2,h3,h4,h5').forEach(function(h){if(re.test(h.textContent)){var sec=h.closest('section');if(sec)sec.remove();else{h.style.display='none';var n=h.nextElementSibling;while(n&&n.tagName==='ARTICLE'){n.style.display='none';n=n.nextElementSibling;}}}});document.querySelectorAll('button,a').forEach(function(b){if(re.test(b.textContent)&&b.textContent.length<40)b.remove();});}catch(e){}}function start(){clean();try{new MutationObserver(clean).observe(document.body,{childList:true,subtree:true});}catch(e){}setInterval(clean,600);}if(document.body)start();else document.addEventListener('DOMContentLoaded',start);})();
