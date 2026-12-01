import test from 'node:test';
import assert from 'node:assert/strict';
import {landAnalysis} from '../lib/land-analysis.mjs';

test('land analysis compares user entered asking m2 with comparable listing median',()=>{
 const result=landAnalysis({area:'500',price:'5000000',far:'1.2',taks:'0.3',discountLow:'5',discountHigh:'10',comparables:[{area:'400',price:'3600000'},{area:'600',price:'6000000'},{area:'500',price:'5000000'}]});
 assert.equal(result.askingM2,10000);
 assert.equal(result.median,10000);
 assert.equal(result.difference,0);
 assert.equal(result.buildable,600);
 assert.equal(result.footprint,150);
 assert.deepEqual(result.offerRange,{low:4500000,high:4750000});
 assert.equal(result.risks.some(item=>item.includes('en az 3')),false);
});

test('insufficient comparables are clearly flagged and unavailable zoning is not estimated',()=>{
 const result=landAnalysis({area:'750',price:'9000000',zoning:'unknown',title:'shared',kind:'tarla',comparables:[{area:'300',price:'3300000'}]});
 assert.equal(result.askingM2,12000);
 assert.equal(result.buildable,null);
 assert.equal(result.offerRange,null);
 assert.equal(result.risks.some(item=>item.includes('en az 3')),true);
 assert.equal(result.risks.some(item=>item.includes('Hisseli tapu')),true);
 assert.equal(result.risks.some(item=>item.includes('İmar durumu bilinmiyor')),true);
 assert.equal(result.risks.some(item=>item.includes('Tarla bilgisi')),true);
});

test('invalid or missing inputs do not produce fabricated amounts',()=>{
 const result=landAnalysis({area:'',price:'abc',far:'',taks:'-1',comparables:[{area:'0',price:'999'}]});
 assert.equal(result.askingM2,null);
 assert.equal(result.buildable,null);
 assert.equal(result.footprint,null);
 assert.equal(result.median,null);
});
