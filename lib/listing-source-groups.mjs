// Classification uses only the provider's allowed public metadata; unknown records remain uncategorized.
const normalized=s=>String(s||'').toLocaleLowerCase('tr-TR').normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ı','i');
export const sourceGroups=['belediye','hazine','icra','banka','toki'];
export function listingSourceGroup(item){
 const agency=normalized(item.agency),title=normalized(item.title),kind=normalized(item.agencyType);
 const text=agency+' '+title;
 if(/\b(icra dairesi|icra mudurlugu|icra ve iflas|satis memurlugu|icra hukuk)\b/.test(text))return 'icra';
 if(/\b(toki|toplu konut idaresi)\b/.test(text))return 'toki';
 if(/\b(bankasi|bankadan|bankacilik|katilim bankasi|banka)\b/.test(agency))return 'banka';
 if(['belediye','buyuksehir'].includes(kind)||/\bbelediye(si| baskanligi)?\b/.test(agency))return 'belediye';
 if(/\b(milli emlak|hazine tasinmaz|hazineye ait|hazine araz|hazine mulkiyet)\w*/.test(text))return 'hazine';
 if(/\bcevre,? sehircilik ve iklim degisikligi\b/.test(agency))return 'hazine';
 return '';
}
export function normalizeListingText(s){return normalized(s)}
