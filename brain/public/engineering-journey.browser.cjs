/*
LEEWAY HEADER — DO NOT REMOVE
REGION: LEEWAY.RAPIDWEBDEV.TESTS
TAG: LEEWAY.RAPIDWEBDEV.ENGINEERING_JOURNEY_BROWSER_SMOKE
5WH:
WHAT = Exercise the actual public portfolio DOM and one-click engineering conversation in Chromium.
WHY = Verify source-integrated UI routing separately from physical microphone, acoustic and cognitive claims.
WHO = LeeWay Industries / Creator-authorized RapidWebDev contributors.
WHERE = brain/public/engineering-journey.browser.cjs in 4citeB4U/RapidWebDev.
WHEN = 2026-11-08.
HOW = Serve PR checkout locally, stub only microphone and remote speech for structural checks, and inspect real browser DOM/flows.
LICENSE = Existing repository terms unchanged; no new license asserted.
*/
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 const errors=[];
 page.on('pageerror',e=>errors.push(String(e.message||e)));
 // Exercise the pinned GitHub checkout, not opportunistic live repository discovery.
 await page.route('https://api.github.com/users/4citeB4U/repos?**',route=>route.abort());
 try{
  await page.goto('http://127.0.0.1:8870/',{waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForFunction(()=>typeof globalThis.LeeWayEngineeringJourney==='object'&&typeof globalThis.LeeWayPortfolioVoiceSession==='object'&&typeof globalThis.LeeWayProjectEvidence==='object'&&/^PROJECTS \d+$/.test(document.querySelector('#projectCount')?.textContent||''),null,{timeout:30000});
  await page.evaluate(()=>{
   globalThis.__voiceEvents=[];
   // Structural test only. Genuine ASR, permission, TTS provider, audio and cognition NOT executed here.
   globalThis.LeeWayBrowserListener.prototype.start=async function(){this.active=true;this.ready=true;this.options.onListening?.(true);};
   globalThis.LeeWayBrowserListener.prototype.stop=async function(){this.active=false;this.options.onListening?.(false);};
   globalThis.LeeWayPortfolioVoiceSession={
    prime:async()=>({state:'FAKE_PREPARED'}),
    speak:async text=>{globalThis.__voiceEvents.push({type:'speech.request',text});return{state:'VOICE_FABRIC_RESPONSE',result:{completed:true}};},
    stop:async()=>{globalThis.__voiceEvents.push({type:'speech.stop'});return{state:'STOP_REQUESTED'};}
   };
  });
  // Current main uses the portrait and the in-panel engineering journey CTA.
  // The November intro overlay no longer exists; preserve real speech/source assertions.
  await page.locator('#micBtn').click();
  await page.waitForFunction(()=>document.querySelector('#micBtn')?.dataset?.mode==='listening');
  await page.locator('#agentEngineeringStory').click();
  await page.waitForFunction(()=>document.querySelector('#agentText')?.textContent?.includes('Before LeeWay had a Runtime'),null,{timeout:10000});
  const first=await page.evaluate(()=>({
   micMode:document.querySelector('#micBtn')?.dataset?.mode,
   sources:document.querySelectorAll('#agentEvidenceList a').length,
   story:document.querySelector('#agentText')?.textContent||'',
   speechRequests:globalThis.__voiceEvents.filter(x=>x.type==='speech.request').length,
   conversationVisible:!document.querySelector('#agentBubble').classList.contains('hidden')
  }));
  assert.equal(first.micMode,'listening');
  assert.equal(first.conversationVisible,true);
  assert.ok(first.sources>0);
  assert.ok(first.speechRequests>0);
  await page.locator('#typeMessage summary').click();
  // Current voice command grammar reserves 'continue' for resuming speech.
  // 'next chapter' advances the same narrative, preserving the real second-turn assertion.
  await page.locator('#agentInput').fill('next chapter');
  await page.locator('#agentSend').click();
  await page.waitForFunction(()=>document.querySelector('#agentText')?.textContent?.includes('The work did not arrive fully formed'),null,{timeout:10000});
  const second=await page.evaluate(()=>({mode:document.querySelector('#micBtn').dataset.mode,speechRequests:globalThis.__voiceEvents.filter(x=>x.type==='speech.request').length}));
  assert.equal(second.mode,'listening');
  assert.ok(second.speechRequests>=2);
  await page.locator('#agentEndVoice').click();
  await page.waitForFunction(()=>document.querySelector('#micBtn')?.dataset?.mode==='muted');
  // The tour button belongs to the project-universe view, not the initial 3D brain intro.
  await page.locator('#agentBubbleClose').click();
  await page.locator('#enterBrainBtn').click();
  await page.waitForFunction(()=>!document.body.classList.contains('brain-intro'),null,{timeout:15000});
  // The user-requested Guided Tour must request the mic and actually narrate the core.
  await page.locator('#tourBtn').click();
  await page.waitForFunction(()=>document.querySelector('#agentState')?.textContent?.includes('Guided journey complete'),null,{timeout:15000});
  const tour=await page.evaluate(()=>({
    micMode:document.querySelector('#micBtn')?.dataset?.mode,
    speechRequests:globalThis.__voiceEvents.filter(x=>x.type==='speech.request').length,
    finalState:document.querySelector('#agentState')?.textContent||''
  }));
  assert.equal(tour.micMode,'listening');
  assert.ok(tour.speechRequests>=12,'core tour should speak the story and all ten core chapter summaries');
  await page.locator('#agentEndVoice').click();
  await page.waitForFunction(()=>document.querySelector('#micBtn')?.dataset?.mode==='muted');
  // Exercise the new evidence on the actual project workspace, including its exhibit iframe.
  await page.locator('#agentBubbleClose').click();
  if(await page.locator('#workspaceClose').isVisible())await page.locator('#workspaceClose').click();
  await page.locator('#searchBox').fill('LeeWay Formula');
  await page.locator('.projectCard').filter({has:page.getByRole('heading',{name:'LeeWay Formula',exact:true})}).click();
  await page.locator('.workspaceTabs button[data-tab=evidence]').click();
  const exhibitTitle='Formula mathematics: Q69, pattern ranking and governance';
  await page.locator('.evidenceTile').filter({hasText:exhibitTitle}).click();
  assert.equal(await page.getByRole('link',{name:'Open full exhibit',exact:true}).getAttribute('href'),'/leeway-brain/evidence/creator-journey/formula-math.html');
  await page.frameLocator('iframe[title="'+exhibitTitle+'"]').getByRole('heading',{name:exhibitTitle,exact:true}).waitFor();
  const docLinks=await page.frameLocator('iframe[title="'+exhibitTitle+'"]').locator('a[href*="github.com/4citeB4U/"]').count();
  assert.ok(docLinks>0,'document displays pinned public source links');
  const result={
    class:'STRUCTURAL_CHROMIUM_ONLY',publicMachineConsciousness:'NOT_EXECUTED',physicalMicrophone:'MOCKED',
    audioPlayback:'MOCKED',humanHearing:'NOT_EXECUTED',scenario:'current portrait and story CTA, source references, spoken follow-up, guided ten-core chapter tour, mute, exact project evidence',
    initial:{mode:first.micMode,sources:first.sources,speechRequests:first.speechRequests},
    continued:second,tour,muted:true,projectEvidence:{exhibit:exhibitTitle,pinnedSourceLinks:docLinks},
    pageErrors:errors
  };
  fs.writeFileSync('engineering-journey-browser-structural.json',JSON.stringify(result,null,2));
  console.log(JSON.stringify(result,null,2));
 }catch(error){console.error('Observed browser errors:',JSON.stringify(errors));throw error;}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
