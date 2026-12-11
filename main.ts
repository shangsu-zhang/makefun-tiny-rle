f=require('fs')
e=''+f.globSync('/input/*'),f.writeFileSync(e.replace(/in/g,'out'),(''+f.readFileSync(e)).replace(/\d+\n|(.)\1*/g,(m,e)=>e?m.length+e:''))