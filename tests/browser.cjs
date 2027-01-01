const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/flow-contour-type-desk/";
const known=new Set(fs.readdirSync(root,{recursive:true}).filter(p=>fs.statSync(path.join(root,p)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":u.pathname.startsWith(prefix)?
    u.pathname.slice(prefix.length):"";
  const ok=known.has(file);if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function journey(browser,url,width,motion){
  const ctx=await browser.newContext({viewport:{width,height:850},
    hasTouch:width<=390,reducedMotion:motion});
  const page=await ctx.newPage(),errors=[],outside=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",route=>{
    const req=route.request();
    if(req.url().startsWith(url)&&req.method()==="GET")return route.continue();
    outside.push(req.url());return route.abort();
  });
  const l=id=>page.locator("#"+id),eq=async(id,v)=>assert.equal(await l(id).textContent(),v);
  async function fit(){assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)}
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);await fit();
    for(const image of await page.locator("main img").all()){
      await image.evaluate(e=>e.decode());assert.ok(await image.evaluate(e=>e.naturalWidth>0));
    }
  }
  async function verify(shape,side,w,n){
    const cols=w/16,expected=[],counts=[],blocked={rectangle:[6,6,6],steps:[6,4,2],slim:[4,3,1]};
    for(let row=0;expected.length<n;row++){
      const cut=row<6?blocked[shape][Math.floor(row/2)]:0;let count=0;
      for(let col=0;col<cols&&expected.length<n;col++){
        if(side==="left"?col<cut:col>=cols-cut)continue;
        expected.push([col*16,row*20]);count++;
      }
      counts.push(count);
    }
    await page.waitForFunction(({shape,side,w,n})=>{
      const f=document.getElementById("float"),b=document.getElementById("board");
      return f?.dataset.shape===shape&&f.dataset.side===side&&b.getBoundingClientRect().width===w&&
        b.querySelectorAll(".chip").length===n;
    },{shape,side,w,n});
    const actual=await l("board").evaluate(e=>{
      const root=e.getBoundingClientRect(),f=document.getElementById("float"),css=getComputedStyle(f);
      return {float:css.cssFloat,shape:css.shapeOutside,points:Array.from(e.querySelectorAll(".chip"),v=>{
        const r=v.getBoundingClientRect();return [r.x-root.x,r.y-root.y,r.width,r.height];
      })};
    });
    assert.equal(actual.float,side);assert.notEqual(actual.shape,"none");
    assert.deepEqual(actual.points,expected.map(p=>[...p,16,20]));
    await eq("actual",counts.join(", "));await eq("expected",counts.join(", "));
    await eq("count",n+" chips / "+counts.length+" lines");await eq("match","Native flow matches");await fit();
  }
  await page.goto(url+"bench.html");await verify("steps","left",224,64);
  await l("side").focus();await page.keyboard.press("End");await eq("status","Draft not applied");
  await verify("steps","left",224,64);
  if(width<=390)await l("apply").tap();else await l("apply").click();
  await verify("steps","right",224,64);
  await l("shape").selectOption("rectangle");await l("w").selectOption("256");
  await l("n").selectOption("96");await l("apply").click();await verify("rectangle","right",256,96);
  await l("shape").selectOption("slim");await l("apply").click();await verify("slim","right",256,96);
  await l("undo").click();await verify("rectangle","right",256,96);
  await l("reset").click();await verify("steps","left",224,64);
  await page.goto(url+"work.html");await page.locator('a[href="bench.html?study=slim"]').click();
  await page.waitForURL(url+"bench.html?study=slim");await verify("slim","left",256,40);
  assert.equal((await page.goto(url+"missing")).status(),404);await fit();
  assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,
    args:["--no-sandbox"]});
  try{const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])for(const motion of ["reduce","no-preference"])
      await journey(browser,url,width,motion);
    console.log("Eight native contour flow journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
