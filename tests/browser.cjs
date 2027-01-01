const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/vanishing-point-atelier/";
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
  async function verify(vx,h,f,depth){
    await page.waitForFunction(v=>document.getElementById("state")?.textContent===v,"f "+f+" / depth "+depth);
    await eq("pointReceipt",vx+", "+h);await eq("near",(2*f).toFixed(2)+" graphic units");
    await eq("far",(4*f/depth).toFixed(2)+" graphic units");
    await eq("factor",(2/depth).toFixed(3));await eq("count",4*(depth-2)+" tiles / "+(depth-1)+" vertex rows");
    await l("point").waitFor({state:"attached"});
    assert.equal(await l("point").getAttribute("cx"),String(vx));
    assert.equal(await l("point").getAttribute("cy"),String(h));
    const near=(a,b)=>assert.ok(Math.abs(a-b)<0.002);
    const tiles=await l("drawing").locator("polygon").evaluateAll(es=>es.map(e=>({
      z:Number(e.dataset.depth),lane:Number(e.dataset.lane),
      points:Array.from(e.points,p=>[p.x,p.y]),
      bounds:e.getBoundingClientRect().width
    })));
    assert.equal(tiles.length,4*(depth-2));
    for(const t of tiles){
      const x=t.lane-2,z=t.z,coords=[[x,z],[x+1,z],[x+1,z+1],[x,z+1]];
      assert.ok(t.bounds>0);
      for(const [i,p] of t.points.entries()){
        near(p[0]*coords[i][1],vx*coords[i][1]+f*coords[i][0]);
        near(p[1]*coords[i][1],h*coords[i][1]+2*f);
      }
    }
    const rays=await l("drawing").locator("[data-ray]").evaluateAll(es=>es.map(e=>
      ["x1","y1","x2","y2"].map(k=>Number(e.getAttribute(k)))));
    assert.equal(rays.length,5);
    for(const [i,r] of rays.entries()){
      near(r[0],vx);near(r[1],h);near(r[2],vx+f*(i-2)/2);near(r[3],h+f);
    }
    await fit();
  }
  await page.goto(url+"bench.html");await verify(240,70,150,8);
  await l("vx").focus();await page.keyboard.press("End");
  await eq("status","Draft not applied");await eq("pointReceipt","240, 70");
  if(width<=390)await l("apply").tap();else await l("apply").click();
  await verify(280,70,150,8);
  await l("h").selectOption("85");await l("f").selectOption("180");await l("depth").selectOption("10");
  await l("apply").click();await verify(280,85,180,10);
  await l("undo").click();await verify(280,70,150,8);
  await l("reset").click();await verify(240,70,150,8);
  await page.goto(url+"work.html");await page.locator('a[href="bench.html?study=left"]').click();
  await page.waitForURL(url+"bench.html?study=left");await verify(200,55,120,6);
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
    console.log("Eight one-point graphic journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
