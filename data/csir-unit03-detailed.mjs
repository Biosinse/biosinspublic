import {unit03D} from './csir-unit03-d.mjs';
import {unit03C} from './csir-unit03-c.mjs';
import {unit03B} from './csir-unit03-b.mjs';
import {unit03A} from './csir-unit03-a.mjs';
export const unit03Sections=[
 ['A','DNA replication, repair and recombination',[
  'Replicons and origins','Replication fork and enzymes','Replication fidelity and chromosome ends','Extrachromosomal replicons','DNA lesions and repair','Homologous and site-specific recombination']],
 ['B','RNA synthesis, processing and regulation',[
  'RNA polymerases and transcription','Transcription initiation and regulation','Transcription inhibitors','Capping and 3′ end formation','RNA splicing and editing','RNA classes and RNA transport','Ribozymes, riboswitches and non-coding regulation']],
 ['C','Protein synthesis, processing and degradation',[
  'Ribosome and the genetic code','Mechanism of translation','Regulation of translation','Translational inhibitors','Post-translational modification','Protein trafficking and transport','Protein degradation']],
 ['D','Control of gene expression at transcription and translation level',[
  'Gene regulation in phages and viruses','Prokaryotic gene regulation','Eukaryotic transcriptional and translational control','Chromatin and gene silencing','Epigenetic regulation and memory']]
];
export const unit03Detailed={...unit03A,...unit03B,...unit03C,...unit03D};
