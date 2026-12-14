function setupCalculator(){
 const calc=document.querySelector('.calculator')
 if(!calc)return
 const update=()=>{
 const fields=[...calc.querySelectorAll('input')]
 const [price,credits,perTake,attempts,seconds]=fields.map(f=>f.valueAsNumber)
 const valid=fields.every(f=>f.checkValidity()&&Number.isFinite(f.valueAsNumber))
 const out=calc.querySelector('output')
 out.textContent=valid?'$'+(price*perTake*attempts/credits/seconds).toFixed(2)+' per usable second':'Enter valid values in all five fields.'
 }
 calc.oninput=update
 update()
}
setupCalculator()

function bindSearch(getCards){
 const form=document.querySelector('form[role=search]')
 if(!form)return
 form.onsubmit=async e=>{
  e.preventDefault()
  const q=form.querySelector('input').value.trim().toLowerCase()
  if(!q)return
  const main=document.querySelector("main")
  main.innerHTML='<div class="intro"><h1>Search results</h1><p></p></div><div class="grid"></div>'
  const notice=main.querySelector('p')
  notice.textContent='Searching…'
  try{
    const cards=await getCards()
    let count=0
    for(const html of cards){
      const template=document.createElement('template')
      template.innerHTML=html
      const card=template.content.firstElementChild
      const body=(card.textContent+' '+card.getAttribute('href').replaceAll('-',' ')).toLowerCase()
      if(q.split(/\s+/).every(w=>body.includes(w))){
        main.querySelector('.grid').append(card)
        count++
      }
    }
    notice.textContent=count?count+' results for “'+q+'”':'No matches for “'+q+'”. Try a tool or topic name.'
  }catch{notice.textContent='Search is unavailable. Browse a topic above.'}
  window.scrollTo(0,0)
 }
}
bindSearch(()=>fetch('/ai-field-guide/static/search.json').then(r=>r.json()))
