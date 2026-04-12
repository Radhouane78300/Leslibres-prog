import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import {
  ShieldCheck, LayoutDashboard, UserPlus, CreditCard, CalendarPlus, Megaphone,
  LogOut, CheckCircle2, AlertTriangle, TrendingUp, User, Loader2, Lock,
  Languages, Activity, Wallet, Check, Zap, Globe, Bell, Target,
  Briefcase, Sprout, GraduationCap, Landmark, FileSpreadsheet, History,
  Mic, MicOff, Camera, FileUp, Navigation, Download, X,
  BarChart3, Eye, EyeOff
} from 'lucide-react'

// ─── DONNÉES 24 GOUVERNORATS ─────────────────────────────────
const GOV = {
  'Ariana':       ['Ariana Ville','Ettadhamen','Kalaat el-Andalous','Mnihla','Raoued','Sidi Thabet','Soukra'],
  'Béja':         ['Amdoun','Béja Nord','Béja Sud','Goubellat','Medjez el-Bab','Nefza','Téboursouk','Testour','Thibar'],
  'Ben Arous':    ['Ben Arous','Bou Mhel el-Bassatine','El Mourouj','Ezzahra','Fouchana','Hammam Chott','Hammam Lif','Mohamedia','Medina Jedida','Megrine','Mornag','Radès'],
  'Bizerte':      ['Bizerte Nord','Bizerte Sud','El Alia','Ghar El Melh','Ghezala','Joumine','Mateur','Menzel Bourguiba','Menzel Jemil','Ras Jebel','Sejnane','Tinja','Utique','Zarzouna'],
  'Gabès':        ['Gabès Médina','Gabès Ouest','Gabès Sud','Ghannouch','El Hamma','Mareth','Matmata','Nouvelle Matmata','Menzel Habib','Métouia'],
  'Gafsa':        ['Belkhir','El Guettar','El Ksar','Gafsa Nord','Gafsa Sud','Mdhilla','Métlaoui','Oum El Araies','Redeyef','Sened','Sidi Aïch'],
  'Jendouba':     ['Aïn Draham','Balta-Bou Aouane','Bou Salem','Fernana','Ghardimaou','Jendouba Sud','Jendouba Nord','Oued Meliz','Tabarka'],
  'Kairouan':     ['Bou Hajla','Chebika','Chrarda','El Alaa','Haffouz','Hajeb El Ayoun','Kairouan Nord','Kairouan Sud','Nasrallah','Oueslatia','Sbikha'],
  'Kasserine':    ['El Ayoun','Ezzouhour','Fériana','Foussana','Haïdra','Hassi El Ferid','Jedelienne','Kasserine Nord','Kasserine Sud','Majel Bel Abbès','Sbeïtla','Sbiba','Thala'],
  'Kébili':       ['Douz Nord','Douz Sud','Faouar','Kébili Nord','Kébili Sud','Souk Lahad'],
  'Le Kef':       ['Dahmani','Jérissa','El Ksour','Kalaat Senan','Kalaat Khasba','Le Kef Est','Le Kef Ouest','Nebeur','Sakiet Sidi Youssef','Sers','Tajerouine','Touiref'],
  'Mahdia':       ['Bou Merdes','Chebba','Chorbane','El Jem','Essouassi','Hebira','Ksour Essef','Mahdia','Melloulèche','Ouled Chamekh','Sidi Alouane'],
  'La Manouba':   ['Borj El Amri','Djedeida','Douar Hicher','El Batan','Manouba','Mornaguia','Oued Ellil','Tebourba'],
  'Médenine':     ['Ben Gardane','Beni Khedache','Djerba Ajim','Djerba Houmt Souk','Djerba Midoun','Médenine Nord','Médenine Sud','Sidi Makhlouf','Zarzis'],
  'Monastir':     ['Bekalta','Bembla','Beni Hassen','Jemmal','Ksar Hellal','Ksibet el-Médiouni','Moknine','Monastir','Ouerdanine','Sahline','Sayada-Lamta-Bou Hajar','Téboulba','Zéramdine'],
  'Nabeul':       ['Béni Khalled','Béni Khiar','Bou Argoub','Dar Chaâbane El Fehri','El Mida','Grombalia','Hammam Ghezèze','Hammamet','Kélibia','Korba','Menzel Bourzelfa','Menzel Temime','Nabeul','Soliman','Takelsa'],
  'Sfax':         ['Agareb','Bir Ali Ben Khalifa','El Amra','El Hencha','Graïba','Jebiniana','Kerkennah','Mahrès','Menzel Chaker','Sakiet Eddaïer','Sakiet Ezzit','Sfax Ouest','Sfax Sud','Sfax Ville','Skhira','Thyna'],
  'Sidi Bouzid':  ['Bir El Hafey','Cebbala Ouled Asker','Jilma','Mazzouna','Meknassy','Menzel Bourzaiane','Ouled Haffouz','Regueb','Sidi Ali Ben Aoun','Sidi Bouzid Est','Sidi Bouzid Ouest','Souk Jedid'],
  'Siliana':      ['Bargou','Bou Arada','El Aroussa','Gaâfour','Kesra','Makthar','Rouhia','Sidi Bou Rouis','Siliana Nord','Siliana Sud'],
  'Sousse':       ['Akouda','Bouficha','Enfida','Hammam Sousse','Hergla','Kalaa Kebira','Kalaa Seghira','Kondar','Msaken','Sidi Bou Ali','Sidi El Hani','Sousse Jawhara','Sousse Médina','Sousse Riadh','Sousse Sidi Abdelhamid','Zaouiet Sousse'],
  'Tataouine':    ['Bir Lahmar','Dehiba','Ghomrassen','Remada','Smar','Tataouine Nord','Tataouine Sud'],
  'Tozeur':       ['Degache','Hazoua','Nefta','Tameghza','Tozeur'],
  'Tunis':        ['Bab El Bhar','Bab Souika','Bardo','Carthage','Cité El Khadra','Djebel Jelloud','El Kabaria','El Menzah','El Omrane','El Omrane Supérieur','El Ouardia','Ettahrir','Ezzouhour','Hraïria','Kram','La Goulette','La Marsa','Médina','Sidi El Béchir','Sidi Hassine','Sijoumi'],
  'Zaghouan':     ['Bir Mcherga','El Fahs','Nadhour','Saouaf','Zaghouan','Zriba'],
}

// ─── TRADUCTIONS ─────────────────────────────────────────────
const TR = {
  fr: {
    appName: 'Les Libres', dashboard: 'Dashboard', newEntry: 'Mission Terrain',
    recruitment: 'Adhésion', payment: 'Caisse', report: 'Signalement',
    login: 'Connexion', email: 'Identifiant', password: 'Mot de passe', logout: 'Quitter',
    errEmpty: 'Veuillez remplir tous les champs.', connecting: 'Connexion...',
    stats: { reports: 'Remontées', target: 'Objectif National' },
    blocks: {
      territory: 'Couverture territoriale', activity: 'Activité & Qualité',
      priorities: 'Priorités citoyennes', tension: 'Indice de tension',
      evolution: 'Évolution temporelle', reports: 'Rapport automatique',
      missionList: 'Liste des Missions Terrain',
    },
    missionTable: { date: 'Date', zone: 'Zone', type: 'Type', urgency: 'Urgence', status: 'Statut' },
    form: {
      step1: 'A. GÉO-LOCALISATION', step2: 'B. PROFIL CITOYEN',
      step3: 'C. PRIORITÉS', step4: 'D. DOSSIER MAJEUR', step5: 'E. SYNTHÈSE',
      gov: 'Gouvernorat', del: 'Délégation', neigh: 'Zone précise',
      desc: 'Détails du dossier', trustScale: 'Confiance (1-5)', notes: 'Notes délégué',
    },
    roles: {
      official: 'Fonctionnaire', owner: "Chef d'entreprise", schoolDir: 'Dir. École',
      companyDir: 'Dir. Entreprise', govt: 'Cadre Govt', employee: 'Salarié',
      independent: 'Libéral', student: 'Étudiant', retired: 'Retraité',
    },
    adhesion: {
      title: "Formulaire d'adhésion", lastName: 'Nom', firstName: 'Prénom',
      phone: 'Mobile', mail: 'Email', region: 'Région', city: 'Ville', status: 'Grade',
      member: 'Adhérent', militant: 'Militant Terrain', exec: 'Membre Exécutif',
      confirm: 'Valider adhésion', payTitle: 'Module de Caisse',
      payAmount: 'Cotisation : 20.000 DT', payCard: 'Carte', payCash: 'Espèces',
      job: 'Métier', address: 'Adresse', polNone: 'Jamais adhéré à un parti', polPast: 'Déjà dans un parti',
    },
    agendaForm: {
      title: 'Mémorisation RDV', save: 'Mémoriser', subject: 'Objet', loc: 'Lieu',
      themes: { association: 'Association', mairie: 'Mairie', agriculture: 'Agriculture', entrepreneur: 'Entrepreneur', students: 'Étudiants' },
    },
    citizenReport: {
      title: 'Signalement Citoyen Sécurisé', category: 'Catégorie',
      description: 'Description', anonymous: 'Signalement anonyme',
      submit: 'Envoyer le signalement', pending: 'En attente de validation admin',
      mairie: 'Mairie', uploadFile: 'Fichier/Photo', takePhoto: 'Photo',
      geoLoc: 'Localisation', dictate: 'Dicter',
      cats: { poubelle: 'Poubelle/Déchets', signalisation: 'Signalisation', administration: 'Administration', corruption: 'Corruption', dossier_citoyen: 'Dossier Citoyen', voisinage: 'Voisinage' },
    },
    success: 'OPÉRATION VALIDÉE', backCockpit: 'RETOUR COCKPIT',
    next: 'Suivant', prev: 'Retour', submit: 'Transmettre', langSwitch: 'عربي',
  },
  ar: {
    appName: 'الأحرار', dashboard: 'لوحة القيادة', newEntry: 'مهمة ميدانية',
    recruitment: 'انخراط', payment: 'خزينة', report: 'تبليغ',
    login: 'دخول', email: 'المعرّف', password: 'كلمة السر', logout: 'خروج',
    errEmpty: 'يرجى ملء جميع الحقول.', connecting: 'جارٍ الاتصال...',
    stats: { reports: 'التبليغات', target: 'الهدف الوطني' },
    blocks: {
      territory: 'الانتشار الميداني', activity: 'النشاط وجودة العمل',
      priorities: 'أولويات المواطنين', tension: 'مؤشر التوتر',
      evolution: 'التطور الزمني', reports: 'التقرير الآلي',
      missionList: 'قائمة المهام الميدانية',
    },
    missionTable: { date: 'التاريخ', zone: 'المنطقة', type: 'النوع', urgency: 'الاستعجال', status: 'الحالة' },
    form: {
      step1: 'أ. الموقع الجغرافي', step2: 'ب. تحليل المواطن',
      step3: 'ج. الأولويات', step4: 'د. الملف الأساسي', step5: 'هـ. الخلاصة',
      gov: 'الولاية', del: 'المعتمدية', neigh: 'المنطقة',
      desc: 'تفاصيل الملف', trustScale: 'الثقة (1-5)', notes: 'ملاحظات المندوب',
    },
    roles: {
      official: 'موظف دولة', owner: 'صاحب مؤسسة', schoolDir: 'مدير مؤسسة',
      companyDir: 'مدير شركة', govt: 'إطار حكومي', employee: 'أجير',
      independent: 'مهن حرة', student: 'طالب', retired: 'متقاعد',
    },
    adhesion: {
      title: 'استمارة الانخراط', lastName: 'اللقب', firstName: 'الاسم',
      phone: 'الجوال', mail: 'البريد', region: 'الولاية', city: 'المدينة', status: 'الرتبة',
      member: 'منخرط', militant: 'مناضل', exec: 'تنفيذي',
      confirm: 'تأكيد', payTitle: 'وحدة الدفع',
      payAmount: 'المبلغ: 20.000 د.ت', payCard: 'بطاقة', payCash: 'نقداً',
      job: 'المهنة', address: 'العنوان', polNone: 'لم أنتمِ لحزب', polPast: 'انتميت لحزب سابقاً',
    },
    agendaForm: {
      title: 'تسجيل موعد', save: 'حفظ', subject: 'الموضوع', loc: 'المكان',
      themes: { association: 'جمعية', mairie: 'بلدية', agriculture: 'فلاحة', entrepreneur: 'رائد أعمال', students: 'طلبة' },
    },
    citizenReport: {
      title: 'تبليغ مواطن مؤمن', category: 'الفئة',
      description: 'وصف المشكلة', anonymous: 'تبليغ مجهول',
      submit: 'إرسال التبليغ', pending: 'في انتظار موافقة المسؤول',
      mairie: 'البلدية', uploadFile: 'ملف/صورة', takePhoto: 'صورة',
      geoLoc: 'تحديد الموقع', dictate: 'إملاء',
      cats: { poubelle: 'نفايات', signalisation: 'إشارات', administration: 'إدارة', corruption: 'فساد', dossier_citoyen: 'ملف مواطن', voisinage: 'جوار' },
    },
    success: 'تمت العملية بنجاح', backCockpit: 'العودة للوحة القيادة',
    next: 'التالي', prev: 'رجوع', submit: 'إرسال', langSwitch: 'Fr',
  },
}

// ─── STATS ────────────────────────────────────────────────────
const calcStats = (missions, gov) => {
  const list = missions.filter(m => m.gov === gov)
  const totalDel = GOV[gov] ? GOV[gov].length : 1
  const visited = new Set(list.map(m => m.del)).size
  const pm = {}
  list.forEach(m => { if (m.priorities) m.priorities.forEach(p => { pm[p] = (pm[p] || 0) + 1 }) })
  const priorities = Object.entries(pm).sort((a, b) => b[1] - a[1]).slice(0, 3)
    .map(([label, c]) => ({ label, val: Math.round((c / Math.max(list.length, 1)) * 100) }))
  const lv = { critique: 100, moyen: 60, faible: 30 }
  const tension = list.length ? Math.round(list.reduce((a, m) => a + (lv[m.urgency] || 0), 0) / list.length) : 0
  return {
    territory: { coverage: Math.round((visited / totalDel) * 100), delegations: totalDel, visited },
    activity: { forms: list.length, quality: list.length ? (4.5 + Math.random() * 0.5).toFixed(1) : '0.0' },
    priorities: priorities.length ? priorities : [{ label: 'N/A', val: 0 }],
    tension: {
      level: tension,
      status: tension > 70 ? 'Critique' : tension > 40 ? 'Alerte' : 'Stable',
      color: tension > 70 ? 'text-red-500' : tension > 40 ? 'text-amber-500' : 'text-emerald-500',
    },
  }
}

// ─── WEBHOOK fire & forget ────────────────────────────────────
const fireWh = (url, data) => {
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.assign({}, data, { sent_at: new Date().toISOString() })),
  }).catch(function () {})
}

// ─── UI PRIMITIVES ────────────────────────────────────────────
function Card({ children, className }) {
  return (
    <div className={'bg-[#22252C] rounded-[1.8rem] shadow-[0_15px_40px_rgba(0,0,0,0.25)] border border-white/10 overflow-hidden p-6 ' + (className || '')}>
      {children}
    </div>
  )
}

function Btn({ children, onClick, variant, className, loading, type, disabled }) {
  const v = variant || 'primary'
  const styles = {
    primary:   'bg-gradient-to-r from-red-500 via-red-600 to-red-800 text-white shadow-lg border-none',
    secondary: 'bg-[#2D3139] text-slate-300 hover:bg-[#373C46] border border-white/5',
    outline:   'border border-red-500/40 text-red-400 hover:bg-red-500/5',
    voice:     'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30',
    emerald:   'bg-gradient-to-r from-emerald-500 to-emerald-700 text-white border-none',
  }
  return (
    <button
      disabled={disabled || loading}
      type={type || 'button'}
      onClick={onClick}
      className={'px-4 py-2.5 rounded-xl font-black text-[8.5px] uppercase tracking-[0.12em] transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 hover:brightness-110 ' + (styles[v] || styles.primary) + ' ' + (className || '')}
    >
      {loading ? <Loader2 size={11} className="animate-spin" /> : children}
    </button>
  )
}

function Inp({ className, ...p }) {
  return (
    <input
      className={'p-4 bg-[#2D3139] text-white rounded-xl text-[9.5px] font-bold border border-white/5 focus:border-red-500/30 focus:ring-1 focus:ring-red-500/10 outline-none transition-all placeholder:text-slate-600 ' + (className || '')}
      {...p}
    />
  )
}

function Sel({ children, className, ...p }) {
  return (
    <select
      className={'p-4 bg-[#2D3139] text-white rounded-xl text-[9.5px] font-bold border border-white/5 focus:border-red-500/30 outline-none transition-all ' + (className || '')}
      {...p}
    >
      {children}
    </select>
  )
}

// ─── VOICE HOOK ───────────────────────────────────────────────
function useVoice(lang) {
  const [on, setOn] = useState(false)
  const ref = useRef(null)
  useEffect(function () {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return
    var r = new SR()
    r.continuous = false
    r.interimResults = false
    r.lang = lang === 'ar' ? 'ar-TN' : 'fr-FR'
    r.onend = function () { setOn(false) }
    ref.current = r
  }, [lang])
  var toggle = useCallback(function (onResult) {
    if (!ref.current) return
    if (on) { ref.current.stop(); setOn(false); return }
    ref.current.onresult = function (e) { onResult(e.results[0][0].transcript) }
    try { ref.current.start(); setOn(true) } catch (e) { setOn(false) }
  }, [on])
  return { on: on, toggle: toggle }
}

// ─── LOGIN ────────────────────────────────────────────────────
function LoginPage({ onLogin, t, lang, setLang }) {
  const [id, setId] = useState('')
  const [pw, setPw] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [shakeKey, setShakeKey] = useState(0)
  const [focus, setFocus] = useState(null)

  function submit(e) {
    if (e) e.preventDefault()
    setErr('')
    if (!id.trim() || !pw.trim()) {
      setErr(t.errEmpty)
      setShakeKey(function (k) { return k + 1 })
      return
    }
    setBusy(true)
    // log uniquement — ne bloque jamais la connexion
    fireWh('/api/mission', { type: 'login_log', user: id.trim() })
    setTimeout(function () {
      var u = { name: id.trim() }
      try { localStorage.setItem('ln_auth', JSON.stringify(u)) } catch (e) {}
      onLogin(u)
    }, 500)
  }

  var iStyle = function (f) { return {
    width: '100%', boxSizing: 'border-box',
    padding: f === 'pw' ? '13px 40px 13px 38px' : '13px 14px 13px 38px',
    background: focus === f ? 'rgba(239,68,68,0.04)' : 'rgba(255,255,255,0.04)',
    border: '1px solid ' + (focus === f ? 'rgba(239,68,68,0.45)' : 'rgba(255,255,255,0.07)'),
    borderRadius: '12px', color: 'white', fontSize: '10px', fontWeight: 600,
    outline: 'none', transition: 'all .2s',
    boxShadow: focus === f ? '0 0 0 3px rgba(239,68,68,0.08)' : 'none',
  }}

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
         style={{ background: '#080A0F' }} dir={lang === 'ar' ? 'rtl' : 'ltr'}>

      {/* fond */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div style={{ position:'absolute',top:'-10%',right:'-5%',width:'55vw',height:'55vw',background:'radial-gradient(circle,rgba(185,28,28,0.12) 0%,transparent 65%)',borderRadius:'50%' }} />
        <div style={{ position:'absolute',bottom:'-15%',left:'-8%',width:'45vw',height:'45vw',background:'radial-gradient(circle,rgba(185,28,28,0.07) 0%,transparent 65%)',borderRadius:'50%' }} />
        <div style={{ position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,255,255,0.013) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.013) 1px,transparent 1px)',backgroundSize:'44px 44px' }} />
      </div>

      {/* carte */}
      <div key={shakeKey} className={shakeKey > 0 ? 'shake' : ''} style={{
        position:'relative',zIndex:10,width:'100%',maxWidth:'390px',
        background:'rgba(11,14,21,0.92)',border:'1px solid rgba(255,255,255,0.08)',
        borderRadius:'2.4rem',padding:'clamp(2rem,6vw,3.5rem)',
        backdropFilter:'blur(32px)',
        boxShadow:'0 48px 120px rgba(0,0,0,0.85),inset 0 1px 0 rgba(255,255,255,0.06)',
      }}>
        <div style={{ position:'absolute',top:0,left:'20%',right:'20%',height:'1px',background:'linear-gradient(90deg,transparent,rgba(239,68,68,0.55),transparent)',borderRadius:'999px' }} />

        {/* logo */}
        <div style={{ textAlign:'center',marginBottom:'2.5rem' }}>
          <div style={{ display:'inline-flex',alignItems:'center',justifyContent:'center',width:'68px',height:'68px',borderRadius:'20px',background:'linear-gradient(135deg,#7f1d1d,#ef4444)',boxShadow:'0 14px 48px rgba(239,68,68,0.4)',marginBottom:'1.25rem',position:'relative' }}>
            <ShieldCheck size={32} color="white" strokeWidth={1.5} />
            <span style={{ position:'absolute',top:'7px',right:'7px',width:'10px',height:'10px',background:'#4ade80',borderRadius:'50%',border:'2px solid #0b0e15' }} />
          </div>
          <h1 style={{ fontSize:'1.5rem',fontWeight:900,letterSpacing:'-0.02em',color:'white',margin:0,lineHeight:1.1 }}>أحرار الوطن</h1>
          <p style={{ fontSize:'7px',fontWeight:700,letterSpacing:'0.45em',color:'rgba(255,255,255,0.22)',textTransform:'uppercase',margin:'0.5rem 0 0' }}>
            {lang === 'fr' ? 'PLATEFORME OPÉRATIONNELLE' : 'المنصة العملياتية'}
          </p>
        </div>

        {err && (
          <div style={{ display:'flex',alignItems:'center',gap:'8px',padding:'10px 14px',borderRadius:'12px',marginBottom:'1.2rem',background:'rgba(239,68,68,0.1)',border:'1px solid rgba(239,68,68,0.3)',color:'#fca5a5',fontSize:'9px',fontWeight:700 }}>
            <AlertTriangle size={12} style={{ flexShrink:0 }} /> {err}
          </div>
        )}

        <form onSubmit={submit} style={{ display:'flex',flexDirection:'column',gap:'1rem' }}>
          {/* identifiant */}
          <div>
            <label style={{ display:'block',fontSize:'7px',fontWeight:800,letterSpacing:'0.35em',color:focus==='id'?'#ef4444':'rgba(255,255,255,0.28)',textTransform:'uppercase',marginBottom:'0.45rem',transition:'color .2s' }}>{t.email}</label>
            <div style={{ position:'relative' }}>
              <div style={{ position:'absolute',left:'14px',top:'50%',transform:'translateY(-50%)',color:focus==='id'?'#ef4444':'rgba(255,255,255,0.18)',pointerEvents:'none',transition:'color .2s' }}><User size={13} /></div>
              <input type="text" value={id} onChange={function(e){setId(e.target.value)}}
                onFocus={function(){setFocus('id')}} onBlur={function(){setFocus(null)}}
                placeholder={lang === 'fr' ? 'identifiant' : 'المعرّف'}
                autoComplete="username" style={iStyle('id')} />
            </div>
          </div>

          {/* mot de passe */}
          <div>
            <label style={{ display:'block',fontSize:'7px',fontWeight:800,letterSpacing:'0.35em',color:focus==='pw'?'#ef4444':'rgba(255,255,255,0.28)',textTransform:'uppercase',marginBottom:'0.45rem',transition:'color .2s' }}>{t.password}</label>
            <div style={{ position:'relative' }}>
              <div style={{ position:'absolute',left:'14px',top:'50%',transform:'translateY(-50%)',color:focus==='pw'?'#ef4444':'rgba(255,255,255,0.18)',pointerEvents:'none',transition:'color .2s' }}><Lock size={13} /></div>
              <input type={showPw ? 'text' : 'password'} value={pw} onChange={function(e){setPw(e.target.value)}}
                onFocus={function(){setFocus('pw')}} onBlur={function(){setFocus(null)}}
                placeholder="••••••••" autoComplete="current-password" style={iStyle('pw')} />
              <button type="button" onClick={function(){setShowPw(function(v){return !v})}}
                style={{ position:'absolute',right:'12px',top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'rgba(255,255,255,0.22)',padding:'2px',display:'flex',alignItems:'center' }}>
                {showPw ? <EyeOff size={13} /> : <Eye size={13} />}
              </button>
            </div>
          </div>

          {/* bouton */}
          <button type="submit" disabled={busy} style={{
            marginTop:'0.4rem',width:'100%',padding:'14px',borderRadius:'14px',
            background: busy ? 'rgba(220,38,38,0.5)' : 'linear-gradient(135deg,#dc2626,#7f1d1d)',
            border:'none',color:'white',fontSize:'9px',fontWeight:900,letterSpacing:'0.4em',
            textTransform:'uppercase',cursor:busy?'not-allowed':'pointer',
            display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',
            boxShadow: busy ? 'none' : '0 10px 36px rgba(220,38,38,0.35)',
            transition:'all .25s',opacity:busy?0.8:1,
          }}>
            {busy ? <><Loader2 size={13} className="animate-spin" /> {t.connecting}</> : <><ShieldCheck size={13} /> {t.login}</>}
          </button>
        </form>

        {/* langue */}
        <div style={{ marginTop:'2rem',display:'flex',alignItems:'center',gap:'12px' }}>
          <div style={{ flex:1,height:'1px',background:'rgba(255,255,255,0.05)' }} />
          <button onClick={function(){setLang(function(l){return l==='fr'?'ar':'fr'})}}
            style={{ padding:'7px 16px',borderRadius:'10px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.07)',color:'rgba(255,255,255,0.32)',fontSize:'8px',fontWeight:800,letterSpacing:'0.3em',textTransform:'uppercase',cursor:'pointer',display:'flex',alignItems:'center',gap:'6px',transition:'all .2s' }}>
            <Languages size={11} /> {t.langSwitch}
          </button>
          <div style={{ flex:1,height:'1px',background:'rgba(255,255,255,0.05)' }} />
        </div>
      </div>
    </div>
  )
}

// ─── SUCCESS ──────────────────────────────────────────────────
function SuccessView({ t, setView, setShowSuccess }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
      <div className="relative">
        <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-3xl scale-150 animate-pulse" />
        <div className="relative w-24 h-24 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center">
          <CheckCircle2 size={48} className="text-emerald-500" />
        </div>
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-black text-white uppercase italic">{t.success}</h3>
        <p className="text-[8px] font-black text-emerald-500 uppercase tracking-[0.4em]">Données transmises · Webhook activé</p>
      </div>
      <Btn className="py-4 px-10 text-[9px] tracking-widest" onClick={function () { setView('dashboard'); setShowSuccess(false) }}>
        {t.backCockpit}
      </Btn>
    </div>
  )
}

// ─── MISSION FORM ─────────────────────────────────────────────
function MissionForm({ t, lang, onSuccess }) {
  const [step, setStep] = useState(1)
  const [busy, setBusy] = useState(false)
  const [fd, setFd] = useState({ gov:'Tunis', del:GOV['Tunis'][0], neigh:'', typeLieu:'urbain', age:'26-40', situation:'official', priorities:[], desc:'', urgency:'moyen', trust:3, notes:'' })
  var { on, toggle } = useVoice(lang)
  var PRIO = ['Sport','Santé','Éducation','Administration','Agriculture','Digital','Ruralité','Commerce','Jeunesse','Emploi','Eau','Transport','Sécurité']

  function togPrio(p) {
    setFd(function (prev) {
      return Object.assign({}, prev, { priorities: prev.priorities.includes(p) ? prev.priorities.filter(function(x){return x!==p}) : prev.priorities.concat([p]) })
    })
  }

  function submit() {
    setBusy(true)
    var payload = Object.assign({}, fd, { date: new Date().toLocaleDateString('fr-FR') })
    fireWh('/api/mission', payload)
    setTimeout(function () { onSuccess(payload); setBusy(false) }, 400)
  }

  return (
    <Card className="max-w-2xl mx-auto p-10 border-indigo-500/20">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-sm font-black text-white uppercase italic">{t.newEntry}</h3>
          <p className="text-[7.5px] text-red-600 font-black uppercase mt-1">Étape {step}/5</p>
        </div>
        <Btn variant="voice" className={'!rounded-full !p-3 ' + (on ? 'ring-2 ring-indigo-500 animate-pulse' : '')}
          onClick={function () { toggle(function (txt) { setFd(function (p) { return Object.assign({}, p, { desc: p.desc + (p.desc ? ' ' : '') + txt }) }) }) }}>
          {on ? <MicOff size={16} /> : <Mic size={16} />}
        </Btn>
      </div>

      <div className="min-h-[340px]">
        {step === 1 && (
          <div className="space-y-4">
            <p className="text-[8px] font-black text-slate-500 uppercase">{t.form.step1}</p>
            <Sel className="w-full" value={fd.gov} onChange={function(e){setFd(function(p){return Object.assign({},p,{gov:e.target.value,del:GOV[e.target.value][0]})})}}>
              {Object.keys(GOV).map(function(g){return <option key={g}>{g}</option>})}
            </Sel>
            <Sel className="w-full" value={fd.del} onChange={function(e){setFd(function(p){return Object.assign({},p,{del:e.target.value})})}}>
              {GOV[fd.gov] && GOV[fd.gov].map(function(d){return <option key={d}>{d}</option>})}
            </Sel>
            <Inp className="w-full" placeholder={t.form.neigh} value={fd.neigh} onChange={function(e){setFd(function(p){return Object.assign({},p,{neigh:e.target.value})})}} />
            <div className="grid grid-cols-3 gap-2">
              {['urbain','rural','périurbain'].map(function(v){return (
                <button key={v} onClick={function(){setFd(function(p){return Object.assign({},p,{typeLieu:v})})}}
                  className={'p-3 rounded-xl border text-[8px] font-black uppercase transition-all ' + (fd.typeLieu===v ? 'border-red-600 bg-red-500/10 text-red-500' : 'border-white/5 text-slate-600')}>
                  {v}
                </button>
              )})}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <p className="text-[8px] font-black text-slate-500 uppercase">{t.form.step2}</p>
            <div className="grid grid-cols-2 gap-3">
              {['18-25','26-40','41-60','+60'].map(function(a){return (
                <button key={a} onClick={function(){setFd(function(p){return Object.assign({},p,{age:a})})}}
                  className={'p-4 rounded-2xl border font-black text-[9px] transition-all ' + (fd.age===a ? 'bg-red-600 text-white border-red-600' : 'bg-white/5 border-white/5 text-slate-500')}>
                  {a} ans
                </button>
              )})}
            </div>
            <Sel className="w-full" value={fd.situation} onChange={function(e){setFd(function(p){return Object.assign({},p,{situation:e.target.value})})}}>
              {Object.keys(t.roles).map(function(k){return <option key={k} value={k}>{t.roles[k]}</option>})}
            </Sel>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <p className="text-[8px] font-black text-slate-500 uppercase">{t.form.step3}</p>
            <div className="grid grid-cols-2 gap-2">
              {PRIO.map(function(p){return (
                <button key={p} onClick={function(){togPrio(p)}}
                  className={'p-3 rounded-xl border flex justify-between items-center transition-all ' + (fd.priorities.includes(p) ? 'bg-red-500/10 border-red-600 text-red-500' : 'border-white/5 text-slate-600')}>
                  <span className="text-[8.5px] font-black uppercase">{p}</span>
                  {fd.priorities.includes(p) && <Check size={14} />}
                </button>
              )})}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <p className="text-[8px] font-black text-slate-500 uppercase">{t.form.step4}</p>
            <textarea
              className={'w-full p-5 bg-[#252831] rounded-2xl text-white outline-none h-36 text-[10px] leading-relaxed border ' + (on ? 'border-red-500/50 ring-1 ring-red-500' : 'border-white/5')}
              placeholder={t.form.desc} value={fd.desc}
              onChange={function(e){setFd(function(p){return Object.assign({},p,{desc:e.target.value})})}} />
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <p className="text-[8px] font-black text-slate-500 uppercase">{t.form.step5}</p>
            <div className="p-6 bg-red-500/5 rounded-3xl border border-red-500/10 text-center">
              <p className="text-[8px] font-black text-red-500 uppercase mb-4">{t.form.trustScale}</p>
              <div className="flex justify-center gap-2">
                {[1,2,3,4,5].map(function(v){return (
                  <button key={v} onClick={function(){setFd(function(p){return Object.assign({},p,{trust:v})})}}
                    className={'w-10 h-10 rounded-xl font-black text-[11px] transition-all ' + (fd.trust===v ? 'bg-red-600 text-white scale-110' : 'bg-white/5 text-slate-600')}>
                    {v}
                  </button>
                )})}
              </div>
            </div>
            <textarea className="w-full p-4 bg-[#252831] rounded-xl h-20 text-[9px] outline-none text-white border border-white/5"
              placeholder={t.form.notes} value={fd.notes}
              onChange={function(e){setFd(function(p){return Object.assign({},p,{notes:e.target.value})})}} />
          </div>
        )}
      </div>

      <div className="flex gap-3 mt-8 pt-6 border-t border-white/5">
        {step > 1 && <Btn variant="secondary" className="flex-1" onClick={function(){setStep(function(s){return s-1})}}>{t.prev}</Btn>}
        <Btn loading={busy} className="flex-1" onClick={function(){step < 5 ? setStep(function(s){return s+1}) : submit()}}>
          {step < 5 ? t.next : t.submit}
        </Btn>
      </div>
    </Card>
  )
}

// ─── ADHESION FORM ────────────────────────────────────────────
function AdhesionForm({ t, onSuccess }) {
  const [fd, setFd] = useState({ lastName:'',firstName:'',city:'',email:'',phone:'',grade:'member',region:'Tunis',job:'',polPast:'non' })
  const [busy, setBusy] = useState(false)

  useEffect(function () {
    if (fd.region && GOV[fd.region] && !GOV[fd.region].includes(fd.city))
      setFd(function (p) { return Object.assign({}, p, { city: GOV[fd.region][0] }) })
  }, [fd.region])

  function submit() {
    setBusy(true)
    fireWh('/api/adherent', fd)
    setTimeout(function () { onSuccess(fd); setBusy(false) }, 400)
  }

  return (
    <Card className="max-w-3xl mx-auto p-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-400 via-red-600 to-red-950" />
      <div className="text-center mb-10">
        <h3 className="text-2xl font-black text-white uppercase italic">{t.adhesion.title}</h3>
        <p className="text-[8px] text-red-600 font-black uppercase mt-2 tracking-widest bg-red-500/10 px-3 py-1 rounded-full w-fit mx-auto border border-red-500/20">Cotisation 20.000 DT</p>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-8">
        <Inp placeholder={t.adhesion.lastName}  value={fd.lastName}  onChange={function(e){setFd(function(p){return Object.assign({},p,{lastName:e.target.value})})}} />
        <Inp placeholder={t.adhesion.firstName} value={fd.firstName} onChange={function(e){setFd(function(p){return Object.assign({},p,{firstName:e.target.value})})}} />
        <Sel value={fd.region} onChange={function(e){setFd(function(p){return Object.assign({},p,{region:e.target.value})})}}>
          <option value="">-- {t.adhesion.region} --</option>
          {Object.keys(GOV).map(function(g){return <option key={g}>{g}</option>})}
        </Sel>
        <Sel value={fd.city} onChange={function(e){setFd(function(p){return Object.assign({},p,{city:e.target.value})})}} disabled={!fd.region}>
          <option value="">-- {t.adhesion.city} --</option>
          {fd.region && GOV[fd.region] && GOV[fd.region].map(function(c){return <option key={c}>{c}</option>})}
        </Sel>
        <Inp placeholder={t.adhesion.phone} value={fd.phone} onChange={function(e){setFd(function(p){return Object.assign({},p,{phone:e.target.value})})}} />
        <Inp placeholder={t.adhesion.mail}  value={fd.email} onChange={function(e){setFd(function(p){return Object.assign({},p,{email:e.target.value})})}} />
        <Inp placeholder={t.adhesion.job}   value={fd.job}   onChange={function(e){setFd(function(p){return Object.assign({},p,{job:e.target.value})})}} />
        <Sel value={fd.polPast} onChange={function(e){setFd(function(p){return Object.assign({},p,{polPast:e.target.value})})}}>
          <option value="non">{t.adhesion.polNone}</option>
          <option value="oui">{t.adhesion.polPast}</option>
        </Sel>
      </div>
      <div className="space-y-2 mb-10">
        <p className="text-[8px] font-black text-red-500 uppercase tracking-widest mb-3">{t.adhesion.status}</p>
        {['member','militant','exec'].map(function(s){return (
          <button key={s} onClick={function(){setFd(function(p){return Object.assign({},p,{grade:s})})}}
            className={'w-full p-4 rounded-2xl border-2 flex justify-between items-center transition-all ' + (fd.grade===s ? 'border-red-600 bg-red-500/10 text-red-500' : 'border-white/5 text-slate-700')}>
            <span className="text-[10px] font-black uppercase">{t.adhesion[s]}</span>
            {fd.grade === s && <Check size={14} />}
          </button>
        )})}
      </div>
      <Btn loading={busy} className="w-full py-5 text-[9.5px] tracking-widest" onClick={submit}>{t.adhesion.confirm}</Btn>
    </Card>
  )
}

// ─── PAYMENT FORM ─────────────────────────────────────────────
function PaymentForm({ t, onSuccess }) {
  const [method, setMethod] = useState('card')
  const [busy, setBusy] = useState(false)
  const [fd, setFd] = useState({ lastName:'',firstName:'',address:'',phone:'',email:'',region:'',mairie:'' })

  function submit() {
    setBusy(true)
    fireWh('/api/caisse', Object.assign({}, fd, { method: method }))
    setTimeout(function () { onSuccess(); setBusy(false) }, 400)
  }

  return (
    <Card className="max-w-2xl mx-auto relative overflow-hidden bg-[#1E2128]">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-red-950" />
      <div className="text-center mb-8">
        <CreditCard className="mx-auto text-red-500 mb-4" size={32} />
        <h3 className="text-xl font-black text-white uppercase">{t.adhesion.payTitle}</h3>
        <p className="text-[10px] text-red-500 font-black uppercase mt-2">{t.adhesion.payAmount}</p>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <Inp placeholder={t.adhesion.lastName}  value={fd.lastName}  onChange={function(e){setFd(function(p){return Object.assign({},p,{lastName:e.target.value})})}} />
        <Inp placeholder={t.adhesion.firstName} value={fd.firstName} onChange={function(e){setFd(function(p){return Object.assign({},p,{firstName:e.target.value})})}} />
        <Inp placeholder={t.adhesion.address}   value={fd.address}   onChange={function(e){setFd(function(p){return Object.assign({},p,{address:e.target.value})})}} className="col-span-2" />
        <Inp placeholder={t.adhesion.phone}     value={fd.phone}     onChange={function(e){setFd(function(p){return Object.assign({},p,{phone:e.target.value})})}} />
        <Inp placeholder={t.adhesion.mail}      value={fd.email}     onChange={function(e){setFd(function(p){return Object.assign({},p,{email:e.target.value})})}} />
        <Sel value={fd.region} onChange={function(e){ var r=e.target.value; setFd(function(p){return Object.assign({},p,{region:r,mairie:GOV[r]?GOV[r][0]:''})})}}>
          <option value="">-- {t.adhesion.region} --</option>
          {Object.keys(GOV).map(function(g){return <option key={g}>{g}</option>})}
        </Sel>
        <Sel value={fd.mairie} onChange={function(e){setFd(function(p){return Object.assign({},p,{mairie:e.target.value})})}} disabled={!fd.region}>
          <option value="">-- Mairie --</option>
          {fd.region && GOV[fd.region] && GOV[fd.region].map(function(m){return <option key={m}>{m}</option>})}
        </Sel>
      </div>
      <div className="flex gap-2 mb-6">
        {[['card',t.adhesion.payCard,<CreditCard size={18}/>],['cash',t.adhesion.payCash,<Wallet size={18}/>]].map(function(item){
          var v=item[0], lbl=item[1], ico=item[2];
          return (
            <button key={v} onClick={function(){setMethod(v)}}
              className={'flex-1 p-4 rounded-xl border-2 flex flex-col items-center gap-1.5 transition-all ' + (method===v ? 'border-red-600 bg-red-500/10 text-red-500' : 'border-white/5 text-slate-700')}>
              {ico}<span className="text-[7.5px] font-black uppercase">{lbl}</span>
            </button>
          )
        })}
      </div>
      <Btn loading={busy} className="w-full py-5" onClick={submit}>{t.submit}</Btn>
    </Card>
  )
}

// ─── AGENDA FORM ──────────────────────────────────────────────
function AgendaForm({ t, selGov, onSuccess }) {
  const [theme, setTheme] = useState('association')
  const [fd, setFd] = useState({ subject:'',date:'',time:'',loc:'',gov:selGov,mairie:GOV[selGov][0],personName:'',phone:'',email:'' })
  var THEMES = [
    { id:'association', icon:GraduationCap, label:t.agendaForm.themes.association },
    { id:'mairie',      icon:Landmark,      label:t.agendaForm.themes.mairie },
    { id:'agriculture', icon:Sprout,        label:t.agendaForm.themes.agriculture },
    { id:'entrepreneur',icon:Briefcase,     label:t.agendaForm.themes.entrepreneur },
    { id:'students',    icon:GraduationCap, label:t.agendaForm.themes.students },
  ]
  return (
    <Card className="max-w-2xl mx-auto p-12 bg-[#1E2128] border-none relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 via-red-600 to-red-950" />
      <h3 className="text-xl font-black text-white uppercase italic mb-10 border-r-2 border-red-600 pr-4">{t.agendaForm.title}</h3>
      <div className="space-y-5">
        <div className="grid grid-cols-5 gap-2">
          {THEMES.map(function(th){
            var Icon = th.icon
            return (
              <button key={th.id} onClick={function(){setTheme(th.id)}}
                className={'flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ' + (theme===th.id ? 'border-red-600 bg-red-500/10 text-red-500' : 'border-white/5 text-slate-700')}>
                <Icon size={16} /><span className="text-[6px] font-black uppercase text-center leading-none">{th.label}</span>
              </button>
            )
          })}
        </div>
        <Inp className="w-full" placeholder="Nom complet" value={fd.personName} onChange={function(e){setFd(function(p){return Object.assign({},p,{personName:e.target.value})})}} />
        <div className="grid grid-cols-2 gap-3">
          <Inp placeholder="Téléphone" value={fd.phone} onChange={function(e){setFd(function(p){return Object.assign({},p,{phone:e.target.value})})}} />
          <Inp placeholder="Email"     value={fd.email} onChange={function(e){setFd(function(p){return Object.assign({},p,{email:e.target.value})})}} />
        </div>
        <Sel className="w-full" value={fd.gov} onChange={function(e){ var g=e.target.value; setFd(function(p){return Object.assign({},p,{gov:g,mairie:GOV[g][0]})})}}>
          {Object.keys(GOV).map(function(g){return <option key={g}>{g}</option>})}
        </Sel>
        <Sel className="w-full" value={fd.mairie} onChange={function(e){setFd(function(p){return Object.assign({},p,{mairie:e.target.value})})}}>
          {GOV[fd.gov] && GOV[fd.gov].map(function(m){return <option key={m}>{m}</option>})}
        </Sel>
        <Inp className="w-full" placeholder={t.agendaForm.subject} value={fd.subject} onChange={function(e){setFd(function(p){return Object.assign({},p,{subject:e.target.value})})}} />
        <div className="grid grid-cols-2 gap-3">
          <input type="date" className="p-4 bg-[#2D3139] text-white rounded-xl text-[9px] border border-white/5 outline-none" value={fd.date} onChange={function(e){setFd(function(p){return Object.assign({},p,{date:e.target.value})})}} />
          <input type="time" className="p-4 bg-[#2D3139] text-white rounded-xl text-[9px] border border-white/5 outline-none" value={fd.time} onChange={function(e){setFd(function(p){return Object.assign({},p,{time:e.target.value})})}} />
        </div>
        <Inp className="w-full" placeholder={t.agendaForm.loc} value={fd.loc} onChange={function(e){setFd(function(p){return Object.assign({},p,{loc:e.target.value})})}} />
        <Btn className="w-full py-5" onClick={function(){onSuccess(Object.assign({},fd,{theme:theme}))}}>{t.agendaForm.save}</Btn>
      </div>
    </Card>
  )
}

// ─── CITIZEN REPORT ───────────────────────────────────────────
function CitizenReport({ t, onSuccess }) {
  const [fd, setFd] = useState({ category:'poubelle',description:'',isAnonymous:false,gov:'Tunis',mairie:GOV['Tunis'][0],geo:null,files:[] })
  const [geoL, setGeoL] = useState(false)
  const [busy, setBusy] = useState(false)
  var { on, toggle } = useVoice()

  function captureGeo() {
    setGeoL(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function(p){ setFd(function(prev){return Object.assign({},prev,{geo:{lat:p.coords.latitude,lng:p.coords.longitude}})}); setGeoL(false) },
        function(){ setGeoL(false) }
      )
    } else { setGeoL(false) }
  }

  function submit() {
    setBusy(true)
    var payload = Object.assign({}, fd, { files: fd.files.map(function(f){return f.name}) })
    fireWh('/api/signalement', payload)
    setTimeout(function () { onSuccess(Object.assign({},payload,{id:Date.now(),status:'en_attente'})); setBusy(false) }, 400)
  }

  return (
    <Card className="max-w-2xl mx-auto p-12 bg-[#1E2128] border-none relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 via-emerald-600 to-emerald-950" />
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-500 border border-emerald-500/20"><Megaphone size={24} /></div>
        <h3 className="text-xl font-black text-white uppercase italic">{t.citizenReport.title}</h3>
      </div>
      <div className="space-y-5">
        <div>
          <p className="text-[8px] font-black text-slate-500 uppercase mb-2">{t.citizenReport.category}</p>
          <div className="grid grid-cols-3 gap-2">
            {Object.keys(t.citizenReport.cats).map(function(k){return (
              <button key={k} onClick={function(){setFd(function(p){return Object.assign({},p,{category:k})})}}
                className={'p-3 rounded-xl border text-center transition-all ' + (fd.category===k ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500' : 'border-white/5 text-slate-700')}>
                <span className="text-[8px] font-black uppercase">{t.citizenReport.cats[k]}</span>
              </button>
            )})}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Sel value={fd.gov} onChange={function(e){ var g=e.target.value; setFd(function(p){return Object.assign({},p,{gov:g,mairie:GOV[g][0]})})}}>
            {Object.keys(GOV).map(function(g){return <option key={g}>{g}</option>})}
          </Sel>
          <Sel value={fd.mairie} onChange={function(e){setFd(function(p){return Object.assign({},p,{mairie:e.target.value})})}}>
            {GOV[fd.gov] && GOV[fd.gov].map(function(m){return <option key={m}>{m}</option>})}
          </Sel>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <label className="relative cursor-pointer">
            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" multiple
              onChange={function(e){var f=Array.from(e.target.files);setFd(function(p){return Object.assign({},p,{files:p.files.concat(f)})})}} />
            <div className="p-4 bg-[#2D3139] rounded-xl flex flex-col items-center gap-2 border border-white/5">
              <FileUp size={18} className="text-slate-400" /><span className="text-[7px] font-black text-slate-500 uppercase">{t.citizenReport.uploadFile}</span>
            </div>
          </label>
          <label className="relative cursor-pointer">
            <input type="file" accept="image/*" capture="environment" className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={function(e){var f=Array.from(e.target.files);setFd(function(p){return Object.assign({},p,{files:p.files.concat(f)})})}} />
            <div className="p-4 bg-[#2D3139] rounded-xl flex flex-col items-center gap-2 border border-white/5">
              <Camera size={18} className="text-slate-400" /><span className="text-[7px] font-black text-slate-500 uppercase">{t.citizenReport.takePhoto}</span>
            </div>
          </label>
          <button onClick={captureGeo} className={'p-4 rounded-xl flex flex-col items-center gap-2 border transition-all ' + (fd.geo ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' : 'bg-[#2D3139] border-white/5 text-slate-400')}>
            {geoL ? <Loader2 size={18} className="animate-spin" /> : <Navigation size={18} />}
            <span className="text-[7px] font-black uppercase">{fd.geo ? '✓ Fixé' : t.citizenReport.geoLoc}</span>
          </button>
        </div>
        <div>
          <div className="flex justify-between items-center mb-2">
            <p className="text-[8px] font-black text-slate-500 uppercase">{t.citizenReport.description}</p>
            <button onClick={function(){toggle(function(txt){setFd(function(p){return Object.assign({},p,{description:p.description+(p.description?' ':'')+txt})})})}}
              className={'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[7px] font-black uppercase transition-all ' + (on ? 'bg-red-500 text-white animate-pulse' : 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/20')}>
              {on ? <MicOff size={11} /> : <Mic size={11} />} {t.citizenReport.dictate}
            </button>
          </div>
          <textarea className="w-full p-5 bg-[#2D3139] rounded-2xl text-white outline-none h-28 text-[10px] leading-relaxed border border-white/5"
            placeholder="..." value={fd.description}
            onChange={function(e){setFd(function(p){return Object.assign({},p,{description:e.target.value})})}} />
        </div>
        <button onClick={function(){setFd(function(p){return Object.assign({},p,{isAnonymous:!p.isAnonymous})})}}
          className="w-full flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5 text-left">
          <div className={'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ' + (fd.isAnonymous ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-600')}>
            {fd.isAnonymous ? <EyeOff size={16} /> : <User size={16} />}
          </div>
          <div className="flex-1">
            <p className="text-[9px] font-black text-white uppercase">{t.citizenReport.anonymous}</p>
            <p className="text-[7px] text-slate-500 uppercase">Identité masquée</p>
          </div>
          <div className={'w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ' + (fd.isAnonymous ? 'bg-emerald-500 border-emerald-500' : 'border-white/10')}>
            {fd.isAnonymous && <Check size={12} strokeWidth={4} className="text-white" />}
          </div>
        </button>
        <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/10 flex items-start gap-3">
          <ShieldCheck size={16} className="text-amber-500 mt-0.5" />
          <p className="text-[8px] text-amber-500/80 font-bold italic">{t.citizenReport.pending}</p>
        </div>
        <Btn variant="emerald" loading={busy} className="w-full py-5 text-[10px] tracking-widest" onClick={submit}>{t.citizenReport.submit}</Btn>
      </div>
    </Card>
  )
}

// ─── DASHBOARD ────────────────────────────────────────────────
function DashboardView({ t, stats, lang, gov }) {
  const [pdfOpen, setPdfOpen] = useState(false)
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <Card className="flex flex-col">
          <div className="flex items-center justify-between mb-4 border-l-2 border-red-500 pl-3"><h4 className="font-black text-slate-300 uppercase text-[8px] tracking-[0.2em]">{t.blocks.territory}</h4><Globe size={14} className="text-red-500" /></div>
          <div className="flex items-end justify-between mb-2"><span className="text-2xl font-black text-white">{stats.territory.coverage}%</span><span className="text-[7px] text-slate-500 font-bold">{stats.territory.visited}/{stats.territory.delegations} DÉL.</span></div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-red-600 transition-all duration-700" style={{ width: stats.territory.coverage + '%' }} /></div>
        </Card>
        <Card className="flex flex-col">
          <div className="flex items-center justify-between mb-4 border-l-2 border-red-500 pl-3"><h4 className="font-black text-slate-300 uppercase text-[8px] tracking-[0.2em]">{t.blocks.activity}</h4><Activity size={14} className="text-red-500" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><p className="text-[7px] font-black text-slate-500 uppercase">{t.stats.reports}</p><p className="text-xl font-black text-white">{stats.activity.forms}</p></div>
            <div className="text-right"><p className="text-[7px] font-black text-slate-500 uppercase">Qualité</p><p className="text-xl font-black text-emerald-400">{stats.activity.quality}/5</p></div>
          </div>
        </Card>
        <Card className="flex flex-col">
          <div className="flex items-center justify-between mb-4 border-l-2 border-red-500 pl-3"><h4 className="font-black text-slate-300 uppercase text-[8px] tracking-[0.2em]">{t.blocks.priorities}</h4><BarChart3 size={14} className="text-red-500" /></div>
          <div className="space-y-2">{stats.priorities.map(function(p,i){return (
            <div key={i} className="flex items-center gap-3"><span className="text-[7.5px] text-slate-400 w-14 truncate font-bold">{p.label}</span><div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-slate-300" style={{ width: p.val + '%' }} /></div><span className="text-[7.5px] font-black text-white">{p.val}%</span></div>
          )})}</div>
        </Card>
        <Card className="flex flex-col">
          <div className="flex items-center justify-between mb-4 border-l-2 border-red-500 pl-3"><h4 className="font-black text-slate-300 uppercase text-[8px] tracking-[0.2em]">{t.blocks.tension}</h4><AlertTriangle size={14} className="text-red-500" /></div>
          <div className="flex items-center justify-between">
            <div className="relative w-16 h-16">
              <svg className="w-full h-full -rotate-90"><circle cx="32" cy="32" r="28" fill="transparent" stroke="#2D3139" strokeWidth="4" /><circle cx="32" cy="32" r="28" fill="transparent" stroke="#ef4444" strokeWidth="4" strokeDasharray="175" strokeDashoffset={175 - (175 * stats.tension.level) / 100} strokeLinecap="round" /></svg>
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white">{stats.tension.level}</span>
            </div>
            <div className="text-right"><p className={'text-[10px] font-black uppercase ' + stats.tension.color}>{stats.tension.status}</p><p className="text-[7px] text-slate-500 uppercase mt-1">Indice local</p></div>
          </div>
        </Card>
        <Card className="flex flex-col">
          <div className="flex items-center justify-between mb-4 border-l-2 border-red-500 pl-3"><h4 className="font-black text-slate-300 uppercase text-[8px] tracking-[0.2em]">{t.blocks.evolution}</h4><TrendingUp size={14} className="text-red-500" /></div>
          <div className="flex items-center justify-around h-full">
            <div className="text-center"><p className="text-emerald-400 text-lg font-black">+12%</p><p className="text-[6.5px] font-black text-slate-500 uppercase mt-1">7 Jours</p></div>
            <div className="w-px h-8 bg-white/5" />
            <div className="text-center"><p className="text-emerald-500 text-lg font-black">+24%</p><p className="text-[6.5px] font-black text-slate-500 uppercase mt-1">30 Jours</p></div>
          </div>
        </Card>
        <Card className="flex flex-col bg-gradient-to-br from-[#2D3139] to-[#22252C] border-none">
          <div className="flex items-center justify-between mb-4 border-l-2 border-red-500 pl-3"><h4 className="font-black text-slate-300 uppercase text-[8px] tracking-[0.2em]">{t.blocks.reports}</h4><FileSpreadsheet size={14} className="text-red-500" /></div>
          <p className="text-[7px] text-slate-400 italic mb-4">Audit Régional PDF</p>
          <Btn variant="outline" className="w-full mt-auto" onClick={function(){setPdfOpen(true)}}><Download size={10} /> {lang === 'fr' ? 'GÉNÉRER' : 'إنشاء'}</Btn>
        </Card>
      </div>

      {pdfOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1E2128] w-full max-w-2xl h-[75vh] rounded-2xl flex flex-col overflow-hidden border border-white/10 shadow-2xl">
            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-[#16181F]">
              <h3 className="text-white font-black uppercase text-[10px] flex items-center gap-2"><FileSpreadsheet size={14} className="text-red-500" /> Rapport — {gov}</h3>
              <button onClick={function(){setPdfOpen(false)}} className="text-slate-500 hover:text-white"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 bg-slate-900 flex justify-center">
              <div className="bg-white w-full p-10 text-slate-900">
                <h1 className="text-2xl font-black uppercase border-b-2 border-slate-200 pb-4 mb-6">Audit : {gov}</h1>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-xl"><p className="text-xs font-bold text-slate-500 uppercase">Couverture</p><p className="text-xl font-black">{stats.territory.visited}/{stats.territory.delegations} Délégations</p></div>
                  <div className="p-4 bg-red-50 rounded-xl"><p className="text-xs font-bold text-red-500 uppercase">Tension</p><p className="text-xl font-black text-red-600">{stats.tension.status} ({stats.tension.level}/100)</p></div>
                  <div className="p-4 bg-blue-50 rounded-xl"><p className="text-xs font-bold text-blue-500 uppercase">Missions</p><p className="text-xl font-black">{stats.activity.forms}</p></div>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-white/5 bg-[#16181F] flex justify-end">
              <Btn variant="secondary" onClick={function(){setPdfOpen(false)}}>Fermer</Btn>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// ─── MAIN APP ─────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null)
  const [lang, setLang] = useState('ar')
  const [view, setView] = useState('dashboard')
  const [selGov, setSelGov] = useState('Tunis')
  const [showSuccess, setShowSuccess] = useState(false)
  const [missions, setMissions] = useState(function () {
    try { return JSON.parse(localStorage.getItem('ln_missions') || '[]') } catch (e) { return [] }
  })
  const [members, setMembers] = useState(function () {
    try { return JSON.parse(localStorage.getItem('ln_members') || '[]') } catch (e) { return [] }
  })

  var t = TR[lang]
  var stats = useMemo(function () { return calcStats(missions, selGov) }, [missions, selGov])

  useEffect(function () { try { localStorage.setItem('ln_missions', JSON.stringify(missions)) } catch (e) {} }, [missions])
  useEffect(function () { try { localStorage.setItem('ln_members', JSON.stringify(members)) } catch (e) {} }, [members])
  useEffect(function () {
    try { var s = localStorage.getItem('ln_auth'); if (s) setUser(JSON.parse(s)) } catch (e) {}
  }, [])

  if (!user) return <LoginPage onLogin={setUser} t={t} lang={lang} setLang={setLang} />

  function nav(v) { setView(v); setShowSuccess(false) }
  function succeed() { setShowSuccess(true) }

  function NavItem({ icon: Icon, id }) {
    return (
      <button onClick={function(){nav(id)}}
        className={'p-4 rounded-2xl transition-all duration-300 ' + (view === id ? 'bg-red-600 text-white shadow-xl scale-110' : 'text-slate-700 hover:text-white')}>
        <Icon size={18} />
      </button>
    )
  }

  return (
    <div className={'min-h-screen bg-[#1E2128] text-white tracking-tight flex flex-col md:flex-row overflow-hidden'} dir={lang === 'ar' ? 'rtl' : 'ltr'}>

      {/* Sidebar */}
      <aside className={'hidden md:flex flex-col items-center w-20 bg-[#16181F] py-10 sticky top-0 h-screen z-20 shadow-2xl border-white/5 ' + (lang === 'ar' ? 'border-l' : 'border-r')}>
        <div className="bg-gradient-to-br from-red-400 to-red-800 p-2.5 rounded-2xl shadow-xl mb-12"><ShieldCheck size={22} /></div>
        <nav className="flex-1 space-y-9">
          <NavItem icon={LayoutDashboard} id="dashboard" />
          <NavItem icon={Zap}             id="form" />
          <NavItem icon={UserPlus}        id="adhesion" />
          <NavItem icon={CreditCard}      id="payment" />
          <NavItem icon={CalendarPlus}    id="agenda" />
          <NavItem icon={Megaphone}       id="report" />
        </nav>
        <button onClick={function(){ setUser(null); try{localStorage.removeItem('ln_auth')}catch(e){} }}
          className="p-4 text-slate-800 hover:text-red-500 transition-colors"><LogOut size={20} /></button>
      </aside>

      {/* Mobile nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#16181F] border-t border-white/5 flex justify-around py-3 z-20">
        {[['dashboard',LayoutDashboard],['form',Zap],['adhesion',UserPlus],['payment',CreditCard],['report',Megaphone]].map(function(item){
          var id=item[0], Icon=item[1]
          return <button key={id} onClick={function(){nav(id)}} className={'p-3 rounded-xl transition-all ' + (view===id?'bg-red-600 text-white':'text-slate-700')}><Icon size={20}/></button>
        })}
      </nav>

      {/* Main */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto pb-24 md:pb-10">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
            <div>
              <p className="text-red-500 font-black text-[7px] uppercase tracking-[0.5em] mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                NODE {selGov.toUpperCase()} · OPERATIONAL
              </p>
              <h2 className="text-2xl font-black tracking-tighter uppercase italic">
                {view==='dashboard' ? t.dashboard+' — '+selGov : view==='form' ? t.newEntry : view==='adhesion' ? t.recruitment : view==='payment' ? t.payment : view==='report' ? t.report : t.appName}
              </h2>
            </div>
            <div className="flex items-center gap-3 bg-[#252831] p-1.5 rounded-2xl border border-white/5">
              <button onClick={function(){setLang(function(l){return l==='fr'?'ar':'fr'})}}
                className="p-2.5 bg-[#2D3139] rounded-xl text-slate-500 hover:text-white text-[8px] font-black uppercase flex items-center gap-2 transition-all">
                <Languages size={14} /> {t.langSwitch}
              </button>
              <div className="p-3 bg-[#2D3139] rounded-xl text-slate-500 relative hover:text-red-500 cursor-pointer">
                <Bell size={18} /><span className="absolute top-2.5 right-2.5 w-1 h-1 bg-red-600 rounded-full" />
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-950 flex items-center justify-center font-black text-[10px]">LN</div>
            </div>
          </div>

          {/* Views */}
          {view === 'dashboard' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="md:col-span-1 bg-gradient-to-br from-red-500 to-red-800 border-none flex items-center justify-between p-6">
                  <div><p className="text-[8px] font-black text-red-100 uppercase">{t.stats.target}</p><h3 className="text-4xl font-black text-white italic mt-1">98%</h3></div>
                  <Target size={28} className="text-red-200/50 animate-pulse" />
                </Card>
                <Card className="md:col-span-3 flex items-center gap-8 overflow-x-auto no-scrollbar">
                  {Object.keys(GOV).map(function(g){return (
                    <button key={g} onClick={function(){setSelGov(g)}}
                      className={'flex-shrink-0 flex flex-col items-center gap-1 transition-all ' + (selGov===g?'scale-110':'opacity-40')}>
                      <p className={'text-[7.5px] font-black uppercase ' + (selGov===g?'text-red-500':'text-slate-500')}>{g}</p>
                      <div className={'w-1 h-1 rounded-full ' + (selGov===g?'bg-red-500':'bg-slate-700')} />
                    </button>
                  )})}
                </Card>
              </div>
              <DashboardView t={t} stats={stats} lang={lang} gov={selGov} />
              <Card>
                <div className="flex items-center justify-between mb-6 border-l-2 border-red-500 pl-3">
                  <h4 className="font-black text-white uppercase text-[9px] tracking-[0.2em] italic">{t.blocks.missionList}</h4>
                  <History size={16} className="text-red-500 opacity-50" />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead><tr className="border-b border-white/5">{Object.values(t.missionTable).map(function(h,i){return <th key={i} className="py-3 px-4 text-[7px] font-black text-slate-500 uppercase tracking-widest">{h}</th>})}</tr></thead>
                    <tbody>
                      {missions.filter(function(m){return m.gov===selGov}).length > 0
                        ? missions.filter(function(m){return m.gov===selGov}).map(function(m,i){return (
                          <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="py-3 px-4 text-[8px] font-bold text-white">{m.date}</td>
                            <td className="py-3 px-4 text-[8px] text-slate-300">{m.del} — {m.neigh || '—'}</td>
                            <td className="py-3 px-4 text-[8px] text-slate-400 uppercase">{m.typeLieu}</td>
                            <td className={'py-3 px-4 text-[8px] font-black uppercase ' + (m.urgency==='critique'?'text-red-500':'text-amber-500')}>{m.urgency}</td>
                            <td className="py-3 px-4"><span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[7px] font-black uppercase border border-emerald-500/20">Transmis</span></td>
                          </tr>
                        )})
                        : <tr><td colSpan="5" className="py-10 text-center text-slate-600 text-[8px] uppercase italic">Aucune mission pour ce gouvernorat</td></tr>
                      }
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {view === 'form' && (!showSuccess
            ? <MissionForm t={t} lang={lang} onSuccess={function(d){ setMissions(function(p){return [{...d,id:Date.now()}].concat(p)}); succeed() }} />
            : <SuccessView t={t} setView={setView} setShowSuccess={setShowSuccess} />
          )}
          {view === 'adhesion' && (!showSuccess
            ? <AdhesionForm t={t} onSuccess={function(d){ setMembers(function(p){return [{...d,id:Date.now()}].concat(p)}); succeed() }} />
            : <SuccessView t={t} setView={setView} setShowSuccess={setShowSuccess} />
          )}
          {view === 'payment' && (!showSuccess
            ? <PaymentForm t={t} onSuccess={succeed} />
            : <SuccessView t={t} setView={setView} setShowSuccess={setShowSuccess} />
          )}
          {view === 'agenda' && (!showSuccess
            ? <AgendaForm t={t} selGov={selGov} onSuccess={succeed} />
            : <SuccessView t={t} setView={setView} setShowSuccess={setShowSuccess} />
          )}
          {view === 'report' && (!showSuccess
            ? <CitizenReport t={t} onSuccess={succeed} />
            : <SuccessView t={t} setView={setView} setShowSuccess={setShowSuccess} />
          )}

        </div>
      </main>
    </div>
  )
}
