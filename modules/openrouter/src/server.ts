// OpenRouter Entegrasyonu: OpenRouter API'ye (openrouter.ai/api/v1, OpenAI uyumlu) yazı (chat completions) ve model listesi istekleri.
// Bağımsız sağlayıcı paketidir: API anahtarı ve ağ erişimi sistem tarafından verilir; modül veritabanına ve başka adrese erişemez.
// İsteğin gövdesini sistem hazırlar; modül yalnızca anahtarla gönderir. Hatalar fırlatılmaz, {error,status,code} olarak döner.
export type ModuleHost={configuration():Promise<{apiKey:string}>;request(url:string,init?:RequestInit):Promise<{ok:boolean;status:number;json():Promise<unknown>;text():Promise<string>}>};
type Result={status:number;data:unknown}|{error:string;status:number;code:string};

const API="https://openrouter.ai/api/v1";
const redact=(value:string)=>value.replace(/sk-or-[A-Za-z0-9_-]+/g,"sk-or-…").slice(0,300);

export default function createModule(host:ModuleHost){
 async function call(path:string,body?:Record<string,unknown>):Promise<Result>{
  const {apiKey}=await host.configuration();
  const response=await host.request(`${API}${path}`,{method:body?"POST":"GET",headers:{authorization:`Bearer ${apiKey}`,"content-type":"application/json","x-title":"Avelro"},body:body?JSON.stringify(body):undefined}).catch(()=>null);
  if(!response)return {error:"OpenRouter'a ulaşılamadı ya da yanıt zamanında gelmedi.",status:0,code:"network"};
  const data=await response.json().catch(()=>({})) as {error?:{message?:string;code?:string|number;metadata?:{raw?:string;provider_name?:string}}};
  // Model sağlayıcısı hata verse de OpenRouter 200 dönebilir; gövdedeki hata da hata sayılır.
  if(response.ok&&!data.error)return {status:response.status,data};
  const status=response.ok?Number(data.error?.code)||502:response.status,raw=data.error?.metadata?.raw?` (${String(data.error.metadata.raw).slice(0,160)})`:"";
  return {error:redact(`${String(data.error?.message||"")}${raw}`),status,code:String(data.error?.code||"")};
 }
 // Yazı: chat completions gövdesi olduğu gibi gönderilir.
 async function complete(input:{body?:Record<string,unknown>}){return input&&typeof input.body==="object"&&input.body?call("/chat/completions",input.body):{error:"Yazı isteği geçersiz.",status:400,code:"invalid"}}
 // Kullanılabilen modeller (yalnızca yazı üretenler).
 async function models(){return call("/models?output_modalities=text")}
 return {complete,models};
}
