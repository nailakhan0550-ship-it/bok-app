import { BiometricAuth } from "@aparajita/capacitor-biometric-auth";

var T={en:{login:"Login",reg:"Register",wa:"Whatsapp Banking",auto:"Auto Financing",contact:"Contact Us"},
       ur:{login:"لاگ ان",reg:"رجسٹر",wa:"واٹس ایپ بینکنگ",auto:"آٹو فنانسنگ",contact:"ہم سے رابطہ کریں"}};
var si=document.getElementById("signin");
document.querySelector(".btn.login").addEventListener("click",function(){si.classList.add("show")});
document.getElementById("back").addEventListener("click",function(){si.classList.remove("show")});
document.getElementById("eye").addEventListener("click",function(){var p=document.getElementById("pw");p.type=p.type==="password"?"text":"password"});
/* Account details - yahan apni details likh dein */
var DATA={balance:"58654862.56",title:"MUHAMMAD ASJID",branch:"IBW -Charsadda road",account:"3006049183",iban:"PK21KHYB5074003006049183"};
document.getElementById("amt").textContent=DATA.balance;
document.getElementById("d-title").textContent=DATA.title;
document.getElementById("d-branch").textContent=DATA.branch;
document.getElementById("d-acct").textContent=DATA.account;
document.getElementById("d-iban").textContent=DATA.iban;
function fmtNow(){var d=new Date(),m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],h=d.getHours(),ap=h>=12?"PM":"AM";h=h%12||12;
  return m[d.getMonth()]+" "+d.getDate()+", "+d.getFullYear()+" "+("0"+h).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)+" "+ap}
var home=document.getElementById("home");
var LOADER_MS=4000; /* login ke baad loader kitni der chale (milliseconds) */
var VALID_USER="Muhammad Asjid", VALID_PASS="0900090"; /* yahan apna username/password rakhein */
var ovl=document.getElementById("ovl"),ovlT;
var errEl=document.getElementById("signinErr");
function showErr(msg){errEl.textContent=msg;errEl.style.display="block"}
function clearErr(){errEl.style.display="none"}
function doLogin(bio){var u=document.getElementById("un"),p=document.getElementById("pw");
  if(bio!==true){
    clearErr();
    if(!u.value.trim()){u.focus();return}
    if(!p.value){p.focus();return}
    if(u.value.trim().toLowerCase()!==VALID_USER.toLowerCase() || p.value!==VALID_PASS){showErr("Incorrect username or password");return}
  }
  if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
  document.getElementById("lastv").textContent=fmtNow();
  home.classList.add("show");
  ovl.classList.add("show");
  clearTimeout(ovlT);
  ovlT=setTimeout(function(){ovl.classList.remove("show")},LOADER_MS);
}
document.getElementById("bio").addEventListener("click",bioLogin);
document.getElementById("un").addEventListener("input",clearErr);
document.getElementById("pw").addEventListener("input",clearErr);
document.querySelector("#signin .go").addEventListener("click",function(){doLogin()});
document.getElementById("pw").addEventListener("keydown",function(e){if(e.key==="Enter")doLogin()});
document.getElementById("power").addEventListener("click",function(){
  home.classList.remove("show");si.classList.remove("show");
  document.getElementById("un").value="";var p=document.getElementById("pw");p.value="";p.type="password";
});
document.getElementById("showbal").addEventListener("click",function(){
  var b=document.getElementById("bal"),on=b.classList.toggle("on");this.textContent=on?"Hide Balance":"Show Balance";
});
document.getElementById("hmup").addEventListener("click",function(){document.getElementById("hmscroll").scrollTo({top:0,behavior:"smooth"})});
/* ---- Native privacy screen + biometric authentication ---- */
var Native = (window.Capacitor && window.Capacitor.Plugins) ? window.Capacitor.Plugins : null;
if (Native && Native.PrivacyScreen && typeof Native.PrivacyScreen.enable === "function") {
  Native.PrivacyScreen.enable().catch(function(err){ console.warn("PrivacyScreen unavailable:", err); });
}

async function bioLogin(){
  clearErr();
  var C = window.Capacitor;
  if (!C || typeof C.isNativePlatform !== "function" || !C.isNativePlatform()) {
    showErr("Fingerprint login is available only in the installed Android app.");
    return;
  }
  try {
    var info = await BiometricAuth.checkBiometry();
    if (!info || !info.isAvailable) {
      showErr((info && info.reason) || "Fingerprint is not available. Please enroll a fingerprint in phone settings.");
      return;
    }
    await BiometricAuth.authenticate({
      reason: "Login to BOK Digital",
      cancelTitle: "Cancel",
      allowDeviceCredential: false,
      androidTitle: "Biometric login",
      androidSubtitle: "Verify your fingerprint to continue",
      androidConfirmationRequired: false
    });
    doLogin(true);
  } catch(e) {
    var message = (e && e.message) ? e.message : "Biometric authentication failed or was cancelled.";
    showErr(message);
  }
}
var sw=document.getElementById("sw");
sw.addEventListener("click",function(){
  var ur=sw.classList.toggle("ur"),L=ur?T.ur:T.en;
  document.querySelectorAll("[data-k]").forEach(function(el){
    el.textContent=L[el.getAttribute("data-k")];
    if(ur){el.setAttribute("dir","rtl")}else{el.removeAttribute("dir")}
  });
});
setTimeout(function(){document.getElementById("splash").classList.add("hide")},3000);
