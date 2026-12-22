const {Liquid}=require('liquidjs'),assert=require('node:assert/strict')
const engine=new Liquid()
engine.registerFilter('structured_data',v=>JSON.stringify(v))
engine.registerFilter('money_without_currency',String)
const src=require('fs').readFileSync('snippets/meta-tags.liquid','utf8')
function render(type,extra={}){
 const html=engine.parseAndRenderSync(src,{request:{page_type:type,origin:'https://example.org',locale:{iso_code:'fr'}},routes:{root_url:'/'},shop:{name:'Ma boutique'},page_title:'Ma boutique',current_page:1,canonical_url:'https://example.org/',...extra})
 assert.equal((html.match(/<title>/g)||[]).length,1)
 assert.equal((html.match(/name="description"/g)||[]).length,1)
 assert.equal((html.match(/rel="canonical"/g)||[]).length,1)
 for(const m of html.matchAll(/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(m[1])
 return html
}
assert.match(render('index'),/Culottes menstruelles lavables \| OVELA/)
assert.match(render('index'),/"Organization"/)
for(const type of ['index','collection'])assert.match(render(type,{template:{suffix:'demo-test'}}),/noindex/)
for(const type of ['cart','search','password'])assert.match(render(type),/noindex/)
assert.match(render('collection',{current_page:2,page_title:'Tulle & dentelle'}),/Tulle &amp; dentelle – Page 2/)
assert.match(render('product',{product:{description:'<p>Essai</p>',price:20},page_title:'Modèle | OVELA'}),/<title>Modèle \| OVELA<\/title>/)
assert.match(render('article',{article:{excerpt_or_content:'Texte'}}),/ld\+json/)
assert.match(render('page',{page_description:'Ma "description"'}),/Ma &(?:quot|#34);description&(?:quot|#34);/)
console.log('OK')


