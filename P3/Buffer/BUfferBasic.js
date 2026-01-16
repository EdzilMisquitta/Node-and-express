const { Buffer } = require("buffer");
// const buf = Buffer.alloc(4);
// console.log(buf);

// const buf1 = Buffer.from("SK Somaiya");
// console.log(buf1);
// const Sbuf1 = buf1.toString();
// console.log(Sbuf1);

// const buf2 = Buffer.alloc(20);
// buf2.write("Raj");
// console.log(buf2);
// console.log(buf2.toString());

const buf3 = Buffer.from("Goat");
console.log(buf3);
buf3[0] = 0x4a;
console.log(buf3);
console.log(buf3.toString());

// const buf4 = Buffer.from("Messi");
// const buf5 = Buffer.from(" Goat");
// const merge = Buffer.concat([buf4, buf5]);
// console.log(merge.toString());
