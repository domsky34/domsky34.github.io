import {labs,execute} from "./engine.mjs";
import assert from "node:assert/strict";
const ids=labs.map(x=>x.id);
assert.deepEqual(ids,Array.from({length:40},(_,i)=>i+1));
let results=[];
for(const lab of labs){
 const copy=JSON.stringify(lab.input);
 const result=execute(lab.id,lab.input);
 assert.deepEqual(result,lab.expected,lab.title);
 assert.equal(JSON.stringify(lab.input),copy,"Input mutated");
 assert.deepEqual(execute(lab.id,JSON.parse(copy)),result,"Not deterministic");
 results.push({id:lab.id,title:lab.title,result});
}
assert.deepEqual(execute(1,{events:[{minute:0,user:"a",action:"failure"},{minute:8,user:"a",action:"failure"}],threshold:2}),{alerts:[]});
assert.deepEqual(execute(18,{graph:{A:["B"],B:["A"]},start:"A",target:"C"}),{path:null});
assert.deepEqual(execute(15,{required:["tests"],jobs:[{name:"tests",result:"pass"}]}),{release:true,blocked:[]});
assert.deepEqual(execute(29,{allowed:[],flows:[{from:"A",to:"B",service:"X"}]}),{decisions:[{from:"A",to:"B",service:"X",decision:"deny"}]});
assert.throws(()=>execute(26,{totalVotes:2,availableVotes:3}));
assert.throws(()=>execute(20,{delivered:5,reported:6,clicked:1}));
assert.throws(()=>execute(40,{questions:3,before:[1],after:[4]}));
assert.throws(()=>execute(999,{}));
console.log(JSON.stringify({referenceCases:results.length,additionalChecks:8,results},null,2));
