import{PrismaClient as P}from'./dist/generated/prisma/client.js';
import{PrismaPg as G}from'@prisma/adapter-pg';
import a from'argon2';
const pw=process.argv[2];
if(!pw||pw.length<16)throw new Error('pw pendek');
const db=new P({adapter:new G({connectionString:process.env.DATABASE_URL})});
const r=await db.user.update({where:{email:'superadmin@koperasi.local'},data:{passwordHash:await a.hash(pw),mustChangePassword:true,failedLoginCount:0,lockedUntil:null,status:'ACTIVE'}});
console.log('RESET_OK',r.email,r.status);
await db.$disconnect();
