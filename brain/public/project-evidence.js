/*
LEEWAY HEADER — DO NOT REMOVE | REGION: LEEWAY.RAPIDWEBDEV.PUBLIC_BRAIN | TAG: LEEWAY.PUBLIC.PROJECT.EVIDENCE.BINDING
5WH: WHAT = Retain explicitly bound project evidence and safe local artifact routes.
WHY = Evidence must appear under its actual project without keyword-based association.
WHO = Creator-authorized outside documentation support.
WHERE = brain/public/project-evidence.js. WHEN = 2026-12-18.
HOW = Map indexed evidence, exact project IDs, local artifact paths and public evidence labels.
LICENSE = Existing repository terms unchanged.
*/
(function(root){
  'use strict';
  const localArtifact=file=>{
    if(typeof file!=='string'||!/^evidence\/[a-zA-Z0-9._/-]+$/.test(file)||file.split('/').some(p=>p==='..'||p==='.'||p===''))return null;
    return '/leeway-brain/'+file;
  };
  const exactIds=x=>[...(Array.isArray(x.project_ids)?x.project_ids:[]),x.project_id].filter(id=>typeof id==='string'&&id.length>0);
  function materialize(rows){
    return (Array.isArray(rows)?rows:[]).flatMap(x=>{
      const url=localArtifact(x.file);
      if(!url)return [];
      return [{id:'evidence::'+x.id,label:x.title,summary:x.summary,group:'Evidence',evidence_group:x.group,type:x.type,url,date:x.date,evidence_state:x.evidence_state||'PUBLIC REFERENCE',kind:'evidence',project_ids:[...new Set(exactIds(x))],repo_name:x.repo_name||null,historical_period:x.historical_period||null,claim_boundary:x.claim_boundary||null}];
    });
  }
  function attached(rows,project){
    if(!project||project.kind==='evidence')return [];
    return rows.filter(e=>exactIds(e).includes(project.id)||Boolean(project.repo_name&&e.repo_name===project.repo_name));
  }
  function searchText(x){return [x.label,x.summary,x.group,x.evidence_group,x.historical_period].filter(Boolean).join(' ').toLowerCase();}
  root.LeeWayProjectEvidence=Object.freeze({materialize,attached,searchText,localArtifact});
})(globalThis);
