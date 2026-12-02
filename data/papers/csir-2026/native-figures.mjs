// Extract only the original diagram regions at build time. No full-question raster is served.
import decode from '../../vendor/jpeg-js-decoder.cjs';
import {deflateSync} from 'node:zlib';
const boxes=Object.freeze({4:[80,80,540,430],6:[175,115,440,370],9:[55,55,583,385],14:[30,0,640,370],16:[40,110,540,445],81:[5,160,325,385],99:[130,95,450,510],103:[4,42,558,125],128:[8,64,440,138],141:[136,65,422,135]});
const optionBoxes=[[55,170,390,222],[55,229,390,284],[55,291,390,345],[55,350,390,403]];
const crcTable=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
function chunk(type,data){
 const name=Buffer.from(type),size=Buffer.alloc(4),crc=Buffer.alloc(4);
 size.writeUInt32BE(data.length);let c=0xffffffff;
 for(const v of name)c=crcTable[(c^v)&255]^(c>>>8);
 for(const v of data)c=crcTable[(c^v)&255]^(c>>>8);
 crc.writeUInt32BE((c^0xffffffff)>>>0);
 return Buffer.concat([size,name,data,crc]);
}
function crop(image,[x0,y0,x1,y1]){
 if(x0<0||y0<0||x1>image.width||y1>image.height||x1<=x0||y1<=y0)throw Error('Source figure crop out of range');
 const width=x1-x0,height=y1-y0,stride=width*3+1,raw=Buffer.alloc(stride*height);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const src=((y+y0)*image.width+x+x0)*4,dst=y*stride+1+x*3;
  raw[dst]=image.data[src];raw[dst+1]=image.data[src+1];raw[dst+2]=image.data[src+2];
 }
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(width,0);ihdr.writeUInt32BE(height,4);ihdr[8]=8;ihdr[9]=2;
 const bytes=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
 return {width,height,bytes};
}
export function extractNativeFigures(imported){
 const figures={};let optionFigures141;
 for(const [n,box] of Object.entries(boxes)){
  const source=imported[Number(n)-1];
  if(!source||source.n!==Number(n))throw Error('Incorrect original figure question '+n);
  const image=decode(Buffer.from(source.image,'base64'),{formatAsRGBA:true,maxResolutionInMP:10,maxMemoryUsageInMB:64});
  if(image.width!==source.width||image.height!==source.height)throw Error('Original figure dimensions mismatch '+n);
  figures[n]=crop(image,box);
  if(Number(n)===141)optionFigures141=optionBoxes.map(b=>crop(image,b));
 }
 return {nativeFigures:Object.freeze(figures),optionFigures141};
}
