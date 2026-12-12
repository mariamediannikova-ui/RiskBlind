const fs=require('fs'),assert=require('assert/strict')
const sim=Function(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+';return simulate')()
for(let r=10;r<=100;r+=10)for(let d=0;d<=30;d++)for(let c of [true,false]){
 const {rows,peak}=sim(r,d,c),end=rows.at(-1)
 assert.equal(end.actual,c?1000:(Math.ceil(1000/r)+Math.max(0,d-1))*r)
 assert.equal(peak,Math.min(end.actual,r*d))
 assert.equal(end.gap,0)
 for(const row of rows)assert.equal(row.reported,rows[row.ms-d]?.actual??0)
}
console.log('620 cases OK')
