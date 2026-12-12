import { put } from "@vercel/blob";
import { createHash, createHmac, randomBytes, scrypt as scryptCallback } from "node:crypto";
import { promisify } from "node:util";
const scrypt=promisify(scryptCallback);

function send(res,status,payload){res.status(status).setHeader("Content-Type","application/json");res.setHeader("Cache-Control","no-store");return res.end(JSON.stringify(payload));}
function createAuthToken(user){
  const secret=process.env.JWT_SECRET;
  if(!secret) throw new Error("JWT_SECRET is not configured.");
  const now=Math.floor(Date.now()/1000);
  const header=Buffer.from(JSON.stringify({alg:"HS256",typ:"JWT"})).toString("base64url");
  const payload=Buffer.from(JSON.stringify({sub:user.email,role:user.role,iat:now,exp:now+86400})).toString("base64url");
  const unsigned=`${header}.${payload}`;
  const signature=createHmac("sha256",secret).update(unsigned).digest("base64url");
  return `${unsigned}.${signature}`;
}

export default async function handler(req,res){
  if(req.method!=="POST"){res.setHeader("Allow","POST");return send(res,405,{error:"Method not allowed. Use POST."});}
  if(!process.env.BLOB_READ_WRITE_TOKEN || !process.env.JWT_SECRET) return send(res,503,{error:"Authentication storage or token signing is not configured."});
  try{
    const {role="Patient",name,email,phone,password}=req.body || {};
    const cleanRole=typeof role==="string"?role.trim():"";
    const cleanName=typeof name==="string"?name.trim():"";
    const cleanEmail=typeof email==="string"?email.trim().toLowerCase():"";
    const cleanPhone=typeof phone==="string"?phone.trim():"";
    if(!["Patient","Doctor"].includes(cleanRole)) return send(res,400,{error:"Role must be Patient or Doctor."});
    if(cleanName.length<2 || cleanName.length>100) return send(res,400,{error:"Name must be between 2 and 100 characters."});
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return send(res,400,{error:"Please provide a valid email address."});
    if(cleanPhone.length<7 || cleanPhone.length>25) return send(res,400,{error:"Please provide a valid phone number."});
    if(typeof password!=="string" || password.length<8 || password.length>200) return send(res,400,{error:"Password must be between 8 and 200 characters."});
    const emailKey=createHash("sha256").update(cleanEmail).digest("hex");
    const salt=randomBytes(16);
    const derived=await scrypt(password,salt,64);
    const userRecord={role:cleanRole,name:cleanName,email:cleanEmail,phone:cleanPhone,passwordHash:`${salt.toString("hex")}:${Buffer.from(derived).toString("hex")}`,createdAt:new Date().toISOString()};
    await put(`registrations/${emailKey}.json`,JSON.stringify(userRecord),{access:"private",contentType:"application/json",addRandomSuffix:false});
    const user={role:userRecord.role,name:userRecord.name,email:userRecord.email,phone:userRecord.phone};
    return send(res,201,{message:"User registered successfully.",authtoken:createAuthToken(user),user});
  }catch(error){
    if(/already exists|conflict|blob.*exist/i.test(String(error?.message||""))) return send(res,409,{error:"An account with this email already exists."});
    console.error("Registration failed:",error?.message||"Unknown error");
    return send(res,500,{error:"Unable to register user right now."});
  }
}
