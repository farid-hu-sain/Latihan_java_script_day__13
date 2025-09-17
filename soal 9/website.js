
import buatCounter from "./counter.js";

import { PREFIX } from "./counter.js";

import { START_NUMBER as awal } from "./counter.js";

const counter = buatCounter();

console.log("Prefix:", PREFIX);        
console.log("Mulai dari:", awal);      

console.log("Hitungan 1:", counter()); 
console.log("Hitungan 2:", counter()); 
console.log("Hitungan 3:", counter()); 
