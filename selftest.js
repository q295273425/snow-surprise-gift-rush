const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
new vm.Script(js); console.log('syntax OK, bytes',html.length);
const ctx2d=new Proxy({},{get:(t,p)=>p==='createLinearGradient'?()=>({addColorStop(){}}):()=>{},set:()=>true});
const store={};
const sandbox={console,performance,Math,JSON,Set,localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},
 innerWidth:420,innerHeight:760,devicePixelRatio:1,addEventListener(){},
 document:{getElementById:()=>({getContext:()=>ctx2d,addEventListener(){},width:0,height:0})},
 requestAnimationFrame(){}};
sandbox.window=sandbox; vm.createContext(sandbox); vm.runInContext(js,sandbox);
const G=sandbox.__SSGR; console.log('initial state',G.state);
G.start(); console.log('after start',G.state,'score',G.score);
for(let i=0;i<8;i++){G.addMound(0.1+i*0.1)} console.log('mounds capped',G.mounds.length);
let dug=0; while(G.mounds.length){G.digMound(G.mounds[0]);dug++}
console.log('dug',dug,'score',G.score,'collection',G.collection.size);
G.setTime(0.01); console.log('selftest PASS');
