module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 const id=req.query.id
 const {RAZORPAY_KEY_ID:key,RAZORPAY_KEY_SECRET:secret}=process.env
 if(req.method!=='GET'||typeof id!=='string'||!/^plink_[a-zA-Z0-9]{8,32}$/.test(id))return res.status(400).json({})
 if(!key||!secret)return res.status(503).json({})
 try{
 const response=await fetch('https://api.razorpay.com/v1/payment_links/'+id,{
 headers:{Authorization:'Basic '+Buffer.from(key+':'+secret).toString('base64')},signal:AbortSignal.timeout(7000)})
 if(!response.ok)throw Error()
 const link=await response.json()
 if(link.id!==id||link.currency!=='INR'||!link.reference_id?.startsWith('AS-'))throw Error()
 if(link.status!=='created')return res.json({status:link.status})
 if(!Number.isSafeInteger(link.amount)||link.amount<=0||!/^https:\/\/rzp\.io\//.test(link.short_url))throw Error()
 return res.json({status:'created',amount:link.amount,url:link.short_url})
 }catch{return res.status(404).json({})}
}
