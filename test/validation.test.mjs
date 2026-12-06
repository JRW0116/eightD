import {test} from 'node:test';import assert from 'node:assert/strict';import {validateAnalysis} from '../netlify/functions/analyses.mjs';
const good={trackingNumber:'X',teamMembers:[],isIsNot:[],relatedSystems:[],approvals:[],actionItems:[{actionNumber:'1',description:'Fix'}]};
test('accepts an 8D report',()=>assert.equal(validateAnalysis(good),true));test('rejects forged fields and invalid rows',()=>{assert.equal(validateAnalysis({...good,owner_id:'other'}),false);assert.equal(validateAnalysis({...good,actionItems:[{description:{}}]}),false)});
