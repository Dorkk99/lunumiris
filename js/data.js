/* ===== EDIT ME: everything client-specific lives here ===== */
window.LM={
 WA:"94770000000",                       // WhatsApp number, country code first, no +
 SB_URL:"https://wbnnskcvltmabhycbeco.supabase.co",
 SB_KEY:"sb_publishable_xoeh9tO7r3K3PCQbxhIJMw_9hviYnym",   // public key, same one the manager uses
 BR:[
  {n:"Boralesgamuwa",a:"120 Dehiwala Road, Boralesgamuwa",p:"0112545678",h:[11,23],i:"https://lunumirisa.lk/wp-content/uploads/2026/09/Boralasgamuwa-1.png"},
  {n:"Karapitiya",a:"Karapitiya, Galle",p:"",h:null,i:"https://lunumirisa.lk/wp-content/uploads/2026/09/Karapitiya-2.png"},
  {n:"Embuldeniya",a:"Madiwela Road, Embuldeniya",p:"0112883456",h:[10,22],i:"https://lunumirisa.lk/wp-content/uploads/2026/09/Embuldeniya-1.jpg"}],
 MENU:{
  "Platters":[["Village Food Platter",1450,3],["Rice & Curry Plate",890,2],["Special Spice Platter",1650,5]],
  "Curries":[["Bonchi Curry",250,2],["Parippu",220,1],["Wambatu",260,3],["Beetroot Curry",240,1],["Bandakka Curry",250,2],["Carrot Curry",230,1],["Del Curry",260,2],["Polos",280,2],["Kadala Curry",240,2]],
  "Sambols":[["Lunumiris",180,5],["Malumiris",300,4],["Karawila Sambola",220,4],["Carrot Sambola",190,3],["Sambola",170,3],["Mixed Sambola",200,3],["Pipinna Sambola",200,3],["Loonu Sambola",180,4]],
  "Mallum & Sides":[["Mallum",200,1],["Kos Mallum",260,2],["Wambatu Moju",280,3],["Tomato Devilled",320,3],["Beet Salad",210,1]]}
};
(function(){const U="https://lunumirisa.lk/wp-content/uploads/2026/07/ChatGPT-Image-Jul-";
const I={"Village Food Platter":"22-2026-04_19_08-PM","Rice & Curry Plate":"22-2026-04_21_16-PM","Special Spice Platter":"22-2026-04_31_34-PM","Bonchi Curry":"22-2026-04_16_14-PM","Parippu":"22-2026-04_25_24-PM","Wambatu":"22-2026-04_27_56-PM","Lunumiris":"22-2026-04_31_34-PM","Beetroot Curry":"22-2026-04_46_22-PM","Beet Salad":"27-2026-07_17_30-PM","Tomato Devilled":"27-2026-07_13_49-PM","Bandakka Curry":"27-2026-07_09_34-PM","Carrot Curry":"27-2026-07_06_38-PM","Del Curry":"28-2026-02_31_22-PM","Karawila Sambola":"28-2026-02_23_01-PM","Mallum":"28-2026-02_16_51-PM","Malumiris":"28-2026-02_08_23-PM","Polos":"28-2026-02_05_40-PM","Wambatu Moju":"28-2026-01_56_21-PM","Kos Mallum":"28-2026-01_53_23-PM","Kadala Curry":"28-2026-01_50_16-PM","Carrot Sambola":"28-2026-01_47_29-PM","Sambola":"28-2026-01_44_39-PM","Mixed Sambola":"28-2026-01_42_31-PM","Pipinna Sambola":"28-2026-01_39_19-PM","Loonu Sambola":"28-2026-02_23_01-PM-1"};
LM.FLAT=Object.entries(LM.MENU).flatMap(([c,a])=>a.map(([n,p,s])=>({n,p,s,c,i:I[n]?U+I[n]+".png":""})));
LM.img=n=>(LM.FLAT.find(d=>d.n==n)||{}).i||"";})();
