import { get } from "@vercel/blob";
import { createHash, createHmac, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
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
  return `${unsigned}.${createHmac("sha256",secret).update(unsigned).digest("base64url")}`;
}
export default async function handler(req,res){
  if(req.method!=="POST"){res.setHeader("Allow","POST");return send(res,405,{error:"Method not allowed. Use POST."});}
  if(!process.env.BLOB_READ_WRITE_TOKEN || !process.env.JWT_SECRET) return send(res,503,{error:"Authentication storage or token signing is not configured."});
  try{
    const {email,password}=req.body || {};
    const cleanEmail=typeof email==="string"?email.trim().toLowerCase():"";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return send(res,400,{error:"Please provide a valid email address."});
    if(typeof password!=="string" || password.length<8 || password.length>200) return send(res,400,{error:"Please provide a valid password."});
    const emailKey=createHash("sha256").update(cleanEmail).digest("hex");
    const blob=await get(`registrations/${emailKey}.json`,{access:"private",useCache:false});
    if(!blob || blob.statusCode!==200) return send(res,401,{error:"Invalid email or password."});
    const record=JSON.parse(await new Response(blob.stream).text());
    const [saltHex,hashHex]=String(record.passwordHash||"").split(":");
    if(!saltHex || !hashHex) return send(res,500,{error:"Stored account credentials are invalid."});
    const stored=Buffer.from(hashHex,"hex");
    const supplied=Buffer.from(await scrypt(password,Buffer.from(saltHex,"hex"),stored.length));
    if(stored.length!==supplied.length || !timingSafeEqual(stored,supplied)) return send(res,401,{error:"Invalid email or password."});
    const user={role:record.role,name:record.name,email:record.email,phone:record.phone};
    return send(res,200,{message:"Login successful.",authtoken:createAuthToken(user),user});
  }catch(error){
    console.error("Login failed:",error?.message||"Unknown error");
    return send(res,500,{error:"Unable to log in right now."});
  }
}
