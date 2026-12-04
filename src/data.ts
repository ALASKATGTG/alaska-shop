export type Product = {id:number; name:string; category:string; price:number; oldPrice?:number; tag?:string; image:string; color:string; sizes:string[]};
export const products: Product[] = [
{id:1,name:'ALASKA CORE HOODIE',category:'Одежда',price:6490,oldPrice:7990,tag:'BESTSELLER',image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85',color:'Washed black',sizes:['S','M','L','XL']},
{id:2,name:'URBAN PUFFER JACKET',category:'Одежда',price:12990,tag:'NEW DROP',image:'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85',color:'Black',sizes:['S','M','L','XL']},
{id:3,name:'ALASKA RUNNER 01',category:'Обувь',price:8990,oldPrice:10990,image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',color:'Red / Black',sizes:['40','41','42','43','44']},
{id:4,name:'HEAVY COTTON TEE',category:'Одежда',price:3290,tag:'ESSENTIAL',image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',color:'Off white',sizes:['S','M','L','XL']},
{id:5,name:'CITY CARGO PANTS',category:'Одежда',price:5790,image:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',color:'Graphite',sizes:['S','M','L','XL']},
{id:6,name:'ALASKA CROSSBODY',category:'Аксессуары',price:2790,tag:'LIMITED',image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',color:'Black',sizes:['ONE SIZE']},
{id:7,name:'STREET ZIP HOODIE',category:'Одежда',price:6990,image:'https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85',color:'Charcoal',sizes:['S','M','L','XL']},
{id:8,name:'DAILY CAP 02',category:'Аксессуары',price:1990,image:'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85',color:'Black',sizes:['ONE SIZE']}
];
