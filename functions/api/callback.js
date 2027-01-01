export async function onRequestPost({request,env}) {
  try {
    const data = await request.json();
    const name = String(data.name||'').trim();
    const phone = String(data.phone||'').replace(/\D/g,'');
    if (!name || !/^[6-9]\d{9}$/.test(phone)) return Response.json({error:'Please provide a name and valid Indian mobile number.'},{status:400});
    if (!env.BIZFIT_DB) return Response.json({error:'Callback storage is not configured yet. Please contact the BizFit team directly.'},{status:503});
    await env.BIZFIT_DB.prepare('INSERT INTO callback_leads (name, phone, city, preferred_slot, tier, score, created_at) VALUES (?, ?, ?, ?, ?, ?, datetime("now"))').bind(name,phone,String(data.city||''),String(data.slot||''),String(data.tier||''),Number(data.score||0)).run();
    return Response.json({ok:true});
  } catch { return Response.json({error:'Unable to submit request.'},{status:500}); }
}
