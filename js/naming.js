'use strict';
/* ---------- naming ---------- */
function fullExp(c, label) { return label ? `${c.expID}_${label}` : c.expID; }
// Thermo instrument method = method folder + method name, joined with exactly one backslash
function instMethod(c) {
  const folder = (c.thermoPath || '').replace(/[\\/]+$/, '');   // drop any trailing slash(es)
  return folder ? `${folder}\\${c.MSmethod}` : c.MSmethod;
}
// standard prefix up to the personal ID (shared by generated and imported names)
function prefixHead(c, tag) { return `${c.dateID}_${c.instID}_Eno${c.evosepNo}_${c.gradientID}_${tag}_${c.personalID}`; }
function prefix(c, label, tag) { return `${prefixHead(c, tag)}_${fullExp(c, label)}`; }
function sampleName(c, label, well) { return `${prefix(c, label, SAMPLE_TAG)}_${well}`; }
// QC tag block sits in the tag slot (between gradient and user): ADIAMA (Thermo/Astral) or DIAMA (Sciex/Bruker), then _HeLa_<amount>.
// Driven by the live instrument + QC-amount dropdown (a queue exports for one instrument; amount is a single choice), not a batch snapshot.
function qcTag() { return `${state.inst === 'Thermo' ? QC_TAG : 'DIAMA'}_HeLa_${val('qcAmount')}`; }
function qcName(c, label, well)     { return `${prefixHead(c, qcTag())}_${fullExp(c, label)}_QC_${well}`; }
function blankName(c, label, n)     { return `${prefix(c, label, SAMPLE_TAG)}_blank_${n}`; }
// imported name = standard prefix + the raw cell text (QC → ADIAMA/DIAMA_HeLa_<amount> tag, else SA)
function customName(c, type, raw) { return `${prefixHead(c, type === 'qc' ? qcTag() : SAMPLE_TAG)}_${raw}`; }

// deterministic PRNG (mulberry32) so a given seed always yields the same shuffle
