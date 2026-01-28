// Qilishingiz kerak bo'lgan masalalar:

// 1) Type yarating va u o'zida union type saqlasin.

// type id = number | string;

// let newNimadir:id;

// newNimadir = 134
// newNimadir = "vgfhsbh"

// =====================================================================

// 2) Function yarating agar function matn qabul qilsa "Matn" so'zini, raqam qabul qilsa "Raqam" so'zini qaytarsin.

// const fn=(value:string|number):string=>
//   typeof value === "string"?"Matn":"Raqam"

// console.log(fn (11));
// console.log(fn ("salom"));

// =====================================================================

// 3) Type orqali object type yarating. id, name, age hususiyatlari bo'lsin.
// type User = {
//   id: number | string;
//   name: string;
//   age: number;
// };

// const newUser: User = {
//   id: 2,
//   name: "Yasina",
//   age: 20,
// };

// ======================================================================

// 4) Interface orqali object type yarating. hech bo'lmaganda bir dona optional propertysi bo'lsin.

// interface Yasin {
//   id: number | string;
//   name: string;
//   age: number;
//   phoneNumber?: number;
// }

// const Dilnavoz:Yasin = {
//   id:1,
//   name:"Yasina",
//   age:20,
//   phoneNumber://buni hohllasek yozamiz hohlamasek yozmimiz chunki bu optional property
// }

// =====================================================================

// 5) Ixtiyoriy tuple array yarating.

// const anyArray:[number,string,boolean] = [20,"Dilnavoz",false]

// ======================================================================

// 6) Raqamlardan iborat arrayga type yarating.

// type numArray = number[];

// const numbers:numArray = [1,3,45,6]

// =========================================================================

// 7) Ixtoyoriy Enum type yarating.

// enum Role {
//   Admin = "Admin",
//   User = "User",
//   SuperAdmin = "SuperAdmin",
// }

// const newRole: Role = Role.Admin;

// ==============================================================================
