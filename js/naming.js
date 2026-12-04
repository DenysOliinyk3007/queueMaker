'use strict';
/* ---------- naming ----------
   <date>_<MS>_<LC>_<gradient>_<user>_<sample type>_<free part>
   sample type = SA_<project number> (samples, blanks) or ADIAMA/DIAMA_HeLa_<amount> (QCs) */
function fullExp(c, label) { return label ? `${c.expID}_${label}` : c.expID; }
// Thermo instrument method = method folder + method name, joined with exactly one backslash
function instMethod(c) {
  const folder = (c.thermoPath || '').replace(/[\\/]+$/, '');   // drop any trailing slash(es)
  return folder ? `${folder}\\${c.MSmethod}` : c.MSmethod;
}
// LC token: Evosep → Eno01, Eno02, … (two digits); Vanquish Neo → Neo1, Neo2, …
function lcToken(c) { return c.lc === 'VanquishNeo' ? `Neo${c.evosepNo}` : `Eno${String(c.evosepNo).padStart(2, '0')}`; }
// sample-type block of samples & blanks: SA followed by the project number
function sampleTag(c) { return `${SAMPLE_TAG}_${c.projectID}`; }
// sample-type block of QCs: ADIAMA on the Astrals (OA…), DIAMA on every other instrument, then _HeLa_<amount>.
// The amount comes from the live QC-amount dropdown (a single choice per queue), not a batch snapshot.
function qcTag(c) { return `${/^OA/.test(c.instID) ? QC_TAG : 'DIAMA'}_HeLa_${val('qcAmount')}`; }
// standard prefix up to the sample-type block (shared by generated and imported names)
function prefixHead(c, tag) { return `${c.dateID}_${c.instID}_${lcToken(c)}_${c.gradientID}_${c.personalID}_${tag}`; }
function prefix(c, label, tag) { return `${prefixHead(c, tag)}_${fullExp(c, label)}`; }
function sampleName(c, label, well) { return `${prefix(c, label, sampleTag(c))}_${well}`; }
function qcName(c, label, well)     { return `${prefix(c, label, qcTag(c))}_QC_${well}`; }
function blankName(c, label, n)     { return `${prefix(c, label, sampleTag(c))}_blank_${n}`; }
// imported name = standard prefix + the raw cell text (QC → ADIAMA/DIAMA_HeLa_<amount>, else SA_<project number>)
function customName(c, type, raw) { return `${prefixHead(c, type === 'qc' ? qcTag(c) : sampleTag(c))}_${raw}`; }

// deterministic PRNG (mulberry32) so a given seed always yields the same shuffle
