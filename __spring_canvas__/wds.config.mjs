const mirror = `<div id="spring-text-mirror" aria-hidden="true" style="position:fixed;left:0;bottom:0;max-width:100vw;max-height:40px;overflow:hidden;font-size:2px;line-height:2px;color:transparent;pointer-events:none;z-index:-1"></div><script>
(function(){
  function deep(n){var t='';if(n.shadowRoot)t+=deep(n.shadowRoot);for(var c=n.firstChild;c;c=c.nextSibling){if(c.nodeType===3)t+=c.data.trim()+' ';else if(c.nodeType===1){var tag=c.tagName;if(tag==='STYLE'||tag==='SCRIPT'||c.id==='spring-text-mirror')continue;t+=deep(c)}}return t}
  setInterval(function(){var m=document.getElementById('spring-text-mirror');var app=document.querySelector('gramps-js');if(m&&app){var s=deep(app).replace(/\\s+/g,' ').slice(0,3000);if(m.textContent!==s)m.textContent=s}},500)
})()
</script>`
export default {
  plugins: [{
    name: 'spring-text-mirror',
    transform(context) {
      if (context.response.is('html') && typeof context.body === 'string' && context.body.includes('</body>')) {
        return {body: context.body.replace('</body>', mirror + '</body>')}
      }
    },
  }],
}
