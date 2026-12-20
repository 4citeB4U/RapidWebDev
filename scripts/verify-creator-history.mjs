// LEEWAY HEADER — DO NOT REMOVE | REGION: LEEWAY.RAPIDWEBDEV.TESTS | TAG: CREATOR.HISTORY.REGISTRATION | WHAT: Verify public documentary exhibits and exact project binding | WHY: Prevent loss of historical records and false proof | WHO: Creator-authorized outside contributor | WHERE: scripts/verify-creator-history.mjs | WHEN: 2026-12-18 | HOW: Read source assets and exercise actual browser mapping in a Node VM | LICENSE: Existing terms unchanged.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const json=p=>JSON.parse(read(p).replace(/^\uFEFF/,''));
const estate=json('leeway-brain/data/estate-index.json');
const projectCatalog=json('brain/generated-projects.json');
const overrides=json('brain/project-overrides.json');
const core=json('brain/public/leeway-core-reconciliation.v1.json');
const scope={}; vm.createContext(scope);
vm.runInContext(read('brain/public/project-evidence.js'),scope);
const m=scope.LeeWayProjectEvidence;
const exhibits=estate.evidence.filter(e=>e.id.startsWith('creator-history-'));
const originalIds=['ev-gov-ppt','ev-sovereign-ppt','ev-standard-ppt','ev-workflow','ev-enterprise','ev-risk','ev-sovereign-img','ev-privacy','repo-formula','repo-standards','repo-agent','repo-device','repo-resume','ev-mc-g9-lod-20261004'];
assert.ok(originalIds.every(id=>estate.evidence.some(e=>e.id===id)),'every original evidence record remains');
assert.ok(exhibits.length>=22,'at least 21 documentary chapters plus index');
assert.equal(new Set(estate.evidence.map(e=>e.id)).size,estate.evidence.length,'no duplicate IDs');
const known=new Set([...projectCatalog.repositories,...(overrides.curated_public_projects||[]),...core.historical17,...core.additionalPublicSystemSummaries].map(r=>'repo::'+r.name));
const projected=m.materialize(estate.evidence);
let refs=0,relations=0;
for(const e of exhibits){
  assert.ok(e.project_ids.length>0,'project association required');
  assert.ok(known.has(e.project_ids[0]),'primary project exists: '+e.project_ids[0]);
  assert.equal(e.type,'Engineering History');
  assert.ok(e.evidence_state.includes('RUNTIME NOT CERTIFIED'));
  const file='leeway-brain/'+e.file;
  assert.ok(fs.existsSync(file),'article exists: '+file);
  const page=read(file);
  assert.match(page,/<meta name="viewport"/);
  assert.ok(page.includes('LEEWAY HEADER'));
  assert.ok(!/<script\b/i.test(page),'article has no executable script');
  const row=projected.find(x=>x.id==='evidence::'+e.id);
  assert.ok(row,'exhibit loaded');
  assert.equal(row.evidence_group,e.group);
  assert.equal(row.url,'/'+file);
  assert.ok(m.searchText(row).includes(e.group.toLowerCase()));
  for(const projectId of e.project_ids){
    assert.ok(known.has(projectId),'project ID resolves: '+projectId);
    assert.ok(m.attached(projected,{id:projectId,kind:'project'}).some(x=>x.id===row.id),'exact binding available');
    relations++;
  }
  assert.ok(!m.attached(projected,{id:'repo::Not-the-same-project',kind:'project',label:row.label}).some(x=>x.id===row.id),'unrelated keyword cannot attach');
  if(e.id!=='creator-history-index'){
    assert.ok(e.source_refs.length>=1);
    for(const r of e.source_refs){
      assert.match(r.revision,/^[a-f0-9]{40}$/);
      assert.match(r.blob_sha,/^[a-f0-9]{40}$/);
      assert.equal(r.url,'https://github.com/'+r.repository+'/blob/'+r.revision+'/'+r.path);
      assert.ok(page.includes(r.url),'exact public citation visible');
      refs++;
    }
  }
}
assert.equal(m.localArtifact('../private.txt'),null);
assert.equal(m.localArtifact('evidence/../private.txt'),null);
assert.equal(m.localArtifact('evidence/%2e%2e/private.txt'),null);
assert.equal(m.localArtifact('https://elsewhere.test/file'),null);
assert.equal(m.localArtifact('evidence/file.html?x=1'),null);
const index=read('index.html'),app=read('brain/public/public-brain.js'),story=read('leeway-story.html');
assert.ok(index.indexOf('/brain/public/project-evidence.js')>0&&index.indexOf('/brain/public/project-evidence.js')<index.indexOf('/brain/public/public-brain.js'));
assert.match(app,/LeeWayProjectEvidence\.materialize\(estate\.evidence\)/);
assert.match(app,/LeeWayProjectEvidence\.attached\(evidence,x\)/);
assert.match(app,/Open full exhibit/);
assert.match(story,/Documented Engineering History/);
assert.doesNotThrow(()=>new vm.Script(app));
const standardsEvidence=exhibits.find(x=>x.id==='creator-history-standards');
assert.ok(standardsEvidence,'standards history evidence exists');
assert.match(standardsEvidence.summary,/Security Matrix/);
assert.match(standardsEvidence.claim_boundary,/live binding.*unverified/i);
assert.ok(standardsEvidence.source_refs.some(x=>x.path==='standards/src/core/lee-prime/AuthorityMatrix.ts'));
assert.ok(standardsEvidence.source_refs.some(x=>x.path==='provider-fabric/provider-security-policy.json'));
const standardsPage=read('leeway-brain/evidence/creator-journey/standards.html');
assert.match(standardsPage,/Security Matrix checkpoint/);
assert.match(standardsPage,/live Security Matrix binding unverified/);
const cover=read('leeway-brain/evidence/creator-journey/index.html');
assert.ok(exhibits.filter(x=>x.id!=='creator-history-index').every(x=>cover.includes(x.file.split('/').at(-1))),'every chapter in journey index');
console.log(JSON.stringify({state:'PASS_PUBLIC_DOCUMENTARY_STRUCTURE',originalEvidencePreserved:originalIds.length,exhibits:exhibits.length,projectRelations:relations,sourceReferences:refs,independentRuntimeQualification:'NOT_EXECUTED'},null,2));
