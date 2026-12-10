(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{id:`studio`,name:`棚燈`,background:461069,hemi:{sky:14674687,ground:1712169,intensity:.55},key:{color:16777215,intensity:1.9},rim:{color:16747038,intensity:3},floor:1317410,pool:[255,138,30],band:[170,190,225],lamp:[255,177,90],exposure:1.05},{id:`warm`,name:`暖色展示間`,background:854535,hemi:{sky:16771528,ground:2365968,intensity:.55},key:{color:16767392,intensity:1.8},rim:{color:16760944,intensity:2.4},floor:1840656,pool:[255,190,110],band:[235,205,160],lamp:[255,200,130],exposure:1.05},{id:`neon`,name:`夜晚霓虹`,background:394253,hemi:{sky:9414911,ground:1313310,intensity:.4},key:{color:11126015,intensity:1.3},rim:{color:16723880,intensity:3.3},floor:1051674,pool:[40,220,255],band:[150,110,255],lamp:[255,70,190],exposure:1.05}],t=`jdmg.mood`;function n(t){return e.find(e=>e.id===t)??e[0]}function r(t){return e[(e.findIndex(e=>e.id===t)+1)%e.length].id}function i(e){try{return n(e.getItem(t)).id}catch{return`studio`}}function a(e,n){try{e.setItem(t,n)}catch{}}var o={"pub-01":{length:4.314,width:1.678,height:1.31,wheelbase:2.459,tireRadius:.286,missing:[`arch-front`,`arch-rear`]},"pub-02":{length:4.167,width:1.546,height:1.216,wheelbase:2.39,tireRadius:.276,missing:[`arch-front`,`arch-rear`]},"pub-05":{length:4.358,width:1.615,height:1.464,wheelbase:2.698,tireRadius:.298,missing:[]},"pub-06":{length:4.228,width:1.858,height:1.13,wheelbase:2.44,tireRadius:.282,missing:[`hood`,`arch-front`,`arch-rear`]},"pub-07":{length:4.514,width:1.987,height:1.315,wheelbase:2.749,tireRadius:.326,missing:[`arch-rear`]},"pub-08":{length:3.853,width:1.633,height:1.437,wheelbase:2.423,tireRadius:.277,missing:[`hood`,`arch-front`,`arch-rear`]},"pub-09":{length:3.975,width:1.694,height:1.255,wheelbase:2.386,tireRadius:.284,missing:[`arch-rear`]},"pub-10":{length:4.89,width:2.045,height:1.307,wheelbase:2.741,tireRadius:.322,missing:[`arch-front`,`arch-rear`]},"pub-13":{length:3.742,width:1.677,height:1.066,wheelbase:2.337,tireRadius:.301,missing:[`arch-rear`]},"pub-14":{length:4.365,width:1.709,height:1.343,wheelbase:2.518,tireRadius:.303,missing:[]},"pub-15":{length:4.555,width:1.94,height:1.166,wheelbase:2.609,tireRadius:.306,missing:[`hood`,`arch-front`]},"pub-16":{length:4.909,width:1.717,height:1.318,wheelbase:2.668,tireRadius:.303,missing:[`hood`,`arch-front`,`arch-rear`]},"pub-17":{length:4.438,width:1.836,height:1.138,wheelbase:2.563,tireRadius:.303,missing:[`hood`,`arch-rear`]},"pub-19":{length:3.905,width:1.725,height:1.373,wheelbase:2.522,tireRadius:.299,missing:[`arch-front`,`arch-rear`]},"pub-20":{length:3.843,width:1.651,height:1.422,wheelbase:2.405,tireRadius:.298,missing:[`hood`,`arch-rear`]},"pub-21":{length:4.167,width:1.832,height:1.219,wheelbase:2.431,tireRadius:.314,missing:[`hood`,`arch-rear`]},"pub-22":{length:4.408,width:1.691,height:1.363,wheelbase:2.589,tireRadius:.306,missing:[`hood`]},"pub-23":{length:4.905,width:1.872,height:1.275,wheelbase:2.587,tireRadius:.316,missing:[`hood`]},"pub-24":{length:4.326,width:1.772,height:1.378,wheelbase:2.558,tireRadius:.322,missing:[`arch-rear`]},"pub-25":{length:4.183,width:1.715,height:1.233,wheelbase:2.493,tireRadius:.284,missing:[`arch-front`,`arch-rear`]},"pub-27":{length:4.463,width:1.77,height:1.098,wheelbase:2.718,tireRadius:.34,missing:[`hood`,`arch-front`,`arch-rear`]},"pub-28":{length:4.543,width:1.82,height:1.349,wheelbase:2.732,tireRadius:.334,missing:[`arch-front`]},"pub-31":{length:5.023,width:1.878,height:1.41,wheelbase:2.807,tireRadius:.334,missing:[`arch-front`,`arch-rear`]},"pub-37":{length:4.703,width:1.695,height:1.375,wheelbase:2.727,tireRadius:.286,missing:[`arch-front`,`arch-rear`]},"pub-38":{length:5.235,width:1.951,height:1.387,wheelbase:2.934,tireRadius:.316,missing:[`arch-front`,`arch-rear`]},"pub-39":{length:5.126,width:1.844,height:1.38,wheelbase:2.925,tireRadius:.319,missing:[`arch-front`,`arch-rear`]},"pub-40":{length:4.698,width:1.797,height:1.324,wheelbase:2.573,tireRadius:.334,missing:[]},"pub-41":{length:5.001,width:1.773,height:1.347,wheelbase:2.652,tireRadius:.303,missing:[`arch-front`,`arch-rear`]},"pub-42":{length:5.001,width:1.773,height:1.392,wheelbase:2.652,tireRadius:.303,missing:[`arch-front`,`arch-rear`]},"pub-43":{length:5.028,width:1.766,height:1.347,wheelbase:2.652,tireRadius:.303,missing:[`arch-front`,`arch-rear`]},"pub-44":{length:5.166,width:1.867,height:1.426,wheelbase:2.855,tireRadius:.322,missing:[`arch-front`,`arch-rear`]},"pub-45":{length:3.125,width:1.42,height:1.294,wheelbase:2.02,tireRadius:.236,missing:[`hood`,`arch-front`,`arch-rear`]},"pub-46":{length:4.101,width:1.835,height:1.223,wheelbase:2.34,tireRadius:.316,missing:[`hood`,`arch-front`,`arch-rear`]},"pub-47":{length:4.953,width:1.802,height:1.37,wheelbase:2.788,tireRadius:.312,missing:[`arch-front`,`arch-rear`]},"pub-48":{length:4.94,width:1.836,height:1.393,wheelbase:2.65,tireRadius:.309,missing:[`hood`,`arch-rear`]},"pub-49":{length:4.22,width:1.697,height:1.291,wheelbase:2.529,tireRadius:.277,missing:[`arch-rear`]},"pub-50":{length:4.722,width:1.803,height:1.261,wheelbase:2.811,tireRadius:.306,missing:[`arch-front`,`arch-rear`]},"pub-52":{length:4.946,width:1.942,height:1.703,wheelbase:2.822,tireRadius:.319,missing:[`hood`,`arch-front`,`arch-rear`]},"pub-54":{length:4.167,width:1.546,height:1.266,wheelbase:2.388,tireRadius:.278,missing:[`arch-front`,`arch-rear`]},"pub-55":{length:4.413,width:1.702,height:1.343,wheelbase:2.589,tireRadius:.303,missing:[`hood`]},"pub-56":{length:4.434,width:1.668,height:1.297,wheelbase:2.643,tireRadius:.303,missing:[]},"pub-57":{length:3.75,width:1.448,height:1.276,wheelbase:2.145,tireRadius:.256,missing:[`arch-front`,`arch-rear`]},"pub-58":{length:4.292,width:1.731,height:1.5,wheelbase:2.674,tireRadius:.326,missing:[`hood`,`arch-front`,`arch-rear`]}},s={"pub-02":{hiddenParts:[`ex-center`,`ex-quad`,`fb-lip`,`fb-race`,`fb-sport`,`fb-wide`,`rb-wide`,`sp-none`],towAt:[1.983,-2.159],noseStrip:!1},"pub-06":{hiddenParts:[`ex-center`,`ex-quad`,`fb-wide`,`hood-carbon`,`hood-vent`,`rb-diffuser`,`rb-wide`,`rl-slats`,`sp-none`],towAt:[2.061,-1.785]},"pub-08":{hiddenParts:[`ex-center`,`ex-quad`,`fb-lip`,`fb-race`,`fb-sport`,`fb-wide`,`hood-carbon`,`hood-vent`,`rb-diffuser`,`rb-race`,`rb-sport`,`rb-wide`,`rl-slats`,`sp-none`],towAt:[1.897,-1.795],noseStrip:!1},"pub-10":{hiddenParts:[`ex-center`,`ex-quad`,`fb-lip`,`fb-race`,`fb-sport`,`fb-wide`,`rb-diffuser`,`rb-wide`,`sp-none`],towAt:[2.169,-2.206],noseStrip:!1},"pub-15":{hiddenParts:[`ex-center`,`ex-dual`,`fb-wide`,`hood-carbon`,`rb-diffuser`,`rb-fins`,`rb-race`,`rb-sport`,`rb-wide`,`rf-box`,`rf-fin`,`rf-rack`,`rl-slats`,`sp-none`],towAt:[2.3,-2.091]},"pub-16":{hiddenParts:[`ex-center`,`ex-quad`,`fb-lip`,`fb-race`,`fb-sport`,`fb-wide`,`hood-carbon`,`rb-diffuser`,`rb-race`,`rb-sport`,`rb-wide`,`rl-slats`,`sp-none`],towAt:[2.388,-2.433],noseStrip:!1},"pub-17":{hiddenParts:[`ex-center`,`ex-quad`,`fb-wide`,`hood-carbon`,`rb-diffuser`,`rb-wide`,`rf-box`,`rf-fin`,`rf-rack`,`rl-slats`,`sp-none`],towAt:[2.139,-2.16]},"pub-19":{hiddenParts:[`ex-center`,`ex-quad`,`fb-wide`,`hood-vent`,`mf-black`,`mf-red`,`mf-white`,`rb-diffuser`,`rb-race`,`rb-sport`,`rb-wide`,`rf-box`,`rf-fin`,`rf-rack`,`sp-none`],towAt:[1.89,-1.83]},"pub-20":{hiddenParts:[`ex-center`,`ex-quad`,`fb-wide`,`hood-carbon`,`rb-diffuser`,`rb-wide`,`rl-slats`,`sp-none`],towAt:[1.959,-1.782]},"pub-21":{hiddenParts:[`ex-dual`,`ex-quad`,`fb-wide`,`hood-carbon`,`mf-black`,`mf-red`,`mf-white`,`rb-wide`,`rf-box`,`rf-fin`,`rf-rack`,`rl-slats`,`sp-none`,`ss-slim`],towAt:[2.051,-1.972]},"pub-22":{hiddenParts:[`ex-center`,`ex-quad`,`hood-carbon`,`sp-none`],towAt:[2.024,-2.253]},"pub-23":{hiddenParts:[`ex-center`,`ex-quad`,`hood-bulge`,`hood-carbon`,`hood-scoop`,`hood-vent`,`rb-diffuser`,`rl-slats`,`sp-none`],towAt:[2.308,-2.336]},"pub-31":{hiddenParts:[`ex-center`,`ex-dual`,`fb-wide`,`rb-wide`,`sp-none`],towAt:[2.439,-2.297]},"pub-37":{hiddenParts:[`ex-center`,`ex-quad`,`fb-lip`,`fb-race`,`fb-sport`,`fb-wide`,`rb-wide`,`rl-slats`,`sp-none`],towAt:[2.066,-1.391],noseStrip:!1},"pub-39":{hiddenParts:[`ex-center`,`ex-quad`,`fb-lip`,`fb-race`,`fb-sport`,`fb-wide`,`rb-race`,`rb-sport`,`rb-wide`,`rl-slats`,`sp-none`],towAt:[2.262,-2.712],noseStrip:!1},"pub-41":{hiddenParts:[`ex-center`,`ex-quad`,`fb-lip`,`fb-race`,`fb-sport`,`fb-wide`,`rb-diffuser`,`rb-wide`,`sp-none`],towAt:[2.267,-2.534],noseStrip:!1},"pub-42":{hiddenParts:[`ex-center`,`ex-quad`,`fb-lip`,`fb-race`,`fb-sport`,`fb-wide`,`rb-diffuser`,`rb-wide`,`rf-box`,`rf-fin`,`rf-rack`,`sp-none`],towAt:[2.267,-2.534],noseStrip:!1},"pub-43":{hiddenParts:[`ex-center`,`ex-quad`,`fb-lip`,`fb-race`,`fb-sport`,`fb-wide`,`rb-diffuser`,`rb-wide`,`rf-box`,`rf-fin`,`rf-rack`,`sp-none`],towAt:[2.365,-2.586],noseStrip:!1},"pub-44":{hiddenParts:[`ex-center`,`ex-quad`,`fb-race`,`fb-sport`,`fb-wide`,`rb-diffuser`,`rb-wide`,`sp-none`],towAt:[2.317,-2.281]},"pub-46":{hiddenParts:[`ex-dual`,`ex-quad`,`fb-wide`,`hood-bulge`,`hood-carbon`,`hood-scoop`,`hood-vent`,`rb-wide`,`rf-box`,`rf-fin`,`rf-rack`,`rl-slats`,`sp-none`],towAt:[2.102,-1.78]},"pub-49":{hiddenParts:[`ex-center`,`ex-quad`,`fb-wide`,`rb-diffuser`,`rb-race`,`rb-sport`,`rb-wide`,`sp-none`],towAt:[2.053,-1.997]},"pub-50":{hiddenParts:[`ex-center`,`ex-quad`,`fb-race`,`fb-sport`,`fb-wide`,`hood-bulge`,`hood-scoop`,`rb-diffuser`,`rb-wide`,`sp-none`],towAt:[2.117,-2.288]},"pub-54":{hiddenParts:[`ex-center`,`ex-quad`,`fb-lip`,`fb-race`,`fb-sport`,`fb-wide`,`rb-wide`,`sp-none`],towAt:[1.894,-2.105],noseStrip:!1},"pub-55":{hiddenParts:[`ex-center`,`ex-quad`,`fb-wide`,`hood-carbon`,`rb-wide`,`sp-none`],towAt:[2.056,-2.264]},"pub-57":{hiddenParts:[`ex-center`,`ex-quad`,`fb-lip`,`fb-race`,`fb-sport`,`fb-wide`,`rb-wide`,`rl-slats`,`sp-none`],towAt:[1.677,-1.9],noseStrip:!1},"pub-58":{hiddenParts:[`ex-center`,`ex-quad`,`fb-wide`,`hood-carbon`,`rb-wide`,`rl-slats`,`sp-none`],towAt:[2.028,-2.036]}},c={"pub-01":`前後車牌貼在車身表面上（差不到 3 公分）：AssertionError: expected false to be true // Object.is equality
    at D:/AITools/.claude/worktrees/`,"pub-05":`拉力輔助燈（規格第 31.D 節）：每顆燈都在引擎蓋上方、腳底四個角都踩進引擎蓋 1.1～3.5 公分（設計是最淺的角 ：AssertionError: expected [ '第 2 支腳最深踩進 35.1 毫米', …(1) ] to deeply equal []
    at D:/AITools/.claude`,"pub-07":`遊戲的輪胎不會凸出葉子板，也不會頂到輪拱：輪軸 x=1.37 葉子板半寬 0.913: expected 0.9735 to be less than or equal to 0.9229311442375183`,"pub-09":`沿下緣走的板子：頂面兩條線（往裡 1 公分的接縫、往裡 4 公分）每 5 毫米量一點，露出的縫不超過 8 毫米、埋進車底：AssertionError: expected [ …(12) ] to deeply equal []
    at D:/AITools/.claude/worktrees/jdm-garage`,"pub-13":`拉力輔助燈（規格第 31.D 節）：每顆燈都在引擎蓋上方、腳底四個角都踩進引擎蓋 1.1～3.5 公分（設計是最淺的角 ：AssertionError: expected [ '第 1 顆燈的腳有角不在引擎蓋板上', …(1) ] to deeply equal []
    at D:/AITools/.claude/`,"pub-14":`拉力輔助燈（規格第 31.D 節）：每顆燈都在引擎蓋上方、腳底四個角都踩進引擎蓋 1.1～3.5 公分（設計是最淺的角 ：AssertionError: expected [ '第 1 支腳最深踩進 36.2 毫米', …(1) ] to deeply equal []
    at D:/AITools/.claude`,"pub-24":`後擋百葉窗兩頭不通：藏起來時「不提供的理由」測試找不到毛病（要求放回），放回來又只蓋到後擋玻璃 69%（門檻 74%）`,"pub-25":`沿下緣走的板子：頂面兩條線（往裡 1 公分的接縫、往裡 4 公分）每 5 毫米量一點，露出的縫不超過 8 毫米、埋進車底：AssertionError: expected [ …(30) ] to deeply equal []
    at D:/AITools/.claude/worktrees/jdm-garage`,"pub-27":`引擎蓋扣（規格第 31.D 節）：扣座底那一圈十個角都埋進車殼 5 毫米以上（設計是 6，沒有一邊翹起來）、扣頂那一圈都：AssertionError: expected [ '右扣座底最深埋進 25.9 毫米', …(3) ] to deeply equal []
    at D:/AITools/.claude/w`,"pub-28":`沿下緣走的板子：頂面兩條線（往裡 1 公分的接縫、往裡 4 公分）每 5 毫米量一點，露出的縫不超過 8 毫米、埋進車底：AssertionError: expected [ …(19) ] to deeply equal []
    at D:/AITools/.claude/worktrees/jdm-garage`,"pub-38":`沿下緣走的板子：頂面兩條線（往裡 1 公分的接縫、往裡 4 公分）每 5 毫米量一點，露出的縫不超過 8 毫米、埋進車底：AssertionError: expected [ …(26) ] to deeply equal []
    at D:/AITools/.claude/worktrees/jdm-garage`,"pub-40":`排氣從後輪前方的車側出來（側排），加裝尾管只做車尾的，套不上`,"pub-45":`車長 3.125 公尺，短於規格第 41.C 節的 3.3 公尺下限`,"pub-47":`拉力輔助燈（規格第 31.D 節）：每顆燈都在引擎蓋上方、腳底四個角都踩進引擎蓋 1.1～3.5 公分（設計是最淺的角 ：AssertionError: expected [ '第 1 支腳的腳底離車殼另一面只剩 8.0 毫米', …(1) ] to deeply equal []
    at D:/AITools/.`,"pub-48":`尾管口緊貼保桿下緣：往後找尾端會移 9 公分，但那裡四周是一大片面（像保桿），無法確定是管口，保守砍掉`,"pub-52":`遊戲的輪胎不會凸出葉子板，也不會頂到輪拱：AssertionError: 輪軸 x=1.41 葉子板半寬 0.920: expected 0.951 to be less than or equal to 0.9302673435211182`,"pub-56":`拉力輔助燈（規格第 31.D 節）：每顆燈都在引擎蓋上方、腳底四個角都踩進引擎蓋 1.1～3.5 公分（設計是最淺的角 ：AssertionError: expected [ '第 1 支腳最深踩進 36.5 毫米', …(1) ] to deeply equal []
    at D:/AITools/.claude`},l={micro:{powerKw:45,mass:760,drivetrain:`fwd`,frontWeight:.6,limiterKmh:140},compact:{powerKw:85,mass:1050,drivetrain:`fwd`,frontWeight:.62,limiterKmh:185},hot:{powerKw:165,mass:1250,drivetrain:`fwd`,frontWeight:.61,limiterKmh:230},classic:{powerKw:100,mass:1100,drivetrain:`rwd`,frontWeight:.54,limiterKmh:190},sport:{powerKw:195,mass:1300,drivetrain:`rwd`,frontWeight:.53,limiterKmh:245},gt:{powerKw:290,mass:1550,drivetrain:`rwd`,frontWeight:.52,limiterKmh:280},super:{powerKw:420,mass:1450,drivetrain:`rwd`,frontWeight:.43,limiterKmh:320},muscle:{powerKw:260,mass:1600,drivetrain:`rwd`,frontWeight:.56,limiterKmh:225},sedan:{powerKw:130,mass:1400,drivetrain:`fwd`,frontWeight:.6,limiterKmh:210},luxury:{powerKw:250,mass:1800,drivetrain:`rwd`,frontWeight:.53,limiterKmh:250},truck:{powerKw:170,mass:1750,drivetrain:`rwd`,frontWeight:.56,limiterKmh:180},hotrod:{powerKw:230,mass:1100,drivetrain:`rwd`,frontWeight:.55,limiterKmh:200}},u=[[`01`,`Kiri '86`,`coupe`,`classic`,`#a31023`,`Kiri '86 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/kiri-86-low-poly-model-5c17c582ef9549798f694b660feea42a`],[`02`,`Tiara GT '83 Tuned`,`coupe`,`sport`,`#f0f0f0`,`Tiara GT '83 Tuned - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/tiara-gt-83-tuned-low-poly-model-59a0eaaa2af144b2956957e7032d0221`],[`05`,`Kiri '10`,`hatch`,`compact`,`#b0bfa2`,`Kiri '10 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/kiri-10-low-poly-model-7fd6e15785fa4aa9bfd6e31eb7c97ba6`],[`06`,`Hazer Turbo '81`,`coupe`,`sport`,`#707476`,`Hazer Turbo '81 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/hazer-turbo-81-low-poly-model-ef6411864cd24046aad6ae75dbdb7ea7`],[`07`,`Saba V12 '95`,`coupe`,`gt`,`#d09c27`,`Saba V12 '95 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/saba-v12-95-low-poly-model-3ab977050c334c13b6abb5de078b4957`],[`08`,`Milano '95`,`hatch`,`hot`,`#002225`,`Milano '95 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/milano-95-low-poly-model-122a22d210234596ad23623588d0d166`],[`09`,`Libeccio V6 '91`,`coupe`,`sport`,`#501729`,`Libeccio V6 '91 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/libeccio-v6-91-low-poly-model-2e14302c06b546b0821af441da718b68`],[`10`,`Phoenix 455 '71`,`coupe`,`muscle`,`#0e0e0e`,`Phoenix 455 '71 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/phoenix-455-71-low-poly-model-955edc733c6d44fabc0ad7c246a15896`],[`13`,`Roadster '00`,`roadster`,`sport`,`#0d2a76`,`Roadster '00 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/roadster-00-low-poly-model-82fd2008ce304df688ec4dfcd42d41ce`],[`14`,`Thunderbolt '96`,`coupe`,`sport`,`#ffc11e`,`Thunderbolt '96 - Low Poly Model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/thunderbolt-96-low-poly-model-25a4ff2002834ec1b4441c57ecd7ca9f`],[`15`,`Cheetah '84`,`coupe`,`super`,`#f90000`,`Cheetah '84 - Low poly Model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/cheetah-84-low-poly-model-c967ab4abbc54ae4b7933fd81a86c99c`],[`16`,`Riverside '88`,`sedan`,`sedan`,`#002225`,`Riverside '88 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/riverside-88-low-poly-model-8509a7f82665442592627940b7a1cfab`],[`17`,`NFR '90`,`coupe`,`super`,`#b61418`,`NFR '90 - Low Poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/nfr-90-low-poly-model-776078e51fbe4ec9addbe45ba13e1aad`],[`18`,`Kiri '94`,`sedan`,`sedan`,`#0b3a4f`,`Kiri '94 - Low Poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/kiri-94-low-poly-model-b92072c8cd9d4ee6b3c0be45de48223c`],[`19`,`Asti Stradale '89`,`hatch`,`hot`,`#702022`,`Asti Stradale '89 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/asti-stradale-89-low-poly-model-97b15b067111443ebe05840137b49c65`],[`20`,`Ace '11`,`hatch`,`compact`,`#d09c27`,`Ace '11 - Low Poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/ace-11-low-poly-model-055ff8a21b8d4d279debca089e2fafcd`],[`21`,`Stinger '96`,`coupe`,`sport`,`#d09c27`,`Stinger '96 - Low Poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/stinger-96-low-poly-model-a9832fee5393460baf1675fade6f2f25`],[`22`,`Tozzo '98`,`coupe`,`sport`,`#9a9a9a`,`Tozzo '98 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/tozzo-98-low-poly-model-d43bb748da364af2b3f0a9348365f0fb`],[`23`,`Phoenix '93`,`coupe`,`muscle`,`#b61418`,`Phoenix '93 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/phoenix-93-low-poly-model-7830ba793e894d90bd613cac24e20516`],[`24`,`Sigil '07`,`hatch`,`compact`,`#256ca2`,`Sigil '07 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/sigil-07-low-poly-model-22abe5284d4c4b55920b8462eb24a8c1`],[`25`,`Sanremo '70`,`coupe`,`classic`,`#f90000`,`Sanremo '70 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/sanremo-70-low-poly-model-b2261c471645417a8b7e5882d541c248`],[`26`,`Eugene MK6 '65`,`hatch`,`classic`,`#c1933e`,`Eugene MK6 '65 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/eugene-mk6-65-low-poly-model-22732575b0644cc9b65cf21857288189`],[`27`,`APX '70`,`coupe`,`super`,`#b05100`,`APX '70 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/apx-70-low-poly-model-28ef95f2c0ef41a697b90c071fd4b25c`],[`28`,`Duntov '57`,`roadster`,`classic`,`#a31926`,`Duntov '57 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/duntov-57-low-poly-model-a6840c4f4b4b45ca805d0f76e809f042`],[`31`,`Carter '98`,`sedan`,`luxury`,`#050505`,`Carter '98 - Low Poly Model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/carter-98-low-poly-model-3af773617c7f481da2ba5d307412ce35`],[`35`,`Coupe '33 Hot Rod #3`,`coupe`,`hotrod`,`#ffc11e`,`Coupe '33 Hot Rod #3 - Low Poly Model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/coupe-33-hot-rod-3-low-poly-model-cb5b519024c7472895ef10a8663fb533`],[`37`,`Doutrive '78`,`coupe`,`muscle`,`#d62e29`,`Doutrive '78 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/doutrive-78-low-poly-model-30700a84311c4bea9ef722f0773ce92a`],[`38`,`Duke '69`,`coupe`,`muscle`,`#2b2b27`,`Duke '69 - Low Poly Model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/duke-69-low-poly-model-46fed79f600c4fc69e060991f9e3e4f9`],[`39`,`El Alamo '78`,`sedan`,`truck`,`#2e2e30`,`El Alamo '78 - Low Poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/el-alamo-78-low-poly-model-41b3a5c0bc534817b3311c3736c403e6`],[`40`,`Exterminator '00`,`coupe`,`gt`,`#e30809`,`Exterminator '00 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/exterminator-00-low-poly-model-857f048c4bbb40b4be4fb0b765a52116`],[`41`,`Fairheaven LT '80`,`sedan`,`sedan`,`#641d26`,`Fairheaven LT '80 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/fairheaven-lt-80-low-poly-model-e2678da920cc4be68dbc193727919ffb`],[`42`,`Fairheaven SW '80`,`sedan`,`sedan`,`#832e29`,`Fairheaven SW '80 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/fairheaven-sw-80-low-poly-model-ff4cf29564094dc7bd18a8c18e988dc4`],[`43`,`Fairheaven SW '84`,`sedan`,`sedan`,`#324e55`,`Fairheaven SW '84 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/fairheaven-sw-84-low-poly-model-aa0becb6e854422596cac6b21bf79787`],[`44`,`Illinois '90`,`sedan`,`luxury`,`#121212`,`Illinois '90 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/illinois-90-low-poly-model-d604871eee5b4181bb298163b0b675b7`],[`45`,`Lasley '67`,`hatch`,`micro`,`#2b2b27`,`Lasley '67 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/lasley-67-low-poly-model-1269720ec7b84c899eac77c1d325141e`],[`46`,`Maureen '67`,`coupe`,`classic`,`#3f5550`,`Maureen '67 - Low Poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/maureen-67-low-poly-model-e9abc7cb4713498ab04edd9678c44998`],[`47`,`Murphy '92`,`sedan`,`luxury`,`#1e1e1e`,`Murphy '92 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/murphy-92-low-poly-model-bae7fbb58bc04de1ab2d62cd056a4652`],[`48`,`Negotiator '80`,`sedan`,`sedan`,`#003726`,`Negotiator '80 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/negotiator-80-low-poly-model-892b2684fb37442299bfad9222cf331c`],[`49`,`Olympic '95`,`sedan`,`sedan`,`#267226`,`Olympic '95 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/olympic-95-low-poly-model-4809a093a0f341409757298a9e7e0003`],[`50`,`Palomino Special '67`,`coupe`,`muscle`,`#97130f`,`Palomino Special '67 - Low Poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/palomino-special-67-low-poly-model-8419d645064e4b1699d970375e1c3cc7`],[`51`,`Placeholder MV6 '83`,`hatch`,`micro`,`#00428b`,`Placeholder MV6 '83 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/placeholder-mv6-83-low-poly-model-d78bdfc34e024ac7926853f9ae863190`],[`52`,`Rancher '50 Custom`,`sedan`,`truck`,`#a31926`,`Rancher '50 Custom - Low Poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/rancher-50-custom-low-poly-model-7f75854aba96417f8279bd9f1b24e6b2`],[`54`,`Tiara GT '83`,`coupe`,`sport`,`#a92f26`,`Tiara GT '83 - Low Poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/tiara-gt-83-low-poly-model-8918b07a427443cd8d1b334d9ad213a5`],[`55`,`Tozzo '98 Tuned`,`coupe`,`gt`,`#a9b19b`,`Tozzo '98 Tuned - Low Poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/tozzo-98-tuned-low-poly-model-766fd3dd48a949a4817a918bed05604d`],[`56`,`Trinity '03`,`coupe`,`sport`,`#7b8486`,`Trinity '03 - Low Poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/trinity-03-low-poly-model-32ac065960334899afc8ff6fbb2d79ee`],[`57`,`Ukrainer '79`,`hatch`,`compact`,`#dd8928`,`Ukrainer '79 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/ukrainer-79-low-poly-model-7129af29b710479ca62cd5376fbc4aa4`],[`58`,`Urban '10`,`hatch`,`compact`,`#d36800`,`Urban '10 - Low poly model`,`DanielZhabotinsky`,`https://sketchfab.com/3d-models/urban-10-low-poly-model-2866efdfa943484391ef8313768e074d`]].filter(([e])=>o[`pub-${e}`]&&!c[`pub-${e}`]),d=u.map(([e,t,,,,n,r,i])=>({carId:`pub-${e}`,displayName:t,title:n,author:r,url:i})),f=u.map(([e,t,n,r,i])=>{let a=`pub-${e}`,c=o[a];return{id:a,chassis:n,displayName:t,length:c.length,width:c.width,height:c.height,wheelbase:c.wheelbase,stockPaint:i,...l[r],bodyMesh:`/jdm-garage-web/models/pub/${a}.glb`,tireRadius:c.tireRadius,...s[a]}}),p=f,m=[];function h(e){return p.find(t=>t.id===e)??m.find(t=>t.id===e)??f.find(t=>t.id===e)}var g=[`frontBumper`,`rearBumper`,`sideSkirt`,`spoiler`,`hood`,`wheelStyle`,`plate`,`exhaust`,`livery`,`headlight`,`tireLetter`,`towHook`,`banner`,`roof`,`mudFlap`,`hoodPin`,`lightPod`,`louver`],_=[`frontBumper`,`rearBumper`,`sideSkirt`,`spoiler`,`hood`,`roof`,`mudFlap`,`louver`,`towHook`],v={frontBumper:`前保桿`,rearBumper:`後保桿`,sideSkirt:`側裙`,spoiler:`尾翼`,hood:`引擎蓋`,wheelStyle:`輪圈`,plate:`車牌`,exhaust:`排氣`,livery:`拉花`,headlight:`頭燈`,tireLetter:`輪胎字`,towHook:`拖車鉤`,banner:`前擋橫幅`,roof:`車頂`,mudFlap:`擋泥板`,hoodPin:`引擎蓋扣`,lightPod:`輔助燈`,louver:`後擋百葉窗`};function y(e,t){return t.map(([t,n])=>({id:t,slot:e,name:n}))}var b=[...y(`frontBumper`,[[`fb-stock`,`原廠前保`],[`fb-lip`,`下巴`],[`fb-sport`,`運動款`],[`fb-wide`,`寬體`],[`fb-race`,`賽道款`],[`fb-splitter`,`大前鏟`]]),...y(`rearBumper`,[[`rb-stock`,`原廠後保`],[`rb-diffuser`,`分流器`],[`rb-sport`,`運動款`],[`rb-wide`,`寬體`],[`rb-race`,`賽道款`],[`rb-fins`,`大鰭片分流器`]]),...y(`sideSkirt`,[[`ss-stock`,`原廠側裙`],[`ss-slim`,`薄型`],[`ss-sport`,`運動款`],[`ss-wide`,`寬體`]]),...y(`spoiler`,[[`sp-none`,`無尾翼`],[`sp-stock`,`原廠尾翼`],[`sp-duck`,`鴨尾`],[`sp-wing`,`高腳尾翼`],[`sp-gt`,`GT 大尾翼`],[`sp-lip`,`小擾流`],[`sp-twin`,`雙層尾翼`]]),...y(`hood`,[[`hood-stock`,`原廠引擎蓋`],[`hood-vent`,`散熱孔`],[`hood-scoop`,`進氣口`],[`hood-carbon`,`碳纖維`],[`hood-bulge`,`中央鼓包`]]),...y(`wheelStyle`,[[`wh-stock`,`原廠輪圈`],[`wh-5spoke`,`五爪`],[`wh-6spoke`,`六爪`],[`wh-mesh`,`網狀`],[`wh-dish`,`深唇`],[`wh-multi`,`多輻`],[`wh-fine`,`細輻`],[`wh-y`,`Y 字雙五爪`],[`wh-3spoke`,`三爪`],[`wh-turbine`,`渦輪葉片`],[`wh-7spoke`,`七爪`],[`wh-star`,`星形`],[`wh-steel`,`鐵圈`],[`wh-dishmesh`,`深唇網狀`]]),...y(`plate`,[[`plate-mosaic`,`馬賽克車牌`],[`plate-jp`,`日本式車牌`]]),...y(`exhaust`,[[`ex-stock`,`原廠尾管`],[`ex-dual`,`拋光尾管`],[`ex-quad`,`拋光尾管`],[`ex-center`,`拋光尾管`],[`ex-titan`,`燒鈦尾管`]]),...y(`livery`,[[`lv-none`,`無拉花`],[`lv-twin`,`雙賽車線`],[`lv-offset`,`偏心單線`],[`lv-belt`,`腰線`],[`lv-slash`,`車側斜紋`],[`lv-triple`,`三線`],[`lv-lower`,`側身色塊`],[`lv-bolt`,`閃電折線`],[`lv-top`,`車頂引擎蓋雙色`],[`lv-check`,`格紋旗`],[`lv-roundel`,`號碼圓牌`]]),...y(`headlight`,[[`hl-warm`,`暖白`],[`hl-ice`,`冰白`],[`hl-yellow`,`黃`]]),...y(`tireLetter`,[[`tl-none`,`無`],[`tl-white`,`白字`],[`tl-yellow`,`黃字`],[`tl-redline`,`紅線`]]),...y(`mudFlap`,[[`mf-none`,`無`],[`mf-black`,`黑`],[`mf-red`,`紅`],[`mf-white`,`白`]]),...y(`hoodPin`,[[`hp-none`,`無`],[`hp-pin`,`引擎蓋扣`]]),...y(`lightPod`,[[`lp-none`,`無`],[`lp-4`,`四連輔助燈`]]),...y(`louver`,[[`rl-none`,`無`],[`rl-slats`,`後擋百葉窗`]]),...y(`towHook`,[[`th-none`,`無`],[`th-front`,`前`],[`th-rear`,`後`],[`th-both`,`前後`]]),...y(`banner`,[[`bn-none`,`無`],[`bn-black`,`黑底`],[`bn-white`,`白底`],[`bn-livery`,`拉花同色`]]),...y(`roof`,[[`rf-none`,`無`],[`rf-box`,`車頂箱`],[`rf-rack`,`行李架`],[`rf-fin`,`車頂鰭`]])],x={frontBumper:`fb-stock`,rearBumper:`rb-stock`,sideSkirt:`ss-stock`,spoiler:`sp-stock`,hood:`hood-stock`,wheelStyle:`wh-stock`,plate:`plate-mosaic`,exhaust:`ex-stock`,livery:`lv-none`,headlight:`hl-warm`,tireLetter:`tl-none`,towHook:`th-none`,banner:`bn-none`,roof:`rf-none`,mudFlap:`mf-none`,hoodPin:`hp-none`,lightPod:`lp-none`,louver:`rl-none`},S=e=>e.map(([e,t])=>({name:e,hex:t})),C=S([[`銀`,`#c9ced6`],[`槍灰`,`#4a4f57`],[`黑`,`#15171b`],[`白`,`#eeeae0`],[`金`,`#c9a23f`],[`古銅`,`#8a5a2b`],[`紅`,`#c8102e`],[`藍`,`#1f4fd8`],[`亮白`,`#fafafa`],[`香檳金`,`#d8c08a`],[`消光黑`,`#2a2c30`],[`粉紅`,`#f06aa8`]]),w=S([[`橙`,`#ff8a1e`],[`紅`,`#d81f26`],[`黃`,`#ffd23f`],[`藍`,`#1f6fe0`],[`綠`,`#2fbf4f`],[`紫`,`#8b3fd9`],[`黑`,`#1a1c20`],[`銀`,`#b9bec6`],[`白`,`#f2f2f2`],[`青`,`#19c8d8`],[`粉紅`,`#f0569a`],[`金`,`#c9a23f`]]),T=S([[`橙`,`#ff7a1a`],[`紫`,`#a44bff`],[`青`,`#19e0ff`],[`綠`,`#3dff6e`],[`紅`,`#ff2a3c`],[`白`,`#f4f6ff`],[`藍`,`#2a5cff`],[`粉紅`,`#ff4fb0`],[`黃`,`#ffe23a`],[`冰藍`,`#9fd8ff`]]),E=S([[`白`,`#ffffff`],[`黑`,`#101216`],[`紅`,`#c8102e`],[`橙`,`#ff8a1e`],[`黃`,`#ffd23f`],[`藍`,`#1f4fd8`],[`金`,`#c9a23f`],[`綠`,`#2fbf4f`],[`粉紅`,`#f06aa8`],[`青`,`#19c8d8`],[`銀`,`#c9ced6`]]);function D(e){return b.filter(t=>t.slot===e)}function O(e,t){return b.some(n=>n.slot===e&&n.id===t)}var k=[`engine`,`turbo`,`tires`,`suspension`,`weight`,`brakes`,`drivetrain`];function A(e,t){return t.map(([t,n,r])=>({id:t,slot:e,name:n,...r}))}var j=[...A(`engine`,[[`eng-stock`,`原廠引擎`,{power:1}],[`eng-s1`,`一階`,{power:1.12}],[`eng-s2`,`二階`,{power:1.25}],[`eng-s3`,`三階`,{power:1.4}]]),...A(`turbo`,[[`tb-stock`,`原廠渦輪`,{power:1}],[`tb-sport`,`運動渦輪`,{power:1.15,lowSpeed:.96}],[`tb-big`,`大渦輪`,{power:1.35,lowSpeed:.8}]]),...A(`tires`,[[`ti-stock`,`原廠胎`,{grip:1,wet:1}],[`ti-sport`,`運動胎`,{grip:1.1,wet:.97}],[`ti-semi`,`半熱熔`,{grip:1.22,wet:.85}],[`ti-slick`,`熱熔胎`,{grip:1.35,wet:.62}]]),...A(`suspension`,[[`su-stock`,`原廠懸掛`,{stiffness:1}],[`su-sport`,`運動懸掛`,{stiffness:1.12,gripBonus:.02}],[`su-coil`,`絞牙避震`,{stiffness:1.25,gripBonus:.04}]]),...A(`weight`,[[`wt-stock`,`原廠車重`,{mass:0}],[`wt-s1`,`減重一階`,{mass:-60}],[`wt-s2`,`減重二階`,{mass:-140}]]),...A(`brakes`,[[`br-stock`,`原廠煞車`,{brake:1}],[`br-sport`,`運動煞車`,{brake:1.15}],[`br-race`,`賽道煞車`,{brake:1.3}]]),...A(`drivetrain`,[[`dt-stock`,`原廠驅動`,{}],[`dt-rwd`,`後驅`,{drivetrain:`rwd`}],[`dt-awd`,`四驅`,{drivetrain:`awd`}]])],M={engine:`eng-stock`,turbo:`tb-stock`,tires:`ti-stock`,suspension:`su-stock`,weight:`wt-stock`,brakes:`br-stock`,drivetrain:`dt-stock`};function N(e){return j.filter(t=>t.slot===e)}function P(e,t){return j.find(n=>n.slot===e&&n.id===t)}var F=[`gloss`,`matte`,`pearl`,`metallic`,`satin`,`chameleon`];function I(){return Object.fromEntries(_.map(e=>[e,``]))}function ee(e){let t=h(e);if(!t)throw Error(`unknown car: ${e}`);return{carId:e,name:``,parts:{...x},perf:{...M},wheelSize:17,wheelColor:``,caliperColor:`#ff8a1e`,liveryColor:`#101216`,underglow:``,paintColor:t.stockPaint,paintFinish:`gloss`,rideHeight:0,doorNumber:1,camber:0,tint:1,plateRegion:`品川`,plateNumber:`86-86`,partColors:I()}}function L(e,t,n,r,i=1){if(typeof e!=`number`||!Number.isFinite(e))return r;let a=Math.round(e/i)*i;return Math.min(n,Math.max(t,a))+0}var te=/[\u0000-\u001f\u007f​‌‎‏‪-‮⁦-⁩]/g;function R(e,t,n){if(typeof e!=`string`)return n;let r=[...e.slice(0,t*8).replace(te,``).trim()].slice(0,t).join(``).trim();return r===``?n:r}function ne(e,t){return typeof e==`string`&&e.length===7&&/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():t}var re=[`ex-dual`,`ex-quad`,`ex-center`];function z(e){if(typeof e!=`object`||!e||Array.isArray(e))return null;let t=e;if(typeof t.carId!=`string`||!h(t.carId))return null;let n=ee(t.carId),r=[],i=typeof t.parts==`object`&&t.parts!==null&&!Array.isArray(t.parts)?t.parts:{},a={...n.parts};for(let e of g){let t=i[e];t!==void 0&&(typeof t==`string`&&O(e,t)?a[e]=t:r.push(`part:${e}`))}let o=h(t.carId).hiddenParts??[];for(let e of g)o.includes(a[e])&&(a[e]=(re.includes(a[e])?re.find(e=>!o.includes(e)):void 0)??n.parts[e],r.push(`unavailable:${e}`));let s=typeof t.perf==`object`&&t.perf!==null&&!Array.isArray(t.perf)?t.perf:{},c={...n.perf};for(let e of k){let t=s[e];t!==void 0&&(typeof t==`string`&&P(e,t)?c[e]=t:r.push(`perf:${e}`))}let l=typeof t.partColors==`object`&&t.partColors!==null&&!Array.isArray(t.partColors)?t.partColors:{},u=I();for(let e of _)u[e]=ne(l[e],``);let d=ne(t.paintColor,n.paintColor),f=F.find(e=>e===t.paintFinish)??n.paintFinish;return{build:{carId:t.carId,name:R(t.name,24,n.name),parts:a,perf:c,wheelSize:L(t.wheelSize,15,19,n.wheelSize),wheelColor:ne(t.wheelColor,n.wheelColor),caliperColor:ne(t.caliperColor,n.caliperColor),liveryColor:ne(t.liveryColor,n.liveryColor),underglow:ne(t.underglow,n.underglow),paintColor:d,paintFinish:f,rideHeight:L(t.rideHeight,-60,0,n.rideHeight,5),doorNumber:L(t.doorNumber,0,99,n.doorNumber),camber:L(t.camber,-8,0,n.camber),tint:L(t.tint,0,3,n.tint),plateRegion:R(t.plateRegion,4,n.plateRegion),plateNumber:R(t.plateNumber,8,n.plateNumber),partColors:u},warnings:r}}var ie=`jdmg.garage`,B=1;function ae(e){let t=5381;for(let n=0;n<e.length;n++)t=(t*33^e.charCodeAt(n))>>>0;return`${ie}.bak.${t.toString(16)}`}function oe(e,t){try{return e.setItem(ae(t),t),!0}catch{return!1}}function se(e){let t;try{t=e.getItem(ie)}catch{return{builds:[],status:`unavailable`,dropped:0,swapped:0,backedUp:!1}}if(t===null)return{builds:[],status:`empty`,dropped:0,swapped:0,backedUp:!1};let n;try{n=JSON.parse(t)}catch{n=null}let r=typeof n==`object`&&n&&!Array.isArray(n)?n:{};if(typeof r.v==`number`&&r.v>B)return{builds:[],status:`newer`,dropped:0,swapped:0,backedUp:oe(e,t)};if(r.v!==B||!Array.isArray(r.builds))return{builds:[],status:`corrupt`,dropped:0,swapped:0,backedUp:oe(e,t)};let i=[],a=0,o=0;for(let e of r.builds){let t=z(e);t?(i.push(t.build),o+=t.warnings.filter(e=>e.startsWith(`unavailable:`)).length):a++}return{builds:i,status:`ok`,dropped:a,swapped:o,backedUp:a>0||o>0?oe(e,t):!1}}function ce(e,t){try{return e.setItem(ie,JSON.stringify({v:B,builds:t})),!0}catch{return!1}}var le=`jdmg.active`;function ue(e){let t=se(e),n=p[0].id,r=t.builds.length?[...t.builds]:[ee(n)],i=0,a=null,o=()=>a?null:i,s=t.status===`unavailable`?{kind:`unavailable`}:t.status===`corrupt`||t.status===`newer`||t.dropped>0?{kind:`unreadable`,status:t.status,dropped:t.dropped,backedUp:t.backedUp}:null;try{let t=Number(e.getItem(le));Number.isInteger(t)&&t>=0&&t<r.length&&(i=t)}catch{}function c(){if(s?.kind===`unavailable`||s?.kind===`unreadable`)return;let t=ce(e,r);if(t)try{e.setItem(le,String(i))}catch{t=!1}s=t?null:{kind:`save-failed`}}return t.status===`empty`&&c(),{builds:()=>r,active:o,current:()=>a??r[i],update(e){a?a=e:(r[i]=e,c())},add(e){r.push(ee(e)),i=r.length-1,a=null,c()},select(e){e<0||e>=r.length||(i=e,a=null,c())},remove(e){e<0||e>=r.length||(r.splice(e,1),r.length===0&&r.push(ee(n)),i=Math.min(i>e?i-1:i,r.length-1),c())},preview(e){a=e},keepPreview(){a&&(r.push(a),i=r.length-1,a=null,c())},problem:()=>s,swapped:t.swapped,confirmOverwrite(){s?.kind===`unreadable`&&(s=null,c())}}}function de(e,t){return JSON.stringify(e)===JSON.stringify(t)}function fe(e,t){return z(e)?.build??t}function pe(e){let t=fe(e,e),n=[],r,i=new Set,a=()=>i.forEach(e=>e());function o(e,i){de(e,t)||(i===void 0||i!==r?n.push(t):de(e,n[n.length-1])&&(n.pop(),i=void 0),r=i,t=e,a())}return{current:()=>t,apply(e,n){o(fe({...t,...e},t),n)},setPart(e,n){o(fe({...t,parts:{...t.parts,[e]:n}},t))},setPerf(e,n){o(fe({...t,perf:{...t.perf,[e]:n}},t))},applyBuild(e){e.carId===t.carId&&o(fe(e,t))},endCoalesce(){r=void 0},undo(){let e=n.pop();return e?(r=void 0,t=e,a(),!0):!1},canUndo:()=>n.length>0,replace(e){t=fe(e,t),n=[],r=void 0,a()},subscribe(e){return i.add(e),()=>i.delete(e)}}}var me=`jdmg.ghost.touge`,he=2;function ge(e,t){return t&&t.carId===e.carId?t:{...ee(e.carId),paintColor:e.paintColor}}function _e(e,t){if(t<0||t>e.ticks)return null;let n=e.frames.length/3,r=Math.min(t/he,n-1),i=Math.floor(r),a=Math.min(i+1,n-1),o=r-i,s=t=>e.frames[i*3+t],c=t=>e.frames[a*3+t],l=Math.atan2(Math.sin(c(2)-s(2)),Math.cos(c(2)-s(2)));return{x:s(0)+(c(0)-s(0))*o,z:s(1)+(c(1)-s(1))*o,heading:s(2)+l*o}}var V=e=>Math.atan2(Math.sin(e),Math.cos(e));function ve(e){let t=[],n=-1;return{step(r,i){if(i){let i=r.lap.lastLapTicks;i!==null&&i%he===0&&t.push(r.car.x,r.car.z,V(r.car.heading));let a=i!==null&&t.length/3===Math.floor(i/he)+1?{v:1,carId:e.carId,paintColor:e.paintColor,ticks:i,frames:t}:null;return t=[r.car.x,r.car.z,V(r.car.heading)],n=0,a}if(!r.lap.started)return t=[],n=-1,null;let a=r.lap.lapTicks;return a<=n&&(t=[]),a===0||a%he===0&&t.length/3===a/he?t.push(r.car.x,r.car.z,V(r.car.heading)):a%he===0&&(t=[]),n=a,null},reset(){t=[],n=-1}}}var ye=[100,100,1e3];function be(e){let t=e.frames.map((e,t)=>Math.round(e*ye[t%3]));return JSON.stringify({...e,frames:t})}function H(e){let t;try{t=JSON.parse(e)}catch{return null}if(typeof t!=`object`||!t||Array.isArray(t))return null;let n=t;if(n.v!==1||typeof n.carId!=`string`||!h(n.carId)||typeof n.paintColor!=`string`||!/^#[0-9a-f]{6}$/.test(n.paintColor)||typeof n.ticks!=`number`||!Number.isInteger(n.ticks)||n.ticks<=0||n.ticks>36e3)return null;let r=n.ticks;if(!Array.isArray(n.frames)||n.frames.length!==(Math.floor(r/he)+1)*3||!n.frames.every(e=>typeof e==`number`&&Number.isInteger(e)))return null;let i=n.frames.map((e,t)=>e/ye[t%3]);return{v:1,carId:n.carId,paintColor:n.paintColor,ticks:r,frames:i}}function xe(e,t=`touge`){let n=`jdmg.ghost.${t}`;return e===`wet`?`${n}.wet`:n}function U(e,t=me){try{let n=e.getItem(t);return n===null?null:H(n)}catch{return null}}function W(e,t,n=!1,r=me){let i=n?null:U(e,r);if(i&&i.ticks<=t.ticks)return!1;try{return e.setItem(r,be(t)),!0}catch{return!1}}function Se(e,t,n,r,i){return .5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i)}var Ce=e=>Math.atan2(Math.sin(e),Math.cos(e));function we(e,t=9,n=3){let r=[],i=e.length;for(let t=0;t<i;t++){let n=e[(t+i-1)%i],a=e[t],o=e[(t+1)%i],s=e[(t+2)%i];for(let e=0;e<40;e++){let t=e/40;r.push([Se(n[0],a[0],o[0],s[0],t),Se(n[1],a[1],o[1],s[1],t)])}}let a=[0];for(let e=0;e<r.length;e++){let t=r[e],n=r[(e+1)%r.length];a.push(a[e]+Math.hypot(n[0]-t[0],n[1]-t[1]))}let o=a[r.length],s=Math.round(o),c=o/s,l=new Float64Array(s),u=new Float64Array(s),d=0;for(let e=0;e<s;e++){let t=e*c;for(;a[d+1]<t;)d++;let n=r[d],i=r[(d+1)%r.length],o=(t-a[d])/(a[d+1]-a[d]);l[e]=n[0]+(i[0]-n[0])*o,u[e]=n[1]+(i[1]-n[1])*o}let f=(e,t)=>e[(t%s+s)%s],p=new Float64Array(s);for(let e=0;e<s;e++)p[e]=Math.atan2(f(u,e+1)-f(u,e-1),f(l,e+1)-f(l,e-1));let m=new Float64Array(s);for(let e=0;e<s;e++)m[e]=Ce(f(p,e+1)-f(p,e-1))/(2*c);let h=new Float64Array(s);for(let e=0;e<s;e++){let t=0;for(let n=-2;n<=2;n++)t+=f(m,e+n);h[e]=t/5}let g=e=>(e%o+o)%o;return{length:o,width:t,shoulder:n,samples:s,xs:l,zs:u,headings:p,curvature:h,pointAt(e){let t=g(e)/c,n=Math.floor(t)%s,r=t-Math.floor(t),i=(n+1)%s;return{x:l[n]+(l[i]-l[n])*r,z:u[n]+(u[i]-u[n])*r,heading:p[n]+Ce(p[i]-p[n])*r}},curvatureAt(e){return h[Math.round(g(e)/c)%s]},project(e,t,n){let r=0,i=1/0,a=n===void 0?0:n-40,o=n===void 0?s:n+41;for(let n=a;n<o;n++){let a=(n%s+s)%s,o=(e-l[a])**2+(t-u[a])**2;o<i&&(i=o,r=a)}let d=Math.cos(p[r]),f=Math.sin(p[r]),m=e-l[r],h=t-u[r];return{s:g(r*c+m*d+h*f),offset:-m*f+h*d,index:r}}}}var Te=we([[0,0],[90,0],[170,10],[225,45],[240,105],[210,160],[150,175],[110,150],[115,105],[166,86],[162,40],[100,48],[40,80],[10,130],[-40,150],[-90,120],[-100,60],[-70,10],[-30,0]]),Ee=we([[0,0],[110,0],[220,0],[300,0],[345,12],[362,45],[345,78],[300,90],[240,86],[190,104],[150,140],[100,150],[60,125],[20,118],[-25,140],[-75,150],[-120,125],[-135,75],[-110,25],[-60,2]],11,4),De=1200,Oe=150,ke=(e,t)=>Array.from({length:11},(e,t)=>t+1).map(n=>{let r=n*Math.PI/12;return t>0?[e+Oe*Math.sin(r),Oe-Oe*Math.cos(r)]:[e-Oe*Math.sin(r),Oe+Oe*Math.cos(r)]}),Ae=(e,t)=>Array.from({length:(t-e)/40+1},(t,n)=>e+n*40),je=we([...Ae(200,De).map(e=>[e,0]),...ke(De,1),...Ae(0,De).reverse().map(e=>[e,300]),...ke(0,-1),...Ae(0,160).map(e=>[e,0])],12,2),Me=[{id:`touge`,name:`山路`,track:Te},{id:`circuit`,name:`平地賽車場`,track:Ee}];function Ne(e){return Me.find(t=>t.id===e)??Me[0]}function Pe(e){return Me[(Me.findIndex(t=>t.id===e)+1)%Me.length].id}var Fe=`jdmg.track`;function Ie(e){try{return Ne(e.getItem(Fe)).id}catch{return`touge`}}function Le(e,t){try{e.setItem(Fe,t)}catch{}}var Re=[`dry`,`wet`],ze={dry:`晴天`,wet:`雨天`},Be=.7;function Ve(e,t){return e===`wet`?Be*t.wetGrip:1}function He(e){return e===`wet`?`wet`:`dry`}var Ue=`jdmg.weather`;function We(e){try{return He(e.getItem(Ue))}catch{return`dry`}}function Ge(e,t){try{e.setItem(Ue,t)}catch{}}function Ke(e,t=`touge`){let n=`jdmg.best.${t}`;return e===`wet`?`${n}.wet`:n}var qe=`c1`,Je=12,Ye=2,Xe=.1,Ze=256/(Math.PI*2),Qe=600,$e=36e3,et=6e3;function tt(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function nt(e){let t=atob(e.replace(/-/g,`+`).replace(/_/g,`/`));return Uint8Array.from(t,e=>e.charCodeAt(0))}function rt(e,t){let n=2166136261;for(let r=0;r<t;r++)n^=e[r],n=Math.imul(n,16777619);return n>>>0}function it(e,t){let n=t<0?-t*2-1:t*2;for(;n>=128;)e.push(n%128|128),n=Math.floor(n/128);e.push(n)}function at(e){let t;try{t=ee(e.carId)}catch{return e}let n=t,r=e,i={carId:e.carId};for(let e of Object.keys(r)){let t=r[e],a=n[e];if(typeof t==`object`&&t){let n={};for(let[e,r]of Object.entries(t))r!==a[e]&&(n[e]=r);Object.keys(n).length&&(i[e]=n)}else t!==a&&(i[e]=t)}return i}function ot(e){let t=Math.floor(e/Ye)*Ye,n=Math.ceil(t/Je);return Array.from({length:n+1},(e,r)=>r*t/n)}function st(e,t,n,r){let i=Me.find(t=>t.id===e).track,a=new TextEncoder().encode(JSON.stringify({t:e,w:t,k:r.ticks,L:Math.round(i.length),b:at(n)})),o=[a.length>>8,a.length&255,...a],s=0,c=0,l=0,u=0,d=0;for(let e of ot(r.ticks)){let t=_e(r,e)??{x:0,z:0,heading:0},n=Math.round(t.x/Xe),i=Math.round(t.z/Xe),a=(Math.round(t.heading*Ze)%256+256)%256;it(o,n-s-l),it(o,i-c-u),o.push((a-d+256)%256),l=n-s,u=i-c,s=n,c=i,d=a}let f=new Uint8Array(o.length+4);return f.set(o),new DataView(f.buffer).setUint32(o.length,rt(f,o.length)),`${qe}.${tt(f)}`}function ct(e){let t=e.trim();if(t.length>et)return null;let n=/^c1\.([A-Za-z0-9_-]+)$/.exec(t);if(!n)return null;let r;try{r=nt(n[1])}catch{return null}if(r.length<12)return null;let i=r.length-4;if(new DataView(r.buffer,r.byteOffset,r.byteLength).getUint32(i)!==rt(r,i))return null;let a=r[0]<<8|r[1];if(2+a>i)return null;let o;try{o=JSON.parse(new TextDecoder(`utf-8`,{fatal:!0}).decode(r.subarray(2,2+a)))}catch{return null}if(typeof o!=`object`||!o)return null;let s=Me.find(e=>e.id===o.t),c=Re.find(e=>e===o.w);if(!s||!c)return null;let l=s.track;if(o.L!==Math.round(l.length))return null;let u=o.k;if(typeof u!=`number`||!Number.isInteger(u)||u<Qe||u>$e)return null;let d=z(o.b);if(!d)return null;let f=d.build,p=ot(u),m=2+a,h=()=>{let e=0,t=1;for(let n=0;n<5;n++){if(m>=i)return null;let n=r[m++];if(e+=(n&127)*t,n<128)return e%2?-(e+1)/2:e/2;t*=128}return null},g=[],_=[],v=[],y=0,b=0,x=0,S=0,C=0,w=l.width/2+l.shoulder+2,T;for(let e=0;e<p.length;e++){let e=h(),t=h();if(e===null||t===null||m>=i)return null;x+=e,S+=t,y+=x,b+=S,C=(C+r[m++])%256;let n=y*Xe,a=b*Xe,o=l.project(n,a,T);if(!(Math.abs(o.offset)<=w))return null;T=o.index,g.push(n),_.push(a),v.push(C/Ze)}if(m!==i)return null;let E=[],D=p.length-1,O=(e,t,n)=>{let r=e[t],i=e[t+1],a=t>0?e[t-1]:2*r-i,o=t+2<=D?e[t+2]:2*i-r;return .5*(2*r+(i-a)*n+(2*a-5*r+4*i-o)*n*n+(3*r-a-3*i+o)*n*n*n)},k=0;for(let e=0;e<=u;e+=Ye){for(;k<D-1&&e>=p[k+1];)k++;let t=Math.min(1,(e-p[k])/(p[k+1]-p[k])),n=Math.atan2(Math.sin(v[k+1]-v[k]),Math.cos(v[k+1]-v[k]));E.push(O(g,k,t),O(_,k,t),v[k]+n*t)}return{trackId:s.id,weather:c,build:f,ghost:{v:1,carId:f.carId,paintColor:f.paintColor,ticks:u,frames:E}}}function lt(e,t){let n=new URL(e);return n.hash=`c=${t}`,n.toString()}function ut(e){let t=/^#c=(.+)$/.exec(e);return t?t[1]:null}function dt(e,t){return`jdmg.rival.${e}${t===`wet`?`.wet`:``}`}function ft(e,t){let n=ct(t);if(!n)return!1;try{return e.setItem(dt(n.trackId,n.weather),t.trim()),!0}catch{return!1}}function pt(e,t,n){try{let r=e.getItem(dt(t,n)),i=r===null?null:ct(r);return i&&i.trackId===t&&i.weather===n?i:null}catch{return null}}function mt(e,t=null){return{started:!1,lapTicks:0,dist:0,lastS:e,laps:0,lastLapTicks:null,bestLapTicks:t}}function ht(e,t,n){let r=t-e.lastS;r>n/2?r-=n:r<=-n/2&&(r+=n);let i=e.lastS+r>=n,a={...e,lastS:t};return e.started?(a.lapTicks=e.lapTicks+1,a.dist=e.dist+r,i&&a.dist>=n*.95?(a.laps=e.laps+1,a.lastLapTicks=a.lapTicks,a.bestLapTicks=e.bestLapTicks===null?a.lapTicks:Math.min(e.bestLapTicks,a.lapTicks),a.lapTicks=0,a.dist=t):i&&(a.lapTicks=0,a.dist=t),a):(i&&(a.started=!0,a.dist=t),a)}function gt(e){let t=Math.round(e*1e3/60),n=Math.floor(t/6e4),r=Math.floor(t%6e4/1e3);return`${n}:${String(r).padStart(2,`0`)}.${String(t%1e3).padStart(3,`0`)}`}var _t=`1`,vt=4096;function yt(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function bt(e){let t=atob(e.replace(/-/g,`+`).replace(/_/g,`/`));return Uint8Array.from(t,e=>e.charCodeAt(0))}function xt(e){return`${_t}.${yt(new TextEncoder().encode(JSON.stringify(e)))}`}function St(e){let t=e.trim();if(t.length>vt)return{ok:!1,reason:`corrupt`};let n=/^(\d+)\.([A-Za-z0-9_-]+)$/.exec(t);if(!n)return{ok:!1,reason:`corrupt`};if(n[1]!==_t)return{ok:!1,reason:`version`};let r;try{r=JSON.parse(new TextDecoder(`utf-8`,{fatal:!0}).decode(bt(n[2])))}catch{return{ok:!1,reason:`corrupt`}}if(typeof r!=`object`||!r||Array.isArray(r)||typeof r.carId!=`string`)return{ok:!1,reason:`corrupt`};let i=z(r);return i?{ok:!0,build:i.build,warnings:i.warnings}:{ok:!1,reason:`car`}}var Ct=`https://ma17852003.github.io/jdm-garage-web/`;function wt(e,t){return t?Ct:e}function Tt(e,t){let n=new URL(e);return n.hash=`b=${xt(t)}`,n.toString()}function Et(e){let t=/^#b=(.*)$/.exec(e);return t?St(t[1]):null}function Dt(e){return e.prod&&e.supported&&e.secure&&!e.native}function Ot(e=globalThis){return e.Capacitor?.isNativePlatform?.()===!0}function kt(e=globalThis){let t=e.Capacitor;if(t?.isNativePlatform?.()!==!0)return null;let n=t.Plugins;return n?.Share&&n.Filesystem?n:null}var At=[`Share canceled`,`Can't share while sharing is in progress`];async function jt(e,t){try{return await e.Share.share(t),`shared`}catch(e){if(e instanceof Error&&At.includes(e.message))return`canceled`;throw e}}function Mt(e,t,n){return jt(e,{title:t,url:n})}function Nt(e,t){return jt(e,{text:t})}async function Pt(e,t,n){let r=new Uint8Array(await t.arrayBuffer()),i=``;for(let e=0;e<r.length;e+=32768)i+=String.fromCharCode(...r.subarray(e,e+32768));let{uri:a}=await e.Filesystem.writeFile({path:n,data:btoa(i),directory:`CACHE`});return jt(e,{files:[a]})}async function Ft(e,t){let n=new File([e],`garage-photo.png`,{type:`image/png`}),r=kt();if(r){try{await Pt(r,e,n.name)}catch(e){console.error(e),t(`分享失敗`)}return}if(Ot())return t(`分享失敗`);if(matchMedia(`(pointer: coarse)`).matches&&navigator.canShare?.({files:[n]}))try{await navigator.share({files:[n]});return}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return}let i=URL.createObjectURL(e),a=document.createElement(`a`);a.href=i,a.download=n.name,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e4),t(`照片已下載`)}async function It(e,t,n){try{let r=kt();if(r){await Mt(r,`JDM Garage`,e);return}if(navigator.share&&matchMedia(`(pointer: coarse)`).matches){await navigator.share({title:`JDM Garage`,url:e});return}await navigator.clipboard.writeText(e),t(n)}catch(t){if(t instanceof DOMException&&t.name===`AbortError`)return;console.error(t),prompt(`複製這條連結傳給對方：`,e)}}async function Lt(e,t){try{let n=kt();if(n){await Nt(n,e);return}if(navigator.share&&matchMedia(`(pointer: coarse)`).matches){await navigator.share({text:e});return}await navigator.clipboard.writeText(e),t(`成績已複製，貼給對方就好`)}catch(t){if(t instanceof DOMException&&t.name===`AbortError`)return;console.error(t),prompt(`複製這段成績傳給對方：`,e)}}var Rt=`CC BY 4.0`,zt=`https://creativecommons.org/licenses/by/4.0/`,Bt=`已修改：擺正方向、移除輪子（換成遊戲的輪子）、重新分組上色、縮小貼圖`;function Vt(e){return`https://sketchfab.com/${encodeURIComponent(e)}`}function Ht(e){let t=document.createElement(`dialog`);t.className=`garage credits`,t.setAttribute(`aria-label`,`模型作者標示`);let n=document.createElement(`h2`);n.textContent=`模型作者標示`;let r=document.createElement(`p`);r.className=`garage-hint`;let i=Ut(Rt,zt);r.append(`車輛模型來自 Sketchfab，以 `,i,` 授權使用。每一台都${Bt}。原作者不為本遊戲背書。`);let a=document.createElement(`ul`);a.className=`credits-list`;for(let t of e){let e=document.createElement(`li`);e.append(`${t.displayName}：`,Ut(t.title,t.url),`，作者 `,Ut(t.author,Vt(t.author)),`，`,Ut(Rt,zt)),a.append(e)}let o=document.createElement(`button`);return o.className=`tool`,o.type=`button`,o.textContent=`關閉`,o.addEventListener(`click`,()=>t.close()),t.addEventListener(`close`,()=>t.remove()),t.append(n,r,a,o),document.body.append(t),t.showModal(),t}function Ut(e,t){let n=document.createElement(`a`);return n.href=t,n.target=`_blank`,n.rel=`noopener`,n.textContent=e,n}var Wt=1/60,Gt=4,Kt=9.81,qt=1,Jt=100/3.6;function Yt(e,t){let n=Math.abs(t),r=e.lowSpeedPower+(1-e.lowSpeedPower)*Math.min(1,Math.max(0,(n-Jt)/12.222222222222221)),i=e.limiter===null?1:Math.min(1,Math.max(0,e.limiter-n));return e.powerKw*1e3*.85*r/Math.max(n,6)*i}function Xt(e,t,n,r,i){let a=e*n/t,o=Math.max(0,1-Math.abs(r*i)/(.4*Kt));return 1+(1/Math.max(.5,1-a)-1)*o}var Zt={steer:0,throttle:0,brake:0,handbrake:!1};function Qt(e,t,n){return{x:e,z:t,heading:n,u:0,v:0,r:0,steer:0}}var $t=(e,t,n)=>Math.min(n,Math.max(t,e));function en(e,t=1){return Math.min(e.brakeG*.8,e.grip)*t*Kt}function tn(e){return .06+.5/(1+(e/22)**2)}function nn(e,t,n,r,i,a){let o=n.mass,s=n.wheelbase,c=s*(1-n.frontWeight),l=s*n.frontWeight,u=o*Kt*n.frontWeight+n.aeroF*e.u*e.u,d=o*Kt*(1-n.frontWeight)+n.aeroR*e.u*e.u,f=n.grip*r,p=o*c*l*.85,m=Number.isFinite(t.steer)?$t(t.steer,-1,1):0,h=Math.abs(m)<Math.abs(e.steer)?11:8;e.steer+=$t(m-e.steer,-h*a,h*a);let g=Math.atan2(e.v,Math.max(Math.abs(e.u),3)),_=e.steer*e.v>0&&e.u>0?Math.min(.45,Math.abs(g)*.9):0,v=e.steer*(tn(Math.abs(e.u))+_),y=$t(1-Math.hypot(e.u,e.v)/3,0,1),b=Number.isFinite(t.throttle)?$t(t.throttle,0,1):0,x=Number.isFinite(t.brake)?$t(t.brake,0,1):0,S=n.drivetrain===`awd`,C=n.drivetrain===`fwd`,w=0,T=0,E=n.cgHeight/s;if(b>0){let t=f*E,r=S?Math.min(f*(u+d),qt*o*Kt):C?f*u/(1+t):f*d*Xt(f,s,n.cgHeight,e.u,e.r);w=Math.min(Yt(n,e.u)*b,r)}else x>0&&e.u<.5&&e.u>-8&&(w=-.3*o*Kt*x);x>0&&(e.u>=.5||e.u<=-8)&&(T=en(n,r)*o*x),t.handbrake&&e.u!==0&&(T+=.25*f*o*Kt);let D=Math.max(w,0)*E,O=u-D,k=d+D,A=S?w*O/(O+k):C?w:0,j=w-A,M=f*O*1.12,N=f*k*1.19*(t.handbrake?.15:1),P=Math.max(Math.abs(e.u),3),F=Math.atan2(e.v-l*e.r,P),I=N*(b>.3||t.handbrake?1-.25*$t((Math.abs(F)-.1)/.3,0,1):1),ee=S?.8:.88,L=Math.sqrt(Math.max(M*M-(.6*A)**2,(.3*M)**2)),te=Math.sqrt(Math.max(I*I-(ee*j)**2,(.3*I)**2)),R=Math.atan2(e.v+c*e.r,P)-v*(e.u<0?-1:1),ne=11*n.stiffness,re=$t(-ne*u*R,-L,L)*(1-y),z=$t(-ne*1.3*d*F,-te,te)*(1-y),ie=Math.sign(e.u),B=(n.dragK*e.u*e.u+.015*o*Kt)*ie*i,ae=w-T*ie-B-re*Math.sin(v),oe=e.u;if(e.u+=(ae/o+e.v*e.r)*a,e.v+=((re*Math.cos(v)+z)/o-e.u*e.r)*a,e.r+=(c*re*Math.cos(v)-l*z)/p*a,w===0&&oe!==0&&Math.sign(e.u)!==Math.sign(oe)&&(e.u=0),e.r-=e.r*Math.min(1,2.2*$t((Math.abs(g)-.25)/.5,0,1)*a),y>0){let t=Math.min(1,y*12*a);e.r+=(e.u*Math.tan(v)/s-e.r)*t,e.v-=e.v*t}e.heading+=e.r*a;let se=Math.cos(e.heading),ce=Math.sin(e.heading);e.x+=(e.u*se-e.v*ce)*a,e.z+=(e.u*ce+e.v*se)*a}function rn(e,t,n,r=1,i=1){let a={...e};for(let e=0;e<Gt;e++)nn(a,t,n,r,i,Wt/Gt);return a}function an(e){return Math.hypot(e.u,e.v)*3.6}function on(e){let t=Qt(0,0,0),n=NaN,r=NaN,i={...Zt,throttle:1};for(let a=1;a<=150/Wt;a++)t=rn(t,i,e),Number.isNaN(n)&&t.u*3.6>=100&&(n=a*Wt),Number.isNaN(r)&&t.x>=400&&(r=a*Wt);return{t100:n,t400:r,topKmh:t.u*3.6}}var sn={"fb-lip":{front:.05,drag:.004},"fb-sport":{front:.05,drag:.006},"fb-wide":{front:.03,drag:.008,grip:.015},"fb-race":{front:.12,drag:.015},"fb-splitter":{front:.09,drag:.009},"rb-diffuser":{rear:.08,drag:.002},"rb-sport":{rear:.03,drag:.003},"rb-wide":{rear:.02,drag:.006,grip:.015},"rb-race":{rear:.1,drag:.006},"rb-fins":{rear:.09,drag:.004},"ss-sport":{front:.01,rear:.01,drag:.001},"ss-wide":{front:.01,rear:.01,drag:.003},"sp-duck":{rear:.06,drag:.006},"sp-wing":{rear:.16,drag:.022},"sp-gt":{rear:.28,drag:.045},"sp-lip":{rear:.03,drag:.003},"sp-twin":{rear:.22,drag:.034},"rf-box":{drag:.03},"rf-rack":{drag:.012}},cn=.35,ln=-45,un=.02,dn=1.6,fn=.5;function pn(e){let t=h(e.carId);if(!t)throw Error(`unknown car: ${e.carId}`);let n={powerKw:t.powerKw,mass:t.mass,grip:t.tireGrip??1,brakeG:1,stiffness:1,drivetrain:t.drivetrain,frontWeight:t.frontWeight,wheelbase:t.wheelbase,dragK:t.dragK??.42,lowSpeedPower:t.lowSpeedPower??1,limiter:t.limiterKmh===void 0?null:t.limiterKmh/3.6,aeroF:0,aeroR:0,cgHeight:cn+e.rideHeight/1e3,wetGrip:1},r=0;for(let t of k){let i=P(t,e.perf[t]);i&&(i.power!==void 0&&(n.powerKw*=i.power),i.lowSpeed!==void 0&&(n.lowSpeedPower*=i.lowSpeed),i.wet!==void 0&&(n.wetGrip*=i.wet),(t===`engine`||t===`turbo`)&&e.perf[t]!==M[t]&&(n.limiter=null),i.grip!==void 0&&(n.grip*=i.grip),i.gripBonus!==void 0&&(r+=i.gripBonus),i.stiffness!==void 0&&(n.stiffness=i.stiffness),i.mass!==void 0&&(n.mass+=i.mass),i.brake!==void 0&&(n.brakeG*=i.brake),i.drivetrain!==void 0&&(n.drivetrain=i.drivetrain))}for(let t of g){let i=sn[e.parts[t]];i&&(n.aeroF+=i.front??0,n.aeroR+=i.rear??0,n.dragK+=i.drag??0,r+=i.grip??0)}return n.aeroF=Math.min(n.aeroF,n.aeroR*n.frontWeight/(1-n.frontWeight)),e.rideHeight<ln&&(r-=un),n.grip*=1+fn*(t.mass-n.mass)/t.mass,n.brakeG*=t.mass/n.mass,n.grip=Math.min(dn,n.grip+r),n}var mn=1.341,hn=200/3.6;function gn(e,t){let n=pn(e),r=on(n),i={label:`0–100`,value:Number.isNaN(r.t100)?`—`:`${r.t100.toFixed(1)} 秒`},a={label:`極速`,value:`${Math.round(r.topKmh)} 公里`},o={label:`抓地`,value:n.grip.toFixed(2)};if(t===`aero`){let e=(n.aeroF+n.aeroR)*hn*hn/Kt;return[i,a,o,{label:`下壓力（時速 200）`,value:`${Math.round(e)} 公斤`}]}return[{label:`馬力`,value:`${Math.round(n.powerKw*mn)} 匹`},{label:`車重`,value:`${n.mass} 公斤`},i,a,o,{label:`雨天抓地`,value:(n.grip*Ve(`wet`,n)).toFixed(2)},{label:`煞車`,value:`${(en(n)/Kt).toFixed(2)} g`}]}var G=(e,t,n,r,i,a)=>({id:`${e}-${t}`,carId:e,name:n,parts:i,perf:a,look:r}),_n=[G(`pub-02`,1,`峠道黑白`,{paintColor:`#f4f4f2`,liveryColor:`#111214`,wheelColor:`#c9a23f`,wheelSize:17,rideHeight:-30,camber:-3},{livery:`lv-lower`,wheelStyle:`wh-6spoke`,frontBumper:`fb-splitter`,rearBumper:`rb-race`,spoiler:`sp-duck`,hood:`hood-carbon`,exhaust:`ex-titan`,headlight:`hl-yellow`,hoodPin:`hp-pin`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-sport`,weight:`wt-s1`}),G(`pub-02`,2,`夜櫻`,{paintColor:`#f2a7c3`,paintFinish:`pearl`,liveryColor:`#ffffff`,wheelColor:`#fafafa`,wheelSize:18,underglow:`#ff5fb0`,tint:3,rideHeight:-50,camber:-6},{livery:`lv-slash`,wheelStyle:`wh-mesh`,rearBumper:`rb-sport`,sideSkirt:`ss-slim`,spoiler:`sp-lip`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-06`,1,`渦輪黑金`,{paintColor:`#111214`,liveryColor:`#d8b44a`,wheelColor:`#c9a23f`,wheelSize:17,rideHeight:-30,camber:-3},{livery:`lv-belt`,wheelStyle:`wh-turbine`,frontBumper:`fb-race`,rearBumper:`rb-race`,sideSkirt:`ss-sport`,spoiler:`sp-wing`,hood:`hood-scoop`,exhaust:`ex-titan`},{engine:`eng-s2`,turbo:`tb-big`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-sport`}),G(`pub-06`,2,`八一銀紅`,{paintColor:`#c3c9d1`,liveryColor:`#c8102e`,wheelColor:`#15171b`,wheelSize:16,rideHeight:-20,camber:-1},{livery:`lv-offset`,wheelStyle:`wh-5spoke`,frontBumper:`fb-lip`,spoiler:`sp-duck`,exhaust:`polished`,tireLetter:`tl-white`},{engine:`eng-s1`,turbo:`tb-sport`,tires:`ti-sport`}),G(`pub-08`,1,`米蘭拉力`,{paintColor:`#c8102e`,liveryColor:`#ffffff`,wheelColor:`#fafafa`,wheelSize:16,rideHeight:-10,camber:-1},{livery:`lv-roundel`,wheelStyle:`wh-multi`,frontBumper:`fb-splitter`,rearBumper:`rb-fins`,spoiler:`sp-wing`,hood:`hood-scoop`,exhaust:`ex-titan`,roof:`rf-rack`,lightPod:`lp-4`,mudFlap:`mf-red`,headlight:`hl-yellow`,towHook:`th-both`,tireLetter:`tl-white`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-sport`,drivetrain:`dt-awd`,brakes:`br-sport`}),G(`pub-08`,2,`翡翠夜`,{paintColor:`#0b3d33`,paintFinish:`pearl`,liveryColor:`#c9a23f`,wheelColor:`#8a5a2b`,wheelSize:18,underglow:`#2ee8a0`,tint:3,rideHeight:-45,camber:-4},{livery:`lv-twin`,wheelStyle:`wh-fine`,sideSkirt:`ss-slim`,spoiler:`sp-lip`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-10`,1,`鳳凰直線`,{paintColor:`#0e0e0e`,liveryColor:`#d8b44a`,wheelColor:`#3a3d42`,wheelSize:17,rideHeight:-10,camber:0},{livery:`lv-top`,wheelStyle:`wh-dish`,hood:`hood-scoop`,spoiler:`sp-duck`,exhaust:`ex-titan`,tireLetter:`tl-white`,hoodPin:`hp-pin`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-semi`,brakes:`br-sport`}),G(`pub-10`,2,`黃昏巡航`,{paintColor:`#e0701e`,paintFinish:`pearl`,liveryColor:`#111214`,wheelColor:`#c9ced6`,wheelSize:18,rideHeight:-25,camber:-1},{livery:`lv-twin`,wheelStyle:`wh-5spoke`,hood:`hood-bulge`,spoiler:`sp-lip`,exhaust:`polished`,tireLetter:`tl-redline`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-15`,1,`獵豹賽規`,{paintColor:`#d4161e`,liveryColor:`#ffffff`,wheelColor:`#15171b`,wheelSize:18,rideHeight:-40,camber:-3},{livery:`lv-triple`,wheelStyle:`wh-y`,frontBumper:`fb-race`,sideSkirt:`ss-sport`,spoiler:`sp-gt`,hood:`hood-vent`,exhaust:`ex-titan`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-slick`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-race`}),G(`pub-15`,2,`邁阿密白`,{paintColor:`#f5f2ea`,paintFinish:`pearl`,liveryColor:`#19c8d8`,wheelColor:`#fafafa`,wheelSize:18,underglow:`#ff3fa4`,tint:3,rideHeight:-45,camber:-2},{livery:`lv-slash`,wheelStyle:`wh-dish`,frontBumper:`fb-lip`,spoiler:`sp-lip`,exhaust:`polished`},{engine:`eng-s1`,suspension:`su-coil`}),G(`pub-16`,1,`黃色計程`,{paintColor:`#f2c318`,liveryColor:`#111214`,wheelColor:`#3a3d42`,wheelSize:15,rideHeight:0,camber:0},{livery:`lv-check`,wheelStyle:`wh-steel`,exhaust:`polished`,headlight:`hl-warm`,mudFlap:`mf-black`},{engine:`eng-s1`,tires:`ti-sport`}),G(`pub-16`,2,`河畔 VIP`,{paintColor:`#4a0f1e`,paintFinish:`pearl`,liveryColor:`#c9a23f`,wheelColor:`#c9a23f`,wheelSize:19,underglow:`#a44bff`,tint:3,rideHeight:-60,camber:-7},{livery:`lv-lower`,wheelStyle:`wh-dishmesh`,sideSkirt:`ss-wide`,spoiler:`sp-lip`,exhaust:`ex-titan`},{engine:`eng-s1`,suspension:`su-coil`}),G(`pub-17`,1,`耐久藍白`,{paintColor:`#1d4fa3`,liveryColor:`#ffffff`,wheelColor:`#c9a23f`,wheelSize:18,rideHeight:-40,camber:-3},{livery:`lv-roundel`,wheelStyle:`wh-mesh`,frontBumper:`fb-race`,rearBumper:`rb-race`,sideSkirt:`ss-sport`,spoiler:`sp-gt`,hood:`hood-vent`,exhaust:`ex-titan`,headlight:`hl-yellow`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-slick`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-race`}),G(`pub-17`,2,`黑曜`,{paintColor:`#141518`,paintFinish:`matte`,liveryColor:`#3a3d42`,wheelColor:`#15171b`,wheelSize:19,underglow:`#ff2a2a`,tint:3,rideHeight:-45,camber:-3},{livery:`lv-bolt`,wheelStyle:`wh-turbine`,frontBumper:`fb-lip`,spoiler:`sp-duck`,exhaust:`ex-titan`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-19`,1,`拉力冠軍`,{paintColor:`#f4f4f2`,liveryColor:`#1d4fa3`,wheelColor:`#fafafa`,wheelSize:16,rideHeight:-10,camber:-1},{livery:`lv-triple`,wheelStyle:`wh-multi`,frontBumper:`fb-race`,spoiler:`sp-wing`,hood:`hood-carbon`,louver:`rl-slats`,exhaust:`ex-titan`,lightPod:`lp-4`,headlight:`hl-yellow`,towHook:`th-both`,tireLetter:`tl-white`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-sport`,drivetrain:`dt-awd`,brakes:`br-sport`}),G(`pub-19`,2,`阿斯提酒紅`,{paintColor:`#702022`,paintFinish:`pearl`,liveryColor:`#c9a23f`,wheelColor:`#c9a23f`,wheelSize:18,underglow:`#ffb000`,tint:2,rideHeight:-40,camber:-3},{livery:`lv-lower`,wheelStyle:`wh-fine`,frontBumper:`fb-lip`,sideSkirt:`ss-slim`,spoiler:`sp-lip`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-20`,1,`檸檬鋼砲`,{paintColor:`#f4d81c`,liveryColor:`#111214`,wheelColor:`#15171b`,wheelSize:17,rideHeight:-30,camber:-2},{livery:`lv-bolt`,wheelStyle:`wh-y`,frontBumper:`fb-race`,rearBumper:`rb-race`,sideSkirt:`ss-sport`,spoiler:`sp-wing`,hood:`hood-vent`,exhaust:`ex-titan`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-sport`}),G(`pub-20`,2,`週末露營`,{paintColor:`#b59a72`,liveryColor:`#3a3d42`,wheelColor:`#3a3d42`,wheelSize:15,rideHeight:0,camber:0},{livery:`lv-lower`,wheelStyle:`wh-steel`,roof:`rf-box`,mudFlap:`mf-black`,tireLetter:`tl-white`,towHook:`th-rear`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-21`,1,`甩尾橙`,{paintColor:`#ff6a13`,liveryColor:`#111214`,wheelColor:`#15171b`,wheelSize:18,rideHeight:-45,camber:-6},{livery:`lv-slash`,wheelStyle:`wh-dish`,frontBumper:`fb-race`,rearBumper:`rb-race`,sideSkirt:`ss-sport`,spoiler:`sp-wing`,hood:`hood-vent`,exhaust:`ex-titan`},{engine:`eng-s2`,turbo:`tb-big`,tires:`ti-sport`,suspension:`su-coil`,brakes:`br-sport`}),G(`pub-21`,2,`銀河藍`,{paintColor:`#1453c8`,paintFinish:`pearl`,liveryColor:`#c9ced6`,wheelColor:`#c9ced6`,wheelSize:18,underglow:`#19e0ff`,tint:3,rideHeight:-40,camber:-3},{livery:`lv-offset`,wheelStyle:`wh-5spoke`,frontBumper:`fb-lip`,spoiler:`sp-duck`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-22`,1,`寬體賽道`,{paintColor:`#ff8c1a`,liveryColor:`#111214`,wheelColor:`#15171b`,wheelSize:19,rideHeight:-45,camber:-4},{livery:`lv-triple`,wheelStyle:`wh-y`,frontBumper:`fb-wide`,rearBumper:`rb-wide`,sideSkirt:`ss-wide`,spoiler:`sp-gt`,hood:`hood-vent`,exhaust:`ex-titan`,louver:`rl-slats`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-slick`,suspension:`su-coil`,weight:`wt-s1`,brakes:`br-race`}),G(`pub-22`,2,`鏡面銀`,{paintColor:`#d5d9df`,paintFinish:`pearl`,liveryColor:`#1453c8`,wheelColor:`#c9ced6`,wheelSize:19,underglow:`#bfe6ff`,tint:3,rideHeight:-50,camber:-4},{livery:`lv-lower`,wheelStyle:`wh-dishmesh`,frontBumper:`fb-lip`,sideSkirt:`ss-slim`,spoiler:`sp-duck`,roof:`rf-fin`,exhaust:`polished`},{engine:`eng-s1`,suspension:`su-coil`}),G(`pub-23`,1,`鳳凰寬體`,{paintColor:`#111214`,liveryColor:`#d8b44a`,wheelColor:`#c9a23f`,wheelSize:18,rideHeight:-35,camber:-3},{livery:`lv-top`,wheelStyle:`wh-star`,frontBumper:`fb-wide`,rearBumper:`rb-wide`,sideSkirt:`ss-wide`,spoiler:`sp-wing`,exhaust:`ex-titan`},{engine:`eng-s3`,turbo:`tb-sport`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-race`}),G(`pub-23`,2,`勝利紅`,{paintColor:`#b61418`,paintFinish:`pearl`,liveryColor:`#ffffff`,wheelColor:`#c9ced6`,wheelSize:17,rideHeight:-25,camber:-1},{livery:`lv-twin`,wheelStyle:`wh-5spoke`,spoiler:`sp-duck`,exhaust:`polished`,tireLetter:`tl-white`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-31`,1,`黑金 VIP`,{paintColor:`#050505`,paintFinish:`pearl`,liveryColor:`#c9a23f`,wheelColor:`#c9a23f`,wheelSize:19,underglow:`#ffffff`,tint:3,rideHeight:-60,camber:-6},{livery:`lv-lower`,wheelStyle:`wh-dishmesh`,frontBumper:`fb-lip`,sideSkirt:`ss-wide`,spoiler:`sp-lip`,exhaust:`polished`,headlight:`hl-ice`},{engine:`eng-s1`,suspension:`su-coil`}),G(`pub-31`,2,`高速公路`,{paintColor:`#b8bec6`,liveryColor:`#111214`,wheelColor:`#15171b`,wheelSize:18,rideHeight:-30,camber:-2},{livery:`lv-belt`,wheelStyle:`wh-fine`,frontBumper:`fb-lip`,rearBumper:`rb-diffuser`,spoiler:`sp-lip`,hood:`hood-carbon`,exhaust:`ex-titan`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-sport`,brakes:`br-sport`}),G(`pub-37`,1,`直線狂牛`,{paintColor:`#d62e29`,liveryColor:`#ffffff`,wheelColor:`#3a3d42`,wheelSize:17,rideHeight:-10,camber:0},{livery:`lv-twin`,wheelStyle:`wh-dish`,hood:`hood-scoop`,spoiler:`sp-duck`,exhaust:`ex-titan`,tireLetter:`tl-white`,hoodPin:`hp-pin`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-semi`,brakes:`br-sport`}),G(`pub-37`,2,`沙漠疾駛`,{paintColor:`#c8a878`,liveryColor:`#6b3a1e`,wheelColor:`#3a3d42`,wheelSize:15,rideHeight:0,camber:0},{livery:`lv-lower`,wheelStyle:`wh-steel`,roof:`rf-rack`,lightPod:`lp-4`,mudFlap:`mf-black`,towHook:`th-rear`,exhaust:`polished`},{engine:`eng-s2`,tires:`ti-sport`,suspension:`su-sport`,brakes:`br-sport`}),G(`pub-39`,1,`工地黃`,{paintColor:`#f2b705`,liveryColor:`#111214`,wheelColor:`#15171b`,wheelSize:15,rideHeight:0,camber:0},{livery:`lv-belt`,wheelStyle:`wh-steel`,roof:`rf-rack`,lightPod:`lp-4`,mudFlap:`mf-black`,towHook:`th-both`,headlight:`hl-yellow`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-39`,2,`阿拉莫低底盤`,{paintColor:`#4b1d4f`,paintFinish:`pearl`,liveryColor:`#d8b44a`,wheelColor:`#c9ced6`,wheelSize:18,underglow:`#a44bff`,tint:3,rideHeight:-60,camber:-2},{livery:`lv-offset`,wheelStyle:`wh-dishmesh`,sideSkirt:`ss-slim`,exhaust:`ex-titan`,tireLetter:`tl-white`},{engine:`eng-s1`,suspension:`su-coil`}),G(`pub-41`,1,`攔截巡邏`,{paintColor:`#111214`,liveryColor:`#ffffff`,wheelColor:`#3a3d42`,wheelSize:16,rideHeight:-10,camber:0},{livery:`lv-lower`,wheelStyle:`wh-steel`,hood:`hood-bulge`,lightPod:`lp-4`,headlight:`hl-ice`,towHook:`th-front`,exhaust:`ex-titan`},{engine:`eng-s2`,tires:`ti-sport`,suspension:`su-sport`,brakes:`br-sport`}),G(`pub-41`,2,`古銅巡航`,{paintColor:`#8a5a2b`,paintFinish:`pearl`,liveryColor:`#f1e6cc`,wheelColor:`#c9a23f`,wheelSize:18,underglow:`#ffb000`,tint:2,rideHeight:-40,camber:-2},{livery:`lv-twin`,wheelStyle:`wh-dishmesh`,sideSkirt:`ss-slim`,spoiler:`sp-lip`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-42`,1,`木紋家庭`,{paintColor:`#2d4a2b`,liveryColor:`#8a5a2b`,wheelColor:`#c9ced6`,wheelSize:15,rideHeight:-10,camber:0},{livery:`lv-lower`,wheelStyle:`wh-5spoke`,mudFlap:`mf-black`,tireLetter:`tl-white`,towHook:`th-rear`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`}),G(`pub-42`,2,`沙丘拉力`,{paintColor:`#f4f4f2`,liveryColor:`#c8102e`,wheelColor:`#fafafa`,wheelSize:16,rideHeight:0,camber:-1},{livery:`lv-roundel`,wheelStyle:`wh-multi`,hood:`hood-scoop`,lightPod:`lp-4`,mudFlap:`mf-red`,headlight:`hl-yellow`,towHook:`th-both`,tireLetter:`tl-white`,exhaust:`ex-titan`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-sport`,drivetrain:`dt-awd`,brakes:`br-sport`}),G(`pub-43`,1,`灰色睡獸`,{paintColor:`#5c5f66`,liveryColor:`#3a3d42`,wheelColor:`#3a3d42`,wheelSize:16,rideHeight:-15,camber:-1},{livery:`lv-belt`,wheelStyle:`wh-5spoke`,exhaust:`ex-titan`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-race`}),G(`pub-43`,2,`快遞白藍`,{paintColor:`#f4f4f2`,liveryColor:`#1453c8`,wheelColor:`#3a3d42`,wheelSize:15,rideHeight:0,camber:0},{livery:`lv-offset`,wheelStyle:`wh-steel`,mudFlap:`mf-black`,towHook:`th-rear`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`}),G(`pub-44`,1,`元首座駕`,{paintColor:`#121212`,paintFinish:`pearl`,liveryColor:`#c9ced6`,wheelColor:`#c9ced6`,wheelSize:18,tint:3,rideHeight:-20,camber:0},{livery:`lv-lower`,wheelStyle:`wh-fine`,frontBumper:`fb-lip`,headlight:`hl-ice`,exhaust:`polished`},{engine:`eng-s2`,tires:`ti-sport`,suspension:`su-sport`,brakes:`br-sport`}),G(`pub-44`,2,`夜幕低趴`,{paintColor:`#123326`,paintFinish:`pearl`,liveryColor:`#c9a23f`,wheelColor:`#c9a23f`,wheelSize:19,underglow:`#2ee8a0`,tint:3,rideHeight:-60,camber:-7},{livery:`lv-twin`,wheelStyle:`wh-dishmesh`,sideSkirt:`ss-wide`,spoiler:`sp-lip`,exhaust:`ex-titan`},{engine:`eng-s1`,suspension:`su-coil`}),G(`pub-46`,1,`老爺拉力`,{paintColor:`#f1e6cc`,liveryColor:`#c8102e`,wheelColor:`#fafafa`,wheelSize:15,rideHeight:-10,camber:-1},{livery:`lv-roundel`,wheelStyle:`wh-steel`,frontBumper:`fb-lip`,lightPod:`lp-4`,mudFlap:`mf-red`,headlight:`hl-yellow`,towHook:`th-both`,tireLetter:`tl-white`,exhaust:`ex-titan`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-sport`,drivetrain:`dt-awd`,brakes:`br-sport`}),G(`pub-46`,2,`薄荷復古`,{paintColor:`#8fd3c0`,paintFinish:`pearl`,liveryColor:`#f4f4f2`,wheelColor:`#fafafa`,wheelSize:16,rideHeight:-20,camber:0},{livery:`lv-twin`,wheelStyle:`wh-5spoke`,spoiler:`sp-lip`,exhaust:`polished`,tireLetter:`tl-white`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-49`,1,`房車賽藍黃`,{paintColor:`#1d4fa3`,liveryColor:`#ffd23f`,wheelColor:`#15171b`,wheelSize:18,rideHeight:-40,camber:-3},{livery:`lv-triple`,wheelStyle:`wh-y`,frontBumper:`fb-race`,sideSkirt:`ss-sport`,spoiler:`sp-wing`,hood:`hood-vent`,louver:`rl-slats`,exhaust:`ex-titan`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-sport`}),G(`pub-49`,2,`消光灰`,{paintColor:`#5c5f66`,paintFinish:`matte`,liveryColor:`#111214`,wheelColor:`#15171b`,wheelSize:19,underglow:`#ff8c1a`,tint:3,rideHeight:-45,camber:-4},{livery:`lv-bolt`,wheelStyle:`wh-dish`,frontBumper:`fb-lip`,sideSkirt:`ss-wide`,spoiler:`sp-duck`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-50`,1,`雙線小馬`,{paintColor:`#f4f4f2`,liveryColor:`#1d4fa3`,wheelColor:`#c9ced6`,wheelSize:17,rideHeight:-25,camber:-2},{livery:`lv-twin`,wheelStyle:`wh-5spoke`,frontBumper:`fb-splitter`,hood:`hood-vent`,spoiler:`sp-duck`,exhaust:`ex-titan`,hoodPin:`hp-pin`},{engine:`eng-s3`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-sport`}),G(`pub-50`,2,`糖果紅`,{paintColor:`#a3122d`,paintFinish:`pearl`,liveryColor:`#111214`,wheelColor:`#c9ced6`,wheelSize:18,rideHeight:-30,camber:-1},{livery:`lv-top`,wheelStyle:`wh-dishmesh`,spoiler:`sp-lip`,exhaust:`polished`,tireLetter:`tl-redline`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-54`,1,`山道賽規`,{paintColor:`#f4f4f2`,liveryColor:`#c8102e`,wheelColor:`#c9a23f`,wheelSize:16,rideHeight:-30,camber:-2},{livery:`lv-lower`,wheelStyle:`wh-6spoke`,frontBumper:`fb-splitter`,rearBumper:`rb-race`,spoiler:`sp-duck`,hood:`hood-carbon`,louver:`rl-slats`,hoodPin:`hp-pin`,exhaust:`ex-titan`},{engine:`eng-s2`,tires:`ti-semi`,suspension:`su-coil`,weight:`wt-s1`,brakes:`br-sport`}),G(`pub-54`,2,`晚霞雙色`,{paintColor:`#e0701e`,paintFinish:`pearl`,liveryColor:`#2b2b27`,wheelColor:`#15171b`,wheelSize:17,underglow:`#ffb000`,tint:2,rideHeight:-40,camber:-3},{livery:`lv-offset`,wheelStyle:`wh-fine`,sideSkirt:`ss-slim`,spoiler:`sp-lip`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-55`,1,`時速三百`,{paintColor:`#1e90ff`,liveryColor:`#ffffff`,wheelColor:`#15171b`,wheelSize:19,rideHeight:-45,camber:-3},{livery:`lv-slash`,wheelStyle:`wh-y`,frontBumper:`fb-race`,rearBumper:`rb-race`,sideSkirt:`ss-sport`,spoiler:`sp-gt`,hood:`hood-vent`,exhaust:`ex-titan`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-slick`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-race`}),G(`pub-55`,2,`霓虹夜行`,{paintColor:`#5b2a86`,paintFinish:`pearl`,liveryColor:`#19c8d8`,wheelColor:`#15171b`,wheelSize:19,underglow:`#19e0ff`,tint:3,rideHeight:-50,camber:-4},{livery:`lv-bolt`,wheelStyle:`wh-turbine`,frontBumper:`fb-lip`,sideSkirt:`ss-wide`,spoiler:`sp-duck`,roof:`rf-fin`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-57`,1,`冰原拉力`,{paintColor:`#f4f4f2`,liveryColor:`#c8102e`,wheelColor:`#fafafa`,wheelSize:15,rideHeight:0,camber:-1},{livery:`lv-roundel`,wheelStyle:`wh-multi`,roof:`rf-rack`,lightPod:`lp-4`,mudFlap:`mf-red`,headlight:`hl-yellow`,towHook:`th-both`,tireLetter:`tl-white`,exhaust:`ex-titan`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-sport`,drivetrain:`dt-awd`,brakes:`br-sport`}),G(`pub-57`,2,`芥末復古`,{paintColor:`#c9a227`,paintFinish:`pearl`,liveryColor:`#2b2b27`,wheelColor:`#fafafa`,wheelSize:15,rideHeight:-25,camber:0},{livery:`lv-belt`,wheelStyle:`wh-steel`,spoiler:`sp-duck`,tireLetter:`tl-white`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),G(`pub-58`,1,`灰橘競技`,{paintColor:`#3a3d42`,liveryColor:`#ff6a13`,wheelColor:`#ff6a13`,wheelSize:17,rideHeight:-30,camber:-2},{livery:`lv-bolt`,wheelStyle:`wh-y`,frontBumper:`fb-race`,rearBumper:`rb-race`,sideSkirt:`ss-sport`,spoiler:`sp-wing`,hood:`hood-vent`,exhaust:`ex-titan`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-sport`}),G(`pub-58`,2,`粉彩通勤`,{paintColor:`#bfe6ff`,paintFinish:`pearl`,liveryColor:`#f4f4f2`,wheelColor:`#fafafa`,wheelSize:16,rideHeight:-20,camber:0},{livery:`lv-lower`,wheelStyle:`wh-fine`,roof:`rf-box`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`})],vn=re,yn=[{id:`stock`,name:`原廠`,note:`全部換回原廠`,parts:{},perf:{},look:{}},{id:`street`,name:`街道`,note:`小降車身、運動套件、小幅加馬力`,parts:{frontBumper:[`fb-sport`,`fb-lip`],rearBumper:[`rb-sport`,`rb-diffuser`],sideSkirt:[`ss-sport`],spoiler:[`sp-duck`],wheelStyle:[`wh-y`],exhaust:vn},perf:{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`,brakes:`br-sport`},look:{rideHeight:-25,camber:-1,wheelSize:18,tint:2}},{id:`track`,name:`賽道`,note:`全套空力、半熱熔胎、減重、大馬力`,parts:{frontBumper:[`fb-race`,`fb-sport`,`fb-lip`],rearBumper:[`rb-race`,`rb-diffuser`,`rb-sport`],sideSkirt:[`ss-sport`],spoiler:[`sp-gt`,`sp-wing`,`sp-duck`],hood:[`hood-vent`,`hood-carbon`],wheelStyle:[`wh-7spoke`],exhaust:[`ex-titan`],towHook:[`th-both`]},perf:{engine:`eng-s3`,turbo:`tb-sport`,tires:`ti-semi`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-race`},look:{rideHeight:-35,camber:-3,wheelSize:18}},{id:`drift`,name:`甩尾`,note:`改後驅、大馬力、運動胎、大外傾角`,parts:{frontBumper:[`fb-wide`,`fb-lip`],rearBumper:[`rb-wide`],sideSkirt:[`ss-wide`],spoiler:[`sp-duck`,`sp-wing`],wheelStyle:[`wh-dish`],exhaust:vn,tireLetter:[`tl-white`]},perf:{engine:`eng-s2`,turbo:`tb-big`,tires:`ti-sport`,suspension:`su-coil`,brakes:`br-sport`,drivetrain:`dt-rwd`},look:{rideHeight:-30,camber:-6,wheelSize:17}},{id:`show`,name:`展示車`,note:`車身最低、寬體、底盤燈、珠光漆；性能不動`,parts:{frontBumper:[`fb-wide`,`fb-sport`,`fb-lip`],rearBumper:[`rb-wide`,`rb-sport`,`rb-diffuser`],sideSkirt:[`ss-wide`],spoiler:[`sp-wing`,`sp-duck`],hood:[`hood-carbon`,`hood-vent`],wheelStyle:[`wh-dishmesh`],exhaust:[`ex-titan`]},perf:null,look:{rideHeight:-60,camber:-5,wheelSize:19,underglow:`#a44bff`,paintFinish:`pearl`,tint:3}}],bn=(e,t,n,r,i,a)=>({id:`${e}-${t}`,carId:e,name:n,parts:i,perf:a,look:r}),xn=[bn(`hatch-01`,1,`拉力白`,{paintColor:`#f2f2f2`,liveryColor:`#c8102e`,wheelColor:`#fafafa`,wheelSize:18,rideHeight:-15},{livery:`lv-slash`,wheelStyle:`wh-7spoke`,frontBumper:`fb-race`,rearBumper:`rb-diffuser`,spoiler:`sp-wing`,hood:`hood-vent`,sideSkirt:`ss-sport`,exhaust:`polished`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-sport`}),bn(`hatch-01`,2,`夜行黑`,{paintColor:`#101216`,paintFinish:`pearl`,liveryColor:`#19c8d8`,wheelColor:`#8a5a2b`,wheelSize:18,underglow:`#19e0ff`,tint:3,rideHeight:-40,camber:-3},{livery:`lv-belt`,wheelStyle:`wh-mesh`,frontBumper:`fb-lip`,rearBumper:`rb-sport`,spoiler:`sp-duck`,exhaust:`ex-titan`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),bn(`coupe-01`,1,`賽道紅`,{paintColor:`#c8102e`,liveryColor:`#ffffff`,wheelColor:`#15171b`,wheelSize:19,rideHeight:-35,camber:-3},{livery:`lv-triple`,wheelStyle:`wh-y`,frontBumper:`fb-race`,rearBumper:`rb-race`,spoiler:`sp-gt`,hood:`hood-carbon`,sideSkirt:`ss-sport`,exhaust:`ex-titan`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-slick`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-race`}),bn(`coupe-01`,2,`紫夜`,{paintColor:`#3b1d6e`,paintFinish:`pearl`,liveryColor:`#101216`,wheelColor:`#c9ced6`,wheelSize:19,underglow:`#a44bff`,tint:3,rideHeight:-55,camber:-5},{livery:`lv-lower`,wheelStyle:`wh-dish`,frontBumper:`fb-wide`,rearBumper:`rb-wide`,sideSkirt:`ss-wide`,spoiler:`sp-duck`,exhaust:`polished`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-coil`}),bn(`sedan-01`,1,`拉力藍金`,{paintColor:`#1d4fa3`,liveryColor:`#ffd23f`,wheelColor:`#c9a23f`,wheelSize:18,rideHeight:-10},{livery:`lv-check`,wheelStyle:`wh-multi`,frontBumper:`fb-sport`,rearBumper:`rb-sport`,spoiler:`sp-wing`,hood:`hood-vent`,sideSkirt:`ss-sport`,exhaust:`polished`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-coil`,brakes:`br-sport`}),bn(`sedan-01`,2,`灰狼`,{paintColor:`#4a4f57`,paintFinish:`matte`,liveryColor:`#ff8a1e`,wheelColor:`#15171b`,wheelSize:18,tint:2,rideHeight:-30,camber:-2},{livery:`lv-slash`,wheelStyle:`wh-5spoke`,frontBumper:`fb-lip`,rearBumper:`rb-diffuser`,spoiler:`sp-duck`,hood:`hood-carbon`,exhaust:`ex-titan`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-semi`,suspension:`su-coil`,weight:`wt-s1`,brakes:`br-race`}),bn(`coupe-02`,1,`山道甩尾`,{paintColor:`#f2f2f2`,liveryColor:`#1f4fd8`,wheelColor:`#c9a23f`,wheelSize:17,rideHeight:-30,camber:-5},{livery:`lv-bolt`,wheelStyle:`wh-dish`,frontBumper:`fb-sport`,rearBumper:`rb-sport`,sideSkirt:`ss-sport`,spoiler:`sp-duck`,exhaust:`polished`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-coil`,brakes:`br-sport`}),bn(`coupe-02`,2,`計時賽`,{paintColor:`#1f4fa8`,liveryColor:`#ffffff`,wheelSize:18,rideHeight:-30,camber:-3},{livery:`lv-roundel`,wheelStyle:`wh-fine`,frontBumper:`fb-race`,rearBumper:`rb-race`,spoiler:`sp-gt`,hood:`hood-vent`,exhaust:`ex-titan`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-slick`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-race`}),bn(`roadster-01`,1,`復古紅`,{paintColor:`#9b1b24`,liveryColor:`#ffffff`,wheelColor:`#c9ced6`,wheelSize:15,tint:0,rideHeight:-20},{livery:`lv-twin`,wheelStyle:`wh-steel`,frontBumper:`fb-lip`,spoiler:`sp-duck`},{tires:`ti-sport`,suspension:`su-sport`}),bn(`roadster-01`,2,`輕量賽車`,{paintColor:`#ffd23f`,liveryColor:`#101216`,wheelColor:`#fafafa`,wheelSize:16,rideHeight:-30,camber:-3},{livery:`lv-roundel`,wheelStyle:`wh-3spoke`,frontBumper:`fb-race`,spoiler:`sp-wing`,hood:`hood-vent`,sideSkirt:`ss-sport`,exhaust:`ex-titan`},{engine:`eng-s2`,tires:`ti-semi`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-sport`}),bn(`hatch-02`,1,`街道白`,{paintColor:`#f2f2f2`,liveryColor:`#c8102e`,wheelSize:18,tint:2,rideHeight:-30,camber:-1},{livery:`lv-belt`,wheelStyle:`wh-turbine`,frontBumper:`fb-lip`,rearBumper:`rb-diffuser`,spoiler:`sp-duck`,sideSkirt:`ss-slim`,exhaust:`polished`},{engine:`eng-s1`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-sport`,brakes:`br-sport`}),bn(`hatch-02`,2,`賽道小鋼砲`,{paintColor:`#0f6b4a`,liveryColor:`#101216`,wheelColor:`#8a5a2b`,wheelSize:18,rideHeight:-35,camber:-3},{livery:`lv-lower`,wheelStyle:`wh-7spoke`,frontBumper:`fb-race`,rearBumper:`rb-race`,spoiler:`sp-gt`,hood:`hood-vent`,sideSkirt:`ss-sport`,exhaust:`ex-titan`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-semi`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-race`}),bn(`hatch-03`,1,`紅白賽車`,{paintColor:`#f2f2f2`,liveryColor:`#c8102e`,wheelColor:`#c8102e`,wheelSize:18,caliperColor:`#d81f26`,rideHeight:-20,camber:-2},{livery:`lv-slash`,wheelStyle:`wh-6spoke`,frontBumper:`fb-sport`,rearBumper:`rb-diffuser`,hood:`hood-carbon`,sideSkirt:`ss-sport`,exhaust:`polished`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-race`}),bn(`hatch-03`,2,`暗夜藍`,{paintColor:`#1f4fd8`,paintFinish:`pearl`,liveryColor:`#101216`,wheelColor:`#15171b`,wheelSize:19,underglow:`#2a5cff`,tint:3,rideHeight:-45,camber:-4},{livery:`lv-top`,wheelStyle:`wh-y`,frontBumper:`fb-lip`,rearBumper:`rb-diffuser`,sideSkirt:`ss-slim`,exhaust:`ex-titan`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),bn(`hatch-04`,1,`橘色閃電`,{paintColor:`#f47b20`,liveryColor:`#101216`,wheelSize:18,rideHeight:-25},{livery:`lv-bolt`,wheelStyle:`wh-5spoke`,frontBumper:`fb-sport`,rearBumper:`rb-sport`,spoiler:`sp-wing`,sideSkirt:`ss-sport`,exhaust:`polished`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-coil`,brakes:`br-sport`}),bn(`hatch-04`,2,`拉力灰`,{paintColor:`#6b7280`,paintFinish:`matte`,liveryColor:`#ffffff`,wheelColor:`#fafafa`,wheelSize:17,rideHeight:-10},{livery:`lv-check`,wheelStyle:`wh-multi`,frontBumper:`fb-race`,rearBumper:`rb-race`,spoiler:`sp-gt`,hood:`hood-scoop`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-semi`,suspension:`su-coil`,weight:`wt-s1`,brakes:`br-race`,drivetrain:`dt-awd`}),bn(`hatch-05`,1,`黃蜂`,{paintColor:`#f2d21b`,liveryColor:`#101216`,wheelColor:`#15171b`,wheelSize:16,rideHeight:-25},{livery:`lv-twin`,wheelStyle:`wh-3spoke`,rearBumper:`rb-diffuser`,spoiler:`sp-duck`,sideSkirt:`ss-sport`,exhaust:`polished`},{engine:`eng-s1`,turbo:`tb-sport`,tires:`ti-sport`,suspension:`su-sport`}),bn(`hatch-05`,2,`小惡魔`,{paintColor:`#101216`,liveryColor:`#c8102e`,wheelColor:`#c8102e`,wheelSize:17,underglow:`#ff2a3c`,rideHeight:-40,camber:-3},{livery:`lv-lower`,wheelStyle:`wh-star`,rearBumper:`rb-race`,spoiler:`sp-gt`,hood:`hood-vent`,sideSkirt:`ss-sport`,exhaust:`ex-titan`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-semi`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-race`}),bn(`coupe-03`,1,`賽道藍`,{paintColor:`#2a5caa`,liveryColor:`#ffffff`,wheelSize:19,rideHeight:-30,camber:-3},{livery:`lv-triple`,wheelStyle:`wh-y`,frontBumper:`fb-race`,spoiler:`sp-gt`,hood:`hood-carbon`,sideSkirt:`ss-sport`,exhaust:`ex-titan`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-slick`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-race`}),bn(`coupe-03`,2,`寬體灰`,{paintColor:`#4a4f57`,paintFinish:`matte`,liveryColor:`#ff8a1e`,wheelSize:19,tint:3,rideHeight:-50,camber:-5},{livery:`lv-offset`,wheelStyle:`wh-dishmesh`,frontBumper:`fb-wide`,rearBumper:`rb-wide`,sideSkirt:`ss-wide`,spoiler:`sp-duck`,hood:`hood-vent`,exhaust:`polished`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-sport`}),bn(`coupe-04`,1,`經典銀`,{paintColor:`#c9ced6`,paintFinish:`pearl`,liveryColor:`#c8102e`,wheelSize:19,rideHeight:-20},{livery:`lv-belt`,wheelStyle:`wh-5spoke`,frontBumper:`fb-lip`,spoiler:`sp-duck`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`,brakes:`br-sport`}),bn(`coupe-04`,2,`賽道青`,{paintColor:`#00a9bd`,liveryColor:`#ffffff`,wheelColor:`#15171b`,wheelSize:19,rideHeight:-35,camber:-3},{livery:`lv-roundel`,wheelStyle:`wh-fine`,frontBumper:`fb-wide`,rearBumper:`rb-wide`,sideSkirt:`ss-wide`,spoiler:`sp-gt`,hood:`hood-vent`,exhaust:`ex-titan`},{engine:`eng-s3`,turbo:`tb-sport`,tires:`ti-slick`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-race`}),bn(`sedan-02`,1,`商務灰`,{paintColor:`#8a8d91`,paintFinish:`pearl`,liveryColor:`#101216`,wheelSize:19,rideHeight:-20},{livery:`lv-belt`,wheelStyle:`wh-multi`,frontBumper:`fb-lip`,spoiler:`sp-lip`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-sport`,suspension:`su-sport`}),bn(`sedan-02`,2,`夜行紫`,{paintColor:`#3b1d5e`,paintFinish:`metallic`,liveryColor:`#ffffff`,wheelColor:`#15171b`,wheelSize:19,underglow:`#a855f7`,tint:3,rideHeight:-45,camber:-4},{livery:`lv-offset`,wheelStyle:`wh-dishmesh`,frontBumper:`fb-sport`,rearBumper:`rb-sport`,sideSkirt:`ss-sport`,spoiler:`sp-duck`,hood:`hood-vent`,exhaust:`ex-titan`},{engine:`eng-s2`,turbo:`tb-sport`,tires:`ti-semi`,suspension:`su-coil`,brakes:`br-sport`}),bn(`sedan-03`,1,`義式紅`,{paintColor:`#b01020`,liveryColor:`#ffffff`,wheelSize:19,rideHeight:-15},{livery:`lv-top`,wheelStyle:`wh-5spoke`,frontBumper:`fb-lip`,exhaust:`polished`},{engine:`eng-s1`,tires:`ti-semi`,suspension:`su-sport`,brakes:`br-sport`}),bn(`sedan-03`,2,`賽道綠`,{paintColor:`#1f5d3a`,liveryColor:`#ffffff`,wheelColor:`#15171b`,wheelSize:19,rideHeight:-30,camber:-3},{livery:`lv-roundel`,wheelStyle:`wh-fine`,frontBumper:`fb-splitter`,hood:`hood-vent`,exhaust:`ex-titan`},{engine:`eng-s3`,turbo:`tb-big`,tires:`ti-slick`,suspension:`su-coil`,weight:`wt-s2`,brakes:`br-race`}),..._n];function Sn(e){return xn.filter(t=>t.carId===e)}var Cn=e=>b.find(t=>t.id===e)?.name??e;function wn(e){let t=ee(e.carId);return{...t,name:e.name,plateRegion:e.plateRegion,plateNumber:e.plateNumber,partColors:{...e.partColors},parts:{...t.parts,plate:e.parts.plate}}}function Tn(e){let t=z(e);if(!t||t.warnings.length)throw Error(`preset produced an invalid build: ${t?.warnings.join(`,`)}`);return t.build}function En(e,t){let n=yn.find(e=>e.id===t);if(!n)throw Error(`unknown style: ${t}`);let r=h(e.carId).hiddenParts??[],i=wn(e);i.paintColor=e.paintColor,i.liveryColor=e.liveryColor,i.wheelColor=e.wheelColor,i.caliperColor=e.caliperColor,Object.assign(i,n.look),i.perf=n.perf?{...M,...n.perf}:{...e.perf};let a=[];for(let e of g){let t=n.parts[e];if(!t)continue;let o=t.find(e=>!r.includes(e))??i.parts[e];i.parts[e]=o,Cn(o)!==Cn(t[0])&&a.push({slot:e,wanted:Cn(t[0]),got:Cn(o)})}return{build:Tn(i),replaced:a}}function Dn(e,t){let n=xn.find(e=>e.id===t);if(!n||n.carId!==e.carId)throw Error(`preset ${t} is not for ${e.carId}`);let r=h(e.carId).hiddenParts??[],i=wn(e);Object.assign(i,n.look),i.perf={...M,...n.perf};for(let e of g){let t=n.parts[e];t&&(i.parts[e]=t===`polished`?vn.find(e=>!r.includes(e)):t)}return Tn(i)}var On=.7,kn=3,An=.9,jn=12;function Mn(e,t=null){let n=e.pointAt(e.length-jn),r=e.project(n.x,n.z);return{car:Qt(n.x,n.z,n.heading),lap:mt(r.s,t),s:r.s,offset:r.offset,index:r.index,onGrass:!1,hitWall:!1,tick:0}}function Nn(e,t,n,r,i=1){let a=Math.abs(e.offset)>r.width/2,o=rn(e.car,t,n,i*(a?On:1),a?kn:1),s=r.project(o.x,o.z,e.index),c=r.width/2+r.shoulder-An,l=!1;if(Math.abs(s.offset)>c){l=!0;let e=Math.sign(s.offset),t=r.headings[s.index],n=-Math.sin(t)*e,i=Math.cos(t)*e,a=Math.abs(s.offset)-c;o.x-=n*a,o.z-=i*a;let u=Math.cos(o.heading),d=Math.sin(o.heading),f=o.u*u-o.v*d,p=o.u*d+o.v*u,m=f*n+p*i;if(m>0){f-=n*m*1.4,p-=i*m*1.4;let e=Math.max(.35,1-m/26);f*=e,p*=e}if(Math.hypot(f,p)>2){let e=Math.atan2(p,f),t=Math.atan2(Math.sin(e-o.heading),Math.cos(e-o.heading));Math.abs(t)<Math.PI/2&&(o.heading+=t*.5,o.r=o.r*.3+t*2)}else o.r*=.5;let h=Math.cos(o.heading),g=Math.sin(o.heading);o.u=f*h+p*g,o.v=-f*g+p*h,s=r.project(o.x,o.z,s.index)}return{car:o,lap:ht(e.lap,s.s,r.length),s:s.s,offset:s.offset,index:s.index,onGrass:Math.abs(s.offset)>r.width/2,hitWall:l,tick:e.tick+1}}function Pn(e,t,n,r=1){let{car:i}=e,a=Math.max(i.u,0),o=n.headings[e.index],s=Math.atan2(Math.sin(i.heading-o),Math.cos(i.heading-o));if(Math.abs(e.offset)>1.5&&Math.sign(s)===Math.sign(e.offset)&&a<4&&Math.abs(s)>.5)return{steer:Math.sign(s),throttle:0,brake:1,handbrake:!1};let c=6+.42*a,l=n.pointAt(e.s+c),u=l.x-i.x,d=l.z-i.z,f=Math.atan2(d,u)-i.heading,p=Math.atan2(2*t.wheelbase*Math.sin(f),Math.hypot(u,d)),m=Math.max(-1,Math.min(1,1.3*p/tn(a))),h=.72*t.grip*r*Kt,g=.8*en(t,r),_=a*a/(2*g)+25,v=1/0;for(let t=0;t<=_;t+=2){let r=Math.abs(n.curvatureAt(e.s+t));r<1e-4||(v=Math.min(v,Math.sqrt(h/r+2*g*t)))}if(a>v+.5)return{steer:m,throttle:0,brake:1,handbrake:!1};let y=a*a*Math.abs(n.curvatureAt(e.s+4))/h>.5||Math.abs(m)>.45,b=Math.max(Yt(t,a),1),x=Math.min(.5,.3*t.grip*r*t.mass*Kt/b);return{steer:m,throttle:a<v-.5?y?x:1:Math.min(.25,x),brake:0,handbrake:!1}}var Fn=[`bronze`,`silver`,`gold`],In={bronze:`銅牌`,silver:`銀牌`,gold:`金牌`},Ln={bronze:`銅`,silver:`銀`,gold:`金`},Rn={touge:{dry:{bronze:58.1,silver:54.8,gold:46.9},wet:{bronze:66.2,silver:62.7,gold:58.8}},circuit:{dry:{bronze:52.8,silver:49.5,gold:42.3},wet:{bronze:59.9,silver:56.6,gold:52.7}}};function zn(e){return{bronze:Math.round(e.bronze*60),silver:Math.round(e.silver*60),gold:Math.round(e.gold*60)}}function Bn(e,t){return zn(Rn[e][t])}function Vn(e,t){if(t===null)return null;let n=null;for(let r of Fn)t<=e[r]&&(n=r);return n}function Hn(e,t){let n=Vn(e,t),r=Fn[n===null?0:Fn.indexOf(n)+1];return r?{medal:r,ticks:e[r]}:null}function Un(e,t,n){return Vn(Bn(e,t),n)}function Wn(e,t,n){let r=pn(e),i=Ve(n,r),a=Mn(t);for(let e=0;e<18e3&&a.lap.laps<2;e++)a=Nn(a,Pn(a,r,t,i),r,t,i);if(a.lap.laps<2||a.lap.lastLapTicks===null)throw Error(`${e.carId} 自動駕駛跑不完兩圈`);return a.lap.lastLapTicks/60}function Gn(e){if(e.rivalTicks!==null&&e.lapTicks<e.rivalTicks)return{text:`贏了對手 ${((e.rivalTicks-e.lapTicks)/60).toFixed(3)} 秒`,beatRival:!0};let t=Vn(e.targets,e.bestBefore),n=Vn(e.targets,e.lapTicks);return n!==null&&Fn.indexOf(n)>(t===null?-1:Fn.indexOf(t))?{text:`${In[n]}！`,beatRival:!1}:null}var Kn=600,qn=36e3;function Jn(e,t,n=`touge`){let r=Ke(t,n),i=xe(t,n),a=null;try{let t=Number(e.getItem(r));Number.isInteger(t)&&t>=Kn&&t<=qn&&(a=t)}catch{}let o=U(e,i);return{best:a,ghost:o&&o.ticks===a?o:null,save(t,n){try{e.setItem(r,String(t))}catch{}return!n||n.ticks!==t?!1:(W(e,n,!0,i),!0)}}}var Yn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zn=`attached`,Qn=1e3,$n=1001,er=1002,tr=1003,nr=1004,rr=1005,ir=1006,ar=1007,or=1008,sr=1009,cr=1010,lr=1011,ur=1012,dr=1013,fr=1014,pr=1015,mr=1016,hr=1017,gr=1018,_r=1020,vr=35902,yr=35899,br=1021,xr=1022,Sr=1023,Cr=1026,wr=1027,Tr=1028,Er=1029,Dr=1030,Or=1031,kr=1033,Ar=33776,jr=33777,Mr=33778,Nr=33779,Pr=35840,Fr=35841,Ir=35842,Lr=35843,Rr=36196,zr=37492,Br=37496,Vr=37488,Hr=37489,Ur=37490,Wr=37491,Gr=37808,Kr=37809,qr=37810,Jr=37811,Yr=37812,Xr=37813,Zr=37814,Qr=37815,$r=37816,ei=37817,ti=37818,ni=37819,ri=37820,ii=37821,ai=36492,oi=36494,si=36495,ci=36283,li=36284,ui=36285,di=36286,fi=2300,pi=2301,mi=2302,hi=2303,gi=2400,_i=2401,vi=2402,yi=2500,bi=3200,xi=`srgb`,Si=`srgb-linear`,Ci=`linear`,wi=`srgb`,Ti=7680,Ei=35044,Di=35048,Oi=2e3;function ki(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ai(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ji(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Mi(){let e=ji(`canvas`);return e.style.display=`block`,e}var Ni={};function Pi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Fi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function K(...e){e=Fi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function q(...e){e=Fi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ii(...e){let t=e.join(` `);t in Ni||(Ni[t]=!0,K(...e))}function Li(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ri={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Bi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Vi=1234567,Hi=Math.PI/180,Ui=180/Math.PI;function Wi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Bi[e&255]+Bi[e>>8&255]+Bi[e>>16&255]+Bi[e>>24&255]+`-`+Bi[t&255]+Bi[t>>8&255]+`-`+Bi[t>>16&15|64]+Bi[t>>24&255]+`-`+Bi[n&63|128]+Bi[n>>8&255]+`-`+Bi[n>>16&255]+Bi[n>>24&255]+Bi[r&255]+Bi[r>>8&255]+Bi[r>>16&255]+Bi[r>>24&255]).toLowerCase()}function Gi(e,t,n){return Math.max(t,Math.min(n,e))}function Ki(e,t){return(e%t+t)%t}function qi(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Ji(e,t,n){return e===t?0:(n-e)/(t-e)}function Yi(e,t,n){return(1-n)*e+n*t}function Xi(e,t,n,r){return Yi(e,t,1-Math.exp(-n*r))}function Zi(e,t=1){return t-Math.abs(Ki(e,t*2)-t)}function Qi(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function $i(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ea(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ta(e,t){return e+Math.random()*(t-e)}function na(e){return e*(.5-Math.random())}function ra(e){e!==void 0&&(Vi=e);let t=Vi+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ia(e){return e*Hi}function aa(e){return e*Ui}function oa(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function sa(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function ca(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function la(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:K(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function ua(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function da(e,t){if(t.constructor===Float32Array)return e;let n=ua(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fa(e,t){if(t.constructor===Float32Array)return e;let n=ua(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var pa={DEG2RAD:Hi,RAD2DEG:Ui,generateUUID:Wi,clamp:Gi,euclideanModulo:Ki,mapLinear:qi,inverseLerp:Ji,lerp:Yi,damp:Xi,pingpong:Zi,smoothstep:Qi,smootherstep:$i,randInt:ea,randFloat:ta,randFloatSpread:na,seededRandom:ra,degToRad:ia,radToDeg:aa,isPowerOfTwo:oa,ceilPowerOfTwo:sa,floorPowerOfTwo:ca,setQuaternionFromProperEuler:la,normalize:fa,denormalize:da},J=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Gi(this.x,e.x,t.x),this.y=Gi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Gi(this.x,e,t),this.y=Gi(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ma=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:K(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ga.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ga.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Gi(this.x,e.x,t.x),this.y=Gi(this.y,e.y,t.y),this.z=Gi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Gi(this.x,e,t),this.y=Gi(this.y,e,t),this.z=Gi(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ha.copy(this).projectOnVector(e),this.sub(ha)}reflect(e){return this.sub(ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ha=new Y,ga=new ma,_a=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ii(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(va.makeScale(e,t)),this}rotate(e){return Ii(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(va.makeRotation(-e)),this}translate(e,t){return Ii(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},va=new _a,ya=new _a().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ba=new _a().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xa(){let e={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ca(e.r),e.g=Ca(e.g),e.b=Ca(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wa(e.r),e.g=wa(e.g),e.b=wa(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ci:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Si]:{primaries:t,whitePoint:r,transfer:Ci,toXYZ:ya,fromXYZ:ba,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:t,whitePoint:r,transfer:wi,toXYZ:ya,fromXYZ:ba,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),e}var Sa=xa();function Ca(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wa(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ta,Ea=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ta===void 0&&(Ta=ji(`canvas`)),Ta.width=e.width,Ta.height=e.height;let t=Ta.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ta}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ji(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ca(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ca(t[e]/255)*255):t[e]=Ca(t[e]);return{data:t,width:e.width,height:e.height}}return K(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Da=0,Oa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Da++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ka(r[t].image)):e.push(ka(r[t]))}else e=ka(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ka(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ea.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(K(`Texture: Unable to serialize Texture.`),{})}var Aa=0,ja=new Y,Ma=class e extends zi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=$n,i=$n,a=ir,o=or,s=Sr,c=sr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Aa++}),this.uuid=Wi(),this.name=``,this.source=new Oa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _a,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){K(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x-=Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y-=Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ma.DEFAULT_IMAGE=null,Ma.DEFAULT_MAPPING=300,Ma.DEFAULT_ANISOTROPY=1;var Na=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Gi(this.x,e.x,t.x),this.y=Gi(this.y,e.y,t.y),this.z=Gi(this.z,e.z,t.z),this.w=Gi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Gi(this.x,e,t),this.y=Gi(this.y,e,t),this.z=Gi(this.z,e,t),this.w=Gi(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ir,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Na(0,0,e,t),this.scissorTest=!1,this.viewport=new Na(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ma({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ir,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Oa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Fa=class extends Pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ia=class extends Ma{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tr,this.minFilter=tr,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},La=class extends Ma{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tr,this.minFilter=tr,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ra=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/za.setFromMatrixColumn(e,0).length(),i=1/za.setFromMatrixColumn(e,1).length(),a=1/za.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Va,e,Ha)}lookAt(e,t,n){let r=this.elements;return Ga.subVectors(e,t),Ga.lengthSq()===0&&(Ga.z=1),Ga.normalize(),Ua.crossVectors(n,Ga),Ua.lengthSq()===0&&(Math.abs(n.z)===1?Ga.x+=1e-4:Ga.z+=1e-4,Ga.normalize(),Ua.crossVectors(n,Ga)),Ua.normalize(),Wa.crossVectors(Ga,Ua),r[0]=Ua.x,r[4]=Wa.x,r[8]=Ga.x,r[1]=Ua.y,r[5]=Wa.y,r[9]=Ga.y,r[2]=Ua.z,r[6]=Wa.z,r[10]=Ga.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=za.set(r[0],r[1],r[2]).length(),o=za.set(r[4],r[5],r[6]).length(),s=za.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ba.copy(this);let c=1/a,l=1/o,u=1/s;return Ba.elements[0]*=c,Ba.elements[1]*=c,Ba.elements[2]*=c,Ba.elements[4]*=l,Ba.elements[5]*=l,Ba.elements[6]*=l,Ba.elements[8]*=u,Ba.elements[9]*=u,Ba.elements[10]*=u,t.setFromRotationMatrix(Ba),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Oi,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Oi,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},za=new Y,Ba=new Ra,Va=new Y(0,0,0),Ha=new Y(1,1,1),Ua=new Y,Wa=new Y,Ga=new Y,Ka=new Ra,qa=new ma,Ja=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Gi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Gi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Gi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Gi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Gi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Gi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:K(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ka.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ka,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qa.setFromEuler(this),this.setFromQuaternion(qa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ja.DEFAULT_ORDER=`XYZ`;var Ya=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Xa=0,Za=new Y,Qa=new ma,$a=new Ra,eo=new Y,to=new Y,no=new Y,ro=new ma,io=new Y(1,0,0),ao=new Y(0,1,0),oo=new Y(0,0,1),so={type:`added`},co={type:`removed`},lo={type:`childadded`,child:null},uo={type:`childremoved`,child:null},fo=class e extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xa++}),this.uuid=Wi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new Ja,r=new ma,i=new Y(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ra},normalMatrix:{value:new _a}}),this.matrix=new Ra,this.matrixWorld=new Ra,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qa.setFromAxisAngle(e,t),this.quaternion.multiply(Qa),this}rotateOnWorldAxis(e,t){return Qa.setFromAxisAngle(e,t),this.quaternion.premultiply(Qa),this}rotateX(e){return this.rotateOnAxis(io,e)}rotateY(e){return this.rotateOnAxis(ao,e)}rotateZ(e){return this.rotateOnAxis(oo,e)}translateOnAxis(e,t){return Za.copy(e).applyQuaternion(this.quaternion),this.position.add(Za.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(io,e)}translateY(e){return this.translateOnAxis(ao,e)}translateZ(e){return this.translateOnAxis(oo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($a.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$a.lookAt(to,eo,this.up):$a.lookAt(eo,to,this.up),this.quaternion.setFromRotationMatrix($a),r&&($a.extractRotation(r.matrixWorld),Qa.setFromRotationMatrix($a),this.quaternion.premultiply(Qa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(q(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(so),lo.child=e,this.dispatchEvent(lo),lo.child=null):q(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(co),uo.child=e,this.dispatchEvent(uo),uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$a.multiply(e.parent.matrixWorld)),e.applyMatrix4($a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(so),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,no),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,ro,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};fo.DEFAULT_UP=new Y(0,1,0),fo.DEFAULT_MATRIX_AUTO_UPDATE=!0,fo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var po=class extends fo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mo={type:`move`},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new po,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new po,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new po,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new po;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},go={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_o={h:0,s:0,l:0},vo={h:0,s:0,l:0};function yo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sa.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sa.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sa.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sa.workingColorSpace){if(e=Ki(e,1),t=Gi(t,0,1),n=Gi(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yo(i,r,e+1/3),this.g=yo(i,r,e),this.b=yo(i,r,e-1/3)}return Sa.colorSpaceToWorking(this,r),this}setStyle(e,t=xi){function n(t){t!==void 0&&parseFloat(t)<1&&K(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:K(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);K(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xi){let n=go[e.toLowerCase()];return n===void 0?K(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}copyLinearToSRGB(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Sa.workingToColorSpace(bo.copy(this),e),Math.round(Gi(bo.r*255,0,255))*65536+Math.round(Gi(bo.g*255,0,255))*256+Math.round(Gi(bo.b*255,0,255))}getHexString(e=xi){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sa.workingColorSpace){Sa.workingToColorSpace(bo.copy(this),t);let n=bo.r,r=bo.g,i=bo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Sa.workingColorSpace){return Sa.workingToColorSpace(bo.copy(this),t),e.r=bo.r,e.g=bo.g,e.b=bo.b,e}getStyle(e=xi){Sa.workingToColorSpace(bo.copy(this),e);let t=bo.r,n=bo.g,r=bo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_o),this.setHSL(_o.h+e,_o.s+t,_o.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_o),e.getHSL(vo);let n=Yi(_o.h,vo.h,t),r=Yi(_o.s,vo.s,t),i=Yi(_o.l,vo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bo=new X;X.NAMES=go;var xo=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new X(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},So=class extends fo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ja,this.environmentIntensity=1,this.environmentRotation=new Ja,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Co=new Y,wo=new Y,To=new Y,Eo=new Y,Do=new Y,Oo=new Y,ko=new Y,Ao=new Y,jo=new Y,Mo=new Y,No=new Na,Po=new Na,Fo=new Na,Io=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Co.subVectors(e,t),r.cross(Co);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Co.subVectors(r,t),wo.subVectors(n,t),To.subVectors(e,t);let a=Co.dot(Co),o=Co.dot(wo),s=Co.dot(To),c=wo.dot(wo),l=wo.dot(To),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Eo)!==null&&Eo.x>=0&&Eo.y>=0&&Eo.x+Eo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Eo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Eo.x),s.addScaledVector(a,Eo.y),s.addScaledVector(o,Eo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return No.setScalar(0),Po.setScalar(0),Fo.setScalar(0),No.fromBufferAttribute(e,t),Po.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(No,i.x),a.addScaledVector(Po,i.y),a.addScaledVector(Fo,i.z),a}static isFrontFacing(e,t,n,r){return Co.subVectors(n,t),wo.subVectors(e,t),Co.cross(wo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Co.subVectors(this.c,this.b),wo.subVectors(this.a,this.b),Co.cross(wo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Do.subVectors(r,n),Oo.subVectors(i,n),Ao.subVectors(e,n);let s=Do.dot(Ao),c=Oo.dot(Ao);if(s<=0&&c<=0)return t.copy(n);jo.subVectors(e,r);let l=Do.dot(jo),u=Oo.dot(jo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Do,a);Mo.subVectors(e,i);let f=Do.dot(Mo),p=Oo.dot(Mo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Oo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ko.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ko,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Do,a).addScaledVector(Oo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lo=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,zo):zo.fromBufferAttribute(r,t),zo.applyMatrix4(e.matrixWorld),this.expandByPoint(zo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zo),zo.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),Jo.subVectors(this.max,qo),Vo.subVectors(e.a,qo),Ho.subVectors(e.b,qo),Uo.subVectors(e.c,qo),Wo.subVectors(Ho,Vo),Go.subVectors(Uo,Ho),Ko.subVectors(Vo,Uo);let t=[0,-Wo.z,Wo.y,0,-Go.z,Go.y,0,-Ko.z,Ko.y,Wo.z,0,-Wo.x,Go.z,0,-Go.x,Ko.z,0,-Ko.x,-Wo.y,Wo.x,0,-Go.y,Go.x,0,-Ko.y,Ko.x,0];return!Zo(t,Vo,Ho,Uo,Jo)||(t=[1,0,0,0,1,0,0,0,1],!Zo(t,Vo,Ho,Uo,Jo))?!1:(Yo.crossVectors(Wo,Go),t=[Yo.x,Yo.y,Yo.z],Zo(t,Vo,Ho,Uo,Jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ro[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ro[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ro[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ro[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ro[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ro[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ro[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ro[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ro)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ro=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],zo=new Y,Bo=new Lo,Vo=new Y,Ho=new Y,Uo=new Y,Wo=new Y,Go=new Y,Ko=new Y,qo=new Y,Jo=new Y,Yo=new Y,Xo=new Y;function Zo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Xo.fromArray(e,a);let o=i.x*Math.abs(Xo.x)+i.y*Math.abs(Xo.y)+i.z*Math.abs(Xo.z),s=t.dot(Xo),c=n.dot(Xo),l=r.dot(Xo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Qo=new Y,$o=new J,es=0,ts=class extends zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:es++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ei,this.updateRanges=[],this.gpuType=pr,this.version=0,this._normalizationScale=e===void 0?void 0:ua(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXYZ(t,Qo.x,Qo.y,Qo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix4(e),this.setXYZ(t,Qo.x,Qo.y,Qo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyNormalMatrix(e),this.setXYZ(t,Qo.x,Qo.y,Qo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.transformDirection(e),this.setXYZ(t,Qo.x,Qo.y,Qo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?da(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fa(e,this.array):Math.round(e*t)}},ns=class extends ts{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rs=class extends ts{constructor(e,t,n){super(new Uint32Array(e),t,n)}},is=class extends ts{constructor(e,t,n){super(new Float32Array(e),t,n)}},as=new Lo,os=new Y,ss=new Y,cs=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?as.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(os,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ss.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(ss)),this.expandByPoint(os.copy(e.center).sub(ss))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ls=0,us=new Ra,ds=new fo,fs=new Y,ps=new Lo,ms=new Lo,hs=new Y,gs=class e extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ls++}),this.uuid=Wi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ki(e)?rs:ns)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new _a().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return us.makeRotationFromQuaternion(e),this.applyMatrix4(us),this}rotateX(e){return us.makeRotationX(e),this.applyMatrix4(us),this}rotateY(e){return us.makeRotationY(e),this.applyMatrix4(us),this}rotateZ(e){return us.makeRotationZ(e),this.applyMatrix4(us),this}translate(e,t,n){return us.makeTranslation(e,t,n),this.applyMatrix4(us),this}scale(e,t,n){return us.makeScale(e,t,n),this.applyMatrix4(us),this}lookAt(e){return ds.lookAt(e),ds.updateMatrix(),this.applyMatrix4(ds.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new is(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&K(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ps.setFromBufferAttribute(n),this.morphTargetsRelative?(hs.addVectors(this.boundingBox.min,ps.min),this.boundingBox.expandByPoint(hs),hs.addVectors(this.boundingBox.max,ps.max),this.boundingBox.expandByPoint(hs)):(this.boundingBox.expandByPoint(ps.min),this.boundingBox.expandByPoint(ps.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&q(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Y,1/0);else if(e){let n=this.boundingSphere.center;if(ps.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ms.setFromBufferAttribute(n),this.morphTargetsRelative?(hs.addVectors(ps.min,ms.min),ps.expandByPoint(hs),hs.addVectors(ps.max,ms.max),ps.expandByPoint(hs)):(ps.expandByPoint(ms.min),ps.expandByPoint(ms.max))}ps.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hs.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hs));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hs.fromBufferAttribute(a,t),o&&(fs.fromBufferAttribute(e,t),hs.add(fs)),r=Math.max(r,n.distanceToSquared(hs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&q(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){q(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ts(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let l=new Y,u=new Y,d=new Y,f=new J,p=new J,m=new J,h=new Y,g=new Y;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Y,b=new Y,x=new Y,S=new Y;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ts(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hs.fromBufferAttribute(e,t),hs.normalize(),e.setXYZ(t,hs.x,hs.y,hs.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ts(a,r,i)}if(this.index===null)return K(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ei,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vs(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Wi()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ys=new Y,bs=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ua(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix4(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ys.fromBufferAttribute(this,t),ys.applyNormalMatrix(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ys.fromBufferAttribute(this,t),ys.transformDirection(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Pi(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ts(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pi(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?da(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fa(e,this.data.array):Math.round(e*t)}},xs=new Y,Ss=new Y,Cs=new _a,ws=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xs.subVectors(n,t).cross(Ss.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cs.getNormalMatrix(e),r=this.coplanarPoint(xs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ts=0,Es=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ts++}),this.uuid=Wi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){K(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ws().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new J().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ds=class extends Es{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new X(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Os,ks=new Y,As=new Y,js=new Y,Ms=new J,Ns=new J,Ps=new Ra,Fs=new Y,Is=new Y,Ls=new Y,Rs=new J,zs=new J,Bs=new J,Vs=class extends fo{constructor(e=new Ds){if(super(),this.isSprite=!0,this.type=`Sprite`,Os===void 0){Os=new gs;let e=new _s(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute(`position`,new bs(e,3,0,!1)),Os.setAttribute(`uv`,new bs(e,2,3,!1))}this.geometry=Os,this.material=e,this.center=new J(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&q(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),As.setFromMatrixScale(this.matrixWorld),Ps.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-js.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Hs(Fs.set(-.5,-.5,0),js,a,As,r,i),Hs(Is.set(.5,-.5,0),js,a,As,r,i),Hs(Ls.set(.5,.5,0),js,a,As,r,i),Rs.set(0,0),zs.set(1,0),Bs.set(1,1);let o=e.ray.intersectTriangle(Fs,Is,Ls,!1,ks);if(o===null&&(Hs(Is.set(-.5,.5,0),js,a,As,r,i),zs.set(0,1),o=e.ray.intersectTriangle(Fs,Ls,Is,!1,ks),o===null))return;let s=e.ray.origin.distanceTo(ks);s<e.near||s>e.far||t.push({distance:s,point:ks.clone(),uv:Io.getInterpolation(ks,Fs,Is,Ls,Rs,zs,Bs,new J),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Hs(e,t,n,r,i,a){Ms.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ns.copy(Ms):(Ns.x=a*Ms.x-i*Ms.y,Ns.y=i*Ms.x+a*Ms.y),e.copy(t),e.x+=Ns.x,e.y+=Ns.y,e.applyMatrix4(Ps)}var Us=new Y,Ws=new Y,Gs=new Y,Ks=new Y,qs=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Us.copy(this.origin).addScaledVector(this.direction,t),Us.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ws.copy(e).add(t).multiplyScalar(.5),Gs.copy(t).sub(e).normalize(),Ks.copy(this.origin).sub(Ws);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Gs),o=Ks.dot(this.direction),s=-Ks.dot(Gs),c=Ks.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ws).addScaledVector(Gs,d),f}intersectSphere(e,t){if(e.radius<0)return null;Us.subVectors(e.center,this.origin);let n=Us.dot(this.direction),r=Us.dot(Us)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Us)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,L=E-F*D,te=O-P*A,R=k-F*A,ne=j-P*N,re=M-F*N,z=ne*R-re*te,ie=ee*re-L*ne,B=te*L-R*ee;if(r){if(z<0||ie<0||B<0)return null}else if((z<0||ie<0||B<0)&&(z>0||ie>0||B>0))return null;let ae=z+ie+B;if(ae===0)return null;let oe=I*(z*D+ie*A+B*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Js=class extends Es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ja,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ys=new Ra,Xs=new qs,Zs=new cs,Qs=new Y,$s=new Y,ec=new Y,tc=new Y,nc=new Y,rc=new Y,ic=new Y,ac=new Y,Z=class extends fo{constructor(e=new gs,t=new Js){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){rc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(nc.fromBufferAttribute(s,e),a?rc.addScaledVector(nc,r):rc.addScaledVector(nc.sub(t),r))}t.add(rc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(i),Xs.copy(e.ray).recast(e.near),Zs.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Zs,Qs)===null||Xs.origin.distanceToSquared(Qs)>(e.far-e.near)**2)||(Ys.copy(i).invert(),Xs.copy(e.ray).applyMatrix4(Ys),(n.boundingBox===null||Xs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=sc(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=sc(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=sc(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=sc(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oc(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ac.copy(s),ac.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ac);return l<n.near||l>n.far?null:{distance:l,point:ac.clone(),object:e}}function sc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,$s),e.getVertexPosition(c,ec),e.getVertexPosition(l,tc);let u=oc(e,t,n,r,$s,ec,tc,ic);if(u){let e=new Y;Io.getBarycoord(ic,$s,ec,tc,e),i&&(u.uv=Io.getInterpolatedAttribute(i,s,c,l,e,new J)),a&&(u.uv1=Io.getInterpolatedAttribute(a,s,c,l,e,new J)),o&&(u.normal=Io.getInterpolatedAttribute(o,s,c,l,e,new Y),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Y,materialIndex:0};Io.getNormal($s,ec,tc,t.normal),u.face=t,u.barycoord=e}return u}var cc=new Na,lc=new Na,uc=new Na,dc=new Na,fc=new Ra,pc=new Y,mc=new cs,hc=new Ra,gc=new qs,_c=class extends Z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=Zn,this.bindMatrix=new Ra,this.bindMatrixInverse=new Ra,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Lo),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingBox.expandByPoint(pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cs),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingSphere.expandByPoint(pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(r),e.ray.intersectsSphere(mc)!==!1&&(hc.copy(r).invert(),gc.copy(e.ray).applyMatrix4(hc),(this.boundingBox===null||gc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,gc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Na,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():K(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;lc.fromBufferAttribute(r.attributes.skinIndex,e),uc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(cc.copy(t),t.set(0,0,0,0)):(cc.set(t.x,t.y,t.z,1),t.set(0,0,0)),cc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=uc.getComponent(e);if(r!==0){let i=lc.getComponent(e);fc.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(dc.copy(cc).applyMatrix4(fc),r)}}return t.isVector4&&(t.w=cc.w),t.applyMatrix4(this.bindMatrixInverse)}},vc=class extends fo{constructor(){super(),this.isBone=!0,this.type=`Bone`}},yc=class extends Ma{constructor(e=null,t=1,n=1,r,i,a,o,s,c=tr,l=tr,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bc=new Ra,xc=new Ra,Sc=class e{constructor(e=[],t=[]){this.uuid=Wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){K(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Ra)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Ra;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:xc;bc.multiplyMatrices(i,t[r]),bc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yc(t,e,e,Sr,pr);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(K(`Skeleton: No bone found with UUID:`,r),i=new vc),this.bones.push(i),this.boneInverses.push(new Ra().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Cc=class extends ts{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wc=new Ra,Tc=new Ra,Ec=[],Dc=new Lo,Oc=new Ra,kc=new Z,Ac=new cs,jc=class extends Z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Oc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Lo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),Dc.copy(e.boundingBox).applyMatrix4(wc),this.boundingBox.union(Dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),Ac.copy(e.boundingSphere).applyMatrix4(wc),this.boundingSphere.union(Ac)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(kc.geometry=this.geometry,kc.material=this.material,kc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ac.copy(this.boundingSphere),Ac.applyMatrix4(n),e.ray.intersectsSphere(Ac)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,wc),Tc.multiplyMatrices(n,wc),kc.matrixWorld=Tc,kc.raycast(e,Ec);for(let e=0,n=Ec.length;e<n;e++){let n=Ec[e];n.instanceId=i,n.object=this,t.push(n)}Ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(r*this.count),r,this.count,Tr,pr));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mc=new cs,Nc=new J(.5,.5),Pc=new Y,Fc=class{constructor(e=new ws,t=new ws,n=new ws,r=new ws,i=new ws,a=new ws){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mc)}intersectsSprite(e){return Mc.center.set(0,0,0),Mc.radius=.7071067811865476+Nc.distanceTo(e.center),Mc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Pc.x=r.normal.x>0?e.max.x:e.min.x,Pc.y=r.normal.y>0?e.max.y:e.min.y,Pc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ic=new Ra,Lc=class e{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Fc),n[e].setFromProjectionMatrix(Ic,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Fc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Rc=class extends Es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zc=new Y,Bc=new Y,Vc=new Ra,Hc=new qs,Uc=new cs,Wc=new Y,Gc=new Y,Kc=class extends fo{constructor(e=new gs,t=new Rc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)zc.fromBufferAttribute(t,e-1),Bc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=zc.distanceTo(Bc);e.setAttribute(`lineDistance`,new is(n,1))}else K(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(r),Uc.radius+=i,e.ray.intersectsSphere(Uc)===!1)return;Vc.copy(r).invert(),Hc.copy(e.ray).applyMatrix4(Vc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=qc(this,e,Hc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=qc(this,e,Hc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=qc(this,e,Hc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=qc(this,e,Hc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function qc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(zc.fromBufferAttribute(s,i),Bc.fromBufferAttribute(s,a),n.distanceSqToSegment(zc,Bc,Wc,Gc)>r)return;Wc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Wc);if(!(c<t.near||c>t.far))return{distance:c,point:Gc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Jc=new Y,Yc=new Y,Xc=class extends Kc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Jc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Jc.distanceTo(Yc);e.setAttribute(`lineDistance`,new is(n,1))}else K(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Zc=class extends Kc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Qc=class extends Es{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$c=new Ra,el=new qs,tl=new cs,nl=new Y,rl=class extends fo{constructor(e=new gs,t=new Qc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),tl.radius+=i,e.ray.intersectsSphere(tl)===!1)return;$c.copy(r).invert(),el.copy(e.ray).applyMatrix4($c);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);nl.fromBufferAttribute(l,n),il(nl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)nl.fromBufferAttribute(l,a),il(nl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function il(e,t,n,r,i,a,o){let s=el.distanceSqToPoint(e);if(s<n){let n=new Y;el.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var al=class extends Ma{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ol=class extends Ma{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sl=class extends Ma{constructor(e,t,n=fr,r,i,a,o=tr,s=tr,c,l=Cr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cl=class extends sl{constructor(e,t=fr,n=301,r,i,a=tr,o=tr,s,c=Cr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ll=class extends Ma{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ul=class e extends gs{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new is(c,3)),this.setAttribute(`normal`,new is(l,3)),this.setAttribute(`uv`,new is(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dl=class e extends gs{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new Y,l=new J;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new is(a,3)),this.setAttribute(`normal`,new is(o,3)),this.setAttribute(`uv`,new is(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fl=class e extends gs{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new is(u,3)),this.setAttribute(`normal`,new is(d,3)),this.setAttribute(`uv`,new is(f,2));function _(){let a=new Y,_=new Y,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new J,m=new Y,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pl=class e extends fl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function ml(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=hl(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Sl(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return _l(a,o,n,s,c,l,0),o}function hl(e,t,n,r,i){let a;if(i===Kl(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ul(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ul(i/r|0,e[i],e[i+1],a);return a&&Fl(a,a.next)&&(Wl(a),a=a.next),a}function gl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Fl(n,n.next)||Pl(n.prev,n,n.next)===0)){if(Wl(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function _l(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Dl(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?yl(e,r,i,a):vl(e))t.push(c.i,e.i,l.i),Wl(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=bl(gl(e),t),_l(e,t,n,r,i,a,2)):o===2&&xl(e,t,n,r,i,a):_l(gl(e),t,n,r,i,a,1);break}}}function vl(e){let t=e.prev,n=e,r=e.next;if(Pl(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ml(i,s,a,c,o,l,m.x,m.y)&&Pl(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Pl(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=kl(p,m,t,n,r),v=kl(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ml(s,u,c,d,l,f,y.x,y.y)&&Pl(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ml(s,u,c,d,l,f,b.x,b.y)&&Pl(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ml(s,u,c,d,l,f,y.x,y.y)&&Pl(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ml(s,u,c,d,l,f,b.x,b.y)&&Pl(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function bl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Fl(r,i)&&Il(r,n,n.next,i)&&Bl(r,i)&&Bl(i,r)&&(t.push(r.i,n.i,i.i),Wl(n),Wl(n.next),n=e=i),n=n.next}while(n!==e);return gl(n)}function xl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Nl(o,e)){let s=Hl(o,e);o=gl(o,o.next),s=gl(s,s.next),_l(o,t,n,r,i,a,0),_l(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Sl(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=hl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Al(o))}i.sort(Cl);for(let e=0;e<i.length;e++)n=wl(i[e],n);return n}function Cl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function wl(e,t){let n=Tl(e,t);if(!n)return t;let r=Hl(n,e);return gl(r,r.next),gl(n,n.next)}function Tl(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Fl(e,n))return n;do{if(Fl(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&jl(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Bl(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&El(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function El(e,t){return Pl(e.prev,e,t.prev)<0&&Pl(t.next,e,e.next)<0}function Dl(e,t,n,r){let i=e;do i.z===0&&(i.z=kl(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ol(i)}function Ol(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function kl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Al(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function jl(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ml(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&jl(e,t,n,r,i,a,o,s)}function Nl(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!zl(e,t)&&(Bl(e,t)&&Bl(t,e)&&Vl(e,t)&&(Pl(e.prev,e,t.prev)||Pl(e,t.prev,t))||Fl(e,t)&&Pl(e.prev,e,e.next)>0&&Pl(t.prev,t,t.next)>0)}function Pl(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Fl(e,t){return e.x===t.x&&e.y===t.y}function Il(e,t,n,r){let i=Rl(Pl(e,t,n)),a=Rl(Pl(e,t,r)),o=Rl(Pl(n,r,e)),s=Rl(Pl(n,r,t));return!!(i!==a&&o!==s||i===0&&Ll(e,n,t)||a===0&&Ll(e,r,t)||o===0&&Ll(n,e,r)||s===0&&Ll(n,t,r))}function Ll(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Rl(e){return e>0?1:e<0?-1:0}function zl(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Il(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Bl(e,t){return Pl(e.prev,e,e.next)<0?Pl(e,t,e.next)>=0&&Pl(e,e.prev,t)>=0:Pl(e,t,e.prev)<0||Pl(e,e.next,t)<0}function Vl(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Hl(e,t){let n=Gl(e.i,e.x,e.y),r=Gl(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ul(e,t,n,r){let i=Gl(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Wl(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Gl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kl(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ql=class{static triangulate(e,t,n=2){return ml(e,t,n)}},Jl=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Yl(e),Xl(n,e);let a=e.length;t.forEach(Yl);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Xl(n,t[e]);let o=ql.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Yl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Xl(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Zl=class e extends gs{constructor(e=[new J(0,-.5),new J(.5,0),new J(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Gi(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new Y,d=new J,f=new Y,p=new Y,m=new Y,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new is(a,3)),this.setAttribute(`uv`,new is(o,2)),this.setAttribute(`normal`,new is(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Ql=class e extends gs{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new is(p,3)),this.setAttribute(`normal`,new is(m,3)),this.setAttribute(`uv`,new is(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},$l=class e extends gs{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new Y,p=new J;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new is(s,3)),this.setAttribute(`normal`,new is(c,3)),this.setAttribute(`uv`,new is(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},eu=class e extends gs{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new Y,f=new Y,p=new Y;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new is(c,3)),this.setAttribute(`normal`,new is(l,3)),this.setAttribute(`uv`,new is(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function tu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ru(i))i.isRenderTargetTexture?(K(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ru(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function nu(e){let t={};for(let n=0;n<e.length;n++){let r=tu(e[n]);for(let e in r)t[e]=r[e]}return t}function ru(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function iu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function au(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sa.workingColorSpace}var ou={clone:tu,merge:nu},su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lu=class extends Es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tu(e.uniforms),this.uniformsGroups=iu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Na().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new _a().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ra().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uu=class extends lu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},du=class extends Es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ja,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fu=class extends du{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new J(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gi(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ii(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ii(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},pu=class extends Es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ja,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mu=class extends Es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=bi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hu=class extends Es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function _u(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function vu(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function yu(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function bu(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var xu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Su=class extends xu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gi,endingEnd:gi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _i:i=e,o=2*t-n;break;case vi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _i:a=e,s=2*n-t;break;case vi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cu=class extends xu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wu=class extends xu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tu=class extends xu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ou(n,t,g,y,r);i[p]=Eu(x,o,_,b,m)}return i}};function Eu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Du(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ou(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Eu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Du(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ku=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=gu(t,this.TimeBufferType),this.values=gu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gu(e.times,Array),values:gu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),_u(e.settings)&&(n.settings={inTangents:gu(e.settings.inTangents,Array),outTangents:gu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fi:t=this.InterpolantFactoryMethodDiscrete;break;case pi:t=this.InterpolantFactoryMethodLinear;break;case mi:t=this.InterpolantFactoryMethodSmooth;break;case hi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return K(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fi;case this.InterpolantFactoryMethodLinear:return pi;case this.InterpolantFactoryMethodSmooth:return mi;case this.InterpolantFactoryMethodBezier:return hi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_u(this.settings)&&(Au(this.settings.inTangents,e),Au(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_u(this.settings)&&(ju(this.settings.inTangents,e),ju(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(q(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(q(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){q(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){q(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ai(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){q(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mi,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,_u(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Au(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ju(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ku.prototype.ValueTypeName=``,ku.prototype.TimeBufferType=Float32Array,ku.prototype.ValueBufferType=Float32Array,ku.prototype.DefaultInterpolation=pi;var Mu=class extends ku{constructor(e,t,n){super(e,t,n)}};Mu.prototype.ValueTypeName=`bool`,Mu.prototype.ValueBufferType=Array,Mu.prototype.DefaultInterpolation=fi,Mu.prototype.InterpolantFactoryMethodLinear=void 0,Mu.prototype.InterpolantFactoryMethodSmooth=void 0;var Nu=class extends ku{constructor(e,t,n,r){super(e,t,n,r)}};Nu.prototype.ValueTypeName=`color`;var Pu=class extends ku{constructor(e,t,n,r){super(e,t,n,r)}};Pu.prototype.ValueTypeName=`number`;var Fu=class extends xu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ma.slerpFlat(i,0,a,c-o,a,c,s);return i}},Iu=class extends ku{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Fu(this.times,this.values,this.getValueSize(),e)}};Iu.prototype.ValueTypeName=`quaternion`,Iu.prototype.InterpolantFactoryMethodSmooth=void 0;var Lu=class extends ku{constructor(e,t,n){super(e,t,n)}};Lu.prototype.ValueTypeName=`string`,Lu.prototype.ValueBufferType=Array,Lu.prototype.DefaultInterpolation=fi,Lu.prototype.InterpolantFactoryMethodLinear=void 0,Lu.prototype.InterpolantFactoryMethodSmooth=void 0;var Ru=class extends ku{constructor(e,t,n,r){super(e,t,n,r)}};Ru.prototype.ValueTypeName=`vector`;var zu=class{constructor(e=``,t=-1,n=[],r=yi){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Vu(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(ku.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=vu(o);o=yu(o,1,c),s=yu(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Pu(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Bu(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Pu;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Ru;case`color`:return Nu;case`quaternion`:return Iu;case`bool`:case`boolean`:return Mu;case`string`:return Lu}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Vu(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Bu(e.type);if(e.times===void 0){let t=[],n=[];bu(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),_u(e.settings)&&(n.settings={inTangents:gu(e.settings.inTangents,Float32Array),outTangents:gu(e.settings.outTangents,Float32Array)}),n}var Hu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Uu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Uu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Uu(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Wu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Gu=class{constructor(e){this.manager=e===void 0?Wu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ku={},qu=class extends Error{constructor(e,t){super(e),this.response=t}},Ju=class extends Gu{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Hu.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Ku[e]!==void 0){Ku[e].push({onLoad:t,onProgress:n,onError:r});return}Ku[e]=[],Ku[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&K(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Ku[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new qu(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Hu.add(`file:${e}`,t);let n=Ku[e];delete Ku[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Ku[e];if(n===void 0)throw this.manager.itemError(e),t;delete Ku[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Yu=new WeakMap,Xu=class extends Gu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Hu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Yu.get(a);e===void 0&&(e=[],Yu.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ji(`img`);function s(){l(),t&&t(this);let n=Yu.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Yu.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Hu.remove(`image:${e}`);let n=Yu.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Yu.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hu.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Zu=class extends Gu{constructor(e){super(e)}load(e,t,n,r){let i=new Ma,a=new Xu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Qu=class extends fo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$u=class extends Qu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fo.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ed=new Ra,td=new Y,nd=new Y,rd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=sr,this.map=null,this.mapPass=null,this.matrix=new Ra,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fc,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new Na(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ed,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},id=new Y,ad=new ma,od=new Y,sd=class extends fo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ra,this.projectionMatrix=new Ra,this.projectionMatrixInverse=new Ra,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(id,ad,od),od.x===1&&od.y===1&&od.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(id,ad,od.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(id,ad,od),od.x===1&&od.y===1&&od.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(id,ad,od.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cd=new Y,ld=new J,ud=new J,dd=class extends sd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ui*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ui*2*Math.atan(Math.tan(Hi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cd.x,cd.y).multiplyScalar(-e/cd.z),cd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cd.x,cd.y).multiplyScalar(-e/cd.z)}getViewSize(e,t){return this.getViewBounds(e,ld,ud),t.subVectors(ud,ld)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fd=class extends rd{constructor(){super(new dd(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ui*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},pd=class extends Qu{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(fo.DEFAULT_UP),this.updateMatrix(),this.target=new fo,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new fd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},md=class extends rd{constructor(){super(new dd(90,1,.5,500)),this.isPointLightShadow=!0}},hd=class extends Qu{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new md}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gd=class extends sd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_d=class extends rd{constructor(){super(new gd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vd=class extends Qu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fo.DEFAULT_UP),this.updateMatrix(),this.target=new fo,this.shadow=new _d}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yd=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},bd=new WeakMap,xd=class extends Gu{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&K(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&K(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Hu.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{bd.has(a)===!0?(r&&r(bd.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Hu.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),bd.set(s,t),Hu.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Hu.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Sd=-90,Cd=1,wd=class extends fo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dd(Sd,Cd,e,t);r.layers=this.layers,this.add(r);let i=new dd(Sd,Cd,e,t);i.layers=this.layers,this.add(i);let a=new dd(Sd,Cd,e,t);a.layers=this.layers,this.add(a);let o=new dd(Sd,Cd,e,t);o.layers=this.layers,this.add(o);let s=new dd(Sd,Cd,e,t);s.layers=this.layers,this.add(s);let c=new dd(Sd,Cd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Td=class extends dd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ed=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Dd.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Dd(){this._document.hidden===!1&&this.reset()}var Od=`\\[\\]\\.:\\/`,kd=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ad=`[^\\[\\]\\.:\\/]`,jd=`[^`+Od.replace(`\\.`,``)+`]`,Md=`((?:WC+[\\/:])*)`.replace(`WC`,Ad),Nd=`(WCOD+)?`.replace(`WCOD`,jd),Pd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ad),Fd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ad),Id=RegExp(`^`+Md+Nd+Pd+Fd+`$`),Ld=[`material`,`materials`,`bones`,`map`],Rd=class{constructor(e,t,n){let r=n||zd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(kd,``)}static parseTrackName(e){let t=Id.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ld.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){K(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){q(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){q(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){q(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){q(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){q(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;q(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zd.Composite=Rd,zd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},zd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},zd.prototype.GetterByBindingType=[zd.prototype._getValue_direct,zd.prototype._getValue_array,zd.prototype._getValue_arrayElement,zd.prototype._getValue_toArray],zd.prototype.SetterByBindingTypeAndVersioning=[[zd.prototype._setValue_direct,zd.prototype._setValue_direct_setNeedsUpdate,zd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zd.prototype._setValue_array,zd.prototype._setValue_array_setNeedsUpdate,zd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zd.prototype._setValue_arrayElement,zd.prototype._setValue_arrayElement_setNeedsUpdate,zd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zd.prototype._setValue_fromArray,zd.prototype._setValue_fromArray_setNeedsUpdate,zd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bd=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=Gi(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Gi(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Vd=class extends zi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Hd(e,t,n,r){let i=Ud(r);switch(n){case br:return e*t;case Tr:return e*t/i.components*i.byteLength;case Er:return e*t/i.components*i.byteLength;case Dr:return e*t*2/i.components*i.byteLength;case Or:return e*t*2/i.components*i.byteLength;case xr:return e*t*3/i.components*i.byteLength;case Sr:return e*t*4/i.components*i.byteLength;case kr:return e*t*4/i.components*i.byteLength;case Ar:case jr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Mr:case Nr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Fr:case Lr:return Math.max(e,16)*Math.max(t,8)/4;case Pr:case Ir:return Math.max(e,8)*Math.max(t,8)/2;case Rr:case zr:case Vr:case Hr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Br:case Ur:case Wr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Gr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Kr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case qr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Jr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Yr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Xr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Zr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Qr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case $r:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ei:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ti:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ni:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ri:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ii:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ai:case oi:case si:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ci:case li:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ui:case di:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ud(e){switch(e){case sr:case cr:return{byteLength:1,components:1};case ur:case lr:case mr:return{byteLength:2,components:1};case hr:case gr:return{byteLength:2,components:4};case fr:case dr:case pr:return{byteLength:4,components:1};case vr:case yr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?K(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Wd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Gd(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Kd={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new X(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _a},alphaMap:{value:null},alphaMapTransform:{value:new _a},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _a}},envmap:{envMap:{value:null},envMapRotation:{value:new _a},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _a}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _a}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _a},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _a},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _a},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _a}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _a}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _a}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new X(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _a},alphaTest:{value:0},uvTransform:{value:new _a}},sprite:{diffuse:{value:new X(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _a},alphaMap:{value:null},alphaMapTransform:{value:new _a},alphaTest:{value:0}}},qd={basic:{uniforms:nu([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Kd.meshbasic_vert,fragmentShader:Kd.meshbasic_frag},lambert:{uniforms:nu([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:Kd.meshlambert_vert,fragmentShader:Kd.meshlambert_frag},phong:{uniforms:nu([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kd.meshphong_vert,fragmentShader:Kd.meshphong_frag},standard:{uniforms:nu([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kd.meshphysical_vert,fragmentShader:Kd.meshphysical_frag},toon:{uniforms:nu([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new X(0)}}]),vertexShader:Kd.meshtoon_vert,fragmentShader:Kd.meshtoon_frag},matcap:{uniforms:nu([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Kd.meshmatcap_vert,fragmentShader:Kd.meshmatcap_frag},points:{uniforms:nu([Q.points,Q.fog]),vertexShader:Kd.points_vert,fragmentShader:Kd.points_frag},dashed:{uniforms:nu([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kd.linedashed_vert,fragmentShader:Kd.linedashed_frag},depth:{uniforms:nu([Q.common,Q.displacementmap]),vertexShader:Kd.depth_vert,fragmentShader:Kd.depth_frag},normal:{uniforms:nu([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Kd.meshnormal_vert,fragmentShader:Kd.meshnormal_frag},sprite:{uniforms:nu([Q.sprite,Q.fog]),vertexShader:Kd.sprite_vert,fragmentShader:Kd.sprite_frag},background:{uniforms:{uvTransform:{value:new _a},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kd.background_vert,fragmentShader:Kd.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _a}},vertexShader:Kd.backgroundCube_vert,fragmentShader:Kd.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kd.cube_vert,fragmentShader:Kd.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kd.equirect_vert,fragmentShader:Kd.equirect_frag},distance:{uniforms:nu([Q.common,Q.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kd.distance_vert,fragmentShader:Kd.distance_frag},shadow:{uniforms:nu([Q.lights,Q.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Kd.shadow_vert,fragmentShader:Kd.shadow_frag}};qd.physical={uniforms:nu([qd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _a},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _a},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _a},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _a},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _a},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _a},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _a},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _a},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _a},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _a},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _a},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _a},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _a}}]),vertexShader:Kd.meshphysical_vert,fragmentShader:Kd.meshphysical_frag};var Jd={r:0,b:0,g:0},Yd=new Ra,Xd=new _a;Xd.set(-1,0,0,0,1,0,0,0,1);function Zd(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Z(new ul(1,1,1),new lu({name:`BackgroundCubeMaterial`,uniforms:tu(qd.backgroundCube.uniforms),vertexShader:qd.backgroundCube.vertexShader,fragmentShader:qd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Yd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Xd),l.material.toneMapped=Sa.getTransfer(i.colorSpace)!==wi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Z(new Ql(2,2),new lu({name:`BackgroundMaterial`,uniforms:tu(qd.background.uniforms),vertexShader:qd.background.vertexShader,fragmentShader:qd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Sa.getTransfer(i.colorSpace)!==wi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Jd,au(e)),n.buffers.color.setClear(Jd.r,Jd.g,Jd.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Qd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function $d(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ef(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(K(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&K(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&K(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function tf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ws,s=new _a,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var nf=class extends Fa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new al(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ul(5,5,5),i=new lu({name:`CubemapFromEquirect`,uniforms:tu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ir),new wd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},rf=256,af=3,of=20,sf=256,cf=16,lf=3,uf=new Y,df=new X,ff=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wd(1,10,null),this._boxMesh=new Z(new ul(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=uf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(df));let h=new wd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rf,ca(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?rf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pf(e,!1,!1),n=Math.log2(e)-af;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hf(),this._integrationMaterial=gf());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/cf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-lf)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_f());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function pf(e,t,n){return new nf(e,{minFilter:or,generateMipmaps:t,type:mr,colorSpace:Si,depthBuffer:n})}function mf(e,t,n){return new lu({name:e,uniforms:t,vertexShader:Kd.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hf(){return mf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gf(){return mf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _f(){return mf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${of}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vf(){return mf(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yf(){return mf(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new nf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ff(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ff(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function xf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ii(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?rs:ns)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Cf(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function wf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:q(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Tf(e,t,n){let r=new WeakMap,i=new Na;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ia(h,p,m,u);g.type=pr,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new J(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ef(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Df={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Of(e,t,n,r,i,a){let o=new Fa(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gs;u.setAttribute(`position`,new is([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new is([0,2,0,0,2,0],2));let d=new uu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Z(u,d),p=new gd(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Fa(t,n,{type:mr,depthBuffer:!1,stencilBuffer:!1}),c=new Fa(t,n,{type:mr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sl(t,n),a===!0&&(l.format=wr,l.type=_r)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Sa.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Df[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var kf=new Ma,Af=new sl(1,1),jf=new cl(1),Mf=new Ia,Nf=new La,Pf=new al,Ff=[],If=[],Lf=new Float32Array(16),Rf=new Float32Array(9),zf=new Float32Array(4);function Bf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ff[i];if(a===void 0&&(a=new Float32Array(i),Ff[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Vf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Hf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Uf(e,t){let n=If[t];n===void 0&&(n=new Int32Array(t),If[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Wf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Gf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vf(n,t))return;e.uniform2fv(this.addr,t),Hf(n,t)}}function Kf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Vf(n,t))return;e.uniform3fv(this.addr,t),Hf(n,t)}}function qf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vf(n,t))return;e.uniform4fv(this.addr,t),Hf(n,t)}}function Jf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Hf(n,t)}else{if(Vf(n,r))return;zf.set(r),e.uniformMatrix2fv(this.addr,!1,zf),Hf(n,r)}}function Yf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Hf(n,t)}else{if(Vf(n,r))return;Rf.set(r),e.uniformMatrix3fv(this.addr,!1,Rf),Hf(n,r)}}function Xf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Hf(n,t)}else{if(Vf(n,r))return;Lf.set(r),e.uniformMatrix4fv(this.addr,!1,Lf),Hf(n,r)}}function Zf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Qf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vf(n,t))return;e.uniform2iv(this.addr,t),Hf(n,t)}}function $f(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Vf(n,t))return;e.uniform3iv(this.addr,t),Hf(n,t)}}function ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vf(n,t))return;e.uniform4iv(this.addr,t),Hf(n,t)}}function tp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function np(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vf(n,t))return;e.uniform2uiv(this.addr,t),Hf(n,t)}}function rp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Vf(n,t))return;e.uniform3uiv(this.addr,t),Hf(n,t)}}function ip(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vf(n,t))return;e.uniform4uiv(this.addr,t),Hf(n,t)}}function ap(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function op(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?ap(Af):kf,n.setTexture2D(t||a,i)}function sp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Nf,i)}function cp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?ap(jf):Pf,n.setTextureCube(t||a,i)}function lp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Mf,i)}function up(e){switch(e){case 5126:return Wf;case 35664:return Gf;case 35665:return Kf;case 35666:return qf;case 35674:return Jf;case 35675:return Yf;case 35676:return Xf;case 5124:case 35670:return Zf;case 35667:case 35671:return Qf;case 35668:case 35672:return $f;case 35669:case 35673:return ep;case 5125:return tp;case 36294:return np;case 36295:return rp;case 36296:return ip;case 35678:case 36198:case 36298:case 36306:case 35682:return op;case 35679:case 36299:case 36307:return sp;case 35680:case 36300:case 36308:case 36293:return cp;case 36289:case 36303:case 36311:case 36292:return lp}}function dp(e,t){e.uniform1fv(this.addr,t)}function fp(e,t){let n=Bf(t,this.size,2);e.uniform2fv(this.addr,n)}function pp(e,t){let n=Bf(t,this.size,3);e.uniform3fv(this.addr,n)}function mp(e,t){let n=Bf(t,this.size,4);e.uniform4fv(this.addr,n)}function hp(e,t){let n=Bf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gp(e,t){let n=Bf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _p(e,t){let n=Bf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vp(e,t){e.uniform1iv(this.addr,t)}function yp(e,t){e.uniform2iv(this.addr,t)}function bp(e,t){e.uniform3iv(this.addr,t)}function xp(e,t){e.uniform4iv(this.addr,t)}function Sp(e,t){e.uniform1uiv(this.addr,t)}function Cp(e,t){e.uniform2uiv(this.addr,t)}function wp(e,t){e.uniform3uiv(this.addr,t)}function Tp(e,t){e.uniform4uiv(this.addr,t)}function Ep(e,t,n){let r=this.cache,i=t.length,a=Uf(n,i);Vf(r,a)||(e.uniform1iv(this.addr,a),Hf(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ap(Af):kf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Dp(e,t,n){let r=this.cache,i=t.length,a=Uf(n,i);Vf(r,a)||(e.uniform1iv(this.addr,a),Hf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Nf,a[e])}function Op(e,t,n){let r=this.cache,i=t.length,a=Uf(n,i);Vf(r,a)||(e.uniform1iv(this.addr,a),Hf(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?ap(jf):Pf;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function kp(e,t,n){let r=this.cache,i=t.length,a=Uf(n,i);Vf(r,a)||(e.uniform1iv(this.addr,a),Hf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Mf,a[e])}function Ap(e){switch(e){case 5126:return dp;case 35664:return fp;case 35665:return pp;case 35666:return mp;case 35674:return hp;case 35675:return gp;case 35676:return _p;case 5124:case 35670:return vp;case 35667:case 35671:return yp;case 35668:case 35672:return bp;case 35669:case 35673:return xp;case 5125:return Sp;case 36294:return Cp;case 36295:return wp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ep;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return kp}}var jp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=up(t.type)}},Mp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ap(t.type)}},Np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Pp=/(\w+)(\])?(\[|\.)?/g;function Fp(e,t){e.seq.push(t),e.map[t.id]=t}function Ip(e,t,n){let r=e.name,i=r.length;for(Pp.lastIndex=0;;){let a=Pp.exec(r),o=Pp.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Fp(n,l===void 0?new jp(s,e,t):new Mp(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Np(s),Fp(n,e)),n=e}}}var Lp=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ip(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Rp(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var zp=37297,Bp=0;function Vp(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Hp=new _a;function Up(e){Sa._getMatrix(Hp,Sa.workingColorSpace,e);let t=`mat3( ${Hp.elements.map(e=>e.toFixed(4))} )`;switch(Sa.getTransfer(e)){case Ci:return[t,`LinearTransferOETF`];case wi:return[t,`sRGBTransferOETF`];default:return K(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Wp(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Vp(e.getShaderSource(t),r)}return i}function Gp(e,t){let n=Up(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Kp={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function qp(e,t){let n=Kp[t];return n===void 0?(K(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Jp=new Y;function Yp(){return Sa.getLuminanceCoefficients(Jp),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Jp.x.toFixed(4)}, ${Jp.y.toFixed(4)}, ${Jp.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Xp(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter($p).join(`
`)}function Zp(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Qp(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function $p(e){return e!==``}function em(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function rm(e){return e.replace(nm,im)}function im(e,t){let n=Kd[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return rm(n)}var am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function om(e){return e.replace(am,sm)}function sm(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function cm(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var lm={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function um(e){return lm[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var dm={302:`ENVMAP_MODE_REFRACTION`};function fm(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:dm[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var pm={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function mm(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:pm[e.combine]||`ENVMAP_BLENDING_NONE`}function hm(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=um(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=fm(n),d=mm(n),f=Xp(n),p=Zp(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter($p).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter($p).join(`
`),g.length>0&&(g+=`
`)):(h=[cm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter($p).join(`
`),g=[cm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Kd.tonemapping_pars_fragment,n.toneMapping===0?``:qp(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Kd.colorspace_pars_fragment,Gp(`linearToOutputTexel`,n.outputColorSpace),Yp(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter($p).join(`
`)),o=rm(o),o=em(o,n),o=tm(o,n),s=rm(s),s=em(s,n),s=tm(s,n),o=om(o),s=om(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Rp(i,i.VERTEX_SHADER,v),x=Rp(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Wp(i,b,`vertex`),n=Wp(i,x,`fragment`);q(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):K(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Lp(i,m),w=Qp(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,zp)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Bp++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var gm=0,_m=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vm(e),t.set(e,n)),n}},vm=class{constructor(e){this.id=gm++,this.code=e,this.usedTimes=0}};function ym(e){return e===1030||e===37490||e===36285}function bm(e,t,n,r,i,a){let o=new Ya,s=new _m,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&K(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=qd[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,L=!!i.aoMap,te=!!i.lightMap,R=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,z=!!i.emissiveMap,ie=!!i.metalnessMap,B=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,V=ue&&!!i.iridescenceMap,ve=ue&&!!i.iridescenceThicknessMap,ye=de&&!!i.sheenColorMap,be=de&&!!i.sheenRoughnessMap,H=!!i.specularMap,xe=!!i.specularColorMap,U=!!i.specularIntensityMap,W=fe&&!!i.transmissionMap,Se=fe&&!!i.thicknessMap,Ce=!!i.gradientMap,we=!!i.alphaMap,Te=i.alphaTest>0,Ee=!!i.alphaHash,De=!!i.extensions,Oe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=e.toneMapping);let ke=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ae={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Sa.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?ke.length-1:null,envMapSize:ee?ke[0].width:null,aoMap:L,lightMap:te,bumpMap:R,normalMap:ne,displacementMap:re,emissiveMap:z,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&ym(i.normalMap.format),metalnessMap:ie,roughnessMap:B,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:V,iridescenceThicknessMap:ve,sheen:de,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:H,specularColorMap:xe,specularIntensityMap:U,transmission:fe,transmissionMap:W,thicknessMap:Se,gradientMap:Ce,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:we,alphaTest:Te,alphaHash:Ee,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:R&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:B&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:V&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&p(i.sheenRoughnessMap.channel),specularMapUv:H&&p(i.specularMap.channel),specularColorMapUv:xe&&p(i.specularColorMap.channel),specularIntensityMapUv:U&&p(i.specularIntensityMap.channel),transmissionMapUv:W&&p(i.transmissionMap.channel),thicknessMapUv:Se&&p(i.thicknessMap.channel),alphaMapUv:we&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||ae),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||we),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Sa.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&Sa.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:De&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(De&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=qd[t];n=ou.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new hm(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function xm(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Sm(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cm(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wm(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Sm),r.length>1&&r.sort(t||Cm),i.length>1&&i.sort(t||Cm)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Tm(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new wm,e.set(t,[i])):n>=r.length?(i=new wm,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Em(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Y,color:new X};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}function Dm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Om=0;function km(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Am(e){let t=new Em,n=Dm(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Y);let i=new Y,a=new Ra,o=new Ra;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(km);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Om++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function jm(e){let t=new Am(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Mm(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new jm(e),t.set(n,[a])):r>=i.length?(a=new jm(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Nm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fm=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Im=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Lm=new Ra,Rm=new Y,zm=new Y;function Bm(e,t,n){let r=new Fc,i=new J,a=new J,o=new Na,s=new mu,c=new hu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new lu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:Nm,fragmentShader:Pm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new gs;m.setAttribute(`position`,new ts(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Z(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(K(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){K(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){K(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Fa(i.x,i.y,{format:Dr,type:mr,minFilter:ir,magFilter:ir,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new sl(i.x,i.y,pr),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Cr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tr,d.map.depthTexture.magFilter=tr}else l.isPointLight?(d.map=new nf(i.x),d.map.depthTexture=new cl(i.x,fr)):(d.map=new Fa(i.x,i.y),d.map.depthTexture=new sl(i.x,i.y,fr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Cr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ir,d.map.depthTexture.magFilter=ir):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tr,d.map.depthTexture.magFilter=tr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Rm.setFromMatrixPosition(l.matrixWorld),e.position.copy(Rm),zm.copy(e.position),zm.add(Fm[t]),e.up.copy(Im[t]),e.lookAt(zm),e.updateMatrixWorld(),n.makeTranslation(-Rm.x,-Rm.y,-Rm.z),Lm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Lm,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Fa(i.x,i.y,{format:Dr,type:mr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Vm(e,t){function n(){let t=!1,n=new Na,r=null,i=new Na(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ri[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new X(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},L=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),R=new Na().fromArray(L),ne=new Na().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let z={};z[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ie(e.DEPTH_TEST),o.setFunc(3),fe(!1),pe(1),ie(e.CULL_FACE),ue(0);function ie(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function B(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ae(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function oe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(B(e.BLEND),g=!1);else if(g===!1&&(ie(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:q(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:q(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:q(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:q(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ce[n],ce[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function de(t,n){t.side===2?B(e.CULL_FACE):ie(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function pe(t){t===0?B(e.CULL_FACE):(ie(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function me(t){t!==k&&(N&&e.lineWidth(t),k=t)}function he(t,n,r){t?(ie(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):B(e.POLYGON_OFFSET_FILL)}function ge(t){t?ie(e.SCISSOR_TEST):B(e.SCISSOR_TEST)}function _e(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function V(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||z[t]),i.type=t,i.texture=n)}function ve(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ye(){try{e.compressedTexImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function be(){try{e.compressedTexImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function H(){try{e.texSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function xe(){try{e.texSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function U(){try{e.compressedTexSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function W(){try{e.compressedTexSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Se(){try{e.texStorage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Ce(){try{e.texStorage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Te(){try{e.texImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Ee(t){return d[t]===void 0?e.getParameter(t):d[t]}function De(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Oe(t){R.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),R.copy(t))}function ke(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function Ae(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function je(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new X(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,R.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ie,disable:B,bindFramebuffer:ae,drawBuffers:oe,useProgram:se,setBlending:ue,setMaterial:de,setFlipSided:fe,setCullFace:pe,setLineWidth:me,setPolygonOffset:he,setScissorTest:ge,activeTexture:_e,bindTexture:V,unbindTexture:ve,compressedTexImage2D:ye,compressedTexImage3D:be,texImage2D:we,texImage3D:Te,pixelStorei:De,getParameter:Ee,updateUBOMapping:Ae,uniformBlockBinding:je,texStorage2D:Se,texStorage3D:Ce,texSubImage2D:H,texSubImage3D:xe,compressedTexSubImage2D:U,compressedTexSubImage3D:W,scissor:Oe,viewport:ke,reset:Me}}function Hm(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new J,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ji(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),K(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&K(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];K(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||K(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ci:Sa.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,K(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),M(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),P(e)}function j(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}function M(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function P(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let F=0;function I(){F=0}function ee(){return F}function L(e){F=e}function te(){let e=F;return e>=i.maxTextures&&K(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e}function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&U(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)K(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)K(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function z(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let B={[Qn]:e.REPEAT,[$n]:e.CLAMP_TO_EDGE,[er]:e.MIRRORED_REPEAT},ae={[tr]:e.NEAREST,[nr]:e.NEAREST_MIPMAP_NEAREST,[rr]:e.NEAREST_MIPMAP_LINEAR,[ir]:e.LINEAR,[ar]:e.LINEAR_MIPMAP_NEAREST,[or]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&K(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,B[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,B[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,B[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=R(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Sa.getPrimaries(Sa.workingColorSpace),r=o.colorSpace===``?null:Sa.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=W(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===wr,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Hd(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Hd(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Sa.getPrimaries(Sa.workingColorSpace),r=o.colorSpace===``?null:Sa.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=W(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===wr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,H(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,H(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,H(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,H(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,H(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=H(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)}function V(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=H(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)}function ve(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let ye=[];function be(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function H(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function U(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function W(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Sa.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&K(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):q(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=I,this.getTextureUnits=ee,this.setTextureUnits=L,this.setTexture2D=ne,this.setTexture2DArray=re,this.setTexture3D=z,this.setTextureCube=ie,this.rebindTextures=_e,this.setupRenderTarget=V,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=xe,this.dispose=j}function Um(e,t){function n(n,r=``){let i,a=Sa.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Km=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ll(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lu({vertexShader:Wm,fragmentShader:Gm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new Ql(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qm=class extends zi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Km,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new J,C=null,w=null,T=new dd;T.viewport=new Na;let E=new dd;E.viewport=new Na;let D=[T,E],O=new Td,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ho,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ho,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ho,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?wr:Cr,a=_.stencil?_r:fr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Fa(d.textureWidth,d.textureHeight,{format:Sr,type:sr,depthTexture:new sl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Fa(f.framebufferWidth,f.framebufferHeight,{format:Sr,type:sr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ui*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function ee(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new dd,o.layers.enable(n),o.viewport=new Na,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ll,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let L=new Wd;L.setAnimationLoop(ee),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},Jm=new Ra,Ym=new _a;Ym.set(-1,0,0,0,1,0,0,0,1);function Xm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,au(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ym),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Zm(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?K(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):K(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Qm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$m=null;function eh(){return $m===null&&($m=new yc(Qm,16,16,Dr,mr),$m.name=`DFG_LUT`,$m.minFilter=ir,$m.magFilter=ir,$m.wrapS=$n,$m.wrapT=$n,$m.generateMipmaps=!1,$m.needsUpdate=!0),$m}var th=class{constructor(e={}){let{canvas:t=Mi(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=sr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([kr,Or,Er]),g=new Set([sr,fr,ur,_r,hr,gr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=xi;let j=0,M=0,N=null,P=-1,F=null,I=new Na,ee=new Na,L=null,te=new X(0),R=0,ne=t.width,re=t.height,z=1,ie=null,B=null,ae=new Na(0,0,ne,re),oe=new Na(0,0,ne,re),se=!1,ce=new Fc,le=new Lc,ue=!1,de=!1,fe=new Ra,pe=new Y,me=new Na,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return N===null?z:1}let V=n;function ve(e,n){return t.getContext(e,n)}let ye,be,H,xe,U,W,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ve,!1),t.addEventListener(`webglcontextrestored`,He,!1),t.addEventListener(`webglcontextcreationerror`,Ue,!1),V===null){let t=`webgl2`;if(V=ve(t,e),V===null)throw ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ze()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ve,!1),t.removeEventListener(`webglcontextrestored`,He,!1),t.removeEventListener(`webglcontextcreationerror`,Ue,!1),q(`WebGLRenderer: `+e.message),e}function ze(){ye=new xf(V),ye.init(),Ie=new Um(V,ye),be=new ef(V,ye,e,Ie),H=new Vm(V,ye),be.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=V.createFramebuffer(),k=V.createFramebuffer(),A=V.createFramebuffer(),xe=new wf(V),U=new xm,W=new Hm(V,ye,H,U,be,Ie,xe),Se=new bf(T),Ce=new Gd(V),Le=new Qd(V,Ce),we=new Sf(V,Ce,xe,Le),Te=new Ef(V,we,Ce,Le,xe),Ne=new Tf(V,be,W),Ae=new tf(U),Ee=new bm(T,Se,ye,be,Le,Ae),De=new Xm(T,U),Oe=new Tm,ke=new Mm(ye),Me=new Zd(T,Se,H,Te,p,s),je=new Bm(T,Te,be),Re=new Zm(V,xe,be,H),Pe=new $d(V,ye,xe),Fe=new Cf(V,ye,xe),xe.programs=Ee.programs,T.capabilities=be,T.extensions=ye,T.properties=U,T.renderLists=Oe,T.shadowMap=je,T.state=H,T.info=xe}m!==1009&&(w=new Of(m,t.width,t.height,o,r,i));let Be=new qm(T,V);this.xr=Be,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(e){e!==void 0&&(z=e,this.setSize(ne,re,!1))},this.getSize=function(e){return e.set(ne,re)},this.setSize=function(e,n,r=!0){Be.isPresenting?K(`WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,re=n,t.width=Math.floor(e*z),t.height=Math.floor(n*z),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*z,re*z).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,re=n,z=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)q(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){K(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),H.viewport(I.copy(ae).multiplyScalar(_e()).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),H.scissor(ee.copy(oe).multiplyScalar(_e()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){H.setScissorTest(se=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){B=e},this.getClearColor=function(e){return e.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Me.getClearColor(),r=Me.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,V.clearBufferuiv(V.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,V.clearBufferiv(V.COLOR,0,v))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ve,!1),t.removeEventListener(`webglcontextrestored`,He,!1),t.removeEventListener(`webglcontextcreationerror`,Ue,!1),Me.dispose(),Oe.dispose(),ke.dispose(),W.dispose(),U.dispose(),Se.dispose(),Te.dispose(),we.dispose(),Le.dispose(),Re.dispose(),Ee.dispose(),Be.dispose(),Be.removeEventListener(`sessionstart`,Xe),Be.removeEventListener(`sessionend`,Ze),Qe.stop()};function Ve(e){e.preventDefault(),Pi(`WebGLRenderer: Context Lost.`),E=!0}function He(){Pi(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=je.enabled,n=je.autoUpdate,r=je.needsUpdate,i=je.type;ze(),xe.autoReset=e,je.enabled=t,je.autoUpdate=n,je.needsUpdate=r,je.type=i}function Ue(e){q(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function We(e){let t=e.target;t.removeEventListener(`dispose`,We),Ge(t)}function Ge(e){Ke(e),U.remove(e)}function Ke(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){Ee.releaseProgram(e)}),e.isShaderMaterial&&Ee.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=lt(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=we.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Le.setup(i,r,s,n,c);let h,g=Pe;if(c!==null&&(h=Ce.get(c),g=Fe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*_e()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ce.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function qe(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ue===!0&&Ae.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,at(e,t,r),e.side=0,e.needsUpdate=!0,at(e,t,r),e.side=2):at(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ke.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),de=this.localClippingEnabled,ue=Ae.init(this.clippingPlanes,de),ue===!0&&Ae.setGlobalState(this.clippingPlanes,t),D!==null&&je.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];qe(o,n,t,e),r.add(o)}else qe(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Je=null;function Ye(e){Je&&Je(e)}function Xe(){Qe.stop()}function Ze(){Qe.start()}let Qe=new Wd;Qe.setAnimationLoop(Ye),typeof self<`u`&&Qe.setContext(self),this.setAnimationLoop=function(e){Je=e,Be.setAnimationLoop(e),e===null?Qe.stop():Qe.start()},Be.addEventListener(`sessionstart`,Xe),Be.addEventListener(`sessionend`,Ze),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){q(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Be.enabled===!0&&Be.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(t),t=Be.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ke.get(e,C.length),x.init(t),x.state.textureUnits=W.getTextureUnits(),C.push(x),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?le.setFromArrayCamera(t):ce.setFromProjectionMatrix(fe,Oi,t.reversedDepth),de=this.localClippingEnabled,ue=Ae.init(this.clippingPlanes,de),b=Oe.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Be.enabled===!0&&Be.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&$e(e,t,-1/0,T.sortObjects)}$e(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ie,B),ge=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,ge&&Me.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Ae.beginShadows();let i=x.state.shadowsArray;if(je.render(i,e,t),ue===!0&&Ae.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];tt(n,r,e,a)}ge&&Me.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];et(b,e,n,n.viewport)}}else r.length>0&&tt(n,r,e,t),ge&&Me.render(e),et(b,e,t)}N!==null&&M===0&&(W.updateMultisampleRenderTarget(N),W.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Le.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],W.setTextureUnits(x.state.textureUnits),ue===!0&&Ae.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function $e(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let i=Te.update(e),a=e.material;a.visible&&b.push(e,i,a,n,me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Te.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,me.z,s,t)}}else a.visible&&b.push(e,i,a,n,me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)$e(i[e],t,n,r)}function et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&Ae.setGlobalState(T.clippingPlanes,n),r&&H.viewport(I.copy(r)),i.length>0&&nt(i,t,n),a.length>0&&nt(a,t,n),o.length>0&&nt(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Fa(1,1,{generateMipmaps:!0,type:e?mr:sr,minFilter:or,samples:Math.max(4,be.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sa.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(te),R=T.getClearAlpha(),R<1&&T.setClearColor(16777215,.5),T.clear(),ge&&Me.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&Ae.setGlobalState(T.clippingPlanes,r),nt(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(te,R),d!==void 0&&(r.viewport=d),T.toneMapping=u}function nt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rt(o,t,n,s,l,c)}}function rt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function it(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function at(e,t,n){t.isScene!==!0&&(t=he);let r=U.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ee.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ee.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Se.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,We),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ct(e,s),d}else s.uniforms=Ee.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ee.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ae.uniform),ct(e,s),r.needsLights=dt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=it(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ot(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=at(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function st(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Lp.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ct(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function lt(e,t,n,r,i){t.isScene!==!0&&(t=he),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Sa.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Se.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==F)){let t=e===F&&r.id===P;Ae.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ae.numPlanes||v.numIntersection!==Ae.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===it(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ot(r,t,i,s,h):at(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,pe.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,b.state.sunShadowMap,W),b.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,b.state.directionalShadowMap,W),b.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,b.state.spotShadowMap,W),b.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,b.state.pointShadowMap,W)),i.isSkinnedMesh){A.setOptional(V,i,`bindMatrix`),A.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(A.setOptional(V,i,`batchingTexture`),A.setValue(V,`batchingTexture`,i._matricesTexture,W),A.setOptional(V,i,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,i._indirectTexture,W),A.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,i._colorsTexture,W));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ne.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=eh()),O){if(A.setValue(V,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ut(j,k),a&&r.fog===!0&&De.refreshFogUniforms(j,a),De.refreshMaterialUniforms(j,r,z,re,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Lp.upload(V,st(v),j,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Lp.upload(V,st(v),j,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(V,`center`,i.center),A.setValue(V,`modelViewMatrix`,i.modelViewMatrix),A.setValue(V,`normalMatrix`,i.normalMatrix),A.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Re.update(n,w),Re.bind(n,w)}}return w}function ut(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),L=e.scissorTest,H.viewport(I),H.scissor(ee),H.setScissorTest(L),P=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),L=e.scissorTest}else I.copy(ae).multiplyScalar(z).floor(),ee.copy(oe).multiplyScalar(z).floor(),L=se;if(n!==0&&(r=O),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(I),H.scissor(ee),H.setScissorTest(L),i){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}P=-1};function ft(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=be.textureFormatReadable(e.format),t.__typeReadable=be.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){H.bindFramebuffer(V.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=ft(o);if(u.__formatReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,Ie.convert(c),Ie.convert(l),a)}finally{let e=N===null?null:U.get(N).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(V.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let d=ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,Ie.convert(l),Ie.convert(u),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let p=N===null?null:U.get(N).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,p);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Li(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(f),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ie.convert(t.format),_=Ie.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,k),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,H.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Sa._getDrawingBufferColorSpace(e),t.unpackColorSpace=Sa._getUnpackColorSpace()}};function nh(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new gs;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=rh(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=rh(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function rh(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ts(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function ih(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function ah(e){let t=new Map,n=new Map,r=e.clone();return oh(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function oh(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)oh(e.children[r],t.children[r],n)}var sh=class extends Gu{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new mh(e)}),this.register(function(e){return new hh(e)}),this.register(function(e){return new gh(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new Eh(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new vh(e)}),this.register(function(e){return new yh(e)}),this.register(function(e){return new bh(e)}),this.register(function(e){return new xh(e)}),this.register(function(e){return new ph(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new _h(e)}),this.register(function(e){return new wh(e)}),this.register(function(e){return new Ch(e)}),this.register(function(e){return new dh(e)}),this.register(function(e){return new Oh(e,uh.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Oh(e,uh.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new kh(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=yd.extractUrlBase(e);a=yd.resolveURL(t,this.path)}else a=yd.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Ju(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Ah){try{a[uh.KHR_BINARY_GLTF]=new Nh(e)}catch(e){r&&r(e);return}i=JSON.parse(a[uh.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new ag(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case uh.KHR_MATERIALS_UNLIT:a[t]=new fh;break;case uh.KHR_DRACO_MESH_COMPRESSION:a[t]=new Ph(i,this.dracoLoader);break;case uh.KHR_TEXTURE_TRANSFORM:a[t]=new Fh;break;case uh.KHR_MESH_QUANTIZATION:a[t]=new Ih;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function ch(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function lh(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var uh={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},dh=class{constructor(e){this.parser=e,this.name=uh.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new X(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Si);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new vd(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new hd(s),o.distance=c;break;case`spot`:o=new pd(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Zh(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},fh=class{constructor(){this.name=uh.KHR_MATERIALS_UNLIT}getMaterialType(){return Js}extendParams(e,t,n){let r=[];e.color=new X(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Si),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,xi))}return Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=uh.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=uh.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return lh(this.parser,e,this.name)===null?null:fu}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new J(e,e)}return Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=uh.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return lh(this.parser,e,this.name)===null?null:fu}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=uh.KHR_MATERIALS_DISPERSION}getMaterialType(e){return lh(this.parser,e,this.name)===null?null:fu}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},_h=class{constructor(e){this.parser=e,this.name=uh.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return lh(this.parser,e,this.name)===null?null:fu}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},vh=class{constructor(e){this.parser=e,this.name=uh.KHR_MATERIALS_SHEEN}getMaterialType(e){return lh(this.parser,e,this.name)===null?null:fu}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new X(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Si)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,xi)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},yh=class{constructor(e){this.parser=e,this.name=uh.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return lh(this.parser,e,this.name)===null?null:fu}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=uh.KHR_MATERIALS_VOLUME}getMaterialType(e){return lh(this.parser,e,this.name)===null?null:fu}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new X().setRGB(i[0],i[1],i[2],Si),Promise.all(r)}},xh=class{constructor(e){this.parser=e,this.name=uh.KHR_MATERIALS_IOR}getMaterialType(e){return lh(this.parser,e,this.name)===null?null:fu}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sh=class{constructor(e){this.parser=e,this.name=uh.KHR_MATERIALS_SPECULAR}getMaterialType(e){return lh(this.parser,e,this.name)===null?null:fu}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new X().setRGB(i[0],i[1],i[2],Si),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,xi)),Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=uh.EXT_MATERIALS_BUMP}getMaterialType(e){return lh(this.parser,e,this.name)===null?null:fu}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=uh.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return lh(this.parser,e,this.name)===null?null:fu}extendMaterialParams(e,t){let n=lh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=uh.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Eh=class{constructor(e){this.parser=e,this.name=uh.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Dh=class{constructor(e){this.parser=e,this.name=uh.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Oh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},kh=class{constructor(e){this.name=uh.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Bh.TRIANGLES&&e.mode!==Bh.TRIANGLE_STRIP&&e.mode!==Bh.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Ra,n=new Y,a=new ma,s=new Y(1,1,1),c=new jc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Cc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new gs,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Cc(t.array,t.itemSize,t.normalized))}fo.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Ah=`glTF`,jh=12,Mh={JSON:1313821514,BIN:5130562},Nh=class{constructor(e){this.name=uh.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,jh),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ah)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-jh,i=new DataView(e,jh),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Mh.JSON){let r=new Uint8Array(e,jh+a,t);this.content=n.decode(r)}else if(r===Mh.BIN){let n=jh+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Ph=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=uh.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Gh[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Gh[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Vh[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Si,n)})})}},Fh=class{constructor(){this.name=uh.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ih=class{constructor(){this.name=uh.KHR_MESH_QUANTIZATION}},Lh=class extends xu{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Rh=new ma,zh=class extends Lh{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Rh.fromArray(i).normalize().toArray(i),i}},Bh={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Vh={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hh={9728:tr,9729:ir,9984:nr,9985:ar,9986:rr,9987:or},Uh={33071:$n,33648:er,10497:Qn},Wh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gh={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Kh={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},qh={CUBICSPLINE:void 0,LINEAR:pi,STEP:fi},Jh={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Yh(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new du({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Xh(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Zh(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Qh(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function $h(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function eg(e){let t,n=e.extensions&&e.extensions[uh.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+tg(n.attributes):e.indices+`:`+tg(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+tg(e.targets[n]);return t}function tg(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function ng(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function rg(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var ig=new Ra,ag=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ch,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Zu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xd(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ju(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Xh(i,a,r),Zh(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[uh.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(yd.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Wh[r.type],t=Vh[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ts(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Wh[r.type],o=Vh[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new _s(f,u/s),t.cache.add(n,c)),p=new bs(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ts(f,a,d);if(r.sparse!==void 0){let t=Wh.SCALAR,n=Vh[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ts(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Hh[n.magFilter]||1006,t.minFilter=Hh[n.minFilter]||1008,t.wrapS=Uh[n.wrapS]||1e3,t.wrapT=Uh[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Ma(e);t.needsUpdate=!0,n(t)}),t.load(yd.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Zh(e,a),e.userData.mimeType=a.mimeType||rg(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[uh.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[uh.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[uh.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Qc,Es.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Rc,Es.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return du}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[uh.KHR_MATERIALS_UNLIT]){let e=r[uh.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new X(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Si),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,xi)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Jh.OPAQUE;if(l===Jh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Jh.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Js&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new J(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Js&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Js){let e=i.emissiveFactor;o.emissive=new X().setRGB(e[0],e[1],e[2],Si)}return i.emissiveTexture!==void 0&&a!==Js&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,xi)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Zh(n,i),t.associations.set(n,{materials:e}),i.extensions&&Xh(r,n,i),n})}createUniqueName(e){let t=zd.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[uh.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return sg(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=eg(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[uh.KHR_DRACO_MESH_COMPRESSION]?i(o):sg(new gs,o,t),o.mode===Bh.TRIANGLE_STRIP?e=e.then(e=>ih(e,1)):o.mode===Bh.TRIANGLE_FAN&&(e=e.then(e=>ih(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Yh(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Bh.TRIANGLES||u.mode===Bh.TRIANGLE_STRIP||u.mode===Bh.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new _c(l,f):new Z(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Bh.LINES)d=new Xc(l,f);else if(u.mode===Bh.LINE_STRIP)d=new Kc(l,f);else if(u.mode===Bh.LINE_LOOP)d=new Zc(l,f);else if(u.mode===Bh.POINTS)d=new rl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&$h(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Zh(d,i),u.extensions&&Xh(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Xh(r,c[0],i),c[0];let l=new po;i.extensions&&Xh(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new dd(pa.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new gd(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zh(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Ra;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Sc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new zu(i,void 0,l);return Zh(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,ig)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new Y().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new vc:t.length>1?new po:t.length===1?t[0]:new fo,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Zh(o,i),i.extensions&&Xh(n,o,i),i.matrix!==void 0){let e=new Ra;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new po;n.name&&(i.name=r.createUniqueName(n.name)),Zh(i,n),n.extensions&&Xh(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ah(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Es||e instanceof Ma)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Kh[i.path]===Kh.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Kh[i.path]){case Kh.weights:l=Pu;break;case Kh.rotation:l=Iu;break;case Kh.translation:case Kh.scale:l=Ru;break;default:switch(n.itemSize){case 1:l=Pu;break;default:l=Ru}}let u=r.interpolation===void 0?pi:qh[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Kh[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=ng(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Iu?zh:Lh)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function og(e,t,n){let r=t.attributes,i=new Lo;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new Y(t[0],t[1],t[2]),new Y(a[0],a[1],a[2])),e.normalized){let t=ng(Vh[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new Y,t=new Y;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=ng(Vh[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new cs;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function sg(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Gh[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Sa.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Sa.workingColorSpace}" not supported.`),Zh(e,t),og(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Qh(e,t.targets,n)})}var cg=(...e)=>e.every(e=>!!e&&e.length>1&&e.every(e=>Number.isFinite(e))),lg=e=>!!e&&cg(e.z,e.x,e.y,e.ye)&&e.x.length===e.z.length&&e.y.length===e.z.length&&e.ye.length===e.z.length&&e.z.every((t,n)=>n===0||t>e.z[n-1])&&(e.rod===void 0||Array.isArray(e.rod)&&e.rod.length===3&&e.rod.every(e=>Number.isFinite(e))),ug=e=>!!e&&e.length>0&&e.every(e=>cg(e.x,e.y,e.z)&&e.y.length===e.x.length&&e.z.length===e.x.length),dg=e=>!!e&&cg(e.x,e.y,e.off)&&e.x.length>=5&&e.y.length===e.x.length&&e.x.every((t,n)=>n===0||t>e.x[n-1])&&e.off.every((t,n)=>n===0||t>e.off[n-1])&&e.z?.length===e.x.length&&e.z.every(t=>Array.isArray(t)&&t.length===e.off.length&&t.every(e=>Number.isFinite(e))),fg=e=>Array.isArray(e)&&e.length>0&&e.every(e=>!!e&&[e.x,e.y,e.z,e.r].every(e=>Number.isFinite(e))&&e.r>0),pg=e=>!!e&&cg(e.x,e.z)&&e.x.every((t,n)=>n===0||Math.sign(t-e.x[n-1])===Math.sign(e.x[1]-e.x[0]))&&e.x[1]!==e.x[0]&&e.z.every((t,n)=>n===0||t>e.z[n-1])&&e.y?.length===e.x.length&&e.y.every(t=>Array.isArray(t)&&t.length===e.z.length&&t.every(e=>Number.isFinite(e))),mg=new Map;function hg(e){return mg.get(e)}function gg(e,t){for(let e of[t.paint,t.hood,t.glass,t.clad,t.head,t.tail,...(t.detail??[]).map(e=>e.geometry),...(t.wing??[]).map(e=>e.geometry)])e&&(e.getAttribute(`normal`)||e.computeVertexNormals(),e.userData.shared=!0);mg.set(e,t)}var _g=12e3;async function vg(e,t){let n=await Promise.race([t.loadAsync(e.bodyMesh),new Promise((e,t)=>setTimeout(()=>t(Error(`載入逾時`)),_g))]),r=e=>{let t=n.scene.getObjectByName(e);if(!(t instanceof Z))throw Error(`模型檔裡沒有「${e}」這一組`);return t.geometry},i=e=>n.scene.getObjectByName(e)?r(e):void 0,a=e=>{let t=[];return n.scene.traverse(n=>{n instanceof Z&&n.name.startsWith(e)&&t.push({geometry:n.geometry,material:n.name===`${e}paint`?void 0:n.material})}),t},o=n.parser.json.extras??{},s=e=>!!e&&e.a.length>2&&e.r.length===e.a.length&&e.z.length===e.a.length&&[...e.a,...e.r,...e.z.flat()].every(e=>Number.isFinite(e)),c=s(o.arches?.front)&&s(o.arches?.rear)?o.arches:void 0;gg(e.id,{paint:r(`paint`),glass:r(`glass`),clad:i(`clad`),head:i(`head`),tail:i(`tail`),detail:a(`detail_`),wing:a(`wing_`),profile:o.profile,wheelbase:o.wheelbase,arches:c,hood:i(`hood`),noseEdge:lg(o.nose)?o.nose:void 0,tailEdge:lg(o.tail)?o.tail:void 0,canards:ug(o.canards)?o.canards:void 0,hoodGrid:pg(o.hoodGrid)?o.hoodGrid:void 0,sill:dg(o.sill)?o.sill:void 0,pipes:fg(o.pipes)?o.pipes:void 0})}var yg=new Map,bg;function xg(e){let t=h(e);if(!t?.bodyMesh||mg.has(e))return Promise.resolve(!0);let n=yg.get(e);return n||(bg??=new sh,n=vg(t,bg).then(()=>!0,e=>(console.error(`車殼模型載入失敗：${t.id}`,e),!1)).finally(()=>yg.delete(e)),yg.set(e,n)),n}function Sg(e){return!!h(e)?.bodyMesh&&!mg.has(e)}var Cg=220,wg={"ex-stock":{bright:.7,loud:.65},"ex-dual":{bright:1,loud:.82},"ex-quad":{bright:1,loud:.82},"ex-center":{bright:1,loud:.82},"ex-titan":{bright:1.45,loud:1}},Tg=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0;function Eg(e,t,n){let r=Tg(e),i=Tg(t),a=wg[n]??wg[`ex-stock`];return{freq:55*(Cg/55)**r,cutoff:(350+1900*r)*(.55+.45*i)*a.bright,gain:(.3+.7*i)*(.55+.45*r)*a.loud}}function Dg(e,t,n,r){return e!==`tb-stock`&&t>.5&&n>.6&&r<.2}var Og=`jdmg.sound`;function kg(e){try{return e.getItem(Og)===`1`}catch{return!1}}function Ag(e,t){try{e.setItem(Og,t?`1`:`0`)}catch{}}var jg=8*Math.PI/180,Mg=18*Math.PI/180,Ng=3,Pg=1.5,Fg=2.8,Ig=.6,Lg=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t)));function Rg(e,t,n,r=1){let i={front:0,rear:0};if(![e.u,e.v,e.r].every(Number.isFinite))return i;let a=Math.hypot(e.u,e.v),o=n.wheelbase*n.frontWeight,s=Math.max(Math.abs(e.u),Ng),c=0,l=0;a>=Ng&&(l=Lg(Math.abs(Math.atan2(e.v-o*e.r,s)),jg,Mg),t.handbrake&&(l=1));let u=Number.isFinite(t.throttle)?Math.min(1,Math.max(0,t.throttle)):0;if(u>Ig&&n.drivetrain!==`awd`&&e.u>=0){let t=n.drivetrain===`fwd`?n.frontWeight:1-n.frontWeight,i=Lg(Yt(n,e.u)*u/(n.grip*r*n.mass*Kt*t),Pg,Fg);n.drivetrain===`fwd`?c=Math.max(c,i):l=Math.max(l,i)}return{front:c,rear:l}}var zg={ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,ArrowUp:`gas`,KeyW:`gas`,ArrowDown:`brake`,KeyS:`brake`,Space:`handbrake`};function Bg(e,t){let n=t=>+!!e.has(t),r=e=>Math.abs(e)<.12?0:e,i=(e,t,n)=>Math.min(n,Math.max(t,e));return{steer:i(n(`right`)-n(`left`)+r(t?.steer??0),-1,1),throttle:i(n(`gas`)+(t?.gas??0),0,1),brake:i(n(`brake`)+(t?.brake??0),0,1),handbrake:e.has(`handbrake`)||(t?.handbrake??!1)}}function Vg(e){let t=new Set,n=new Set,r=new AbortController,i={signal:r.signal};window.addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let n=zg[e.code];n&&(t.add(n),e.preventDefault())},i),window.addEventListener(`keyup`,e=>{let n=zg[e.code];n&&t.delete(n)},i),window.addEventListener(`blur`,()=>t.clear(),i);for(let[t,r]of Object.entries(e)){let e=e=>{r.setPointerCapture(e.pointerId),n.add(t===`gas`?`gas`:t),r.classList.add(`held`),e.preventDefault()},a=()=>{n.delete(t),r.classList.remove(`held`)};r.addEventListener(`pointerdown`,e,i),r.addEventListener(`pointerup`,a,i),r.addEventListener(`pointercancel`,a,i),r.addEventListener(`lostpointercapture`,a,i),r.addEventListener(`contextmenu`,e=>e.preventDefault(),i)}return{read(){let e=navigator.getGamepads?.().find(e=>e&&e.connected)??null,r=e?{steer:e.axes[0]??0,gas:e.buttons[7]?.value??0,brake:e.buttons[6]?.value??0,handbrake:e.buttons[0]?.pressed??!1}:null;return Bg(new Set([...t,...n]),r)},dispose(){r.abort()}}}var Hg=`jdmg.quality`,Ug=[`auto`,`low`,`mid`,`high`],Wg={auto:`自動`,low:`低`,mid:`中`,high:`高`},Gg={low:{pixelRatioCap:1,treeShare:.3,fogFar:170,lightPools:!1,weatherFx:!1},mid:{pixelRatioCap:1.5,treeShare:.7,fogFar:230,lightPools:!0,weatherFx:!0},high:{pixelRatioCap:2,treeShare:1,fogFar:300,lightPools:!0,weatherFx:!0}},Kg=[`low`,`mid`,`high`];function qg(e,t){return e===`auto`?t?`mid`:`high`:e}function Jg(e,t,n){if(e!==`auto`)return t;let r=n.slice(10);if(r.length<20)return t;let i=[...r].sort((e,t)=>e-t);if(1e3/i[Math.floor(i.length/2)]>=40)return t;let a=Kg.indexOf(t);return Kg[Math.max(0,a-1)]}function Yg(e){return Ug[(Ug.indexOf(e)+1)%Ug.length]}function Xg(e){try{let t=e.getItem(Hg);return Ug.find(e=>e===t)??`auto`}catch{return`auto`}}function Zg(e,t){try{e.setItem(Hg,t)}catch{}}var Qg=`jdmg.fps`;function $g(e){if(e.length<10)return null;let t=[...e].sort((e,t)=>e-t);return Math.round(1e3/t[Math.floor(t.length/2)])}function e_(e,t){return e?`${t??`—`}張`:`張數`}function t_(e){try{return e.getItem(Qg)===`1`}catch{return!1}}function n_(e,t){try{e.setItem(Qg,t?`1`:`0`)}catch{}}var r_=class extends So{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new ul;e.deleteAttribute(`uv`);let t=new du({side:1}),n=new du,r=new hd(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Z(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new jc(e,n,6),o=new fo;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Z(e,i_(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Z(e,i_(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Z(e,i_(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Z(e,i_(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Z(e,i_(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Z(e,i_(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function i_(e){return new pu({color:0,emissive:16777215,emissiveIntensity:e})}var a_=.14,o_=.075;function s_(e,t){let n=e.tireRadius??(e.chassis===`hatch`?.32:.335),r=.24;return{tireRadius:n,tireWidth:r,rimRadius:t.wheelSize*.0254/2,bodyY:a_+t.rideHeight/1e3,archCenterY:n-a_,archRadius:n+o_,axleFrontX:e.wheelbase/2,axleRearX:-e.wheelbase/2,trackHalf:e.width/2-r/2-.02,camberRad:t.camber*Math.PI/180}}var c_={gloss:{roughness:.25,metalness:0,env:1},matte:{roughness:.85,metalness:0,env:.5},pearl:{roughness:.3,metalness:.4,env:1.3},metallic:{roughness:.3,metalness:.7,env:1.2},satin:{roughness:.55,metalness:.25,env:1},chameleon:{roughness:.28,metalness:.55,env:1.25}},l_={gloss:.38,pearl:.42,metallic:.44,chameleon:.4,satin:.55,matte:.85},u_={metallic:{decl:`
float paintFlake() {
  vec3 cell = floor(vLiv * 200.0);
  float h = fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  // 每一格的亮片朝向不一樣：視線方向變了，換另一批格子亮
  float facing = fract(h * 57.0 + dot(normalize(vViewPosition), vec3(3.1, 5.3, 7.7)) * 2.0);
  // 一個像素蓋到 1 格以內全亮，3 格以上全關
  float fade = 1.0 - smoothstep(1.0, 3.0, length(fwidth(vLiv)) * 200.0);
  return step(0.94, h) * step(0.5, facing) * fade * 0.35;
}`,apply:`diffuseColor.rgb += paintFlake();`},chameleon:{decl:``,apply:`{
  #ifdef FLAT_SHADED
  vec3 paintN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
  #else
  vec3 paintN = normalize(vNormal);
  #endif
  // 0＝正對著看、1＝貼著表面斜看；斜到 0.15 開始轉色、0.75 轉完（車身側面大多落在這一段，轉色才看得到）
  float paintShift = smoothstep(0.15, 0.75, 1.0 - abs(dot(normalize(vViewPosition), paintN)));
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.gbr, paintShift);
}`}},d_={"wh-stock":{spokes:5,width:[.085,.06],color:12172998,metal:.6,inset:.022,concave:.012,reach:1,split:0,cross:!1},"wh-5spoke":{spokes:5,width:[.03,.022],color:3817287,metal:.7,inset:.02,concave:.05,reach:1,split:.3,cross:!1},"wh-6spoke":{spokes:6,width:[.06,.034],color:15657696,metal:.1,inset:.02,concave:.03,reach:1,split:0,cross:!1},"wh-mesh":{spokes:10,width:[.016,.013],color:13214271,metal:.8,inset:.03,concave:.012,reach:.9,split:0,cross:!0},"wh-dish":{spokes:5,width:[.07,.05],color:14278115,metal:.95,inset:.095,concave:0,reach:.6,split:0,cross:!1},"wh-multi":{spokes:10,width:[.026,.016],color:9067051,metal:.75,inset:.02,concave:.04,reach:1,split:0,cross:!1},"wh-fine":{spokes:15,width:[.014,.01],color:15265008,metal:.95,inset:.018,concave:.022,reach:1,split:0,cross:!1},"wh-y":{spokes:5,width:[.04,.02],color:2303790,metal:.7,inset:.02,concave:.04,reach:1,split:.62,cross:!1},"wh-3spoke":{spokes:3,width:[.11,.085],color:16185078,metal:.15,inset:.024,concave:.02,reach:1,split:0,cross:!1},"wh-turbine":{spokes:9,width:[.05,.03],color:7173248,metal:.85,inset:.022,concave:.03,reach:1,split:0,cross:!1,twist:.5},"wh-7spoke":{spokes:7,width:[.042,.026],color:11570519,metal:.8,inset:.02,concave:.045,reach:1,split:0,cross:!1},"wh-star":{spokes:5,width:[.12,.014],color:11120824,metal:.9,inset:.022,concave:.025,reach:1,split:0,cross:!1},"wh-steel":{spokes:8,width:[.03,.03],color:1382171,metal:.35,inset:.03,concave:.01,reach:1,split:0,cross:!1,plate:!0},"wh-dishmesh":{spokes:8,width:[.018,.014],color:14205066,metal:.9,inset:.085,concave:.008,reach:.68,split:0,cross:!0}},f_={"mf-black":1382171,"mf-red":13111342,"mf-white":15921906},p_=789775,m_={"tl-white":15921906,"tl-yellow":16765503,"tl-redline":14163750},h_={"bn-black":723982,"bn-white":15921906},g_=`
uniform vec3 uBanColor;
uniform vec2 uBan;
uniform float uBanAlpha;
varying vec3 vLiv;
varying vec3 vLivN;
float banMask() {
  return step(0.25, abs(normalize(vLivN).x)) * step(uBan.x - 0.11, vLiv.y - uBan.y) * step(0.0, vLiv.x);
}
`,__={"hl-warm":{color:16774102,glow:16773320},"hl-ice":{color:15135487,glow:12573951},"hl-yellow":{color:16769126,glow:16761370}},v_={"lv-twin":1,"lv-offset":2,"lv-belt":3,"lv-slash":4,"lv-triple":5,"lv-lower":6,"lv-bolt":7,"lv-top":8,"lv-check":9,"lv-roundel":10},y_=`
uniform vec3 uLivColor;
uniform vec3 uLiv; // 腰線高度、斜紋起點 x、模型座標比車身座標高多少
uniform float uLivNum; // 車門號碼 0～99（只有號碼圓牌用）
varying vec3 vLiv;
varying vec3 vLivN;
#if LIVERY == 10
// 七段顯示器的數字（規格 31.D）：每個數字亮哪幾段，一段一個位元（上、右上、右下、下、左下、左上、中）
const int LIV_SEG[10] = int[10](63, 6, 91, 79, 102, 109, 125, 7, 127, 111);
float livDigit(vec2 p, int d) {
  int m = LIV_SEG[d];
  // 半寬、半高、筆畫的半粗（公尺）
  float w = 0.036;
  float h = 0.074;
  float t = 0.011;
  float across = step(abs(p.x), w + t);
  float up = step(-t, p.y) * step(p.y, h + t);
  float dn = step(-h - t, p.y) * step(p.y, t);
  float s = 0.0;
  if ((m & 1) != 0) s = max(s, across * step(abs(p.y - h), t));
  if ((m & 2) != 0) s = max(s, up * step(abs(p.x - w), t));
  if ((m & 4) != 0) s = max(s, dn * step(abs(p.x - w), t));
  if ((m & 8) != 0) s = max(s, across * step(abs(p.y + h), t));
  if ((m & 16) != 0) s = max(s, dn * step(abs(p.x + w), t));
  if ((m & 32) != 0) s = max(s, up * step(abs(p.x + w), t));
  if ((m & 64) != 0) s = max(s, across * step(abs(p.y), t));
  return s;
}
// p.x 朝「讀的方向」（左到右）。一位數置中；兩位數左右各一個
float livNumber(vec2 p) {
  int n = int(clamp(floor(uLivNum + 0.5), 0.0, 99.0));
  if (n < 10) return livDigit(p, n);
  int tens = n / 10;
  return max(livDigit(p + vec2(0.06, 0.0), tens), livDigit(p - vec2(0.06, 0.0), n - tens * 10));
}
#endif
float livBand(float v, float a, float b) { return step(a, v) * step(v, b); }
float livMask() {
  vec3 q = vec3(vLiv.x, vLiv.y - uLiv.z, vLiv.z);
  float az = abs(q.z);
  vec3 n = normalize(vLivN);
  float side = step(0.55, abs(n.z));
#if LIVERY == 1
  return livBand(az, 0.07, 0.23);
#elif LIVERY == 2
  return max(livBand(q.z, 0.2, 0.42), livBand(q.z, 0.47, 0.5));
#elif LIVERY == 3
  return side * max(livBand(q.y, uLiv.x, uLiv.x + 0.06), livBand(q.y, uLiv.x + 0.085, uLiv.x + 0.1));
#elif LIVERY == 4
  // 斜紋在前輪後方的車門上：上緣從 uLiv.y 開始，越往下越往後
  float s = uLiv.y - q.x + q.y * 0.9 - 0.55;
  return side * step(0.12, q.y) * step(q.y, uLiv.x + 0.2) * max(max(livBand(s, 0.0, 0.16), livBand(s, 0.23, 0.33)), livBand(s, 0.4, 0.45));
#elif LIVERY == 5
  // 三線：中間一條寬的，兩邊各一條細的，從車頭拉到車尾
  return max(step(az, 0.07), livBand(az, 0.11, 0.14));
#elif LIVERY == 6
  // 側身色塊：腰線以下整片，上緣越往車尾越高
  return side * step(0.1, q.y) * step(q.y, uLiv.x - 0.2 - q.x * 0.07);
#elif LIVERY == 7
  // 閃電折線：兩個前後輪拱之間，沿車側上下折的一條帶子
  float zig = abs(fract(q.x * 1.4) - 0.5) * 2.0 - 0.5;
  float d = q.y - (uLiv.x - 0.2) - zig * 0.16;
  return side * step(abs(q.x), uLiv.y) * livBand(d, -0.045, 0.045);
#elif LIVERY == 8
  // 車頂與引擎蓋（後車廂蓋也算）：車身高度 0.3 以上、朝上的面。玻璃是另一種材質，不會被畫到；
  // 0.3 是為了避開前後保和側裙朝上的那一小條，又不切掉跑車很低的車鼻
  return step(0.75, n.y) * step(0.3, q.y);
#elif LIVERY == 9
  // 格紋旗：車尾側面、腰線上下的一段
  float cell = mod(floor(q.x / 0.085) + floor(q.y / 0.085), 2.0);
  return side * step(q.x, -uLiv.y * 0.55) * livBand(q.y, uLiv.x - 0.17, uLiv.x + 0.17) * cell;
#elif LIVERY == 10
  // 號碼圓牌：前輪後方的門上一個圓，中間留一道直槓當「1」
  vec2 c = vec2(q.x - (uLiv.y - 0.6), q.y - (uLiv.x - 0.14));
  float bar = step(abs(c.x), 0.028) * step(abs(c.y), 0.12);
  // 號碼 1 維持原本那一道直槓（第 31 節之前的車看起來一樣）；其餘畫七段數字。
  // 車子兩側從外面看 x 的方向相反：LIV_READ 那一側照 x 讀，另一側反過來，數字才都是正的
  vec2 d = vec2(c.x * (q.z > 0.0 ? LIV_READ : -LIV_READ), c.y);
  float mark = abs(uLivNum - 1.0) < 0.5 ? bar : livNumber(d);
  return side * step(length(c), 0.21) * (1.0 - mark);
#else
  return 0.0;
#endif
}
`;function b_(e,t,n,r,i){e.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLiv;
varying vec3 vLivN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLiv = position;
vLivN = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${r}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${i}`)},e.customProgramCacheKey=()=>t}var x_={gloss:{coat:1,coatRoughness:.04,base:.38},pearl:{coat:1,coatRoughness:.1,base:.34},matte:null,metallic:{coat:1,coatRoughness:.05,base:.36},satin:{coat:.6,coatRoughness:.38,base:.5},chameleon:{coat:1,coatRoughness:.06,base:.32}};function S_(e,t,n,r,i=!0){let a=n!==`flat`,o=n===`generated`,s=c_[e.paintFinish],c=(e,t,n=0)=>new du({color:e,roughness:t,metalness:n,flatShading:!a}),l=d_[e.parts.wheelStyle]??d_[`wh-stock`],u=()=>{let t=i&&!o?x_[e.paintFinish]:null,n=t?new fu({roughness:t.base,metalness:s.metalness,flatShading:!a,clearcoat:t.coat,clearcoatRoughness:t.coatRoughness}):c(16777215,s.roughness,s.metalness);return t&&(n.userData.clearcoat=t.coat),n.color.set(e.paintColor),n.envMapIntensity=s.env,o&&(n.roughness=l_[e.paintFinish],n.envMapIntensity=s.env*.55),a&&(n.side=2),n},d=u_[e.paintFinish],f=(t,n)=>{if(!d&&!n)return;let r=[n?y_:`varying vec3 vLiv;
varying vec3 vLivN;`,d?.decl??``].join(`
`),i=[d?.apply??``,n?.apply??``].join(`
`);b_(t,`${d?e.paintFinish:``}|${n?.key??``}`,n?.uniforms??{},r,i)},p=u(),m=v_[e.parts.livery];if(m){let t={uLivColor:{value:new X(e.liveryColor)},uLiv:{value:new Y(r.beltY,r.slashX,r.yOffset)},uLivNum:{value:e.doorNumber}};p.defines={...p.defines,LIVERY:m,LIV_READ:`1.0`},p.userData.livery={id:e.parts.livery,uniforms:t},f(p,{key:`livery${m}`,uniforms:t,apply:`diffuseColor.rgb = mix(diffuseColor.rgb, uLivColor, livMask());`})}else f(p);let h=u();f(h);let g=c(658706,.08,.2);g.transparent=!0,o&&(g.roughness=.35,g.metalness=0,g.envMapIntensity=.25),g.opacity=(o?[.8,.88,.94,1]:[.55,.7,.84,.96])[e.tint]??.88,n===`model`&&(g.side=2);let _=__[e.parts.headlight]??__[`hl-warm`],v=c(_.color,.3);v.emissive.set(_.glow),v.emissiveIntensity=.9,v.side=2;let y=c(16722474,.4);y.emissive.set(16722474),y.emissiveIntensity=.8,y.side=2;let b=c(l.color,.35,l.metal);e.wheelColor&&b.color.set(e.wheelColor);let x=c(16777215,.5);if(x.color.set(e.caliperColor),e.parts.banner!==`bn-none`){let t={uBanColor:{value:new X(e.parts.banner===`bn-livery`?e.liveryColor:h_[e.parts.banner]??723982)},uBan:{value:new J(r.roofY,r.yOffset)},uBanAlpha:{value:1}};g.userData.banner={id:e.parts.banner,uniforms:t},b_(g,`banner`,t,g_,`float ban = banMask();
diffuseColor.rgb = mix(diffuseColor.rgb, uBanColor, ban);
diffuseColor.a = mix(diffuseColor.a, uBanAlpha, ban);`)}let S=c(1777188,.38,.35);b_(S,`carbon`,{},`varying vec3 vLiv;
varying vec3 vLivN;`,`diffuseColor.rgb *= mix(0.7, 1.35, step(0.5, fract((vLiv.x + vLiv.z) * 22.0)));`);let C={paint:p,paintPlain:h,trim:c(1316636,.8),glass:g,tire:c(p_,.95),flap:c(f_[e.parts.mudFlap]??f_[`mf-black`],.85),tireMark:new du({color:16777215,roughness:.95,vertexColors:!0,flatShading:!a}),rim:b,metal:c(9278622,.4,.8),head:v,tail:y,caliper:x,carbon:S,titanBlue:c(4156415,.3,.9),titanPurple:c(10112511,.3,.9),plate:new Js(t?{map:t}:{color:14606046}),well:new Js({color:329223,side:2})};for(let e of[`paintPlain`,`trim`,`rim`,`metal`,`caliper`,`carbon`,`titanBlue`,`titanPurple`])C[e].side=2;return C}function C_(e,t){let n=new du({color:t,roughness:.3,metalness:0,flatShading:e.paintPlain.flatShading,side:2});return{mats:{...e,paint:n,paintPlain:n,trim:n,carbon:n,flap:n,caliper:n},tint:n}}function w_(e,t,n,r,i,a,o=0){let s=new Z(new ul(t,n,r),e);return s.position.set(i,a,o),s}function T_(e,...t){let n=new po;return n.name=e,t.length&&n.add(...t),n}function E_(e,t){return t.name=e,t}function D_(e,t,n,r,i,a,o,s,c=0){let l=n[0]-t[0],u=n[1]-t[1],d=Math.hypot(l,u),f=u/d,p=-l/d,m=(r+i)/2,h=w_(e,d*(i-r),o,a,t[0]+l*m+f*s,t[1]+u*m+p*s,c);return h.rotation.z=Math.atan2(u,l),h}var O_=class{p=[];tri(e,t,n){let r=t[0]-e[0],i=t[1]-e[1],a=t[2]-e[2],o=n[0]-e[0],s=n[1]-e[1],c=n[2]-e[2],l=i*c-a*s,u=a*o-r*c,d=r*s-i*o;return l*l+u*u+d*d<1e-14||this.p.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2]),this}quad(e,t,n,r,i=!1){return i?this.tri(e,n,t).tri(e,r,n):this.tri(e,t,n).tri(e,n,r)}get empty(){return this.p.length===0}geometry(){let e=new gs;return e.setAttribute(`position`,new is(this.p,3)),e.computeVertexNormals(),e}mesh(e){return new Z(this.geometry(),e)}};function k_(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t+=r[0]*i[1]-i[0]*r[1]}return t/2}function A_(e,t,n,r,i,a){let o=k_(t)>=0?t:[...t].reverse(),s=Math.min(n,r),c=Math.max(n,r),l=o.length;for(let t=0;t<l;t++){let n=o[t],r=o[(t+1)%l];e.quad(i(n[0],n[1],s),i(r[0],r[1],s),i(r[0],r[1],c),i(n[0],n[1],c),a)}let u=Jl.triangulateShape(o.map(e=>new J(e[0],e[1])),[]);for(let t of u){let[n,r,l]=t,u=o[n],d=o[r],f=o[l],[p,m,h]=(d[0]-u[0])*(f[1]-u[1])-(d[1]-u[1])*(f[0]-u[0])>0?[u,d,f]:[u,f,d];e.quad(i(p[0],p[1],c),i(m[0],m[1],c),i(h[0],h[1],c),i(h[0],h[1],c),a),e.quad(i(p[0],p[1],s),i(h[0],h[1],s),i(m[0],m[1],s),i(m[0],m[1],s),a)}}function j_(e,t,n,r){A_(e,t,n,r,(e,t,n)=>[e,t,n],!1)}function M_(e,t,n,r){A_(e,t,-1,1,(e,t,i)=>[e,t,n+i*r(e,t)],!1)}function N_(e,t,n,r){A_(e,t,n,r,(e,t,n)=>[e,n,t],!0)}function P_(e,t,n={}){let r=t[0]?.length??0,i=n.closed?r:r-1;for(let a=0;a+1<t.length;a++){let o=t[a],s=t[a+1];for(let t=0;t<i;t++){let i=(t+1)%r;e.quad(o[t],s[t],s[i],o[i],n.flip)}}let a=(t,n)=>{let a=[0,0,0];for(let e of t)for(let n=0;n<3;n++)a[n]+=e[n]/t.length;for(let o=0;o<i;o++){let i=(o+1)%r;n?e.tri(a,t[i],t[o]):e.tri(a,t[o],t[i])}};n.capStart&&a(t[0],!!n.flip),n.capEnd&&a(t[t.length-1],!n.flip)}function F_(e,t,n=!1){for(let r=0;r+1<t.length;r++){let i=t[r],a=t[r+1];for(let t=0;t+1<i.length;t++)e.quad(i[t],a[t],a[t+1],i[t+1],n)}}var I_=(e,t,n)=>e+(t-e)*n,L_=e=>Math.min(1,Math.max(0,e));function R_(e,t){let n=e[0],r=e[e.length-1][0]>=n[0]?e:[...e].reverse();if(t<=r[0][0])return r[0][1];for(let e=0;e+1<r.length;e++){let n=r[e],i=r[e+1];if(t<=i[0])return i[0]===n[0]?i[1]:I_(n[1],i[1],(t-n[0])/(i[0]-n[0]))}return r[r.length-1][1]}function z_(e,t,n,r){let i=[],a=(e,t)=>i.every(n=>Math.abs(n-e)>=t);for(let t of e)t>=n-1e-9&&t<=r+1e-9&&a(t,.012)&&i.push(t);for(let e of t)e>n&&e<r&&a(e,.07)&&i.push(e);return i.sort((e,t)=>e-t)}function B_(e,t,n){let{noseLen:r,tailLen:i}=n,a=[e.xR,e.xR+.06,e.xR+.1,e.xR+.3,e.xF-.1,e.xF,e.beltRear[0],e.cowl[0],e.hoodFront[0]],o=Math.sqrt(t.archRadius**2-t.archCenterY**2);for(let e of[t.axleFrontX,t.axleRearX]){a.push(e-o,e+o);for(let n=15;n<=165;n+=15){let r=e+t.archRadius*Math.cos(n*Math.PI/180);Math.abs(r-e)<o-.01&&a.push(r)}}for(let t of[.02,.07,.15,.28,.45,.7,1])a.push(e.xF-r*t,e.xR+i*t);let s=[];for(let e=n.xR;e<n.xF;e+=.16)s.push(e);return z_(a,s,e.xR,e.xF)}var V_=(e,t,n=1)=>[e,t[1],t[0]*n],H_={hatch:{bPillar:.56,rearGlass:.6},coupe:{bPillar:.72,rearGlass:.82},roadster:{bPillar:.7,rearGlass:.7},sedan:{bPillar:.5,rearGlass:.85}};function U_(e,t){let n=[],r=(e,t,r)=>{for(let[i,a]of r)n.push({x:I_(e[0],t[0],i),zone:a})};r(e.cowl,e.roofFront,[[0,`frame`],[.07,`windshield`],[.5,`windshield`],[.93,`roof`]]);let i=t.bPillar;r(e.roofFront,e.roofRear,[[0,`roof`],[i*.5,`roof`],[i-.04,`pillar`],[i+.04,`roof`],[(i+1.04)/2,`roof`]]);let a=t.rearGlass;return r(e.roofRear,e.beltRear,[[0,`frame`],[.06,`rearGlass`],[a*.5,`rearGlass`],[a,`frame`],[1,`frame`]]),n}function W_(e,t,n,r,i){let a=new O_,o=new O_,s=new O_,c=new O_,l=H_[e.chassis],u=B_(t,n,r),d=u.map(e=>r.section(e));for(let e=0;e+1<u.length;e++){let n=u[e],r=u[e+1],i=d[e],c=d[e+1],l=(n+r)/2,f=l>t.beltRear[0]&&l<t.cowl[0];for(let e=0;e<7;e++){let t=e===0?o:e<3?s:e===6&&f?o:a;for(let a of[1,-1])t.quad(V_(n,i[e],a),V_(r,c[e],a),V_(r,c[e+1],a),V_(n,i[e+1],a),a<0)}}for(let[e,t,n]of[[u[u.length-1],d[d.length-1],!0],[u[0],d[0],!1]]){let r=[e,(t[0][1]+t[7][1])/2,0];for(let i=0;i<7;i++)for(let o of[1,-1]){let s=V_(e,t[i],o),c=V_(e,t[i+1],o);n===o>0?a.tri(r,c,s):a.tri(r,s,c)}}let f=U_(t,l);for(let e=0;e+1<f.length;e++){let t=f[e],n=f[e+1],i=r.cabin(n.x),s=r.cabin(t.x);if(!i||!s)continue;let l=t.zone;for(let e=0;e<5;e++){let r=a;e===1&&(r=l===`windshield`||l===`roof`?c:l===`pillar`?o:a),e>=3&&(l===`windshield`||l===`rearGlass`)&&(r=c);for(let a of[1,-1])r.quad(V_(n.x,i[e],a),V_(t.x,s[e],a),V_(t.x,s[e+1],a),V_(n.x,i[e+1],a),a<0)}}let p=[],m=(e,...t)=>p.push(...t.map(t=>E_(e,t))),h=I_(t.roofFront[0],t.roofRear[0],l.bPillar)+.18;for(let e of[1,-1]){let t=e*.36,n=r.top(h),a=(r.roof(h)??n+.5)-n-.09,o=Math.max(.1,Math.min(.34,a-.11));m(`detail:seat`,w_(i.trim,.12,o,.4,h,n-.03+o/2,t),w_(i.trim,.09,.1,.22,h-.01,n-.03+o+.05,t))}let g=Math.sqrt(n.archRadius**2-n.archCenterY**2),_=n.axleFrontX-g-.1,v=I_(t.roofFront[0],t.roofRear[0],l.bPillar)-.02,y=new O_,b=(e,t)=>{let n=[.03,I_(.03,r.top(e),.5),r.top(e)-.07,r.top(e)-.012],i=i=>n.map(n=>[e+i,n,t*(r.side(e,n)+.004)]);F_(y,[i(-.006),i(.006)],t<0)},x=[],S=new O_,C=[],w=[];for(let n of[1,-1]){b(_,n),b(v,n);let a=v+.15,o=r.top(a)-.1;x.push(w_(i.paintPlain,.12,.022,.024,a,o,n*(r.side(a,o)+.006)));let s=t.cowl[0]-.14,c=r.top(s)+.06,l=r.deckHalf(s)-.02,u=Math.min(l+.13,e.width/2-.04);w.push(w_(i.trim,.05,.022,u-l+.04,s,c-.03,n*((l+u)/2)));let d=Math.min(n*(u-.065),n*(u+.065));j_(S,[[s+.055,c-.035],[s+.05,c+.02],[s+.005,c+.045],[s-.045,c+.04],[s-.045,c-.035]],d,d+.13),C.push(w_(i.metal,.006,.058,.11,s-.047,c+.002,n*u))}m(`detail:doorSeam`,y.mesh(i.trim)),m(`detail:handle`,...x),m(`detail:mirror`,S.mesh(i.paintPlain),...w,...C);let T=new O_;for(let e of[1,-1]){let n=[.04,.3,.6,.9].map(e=>I_(t.cowl[0],t.hoodFront[0],e)),i=t=>n.map(n=>{let i=r.deckHalf(n)-.035+t;return[n,r.deck(n,i)+.003,e*i]});F_(T,[i(.005),i(-.005)],e<0)}m(`detail:hoodLine`,T.mesh(i.trim));let E=(e,t)=>{let n=r.cabin(e);if(!n)return r.top(e);let i=n[3];return Math.abs(t)>=i[0]?i[1]:I_(n[5][1],i[1],Math.abs(t)/i[0])},D=I_(t.cowl[0],t.roofFront[0],.1);for(let[e,t]of[[.2,.1],[-.22,.1]]){let n=w_(i.trim,.018,.014,.4,D,E(D,e)+.012,e);n.rotation.y=t,m(`detail:wiper`,n)}let O=I_(t.roofRear[0],t.beltRear[0],.1);m(`detail:brakeLight`,w_(i.tail,.03,.014,.24,O,E(O,0)+.008));{let e=n.axleRearX+.06,t=Math.min(r.top(e)-.1,n.archCenterY+n.archRadius+.11),a=r.side(e,t)+.003,o=.065;m(`detail:fuelDoor`,w_(i.trim,o*2,.006,.006,e,t+o,a),w_(i.trim,o*2,.006,.006,e,t-o,a),w_(i.trim,.006,o*2,.006,e+o,t,a),w_(i.trim,.006,o*2,.006,e-o,t,a))}if(e.chassis===`hatch`){let e=new O_,n=t.roofRear[0]+.16,r=E(n,0)-.004;j_(e,[[n+.09,r],[n-.07,r],[n-.07,r+.032],[n-.03,r+.045]],-.014,.014),m(`detail:fin`,e.mesh(i.trim)),m(`detail:rearWiper`,D_(i.trim,t.roofRear,t.beltRear,.36,.56,.016,.012,-.016,.02))}if(e.chassis===`coupe`){let e=new O_;for(let t of[1,-1]){let i=n.axleFrontX-g-.04,a=(e,n)=>[i+e,n,t*(r.side(i+e,n)+.004)];F_(e,[[a(0,.3),a(-.035,.3)],[a(-.02,.5),a(-.045,.5)]],t>0)}m(`detail:fenderVent`,e.mesh(i.well))}let k=J_(e,t,r,i,u);return{shell:[E_(`shell:paint`,a.mesh(i.paint)),E_(`shell:glass`,c.mesh(i.glass)),E_(`shell:dark`,o.mesh(i.trim)),E_(`shell:well`,s.mesh(i.well)),...p,...k.tail],headlights:k.head}}var G_={hatch:{inner:.46,faceTop:.015,faceBottom:.13,wrap:.26,endTop:.06,endBottom:.1},coupe:{inner:.56,faceTop:.012,faceBottom:.085,wrap:.46,endTop:.05,endBottom:.075},roadster:{inner:.56,faceTop:.012,faceBottom:.09,wrap:.3,endTop:.05,endBottom:.08},sedan:{inner:.5,faceTop:.015,faceBottom:.11,wrap:.3,endTop:.05,endBottom:.1}},K_={hatch:{inner:.74,faceTop:.02,faceBottom:.24,wrap:.12,endTop:.03,endBottom:.2},coupe:{inner:0,faceTop:.035,faceBottom:.085,wrap:.3,endTop:.075,endBottom:.1},roadster:{inner:.4,faceTop:.03,faceBottom:.1,wrap:.2,endTop:.05,endBottom:.09},sedan:{inner:.45,faceTop:.04,faceBottom:.16,wrap:.22,endTop:.06,endBottom:.14}};function q_(e,t,n,r,i,a,o){let s=r?t.xF:t.xR,c=r?-1:1,l=t.half(s),u=t.top(s),d=(e,n,r)=>{let i=t.section(e),a=r-n,o=(e,t,n)=>Math.min(n,Math.max(t,e));return[n,o(i[4][1],n+.15*a,n+.5*a),o(i[5][1],n+.5*a,r-.15*a),r]};for(let f of[1,-1]){let p=[[],[],[],[]],m=s-c*o,h=d(s,u-n.faceBottom-a,u-n.faceTop+a),g=Math.max(0,n.inner*l-a);h.forEach((e,n)=>p[n].push([m,e,f*g],[m,e,f*(t.side(s,e)-.004)]));let _=i.map(e=>(e-s)*c).filter(e=>e>1e-6&&e<n.wrap-.01).sort((e,t)=>e-t);_.push(n.wrap+a),_.forEach((e,r)=>{let i=s+c*e,l=e/(n.wrap+a),u=t.top(i)-I_(n.faceTop,n.endTop,l)+a*(1-l*.5),m=t.top(i)-I_(n.faceBottom,n.endBottom,l)-a*(1-l*.5),h=o*Math.max(0,1-(r+1)/3);d(i,m,u).forEach((e,n)=>{let r=(t.side(i,e+.004)-t.side(i,e-.004))/.008,a=o/Math.hypot(1,r);p[n].push([i-c*h,e-r*a,f*(t.side(i,e)+a)])})}),F_(e,p,r!==f>0)}}function J_(e,t,n,r,i){let a=(e,t,a,o)=>{let s=new O_,c=new O_;return q_(s,n,e,t,i,.014,.005),q_(c,n,e,t,i,0,.014),[E_(`${o}:bezel`,s.mesh(r.trim)),E_(o,c.mesh(a))]},o=a(K_[e.chassis],!1,r.tail,`detail:taillight`);if(e.chassis===`coupe`){let e=n.top(t.xR)-.06;o.push(E_(`detail:taillight`,w_(r.tail,.012,.03,n.half(t.xR)*2-.1,t.xR-.008,e)))}return{head:a(G_[e.chassis],!0,r.head,`detail:headlight`),tail:o}}function Y_(e,t){let n=new Zl(e.map(e=>new J(e[0],e[1])),t);return n.rotateX(Math.PI/2),n}function X_(e,t,n){let r=t=>[[e,t-.016],[e-.011,t-.011],[e-.011,t+.011],[e,t+.016]];return[[t,-n*.9],[e-.04,-n],[e-.01,-n*.88],[e,-n*.66],...r(-n*.4),...r(0),...r(n*.4),[e,n*.66],[e-.01,n*.88],[e-.04,n],[e-.05,n+.004],[e-.062,n+.004],[e-.07,n-.002],[t,n*.9]]}function Z_(e,t,n,r){let i=e=>{let t=Math.cos(e.angle)*e.r,n=Math.sin(e.angle)*e.r,i=Math.sin(e.angle)*(e.width/2),a=-Math.cos(e.angle)*(e.width/2);return[[t+i,n+a,e.z-r],[t+i,n+a,e.z],[t-i,n-a,e.z],[t-i,n-a,e.z-r]]};P_(e,[i(t),i(n)],{closed:!0,capStart:!0,capEnd:!0})}function Q_(e,t,n){let r=new O_,i=t*e.reach-.004,a=(t,a)=>Z_(r,{r:.06,angle:t,width:e.width[0],z:n-e.concave},{r:i,angle:a,width:e.width[1],z:n},.03),o=e.twist??0;for(let t=0;t<e.spokes;t++){let n=t/e.spokes*Math.PI*2+Math.PI/2;o===0?e.cross?(a(n,n+.42),a(n,n-.42)):e.split>0?(a(n+e.split*.25,n+e.split/2),a(n-e.split*.25,n-e.split/2)):a(n,n):a(n,n+o)}return r}function $_(e,t,n){let r=d_[e.parts.wheelStyle]??d_[`wh-stock`],i=new po,a=t.tireWidth/2,o=t.rimRadius,s=(e,t,n,r,i)=>{let a=new Z(new fl(t,t,n,i),e);return a.rotation.x=Math.PI/2,a.position.z=r,a},c=e.parts.tireLetter,l=m_[c],u=l===void 0?n.tire:n.tireMark,d=(e,t)=>{if(l!==void 0){let n=new X(t),r=e.getAttribute(`position`).count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n.r,n.g,n.b],e*3);e.setAttribute(`color`,new ts(i,3))}return new Z(e,u)};i.add(d(Y_(X_(t.tireRadius,o,a),24),p_));let f=t.tireRadius-.07-o;if(f>.012){let e=new O_,[t,n]=[o+f*.3,o+f*.8];for(let r of[Math.PI/2,-Math.PI/2])for(let i=0;i<6;i++){let o=r-.42+i*.14,s=(e,t)=>[Math.cos(t)*e,Math.sin(t)*e];j_(e,[s(t,o),s(n,o),s(n,o+.1),s(t,o+.1)],a*.9,a+.0025)}i.add(d(e.geometry(),c===`tl-white`||c===`tl-yellow`?l:p_))}if(c===`tl-redline`||(c===`tl-white`||c===`tl-yellow`)&&f<=.012){let e=d(new $l(t.tireRadius-.061,t.tireRadius-.051,32),l);e.position.z=a+.0048,i.add(e)}i.add(s(n.trim,o-.006,t.tireWidth*.55,-a*.45,20));let p=a-r.inset,m=new Z(Y_([[o+.004,a-.004],[o-.008,a-.012],[o*r.reach-.002,p-(r.reach<1?.004:.03)],[o-.012,-a*.1]],24),n.rim);i.add(m);let h=a-.115,g=o*.74;i.add(s(n.metal,g,.02,h,20),s(n.trim,g*.42,.03,h+.004,12));for(let e=0;e<6;e++){let t=w_(n.well,g*.42,.006,.004,g*.72,0,h+.0105),r=new po;r.rotation.z=e/6*Math.PI*2,t.rotation.z=.5,r.add(t),i.add(r)}for(let[e,t,r]of[[.56,10,0],[.86,14,.2]])for(let a=0;a<t;a++){let o=a/t*Math.PI*2+r,s=new Z(new dl(.0055,5),n.well);s.position.set(Math.cos(o)*g*e,Math.sin(o)*g*e,h+.0108),i.add(s)}let _=new O_,v=(e,t,n)=>[0,.25,.5,.75,1].map(r=>{let i=t+(n-t)*r;return[Math.cos(i)*e,Math.sin(i)*e]});if(j_(_,[...v(o*.86,-.55,.55),...v(o*.5,.45,-.45)],h-.02,h+.045),i.add(_.mesh(n.caliper)),r.plate){let e=o*r.reach-.004;i.add(new Z(Y_([[.06,p-r.concave-.02],[e,p-.02],[e,p],[e*.5,p],[.06,p-r.concave]],24),n.rim));for(let t=0;t<r.spokes;t++){let a=t/r.spokes*Math.PI*2+Math.PI/2,o=new Z(new dl(e*.11,10),n.well);o.position.set(Math.cos(a)*e*.78,Math.sin(a)*e*.78,p+8e-4),i.add(o)}}else i.add(Q_(r,o,p).mesh(n.rim));let y=p-r.concave;i.add(s(n.rim,.085,.03,y-.012,12),s(n.trim,.034,.012,y+.008,10));for(let e=0;e<5;e++){let t=e/5*Math.PI*2+Math.PI/2,r=s(n.metal,.011,.014,y+.008,6);r.position.x=Math.cos(t)*.058,r.position.y=Math.sin(t)*.058,i.add(r)}return i}function ev(e){e.updateMatrixWorld(!0);let t=new Map;return e.traverse(e=>{if(!(e instanceof Z))return;let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),r=e.material.vertexColors?[`position`,`normal`,`color`]:[`position`,`normal`];for(let e of Object.keys(n.attributes))r.includes(e)||n.deleteAttribute(e);n.applyMatrix4(e.matrixWorld);let i=t.get(e.material);i?i.push(n):t.set(e.material,[n])}),[...t].map(([e,t])=>{let n=nh(t);if(!n)throw Error(`mergeByMaterial: 同一個材質的幾何頂點資料種類不一致`);return new Z(n,e)})}function tv(e,t,n){let r=[],i=ev($_(e,t,n));for(let e of[t.axleFrontX,t.axleRearX])for(let n of[-1,1]){let a=new po;a.position.set(e,t.tireRadius,n*t.trackHalf),a.rotation.x=n*t.camberRad;let o=new po;o.add(...i.map(e=>new Z(e.geometry,e.material))),n<0&&(o.rotation.y=Math.PI),a.add(o),r.push(a)}return r}var nv=new WeakMap,rv=new WeakMap;function iv(e){let t=rv.get(e);if(t)return t;let n=e.getAttribute(`position`),r=e.getIndex(),i=r?r.count:n.count;t=new Float32Array(Math.floor(i/3)*9);for(let e=0,a=0;e+2<i;e+=3,a+=9)for(let i=0;i<3;i++){let o=r?r.getX(e+i):e+i;t[a+2*i]=n.getX(o),t[a+2*i+1]=n.getZ(o),t[a+6+i]=n.getY(o)}return rv.set(e,t),t}function av(e,t,n){let r=nv.get(e);r||nv.set(e,r=new Map);let i=`${t.toFixed(4)},${n.toFixed(4)}`,a=r.get(i);if(a!==void 0)return a;let o=iv(e),s=1/0,c=-1/0;for(let e=0;e<o.length;e+=9){let r=o[e],i=o[e+1],a=o[e+2],l=o[e+3],u=o[e+4],d=o[e+5];if(t<r&&t<a&&t<u||t>r&&t>a&&t>u||n<i&&n<l&&n<d||n>i&&n>l&&n>d)continue;let f=(l-d)*(r-u)+(u-a)*(i-d);if(Math.abs(f)<1e-12)continue;let p=((l-d)*(t-u)+(u-a)*(n-d))/f,m=((d-i)*(t-u)+(r-u)*(n-d))/f,h=1-p-m;if(p<-1e-7||m<-1e-7||h<-1e-7)continue;let g=p*o[e+6]+m*o[e+7]+h*o[e+8];g<s&&(s=g),g>c&&(c=g)}let l=s<=c?{min:s,max:c}:null;return r.set(i,l),l}function ov(e,t,n){let r=null;for(let i of e){if(!i)continue;let e=av(i,t,n);e&&(r=r?{min:Math.min(r.min,e.min),max:Math.max(r.max,e.max)}:e)}return r}var sv=e=>Math.sqrt(e.archRadius**2-e.archCenterY**2);function cv(e,t,n,r){let i=e.a.length;return e.a.map((a,o)=>{let s=e.r[o],[c,l,u]=e.z[o],d=Math.min(1,.4+.3*Math.min(o,i-1-o)),f=(e,i)=>[t+Math.cos(a)*e,n+Math.sin(a)*e,r*i];return[f(s,c-.012),f(s,c+.04*d),f(s+.03,l+.036*d),f(s+.06,u+.003),f(s+.06,u-.012)]})}function lv(e,t){let{s:n,w:r,m:i}=e,a=t>0?e.p.arches?.front:e.p.arches?.rear;if(a){let e=new O_;for(let r of[1,-1])P_(e,cv(a,t,n.archCenterY+a_,r),{closed:!0,capStart:!0,capEnd:!0,flip:r>0});let r=E_(`part:flare`,e.mesh(i.paint));return r.position.y=-a_,[r]}let o=Math.asin(n.archCenterY/n.archRadius),s=new O_;for(let e of[1,-1]){let i=r/2-.03,a=[];for(let r=0;r<=10;r++){let s=-o+(Math.PI+2*o)*r/10,c=(r,i)=>[t+Math.cos(s)*r,n.archCenterY+Math.sin(s)*r,e*i],l=n.archRadius;a.push([c(l-.005,i),c(l+.075,i),c(l+.05,i+.06),c(l-.005,i+.07)])}P_(s,a,{closed:!0,capStart:!0,capEnd:!0})}return[s.mesh(i.paintPlain)]}var uv=.003;function dv(e,t){let n=t?1/0:.02,r=1;for(;r<e.z.length&&Math.abs(e.y[r]-e.y[0])<=.08&&Math.abs(e.y[r]-e.y[r-1])<=n&&Math.abs(e.ye[r]-e.y[r])<=.038&&(t||!e.fill?.[r]);)r++;return Math.max(1,r-1)}var fv=[.01,.04];function pv(e,t,n,r,i){let a=t?1:-1,o=dv(e,t),s=(e,t)=>Math.max(e[Math.max(0,t-1)],e[t],e[Math.min(o-1,t+1)])+uv,c=Array.from({length:o},(t,c)=>{let l=n*I_(1,.3,(c/(o-1))**3),u=s(e.y,c),d=Math.min(u+.03,Math.max(u-.03,s(e.ye,c))),[f,p]=[e.x[c],e.z[c]];return[[f+a*l,d,p],[f-a*fv[0],d,p],[f-a*fv[1],u,p],[f-a*r,u,p],[f-a*r,u-i,p],[f+a*l,Math.min(d,u)-i,p]]});return[...c.slice(1).map(e=>e.map(([e,t,n])=>[e,t,-n])).reverse(),...c]}function mv(e,t){let n=Math.abs(t),r=1;for(;r<e.z.length-1&&e.z[r]<n;)r++;let i=L_((n-e.z[r-1])/(e.z[r]-e.z[r-1]));return[I_(e.x[r-1],e.x[r],i),I_(e.y[r-1],e.y[r],i)]}function hv(e,t,n){let r=Math.min(n*.62,e.z[e.z.length-1]*.75),i=[];for(let t=2;t<e.z.length-1&&e.z[t]<=r;t++){let n=[t-1,t,t+1];if(n.some(t=>e.fill?.[t]))continue;let r=n.flatMap(t=>[e.y[t],e.ye[t]]);Math.max(...r)-Math.min(...r)>.012||i.length&&e.z[t]-i[i.length-1]<.07||i.push(e.z[t])}let a=Math.floor(t/2),o=i.length<=a?i:Array.from({length:a},(e,t)=>i[Math.round(t*(i.length-1)/Math.max(1,a-1))]);return[...new Set(o)].flatMap(e=>[-e,e]).sort((e,t)=>e-t)}function gv(e,t){let n=Math.abs(t),r=0;for(;r<e.z.length-1&&e.z[r+1]<=n;)r++;let i=Math.min(e.z.length-1,r+1);return Math.max(e.y[r],e.y[i],e.ye[r],e.ye[i])+uv}function _v(e){return e.position.y-=a_,e}var vv=(e,t)=>!!e&&dv(e,t)>=2;function yv(e,t,n,r,i,a){P_(e,pv(t,n,r,i,a),{closed:!0,capStart:!0,capEnd:!0,flip:n})}function bv(e,t,n){let r=e=>{let t=e[0][0][2],r=e.filter(e=>Math.abs(e[0][2]-t)<.16);return r.map((e,t)=>{let[i,a,o]=e[0],s=a+n*(1-t/r.length);return[[i,a,o],[i,s,o],[i-.012,s,o],[i-.012,a,o]]})};P_(e,r(t),{closed:!0,capStart:!0,capEnd:!0}),P_(e,r([...t].reverse()),{closed:!0,capStart:!0,capEnd:!0,flip:!0})}function xv(e,t,n,r){let[i,a]=[new Y(...t),new Y(...n)],o=new Z(new fl(r,r,i.distanceTo(a),8),e);return o.position.copy(i).add(a).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new Y(0,1,0),a.clone().sub(i).normalize()),_v(o)}var Sv=.012;function Cv(e,t){let n=e.x.length;return e.x.map((r,i)=>{let a=I_(.025,.085,i/(n-1)),o=Math.min(e.z[Math.max(0,i-1)],e.z[i],e.z[Math.min(n-1,i+1)]),[s,c]=[e.y[i],o-Sv];return[[r,s,t*(e.z[i]+a)],[r,s+.012,t*(e.z[i]+a)],[r,s+.012,t*c],[r,s,t*c]]})}function wv(e,t,n){let r=(e,t)=>{let n=e[1]>e[0],r=1;for(;r<e.length-1&&(n?e[r]<t:e[r]>t);)r++;return[r-1,L_((t-e[r-1])/(e[r]-e[r-1]))]},[i,a]=r(e.x,t),[o,s]=r(e.z,Math.abs(n));return I_(I_(e.y[i][o],e.y[i][o+1],s),I_(e.y[i+1][o],e.y[i+1][o+1],s),a)}var Tv={front:2,rear:9,half:.2,rise:.07,embed:.002};function Ev(e){let t=e.x.slice(Tv.front,Tv.rear+1),[n,r]=[t[0],t[t.length-1]];return[-1,-.92,-.6,0,.6,.92,1].map(i=>{let a=i*Tv.half,o=Math.abs(i)===1?.25:Math.abs(i)>.9?.8:1,s=t.map(t=>[t,wv(e,t,a)-Tv.embed,a]),c=(t,n)=>[t,wv(e,t,a)+n*o,a];return[...s,c(r,.004),c(I_(n,r,.35),Tv.rise),c(n,Tv.rise)]})}var Dv={rows:[3,5,7],z0:.1,z1:.22,len:.045,rise:.014,embed:.002};function Ov(e,t,n){let r=e.x[n],i=r+Math.sign(e.x[1]-e.x[0])*Dv.len;return[0,.25,.5,.75,1].map(n=>{let a=t*I_(Dv.z0,Dv.z1,n),o=n===0||n===1?.25:1;return[[r,wv(e,r,a)-Dv.embed,a],[i,wv(e,i,a)-Dv.embed,a],[i,wv(e,i,a)+Dv.rise*o,a]]})}function kv(e,t){let n=new O_,r=new O_;for(let t of[1,-1])for(let i of Dv.rows){let a=Ov(e,t,i);P_(n,a,{closed:!0,capStart:!0,capEnd:!0,flip:t<0});let o=a.slice(1,-1),s=Math.sign(e.x[1]-e.x[0])*.001;F_(r,[.2,.85].map(e=>o.map(t=>[t[1][0]+s,I_(t[1][1]+Dv.embed,t[2][1],e),t[1][2]])))}return[_v(E_(`part:vent`,n.mesh(t.trim))),_v(r.mesh(t.well))]}var Av={half:.16,rise:.036,embed:.002};function jv(e){let t=e.x.slice(1,e.x.length-1);return[-1,-.8,-.45,0,.45,.8,1].map(n=>{let r=n*Av.half,i=Math.cos(n*Math.PI/2),a=t.map(t=>[t,wv(e,t,r)-Av.embed,r]),o=[...t].reverse().map((n,a)=>[n,wv(e,n,r)+Av.rise*i*Math.sin(Math.PI*a/(t.length-1)),r]);return[...a,...o]})}function Mv(e,t){let n=new O_;return P_(n,jv(e),{closed:!0,capStart:!0,capEnd:!0}),[_v(E_(`part:bulge`,n.mesh(t.paintPlain)))]}function Nv(e,t){let n=Ev(e),r=new O_;P_(r,n,{closed:!0,capStart:!0,capEnd:!0});let i=e.x[Tv.front]+.002,a=new O_,o=[-.8,-.4,0,.4,.8].map(e=>e*Tv.half);return F_(a,[.014,Tv.rise-.012].map(t=>o.map(n=>[i,wv(e,i,n)+t,n]))),[_v(E_(`part:scoop`,r.mesh(t.paintPlain))),_v(a.mesh(t.well))]}var Pv={"ss-slim":{h:.05,t:.03},"ss-sport":{h:.09,t:.045},"ss-wide":{h:.12,t:.065}},Fv=.012;function Iv(e,t,n){let r=e.x.length,i=(t,n)=>{let r=e.z[t],i=1;for(;i<e.off.length-1&&e.off[i]<n;)i++;let a=L_((n-e.off[i-1])/(e.off[i]-e.off[i-1]));return I_(r[i-1],r[i],a)},a=(e,t)=>Math.min(i(Math.max(0,e-1),t),i(e,t),i(Math.min(r-1,e+1),t));return e.x.map((o,s)=>{let c=Math.min(1,.35+.33*Math.min(s,r-1-s)),[l,u]=[t.h*c,t.t*c],d=Math.min(e.y[Math.max(0,s-1)],e.y[s],e.y[Math.min(r-1,s+1)])-.01,f=e.y[s]+l;return[[o,d,n*(i(s,.01)+u)],[o,e.y[s]+l*.55,n*(i(s,l*.55)+u)],[o,f,n*(i(s,l)+u*.35)],[o,f,n*(a(s,l)-Fv)],[o,d,n*(a(s,.01)-Fv)]]})}var Lv={"ex-dual":{grow:1.22,out:.045},"ex-quad":{grow:1.18,out:.04},"ex-center":{grow:1.2,out:.05},"ex-titan":{grow:1.38,out:.085,titan:!0}};function Rv(e,t,n,r){let i=[1,.7,.45,.28,.15,.07,.02,0].map(i=>{let a=e.xF-r*i;return[a+n*(1-i),e.half(a)+t]});return[...i,...i.map(([e,t])=>[e,-t]).reverse()]}function zv(e,t){let{p:n,sf:r,m:i,w:a}=t,o=n.xF;if(r.onMesh){let s=n.noseHalf??r.half(o),c=n.noseBottom??r.bottom(o),l=(e,t)=>w_(i.trim,e+.1,.022,Math.min(t,s*2.05),o-.16,c-.005),u=[-1,1].map(e=>w_(i.trim,.06,.13,.2,o-.015,.25,e*a*.36)),d=[-1,1].map(e=>{let t=w_(i.trim,.2,.012,.09,o-.12,.3,e*(a/2+.035));return t.rotation.z=-.3,t}),f=vv(n.nose,!0)&&t.car.noseStrip!==!1,p=(e,t,r)=>{let a=new O_;return yv(a,n.nose,!0,e,t,r),_v(E_(`part:edge`,a.mesh(i.trim)))};switch(e){case`fb-lip`:return[f?p(.02,.08,.016):l(.14,a*.92)];case`fb-sport`:if(!vv(n.nose,!0))return u;{let e=new O_;return yv(e,n.nose,!0,.035,.1,.02),bv(e,pv(n.nose,!0,.035,.1,.02),.07),[_v(E_(`part:edge`,e.mesh(i.trim)))]}case`fb-wide`:return[...n.arches?[]:u,f?p(.055,.12,.02):l(.12,a*.98),...lv(t,t.s.axleFrontX)];case`fb-race`:{if(!vv(n.nose,!0))return[l(.3,a*1.02),...d];let e=new O_;yv(e,n.nose,!0,.08,.14,.022);let t=[_v(E_(`part:edge`,e.mesh(i.trim)))],r=n.nose.rod;if(r){let[e,a]=mv(n.nose,r[2]);for(let n of[1,-1])t.push(xv(i.metal,[e+.06,a,n*r[2]],[r[0]-.01,r[1],n*r[2]],.006))}if(n.canards){let e=new O_;for(let t of[1,-1])for(let r of n.canards)P_(e,Cv(r,t),{closed:!0,capStart:!0,capEnd:!0,flip:t>0});t.push(_v(E_(`part:canard`,e.mesh(i.trim))))}return t}case`fb-splitter`:{if(!vv(n.nose,!0))return[l(.36,a)];let e=new O_;yv(e,n.nose,!0,.11,.12,.014);let t=[_v(E_(`part:edge`,e.mesh(i.trim)))],r=n.nose.rod;if(r){let[e,a]=mv(n.nose,r[2]);for(let n of[1,-1])t.push(xv(i.metal,[e+.09,a,n*r[2]],[r[0]-.01,r[1],n*r[2]],.006))}return t}default:return[]}}let s=r.half(o),c=r.bottom(o),l=r.top(o),u=new O_,d=[],f=(e,t,n,r,i=0,a=.02)=>w_(e,a,t,n,o+a/2-.006,r,i),p=(e,t,n)=>{let r=s*2*t,a=c+.025+e/2;d.push(f(i.well,e,r,a)),d.push(f(i.trim,.014,r+.03,a+e/2+.006),f(i.trim,.014,r+.03,a-e/2-.006));for(let t=1;t<=n;t++)d.push(f(i.trim,.012,r,a-e/2+e*t/(n+1),0,.026))},m=(e,n,r)=>{let a=t.car.chassis===`coupe`,o=Math.min(a?e*1.6:e,l-c-.1),u=a?n*1.15:n;for(let e of[1,-1]){let t=e*(s-u/2-.035),n=c+.03+o/2;d.push(f(i.well,o,u,n,t));for(let e=1;e<=r;e++)d.push(f(i.trim,o,.012,n,t-u/2+u*e/(r+1),.028));d.push(f(i.head,.014,u*.7,n+o/2-.016,t,.024))}},h=()=>d.push(f(i.well,.03,s*.7,l-.075)),g=()=>{P_(u,[.16,.1,.07,.045,.02,.008,-.004].map(e=>{let t=o-e,n=r.half(Math.min(t,o))+.004,i=Math.max(.03,r.bottom(Math.min(t,o))+.012);return[[t,.015,n],[t,i,n],[t,i,-n],[t,.015,-n]]}),{closed:!0,capStart:!0,capEnd:!0})},_=(e,t)=>N_(u,Rv(r,t,e,.5),0,.022),v=(e,t,n)=>{for(let i of[1,-1])P_(u,[o-.06-e,o-.06-e/2,o-.06].map(e=>{let a=r.half(e)+n-.012;return[[e,.018,i*(a+.01)],[e,.018+t,i*(a+.01)],[e,.018+t,i*a],[e,.018,i*a]]}),{closed:!0,capStart:!0,capEnd:!0,flip:i<0})},y=()=>{for(let e of[1,-1])for(let[t,n]of[[.2,.24],[.3,.2]]){let i=o-.05,a=i-n,s=(t,n,i)=>{let a=r.side(t,n)-.01;return[[t,n,e*(a+i)],[t,n+.012,e*(a+i)],[t,n+.012,e*a],[t,n,e*a]]};P_(u,[s(a,t+n*.36,.1),s(i,t,.03)],{closed:!0,capStart:!0,capEnd:!0})}};switch(h(),e){case`fb-lip`:p(.12,.56,1),m(.09,.16,0),g(),_(.05,.015),v(.12,.03,.015);break;case`fb-sport`:p(.17,.5,3),m(.15,.19,2),g();break;case`fb-wide`:p(.17,.5,3),m(.15,.19,2),g(),_(.07,.03),v(.14,.04,.03),d.push(...lv(t,t.s.axleFrontX));break;case`fb-race`:p(.2,.62,2),m(.12,.13,1),g(),_(.15,.04),v(.2,.07,.04),y(),d.push(f(i.tail,.03,.05,c+.07,s*.46,.05));break;case`fb-splitter`:p(.14,.56,2),m(.1,.16,1),g(),_(.18,.02);break;default:p(.12,.56,1),m(.09,.16,0)}return u.empty||d.push(u.mesh(i.trim)),d}function Bv(e,t){let{p:n,sf:r,m:i}=t,a=n.xR;if(r.onMesh){let o=n.tailBottom??r.bottom(a),s=n.tailHalf??r.half(a),c=e=>Array.from({length:e},(t,n)=>w_(i.trim,.3,.11,.014,a+.22,o-.03,((n+.5)/e-.5)*s*1.1)),l=e=>w_(i.trim,.3,.014,e,a+.22,o+.02),u=vv(n.tail,!1),d=(e,t=.26,r=.085)=>{let a=new O_;for(let i of hv(n.tail,e,s)){let e=gv(n.tail,i),o=mv(n.tail,i)[0];j_(a,[[o+t,e-.03],[o-.008,e-r],[o-.008,e],[o+t,e]],i-.009,i+.009)}return _v(E_(`part:fins`,a.mesh(i.trim)))},f=()=>{let e=new O_;return yv(e,n.tail,!1,.03,.2,.014),_v(E_(`part:edge`,e.mesh(i.trim)))};switch(e){case`rb-diffuser`:return n.tail&&hv(n.tail,4,s).length?[d(4)]:c(4);case`rb-fins`:return n.tail&&hv(n.tail,8,s).length?[d(8,.34,.13)]:c(8);case`rb-sport`:return[u?f():l(s*1.2)];case`rb-wide`:return[...u?[f()]:n.arches?[]:[l(s*1.2)],...lv(t,t.s.axleRearX)];case`rb-race`:{if(!vv(n.tail,!1))return[...c(6),l(s*1.3)];let e=n.tail,t=.014,r=e.z[dv(e,!1)-1]*.8,a=new O_;yv(a,e,!1,.02,.3,t);for(let n=0;n<6;n++){let i=((n+.5)/6-.5)*2*r,[o,s]=mv(e,i),c=s+uv-t;j_(a,[[o+.3,c-.02],[o-.012,c-.075],[o-.012,c+.004],[o+.3,c+.004]],i-.009,i+.009)}return[_v(E_(`part:edge`,a.mesh(i.trim)))]}default:return[]}}let o=r.half(a),s=r.bottom(a),c=[],l=new O_,u=(e,t,n,r,i=0,o=.02)=>w_(e,o,t,n,a-o/2+.006,r,i),d=(e,t)=>c.push(u(i.trim,e,o*2*t,s+e/2)),f=()=>{for(let e of[1,-1])c.push(u(i.tail,.022,.13,s+.2,e*(o-.13),.014))},p=(e,t,n=.085)=>{let r=o*t;j_(l,[[a+.34,.012],[a-.012,s-.005],[a-.012,s+.012],[a+.34,.028]],-r,r);for(let t=0;t<e;t++){let i=((t+.5)/e-.5)*2*r*.92;j_(l,[[a+.32,-.004],[a-.02,s-n],[a-.02,s],[a+.32,.02]],i-.007,i+.007)}},m=()=>{for(let e of[1,-1])c.push(u(i.well,.13,.05,s+.13,e*(o-.07),.024))};switch(e){case`rb-diffuser`:d(.12,.66),p(4,.6),f();break;case`rb-fins`:d(.12,.72),p(8,.7,.13),f();break;case`rb-sport`:d(.17,.72),m(),c.push(u(i.metal,.012,o*1.3,s+.18,0,.026));break;case`rb-wide`:d(.17,.72),m(),c.push(u(i.metal,.012,o*1.3,s+.18,0,.026),...lv(t,t.s.axleRearX));break;case`rb-race`:d(.19,.8),p(6,.78),c.push(u(i.tail,.07,.05,s+.06,0,.03));break;default:d(.1,.6),f()}return l.empty||c.push(l.mesh(i.trim)),c}function Vv(e,t){let{p:n,sf:r,m:i}=t,a=Lv[e];if(r.onMesh&&n.pipes&&a){let e=[];for(let t of n.pipes){let r=Math.min(...n.pipes.filter(e=>e!==t).map(e=>Math.hypot(e.y-t.y,e.z-t.z)),1/0),o=Math.min(t.r*a.grow+.004,(r/2-.002)/(a.titan?1.04:1)),[s,c]=[t.x-a.out,t.x+.09],l=c-s,u=(e,n,r,i)=>{let a=new Z(new fl(i,i,(r-n)*l,16,1,!0),e);return a.rotation.z=Math.PI/2,a.position.set(c-(n+r)/2*l,t.y,t.z),_v(a)};a.titan?e.push(u(i.metal,0,.45,o),u(i.titanPurple,.45,.72,o),u(i.titanBlue,.72,1,o*1.04)):e.push(u(i.metal,0,1,o));let d=new Z(new dl(o*.9,16),i.well);d.rotation.y=-Math.PI/2,d.position.set(s+.025,t.y,t.z),e.push(E_(`part:tipMouth`,_v(d)))}return e}let o=n.xR,s=r.onMesh,c=(s?n.tailBottom??r.bottom(o):r.bottom(o))+.045,l=s?(n.tailHalf??r.half(o))*.62:r.half(o)-.2,u=[],d=(e,t,n,r=!1)=>{let a=o+(s?.1:.05),l=(t,r,i,o)=>{let s=new Z(new fl(o,o,(i-r)*n,12,1,!0),t);return s.rotation.z=Math.PI/2,s.position.set(a+n/2-(r+i)/2*n,c,e),s};r?u.push(l(i.metal,0,.45,t),l(i.titanPurple,.45,.72,t),l(i.titanBlue,.72,1,t*1.04)):u.push(l(i.metal,0,1,t));let d=new Z(new dl(t*.86,12),i.well);d.rotation.y=-Math.PI/2,d.position.set(a-n/2+.012,c,e),u.push(d)};switch(e){case`ex-dual`:d(l,.042,.16),d(-l,.042,.16);break;case`ex-quad`:for(let e of[1,-1])for(let t of[-.048,.048])d(e*(l-.03)+t,.037,.16);break;case`ex-center`:d(.052,.045,.17),d(-.052,.045,.17);break;case`ex-titan`:d(l,.052,.24,!0),d(-l,.052,.24,!0);break;default:d(l,.034,.14)}return u}function Hv(e,t){let{p:n,s:r,sf:i,m:a}=t,o=Pv[e];if(i.onMesh&&n.sill&&o){let i=new O_;for(let e of[1,-1])P_(i,Iv(n.sill,o,e),{closed:!0,capStart:!0,capEnd:!0,flip:e<0});let s=[_v(E_(`part:skirt`,i.mesh(a.paintPlain)))];if(e!==`ss-slim`){let e=new O_,t=n.sill;for(let n of[1,-1]){let r=Iv(t,o,n)[2],[i,a,s]=[r[0][0],r[0][1],r[0][2]];j_(e,[[i-.02,a],[i+.22,a],[i+.17,a+.045],[i-.02,a+o.h+.06]],Math.min(s,s+n*.012),Math.max(s,s+n*.012))}s.push(_v(e.mesh(a.trim)))}return e===`ss-wide`&&!n.arches&&s.push(...lv(t,r.axleFrontX),...lv(t,r.axleRearX)),s}let s=sv(r),c=r.axleRearX+s+.03,l=r.axleFrontX-s-.03,u={"ss-stock":{h:.05,t:.016,mat:a.trim},"ss-slim":{h:.05,t:.045,mat:a.paintPlain},"ss-sport":{h:.1,t:.06,mat:a.paintPlain},"ss-wide":{h:.12,t:.09,mat:a.paintPlain}},d=u[e]??u[`ss-stock`],f=new O_,p=new O_,m=e=>(i.onMesh&&n.sillHalf!==void 0?n.sillHalf:i.side(e,.02))-.012;for(let t of[1,-1]){let n=(e,n)=>{let r=m(e),i=d.h*n,a=d.t*n;return[[e,.004,t*(r+a)],[e,.004+i*.55,t*(r+a)],[e,.004+i,t*(r+a*.45)],[e,.004+i,t*r],[e,.004,t*r]]};if(P_(f,[n(c,.35),n(c+.1,1),n(I_(c,l,.5),1),n(l-.1,1),n(l,.35)],{closed:!0,capStart:!0,capEnd:!0,flip:t<0}),e===`ss-sport`||e===`ss-wide`){let e=t*(m(c)+d.t);j_(p,[[c+.03,.004],[c+.3,.004],[c+.24,.05],[c+.03,d.h+.07]],Math.min(e,e+t*.012),Math.max(e,e+t*.012))}}let h=[f.mesh(d.mat)];return p.empty||h.push(p.mesh(a.trim)),e===`ss-wide`&&!n.arches&&h.push(...lv(t,r.axleFrontX),...lv(t,r.axleRearX)),h}function Uv(e,t){return[[e*.5,t*.1],[e*.25,t*.55],[-e*.15,t*.5],[-e*.5,t*.14],[-e*.5,0],[e*.1,-t*.3]]}function Wv(e,t){let n=Math.cos(t.tilt),r=Math.sin(t.tilt),i=(e,i,a)=>Uv(t.chord*i,t.thick*i).map(([i,o])=>[t.x+i*n-o*r,t.y+i*r+o*n-a,e]),a=t.span/2;P_(e,[i(-a,.72,t.tipDrop),i(-a*.82,1,0),i(a*.82,1,0),i(a,.72,t.tipDrop)],{closed:!0,capStart:!0,capEnd:!0})}function Gv(e,t){let{car:n,p:r,sf:i,m:a,w:o}=t,s=r.spoilerMount[0],c=n.chassis===`hatch`&&!i.onMesh,l=i.onMesh||c?r.spoilerMount[1]:i.top(s),u=i.onMesh?o*.74:c?(i.cabin(s)?.[2]?.[0]??.5)*2:i.deckHalf(s)*2+.08,d=new O_,f=new O_,p=new O_,m=(e,t,n,r)=>{let i=Math.max(...e.map(e=>e[1]));for(let a of[1,-1])M_(p,e.map(([e,t])=>[s+e,l+t]),a*t,(e,t)=>I_(n,r,L_((t-l)/i))/2)},h=e=>{if(c)return 0;let t=i.xR,n=s+.1;if(i.deckHalf(t)+.04>=e)return 0;for(let r=0;r<20;r++){let r=(t+n)/2;i.deckHalf(r)+.04>=e?n=r:t=r}return Math.min(.12,n-i.xR)};switch(e){case`sp-none`:return[];case`sp-lip`:case`sp-duck`:{let t=u/2,[n,r]=e===`sp-lip`?[.45,.6]:[1,1],i=(e,i)=>{let a=e*t,o=h(Math.abs(a));return[[s+.1*r,l-.008,a],[s-.2+o,l+.09*i*n,a],[s-.22+o,l+.075*i*n,a],[s-.19+o,l-.012,a]]},a=[[1,.35],[.96,.7],[.9,.9],[.8,1],[.6,1],[.3,1]];P_(d,[...a.map(([e,t])=>i(-e,t)),i(0,1),...[...a].reverse().map(([e,t])=>i(e,t))],{closed:!0,capStart:!0,capEnd:!0});break}case`sp-wing`:{let e=Math.min(u+.1,o*.86);m([[.07,-.01],[-.03,-.01],[-.09,.17],[-.02,.17]],e*.3,.034,.012),Wv(d,{chord:.2,thick:.03,span:e,x:s-.06,y:l+.175,tilt:-.12,tipDrop:.02});break}case`sp-twin`:{let e=Math.min(u+.12,o*.9);m([[.08,-.01],[-.03,-.01],[-.12,.27],[-.03,.258]],e*.3,.034,.012),Wv(d,{chord:.2,thick:.028,span:e,x:s-.06,y:l+.15,tilt:-.1,tipDrop:.01}),Wv(d,{chord:.17,thick:.024,span:e,x:s-.09,y:l+.265,tilt:-.16,tipDrop:0});break}case`sp-gt`:{let e=o*.96;m([[.08,-.01],[-.02,-.01],[-.1,.2],[-.2,.36],[-.03,.375],[0,.335],[-.09,.315],[-.02,.19]],e*.27,.03,.01),Wv(f,{chord:.3,thick:.04,span:e,x:s-.1,y:l+.3,tilt:-.14,tipDrop:0});for(let t of[1,-1]){let n=e/2*t;j_(f,[[-.27,-.07],[.07,-.07],[.09,.01],[-.03,.1],[-.27,.1]].map(([e,t])=>[s-.1+e,l+.3+t]),n-.007,n+.007)}break}default:Wv(d,{chord:c||i.onMesh?.2:.12,thick:.03,span:u*.96,x:s-(c?.07:.02),y:l+.02,tilt:-.08,tipDrop:.008})}let g=[];return p.empty||g.push(E_(`part:stands`,p.mesh(a.trim))),f.empty||g.push(f.mesh(a.trim)),d.empty||g.push(d.mesh(a.paintPlain)),g}function Kv(e,t){let{p:n,sf:r,m:i,w:a}=t;if(r.onMesh){let t=(e,t,r,i,a,o,s=0)=>D_(e,n.hoodFront,n.cowl,t,r,i,a,o+.055,s);switch(e){case`hood-vent`:return n.hoodGrid&&n.hoodGrid.x.length>Math.max(...Dv.rows)&&n.hoodGrid.z[n.hoodGrid.z.length-1]>=Dv.z1?kv(n.hoodGrid,i):[-1,1].flatMap(e=>[.42,.52,.62].map(n=>t(i.trim,n,n+.05,a*.2,.012,.004,e*a*.2)));case`hood-scoop`:return n.hoodGrid&&n.hoodGrid.x.length>Tv.rear&&n.hoodGrid.z.length>1?Nv(n.hoodGrid,i):[t(i.paintPlain,.5,.8,a*.3,.07,.03),t(i.trim,.47,.5,a*.26,.05,.03)];case`hood-carbon`:return[t(i.carbon,.06,.97,a*.8,.012,.004)];case`hood-bulge`:return n.hoodGrid&&n.hoodGrid.x.length>Tv.rear&&n.hoodGrid.z.length>1?Mv(n.hoodGrid,i):[t(i.paintPlain,.25,.9,a*.26,.035,.012)];default:return[]}}let o=e=>I_(n.hoodFront[0],n.cowl[0],e),s=(e,t,n)=>[o(e),r.deck(o(e),t)+n,t];switch(e){case`hood-vent`:{let e=new O_,t=[];for(let n of[1,-1]){let a=n*r.deckHalf(o(.55))*.5,c=[a+.11,a-.11];F_(e,[.38,.5,.62,.72].map(e=>c.map(t=>s(e,t,.004))));for(let e of[.44,.55,.66]){let n=s(e,a,.014),r=w_(i.paintPlain,.05,.006,.2,n[0],n[1],n[2]);r.rotation.z=-.45,t.push(r)}}return[e.mesh(i.well),...t]}case`hood-scoop`:{let e=new O_,t=.17,n=e=>r.deck(o(e),t)-.006;return j_(e,[[o(.36),n(.36)],[o(.36),n(.36)+.075],[o(.5),n(.5)+.075],[o(.86),n(.86)+.012],[o(.86),n(.86)]],-.17,t),[e.mesh(i.paintPlain),w_(i.well,.008,.05,t*2-.04,o(.36)+.004,n(.36)+.045)]}case`hood-bulge`:{let e=new O_,t=.15,n=[.14,.24,.4,.6,.78,.9],a=n.map((e,i)=>[o(e),r.deck(o(e),t)+(i===0||i===n.length-1?.002:i===1||i===n.length-2?.026:.036)]),s=[...n].reverse().map(e=>[o(e),r.deck(o(e),t)-.006]);return j_(e,[...a,...s],-.15,t),[e.mesh(i.paintPlain)]}case`hood-carbon`:{let e=new O_;return F_(e,[.05,.25,.5,.75,.96].map(e=>[1,.5,0,-.5,-1].map(t=>s(e,t*(r.deckHalf(o(e))-.05),.005)))),[e.mesh(i.carbon)]}default:{let e=o(.1),a=o(.94),s=[e,...B_(n,t.s,r).filter(t=>t>a+.02&&t<e-.02),a].sort((e,t)=>e-t),c=new O_;for(let e of[1,-1]){let t=(t,i)=>s.map((a,o)=>{let c=(a-n.hoodFront[0])/(n.cowl[0]-n.hoodFront[0]),l=e*(r.deckHalf(a)*I_(.36,.5,c)+t);return[a,r.deck(a,l)+(o===0||o===s.length-1?.001:i),l]});F_(c,[t(.03,.001),t(0,.009),t(-.03,.001)],e>0)}return[E_(`detail:hoodCrease`,c.mesh(i.paint))]}}}var qv={z:.3,y:.15,ring:.034,tube:.009,out:.03,stub:.28,onMesh:.02};function Jv(e,t){let n=[],r=(e,r)=>{let i=new Z(new eu(qv.ring,qv.tube,6,14),t.m.caliper);i.position.set(e+r*qv.out,qv.y,r*qv.z);let a=w_(t.m.caliper,qv.stub,.018,.018,e+r*(qv.out-qv.ring)-r*qv.stub/2,qv.y,r*qv.z);n.push(i,a)},i=t.sf.onMesh?t.car.towAt:void 0,a=i?i[0]-qv.out+qv.onMesh:t.sf.xF,o=i?i[1]+qv.out-qv.onMesh:t.sf.xR;return(e===`th-front`||e===`th-both`)&&r(a,1),(e===`th-rear`||e===`th-both`)&&r(o,-1),n.length?ev(new po().add(...n)):[]}var Yv={footSink:.06,barRise:.07,finEmbed:.03};function Xv(e,t){let{p:n,sf:r,m:i,car:a}=t;if(e===`rf-none`)return[];let[o,s]=[n.roofRear[0],n.roofFront[0]],c=e=>r.roof(e)??n.roofFront[1];if(e===`rf-fin`){let e=o+(s-o)*.12,t=c(e)-Yv.finEmbed,n=new O_;return j_(n,[[e-.06,t],[e+.11,t],[e-.04,t+.06+Yv.finEmbed]],-.011,.011),[n.mesh(i.paintPlain)]}let l=[],u=a.width*.3,d=(o+s)/2,f=Math.min(.34,(s-o)*.32),p=0;for(let e of[d-f,d+f])p=Math.max(p,c(e)+Yv.barRise);for(let e of[d-f,d+f]){l.push(w_(i.trim,.045,.024,u*2+.06,e,p,0));let t=p-.012,n=c(e)-Yv.footSink;for(let r of[1,-1])l.push(w_(i.trim,.06,t-n,.035,e,(t+n)/2,r*(u-.04)))}if(e===`rf-box`){let e=Math.min(1.5,f*2+.75),[t,n,r]=[u*.72,.26,p+.012],a=(e,t,n,i)=>[[e,r+n,-t],[e,r+i,-t],[e,r+i,t],[e,r+n,t]],o=new O_;P_(o,[a(d-e*.5,t*.9,.03,n*.8),a(d-e*.3,t,0,n),a(d+e*.2,t,0,n),a(d+e*.5,t*.6,.06,n*.45)],{closed:!0,capStart:!0,capEnd:!0}),l.push(o.mesh(i.trim))}return ev(new po().add(...l))}var Zv={width:.2,thick:.012,bottom:.05,behind:.012,embed:.03,min:.07,inset:.05};function Qv(e){return[e.axleFrontX,e.axleRearX].flatMap(t=>[1,-1].map(n=>({x:t-Math.max(e.archRadius,e.tireRadius+.045)-Zv.behind,z:n*(e.trackHalf-Zv.inset)})))}function $v(e,t){let n=[];for(let r of[-Zv.thick/2,Zv.thick/2])for(let i=-Zv.width/2;i<=Zv.width/2+1e-9;i+=.005)n.push({x:e+r,z:t+i});return n}var ey=.04;function ty(e,t,n){let r=[];for(let i of $v(t,n)){let t=ov(e,i.x,i.z);if(!t)return null;r.push(t.min)}return{top:Math.max(...r)+Zv.embed,lowest:Math.min(...r)}}function ny(e,t){if(e===`mf-none`)return[];let{s:n,sf:r,m:i,mesh:a}=t,o=[],s=a?[a.paint,a.clad,...(a.detail??[]).map(e=>e.geometry)]:null;for(let{x:e,z:t}of Qv(n)){let n,a;if(s){let r=ty(s,e,t);if(!r)continue;({top:n,lowest:a}=r)}else a=r.bottom(e)+a_,n=a+Zv.embed+ey;a-Zv.bottom<Zv.min||o.push(w_(i.flap,Zv.thick,n-Zv.bottom,Zv.width,e,(n+Zv.bottom)/2,t))}return ev(new po().add(...o)).map(e=>_v(E_(`part:flaps`,e)))}function ry(e){let t=e.p.hoodGrid,[n,r]=[e.p.hoodFront[0],e.p.cowl[0]];if(e.sf.onMesh&&e.mesh&&t&&t.x.length>2&&t.z.length>1){let i=[e.mesh.paint,e.mesh.hood],a=(e,n)=>(ov(i,e,n)?.max??wv(t,e,n))-a_,o=e.mesh.hood;if(o){o.computeBoundingBox();let e=o.boundingBox,t=(e,t)=>ov([o],e,t)!==null,n=[];for(let r=e.max.x;r>=e.min.x;r-=.005)t(r,.003)&&n.push(r);if(n.length>1)return{panel:!0,at:a,front:n[0],rear:n[n.length-1],halfAt:n=>{for(let r=e.max.z;r>0;r-=.01)if(t(n,r)&&t(n,-r))return r;return 0}}}return{at:a,front:n,rear:r,halfAt:()=>t.z[t.z.length-1],panel:!1}}let i=e.sf.deckHalf((n+r)/2)*.8;return{at:(t,n)=>e.sf.deck(t,n),front:n,rear:r,halfAt:()=>i,panel:!1}}var iy={t:.28,side:.7,gridSide:.92,radius:.02,height:.012,sink:.006};function ay(e,t,n){let r=iy.radius*1.15,[i,a,o,s]=[e.at(t+r,n),e.at(t-r,n),e.at(t,n+r),e.at(t,n-r)],[c,l]=[(i-a)/(2*r),(o-s)/(2*r)],u=1/0;for(let i=0;i<20;i++){let[a,o]=[r*Math.cos(i*Math.PI/10),r*Math.sin(i*Math.PI/10)];u=Math.min(u,e.at(t+a,n+o)-c*a-l*o)}return{at:new Y(t,u,n),normal:new Y(-c,1,-l).normalize()}}function oy(e,t){if(e===`hp-none`)return[];let n=ry(t),r=I_(n.front,n.rear,iy.t),i=n.halfAt(r)*(n.panel?iy.side:iy.gridSide),a=new Y(0,1,0),o=[];for(let e of[1,-1]){let s=ay(n,r,e*i),c=new Ra().compose(s.at,new ma().setFromUnitVectors(a,s.normal),new Y(1,1,1)),l=new fl(iy.radius,iy.radius*1.15,iy.height+iy.sink,10).translate(0,(iy.height-iy.sink)/2,0),u=new ul(.05,.005,.007).translate(0,iy.height+.0025,0);for(let e of[l,u])o.push(new Z(e.applyMatrix4(c),t.m.metal))}return ev(new po().add(...o)).map(e=>E_(`part:pins`,e))}var sy={t:.06,pitch:.145,foot:.022,radius:.062,depth:.05,gap:.012,sink:.012};function cy(e,t,n){let r=sy.foot/2;return Math.min(e.at(t+r,n+r),e.at(t+r,n-r),e.at(t-r,n+r),e.at(t-r,n-r))-sy.sink}function ly(e,t){if(e===`lp-none`)return[];let n=ry(t),r=[-1.5,-.5,.5,1.5].map(e=>e*sy.pitch),i=I_(n.front,n.rear,sy.t),a=[],o=Math.max(...r.map(e=>n.at(i,e)))+sy.gap+sy.radius;for(let e of r){let r=new Z(new fl(sy.radius,sy.radius*.8,sy.depth,12),t.m.trim);r.rotation.z=-Math.PI/2,r.position.set(i,o,e);let s=new Z(new dl(sy.radius*.86,12),t.m.head);s.rotation.y=Math.PI/2,s.position.set(i+sy.depth/2+.001,o,e);let c=cy(n,i,e);a.push(r,s,w_(t.m.trim,sy.foot,o-c,sy.foot,i,(o+c)/2,e))}return ev(new po().add(...a)).map(e=>E_(e.material===t.m.head?`part:lenses`:`part:pod`,e))}function uy(e,t,n){let r=null;for(let i=t;i>=n;i-=.005)if(ov(e,i,0)!==null)r=[r?.[0]??i,i];else if(r)break;return r??[t,t]}var dy={slats:5,lift:.012,tilt:.016,thick:.008,minRun:.3,halves:[.3,.26,.22,.18,.14,.1]};function fy(e,t){if(e===`rl-none`)return[];let{p:n,car:r,m:i,mesh:a,sf:o}=t,s=[];if(o.onMesh&&a){let e=[a.glass],[t,s]=uy(e,n.roofRear[0]+.1,o.xR);if(t-s<dy.minRun)return[];let c=new O_,l=0;for(let n=0;n<dy.slats;n++){let i=t-(t-s)*(.08+.84*n/dy.slats),a=i-(t-s)*.84*.55/dy.slats;for(let t of dy.halves.map(e=>e*r.width)){let n=[-1,-.75,-.5,-.25,0,.25,.5,.75,1].map(e=>e*t),r=n.map(t=>[ov(e,i,t)?.max,ov(e,a,t)?.max]);if(!r.some(([e,t])=>e===void 0||t===void 0)){P_(c,n.map((e,t)=>{let[n,o]=r[t];return[[i,n+dy.lift,e],[a,o+dy.lift+dy.tilt,e],[a,o+dy.lift+dy.tilt+dy.thick,e],[i,n+dy.lift+dy.thick,e]]}),{closed:!0,capStart:!0,capEnd:!0}),l++;break}}}return l===dy.slats?[_v(E_(`part:louver`,c.mesh(i.trim)))]:[]}for(let e=0;e<dy.slats;e++){let t=.1+.8*e/dy.slats;s.push(D_(i.trim,n.roofRear,n.beltRear,t,t+.1,r.width*(.5+.08*(e/dy.slats)),dy.thick,.022))}for(let e of[1,-1])s.push(D_(i.trim,n.roofRear,n.beltRear,.08,.92,.02,dy.thick,.018,e*r.width*.25));return ev(new po().add(...s)).map(e=>E_(`part:louver`,e))}var py={frontBumper:zv,rearBumper:Bv,sideSkirt:Hv,spoiler:Gv,hood:Kv,exhaust:Vv,towHook:Jv,roof:Xv,mudFlap:ny,hoodPin:oy,lightPod:ly,louver:fy};function my(e,t){let n=e=>[e[0],e[1]-a_];return{...t,xF:e.xF,xR:e.xR,hoodFront:n(e.hoodFront),cowl:n(e.cowl),roofFront:n(e.roofFront),roofRear:n(e.roofRear),beltRear:n(e.beltRear),spoilerMount:n(e.spoilerMount),plateFront:n(e.plateFront),plateRear:n(e.plateRear),noseBottom:e.noseBottom-a_,noseHalf:e.noseHalf,tailBottom:e.tailBottom-a_,tailHalf:e.tailHalf,sillHalf:e.sillHalf}}function hy(e,t){let n=e.length-e.wheelbase,r=e.height-a_-.02;if(e.chassis===`hatch`){let i=t.axleFrontX+n*.555,a=i-e.length;return{xF:i,xR:a,noseY:.5,tailY:.7,hoodFront:[i-.14,.64],cowl:[t.axleFrontX-.27,.76],roofFront:[.36,r],roofRear:[a+.52,r-.085],beltRear:[a+.09,.84],spoilerMount:[a+.52,r-.085]}}if(e.chassis===`sedan`){let i=t.axleFrontX+(e.frontOverhang??n*.5),a=i-e.length;return{xF:i,xR:a,noseY:.48,tailY:.86,hoodFront:[i-.11,.62],cowl:[i-1.35,.845],roofFront:[i-2.17,r-.01],roofRear:[i-3.37,r-.025],beltRear:[a+.48,.91],spoilerMount:[a+.1,.93]}}let i=t.axleFrontX+n*.5,a=i-e.length;return{xF:i,xR:a,noseY:.4,tailY:.72,hoodFront:[i-.2,.56],cowl:[.42,.75],roofFront:[-.25,r],roofRear:[-.85,r-.035],beltRear:[a+.42,.8],spoilerMount:[a+.1,.84]}}var gy={hatch:{nose:[.8,.55],tail:[.9,.3],fender:[.02,.035],tumble:.4,crown:.012},coupe:{nose:[.7,.8],tail:[.8,.55],fender:[.02,.04],tumble:.52,crown:-.012},roadster:{nose:[.74,.7],tail:[.82,.5],fender:[.02,.03],tumble:.5,crown:.01},sedan:{nose:[.8,.6],tail:[.86,.4],fender:[.015,.015],tumble:.42,crown:.012}},_y=(e,t,n)=>{let r=L_(e/n);return t+(1-t)*Math.sqrt(1-(1-r)**2)};function vy(e,t,n){let r=gy[e.chassis],i=Math.max(...r.fender),a=e.width/2-i,o=e=>Math.min(_y(n.xF-e,...r.nose),_y(e-n.xR,...r.tail)),s=e=>{let n=(t,n)=>n*Math.cos(Math.PI/2*L_(Math.abs(e-t)/.6))**2;return Math.max(n(t.axleFrontX,r.fender[0]),n(t.axleRearX,r.fender[1]))},c=[[n.xR,n.tailY],...e.chassis===`coupe`?[[n.xR+.06,n.tailY+.1]]:[],n.beltRear,n.cowl,n.hoodFront,[n.xF,n.noseY]],l=[n.beltRear,n.roofRear,n.roofFront,n.cowl],u=e=>R_(c,e),d=Math.sqrt(t.archRadius**2-t.archCenterY**2),f=Math.max(.1,Math.min(.3,t.axleRearX-d-.02-n.xR)),p=e=>e>n.xF-.1?I_(0,.14,(e-(n.xF-.1))/.1):e<n.xR+f?I_(0,.16,(n.xR+f-e)/f):0,m=e=>{for(let n of[t.axleFrontX,t.axleRearX]){let r=Math.abs(e-n);if(r<d)return t.archCenterY+Math.sqrt(t.archRadius**2-r*r)}return p(e)},h=e=>Math.max(.05,a*o(e)-.1),g=e=>a*o(e)+s(e),_=t=>{let n=g(t),r=p(t),i=u(t),a=Math.max(m(t),r),o=Math.min(e.width/2-.31,n-.05),s=Math.max(a+.03,I_(r,i,.5)),c=Math.max(i-.06,s+.012),l=Math.max(i,c+.012),d=.022*L_((n-.3)/.4);return[[0,r],[o,r],[o,a],[n-.015,a],[n,s],[n-.03,c],[Math.min(h(t),n-.06),l],[0,l+d]]},v=e=>e<n.beltRear[0]||e>n.cowl[0]?null:R_(l,e);return{xF:n.xF,xR:n.xR,half:g,deckHalf:h,top:u,bottom:p,deck:(e,t)=>{let n=_(e),r=n[6],i=n[7],a=Math.abs(t);return a>=r[0]?r[1]:I_(i[1],r[1],a/r[0])},side:(e,t)=>{let n=_(e);for(let e=3;e<6;e++){let r=n[e],i=n[e+1];if(t<=i[1])return i[1]===r[1]?i[0]:I_(r[0],i[0],L_((t-r[1])/(i[1]-r[1])))}return n[6][0]},roof:v,cabin:e=>{let t=v(e);if(t===null)return null;let n=u(e),i=Math.max(0,t-n),a=h(e),o=Math.min(a-.012,Math.max(.2,a-r.tumble*i)),s=Math.max(.12,o-Math.min(.08,i*.6)),c=L_(i/.2),l=n+i;return[[a,n-.004],[a-.012,n+Math.min(.04,i*.3)],[o,l-Math.min(.05,i*.35)],[s,l-Math.min(.012,i*.1)],[s*.5,l+(r.crown<0?.006:r.crown*.7)*c],[0,l+r.crown*c]]},section:_,arch:m,noseLen:r.nose[1],tailLen:r.tail[1],onMesh:!1}}function yy(e,t){let n=t.sillHalf??e.width/2,r=t.noseHalf??n*.8,i=t.tailHalf??n*.86,a=e=>Math.min(I_(r,n,L_((t.xF-e)/.5)),I_(i,n,L_((e-t.xR)/.4))),o=[[t.xR,t.spoilerMount[1]],t.beltRear,t.cowl,t.hoodFront,[t.xF,t.hoodFront[1]-.12]],s=[t.beltRear,t.roofRear,t.roofFront,t.cowl],c=e=>{let n=R_(o,e),r=(e-t.cowl[0])/(t.hoodFront[0]-t.cowl[0]);return r>0&&r<1?n+.055*Math.sin(Math.PI*r):n},l=e=>e>t.xF-.4?t.noseBottom??.1:e<t.xR+.4?t.tailBottom??.16:0;return{xF:t.xF,xR:t.xR,half:a,deckHalf:e=>a(e)-.12,top:c,bottom:l,deck:e=>c(e),side:e=>a(e),roof:e=>e<t.beltRear[0]||e>t.cowl[0]?null:R_(s,e),cabin:()=>null,section:()=>null,arch:e=>l(e),noseLen:.5,tailLen:.4,onMesh:!0}}function by(e,t,n,r){let i=!!e.detail?.length,a=[],o=(e,t,n)=>{let r=e.clone();return r.transparent=!0,r.opacity=t,r.emissiveIntensity=n,r.depthWrite=!1,r.forceSinglePass=!0,a.push(r),r},s=[new Z(e.paint,r.paint),new Z(e.glass,r.glass)];e.clad&&s.push(new Z(e.clad,r.trim));for(let t of e.detail??[])s.push(new Z(t.geometry,t.material??r.paint));let c=e.head?[new Z(e.head,i?o(r.head,.3,.55):r.head)]:[],l=e.tail?new Z(e.tail,i?o(r.tail,.25,.5):r.tail):null;l&&s.push(l);for(let e of[...c,...l?[l]:[]])e.layers.enable(1);let u=(e.wing??[]).map(e=>new Z(e.geometry,e.material??r.paint)),d=e.hood?new Z(e.hood,r.paint):void 0;for(let e of[...s,...c,...u,...d?[d]:[]])e.position.y=-a_;if(i)return{shell:s,headlights:c,wing:u,hood:d,extra:a};let f=new fl(.37,.37,.4,24,1,!0),p=new dl(.37,24);for(let e of[t.axleFrontX,t.axleRearX])for(let i of[-1,1]){let a=new Z(f,r.well);a.rotation.x=Math.PI/2,a.position.set(e,t.tireRadius+.02-a_,i*(n/2-.24));let o=new Z(p,r.well);o.position.set(e,t.tireRadius+.02-a_,i*(n/2-.44)),s.push(a,o)}return{shell:s,headlights:c,wing:u,hood:d,extra:a}}function xy(e,t){let n=new Ql(.33,.165),r=new Z(n,t.plate);e.plateFront?r.position.set(e.plateFront[0]+.012,e.plateFront[1],0):r.position.set(e.xF+.03,.27,0),r.rotation.y=Math.PI/2;let i=new Z(n,t.plate);return e.plateRear?i.position.set(e.plateRear[0]-.012,e.plateRear[1],0):i.position.set(e.xR-.012,e.tailY-.27,0),i.rotation.y=-Math.PI/2,[r,i]}function Sy(e,t,n){let r=new X(e),i=[],a=[],o=t*.4,s=n*.42,c=.55,l=(e,t)=>{let n=e/28*Math.PI*2,r=Math.cos(n),i=Math.sin(n),a=(Math.abs(r)**4+Math.abs(i)**4)**-.25;return[r*a*(o+t),i*a*(s+t)]},u=(e,t,n)=>{i.push(e,0,t),a.push(r.r*n,r.g*n,r.b*n)};for(let e=0;e<28;e++){let[t,n]=l(e,0),[r,i]=l(e+1,0),[a,o]=l(e,c),[s,d]=l(e+1,c);u(0,0,.35),u(r,i,.9),u(t,n,.9),u(t,n,.9),u(r,i,.9),u(s,d,0),u(t,n,.9),u(s,d,0),u(a,o,0)}let d=new gs;d.setAttribute(`position`,new is(i,3)),d.setAttribute(`color`,new is(a,3));let f=new Z(d,new Js({vertexColors:!0,blending:2,transparent:!0,depthWrite:!1,side:2,fog:!1}));return f.position.y=.012,f.renderOrder=1,f.userData.glowColor=e,[f]}function Cy(e,t){for(let n of e.userData.materials??[]){if(!(n instanceof fu)||n.userData.clearcoat===void 0)continue;let e=t?n.userData.clearcoat:0;n.clearcoat!==e&&(n.clearcoat=e,n.needsUpdate=!0)}}function wy(e){if(!e)return;e.glass.boundingBox||e.glass.computeBoundingBox();let t=e.glass.boundingBox.max.y;return Number.isFinite(t)?t-a_:void 0}function Ty(e,t={}){let n=h(e.carId);if(!n)throw Error(`unknown car: ${e.carId}`);let r=s_(n,e),i=n.bodyMesh?hg(n.id):void 0,a=hy(n,r),o=i?.profile?{...my(i.profile,a),arches:i.arches,nose:i.noseEdge,tail:i.tailEdge,canards:i.canards,hoodGrid:i.hoodGrid,sill:i.sill,pipes:i.pipes}:a,s=i?yy(n,o):vy(n,r,o),c=Math.sqrt(r.archRadius**2-r.archCenterY**2),l=S_(e,t.plateMap,i?i.detail?.length?`model`:`generated`:`flat`,{beltY:Math.min(r.archCenterY+r.archRadius+.05,o.cowl[1]-.14),slashX:r.axleFrontX-c-.12,yOffset:i?a_:0,roofY:wy(i)??o.roofFront[1]},t.clearcoat??!0),u=n.width,d={car:n,p:o,s:r,sf:s,w:u,m:l,mesh:i},f=[],p=t=>{let n=e.partColors[t];if(!n)return d;let{mats:r,tint:i}=C_(l,n);return f.push(i),{...d,m:r}},m=t=>i&&t!==`hood`&&(t!==`exhaust`||i.detail?.length)&&e.parts[t]===x[t]?[]:py[t](e.parts[t],t===`exhaust`?d:p(t)),g=i?by(i,r,u,l):{...W_(n,o,r,s,l),wing:[],extra:[]},_=e.parts.hood===`hood-carbon`&&g.hood;_&&(_.material=p(`hood`).m.carbon);let v=e.parts.spoiler===x.spoiler&&g.wing.length?g.wing:m(`spoiler`),y=T_(`body`,T_(`shell`,...g.shell,...g.hood&&!_?[g.hood]:[]),T_(`slot:frontBumper`,...m(`frontBumper`)),T_(`slot:rearBumper`,...m(`rearBumper`)),T_(`slot:sideSkirt`,...m(`sideSkirt`)),T_(`slot:spoiler`,...v),T_(`slot:hood`,..._?[E_(`part:carbonHood`,_)]:m(`hood`)),T_(`slot:exhaust`,...m(`exhaust`)),T_(`slot:headlight`,...g.headlights),T_(`slot:livery`),T_(`slot:plate`,...xy(o,l)),T_(`slot:towHook`,...py.towHook(e.parts.towHook,p(`towHook`))),T_(`slot:roof`,...py.roof(e.parts.roof,p(`roof`))),T_(`slot:mudFlap`,...py.mudFlap(e.parts.mudFlap,p(`mudFlap`))),T_(`slot:hoodPin`,...py.hoodPin(e.parts.hoodPin,d)),T_(`slot:lightPod`,...py.lightPod(e.parts.lightPod,d)),T_(`slot:louver`,...py.louver(e.parts.louver,p(`louver`))),T_(`slot:banner`),T_(`slot:tireLetter`));y.position.y=r.bodyY;let b=T_(`car`,y,T_(`slot:wheelStyle`,...tv(e,r,l)),T_(`underglow`,...e.underglow?Sy(e.underglow,n.length,n.width):[])),S=[...g.extra];return b.getObjectByName(`underglow`).traverse(e=>{e instanceof Z&&S.push(e.material)}),b.userData.materials=[...Object.values(l),...S,...f],b}function Ey(e,t){let n=e.userData.materials,r=new Set(n),i=new Map;e.traverse(e=>{if(!(e instanceof Z))return;let t=e.material;if(r.has(t))return;let a=i.get(t);a||(a=t.clone(),i.set(t,a),n.push(a)),e.material=a});for(let e of n){e.transparent=!0,e.opacity=t,e.depthWrite=!1,e.forceSinglePass=!0;let n=e.userData.banner;n&&(n.uniforms.uBanAlpha.value=t)}}function Dy(e){e.traverse(e=>{e instanceof Z&&!e.geometry.userData.shared&&e.geometry.dispose()});for(let t of e.userData.materials??[])t.dispose()}var Oy=512,ky=256,Ay=[`#e9e6de`,`#cfccc4`,`#b4b2ab`,`#8f8e89`,`#f6f3ea`,`#a3a19b`];function jy(){let e=document.createElement(`canvas`);e.width=Oy,e.height=ky;let t=e.getContext(`2d`),n=new ol(e);n.colorSpace=xi;let r=null;function i(){for(let e=0;e<6;e++)for(let n=0;n<12;n++)t.fillStyle=Ay[Math.floor(Math.random()*Ay.length)],t.fillRect(n*Oy/12,e*ky/6,43.666666666666664,43.666666666666664);n.needsUpdate=!0}function a(e,r){let i=`#0f4d2e`;t.fillStyle=`#f4f2ea`,t.fillRect(0,0,Oy,ky),t.strokeStyle=i,t.lineWidth=8,t.strokeRect(8,8,496,240),t.fillStyle=i,t.textBaseline=`middle`,t.textAlign=`center`;let a=`"Noto Sans TC", "Noto Sans JP", system-ui, sans-serif`;t.font=`700 60px ${a}`,t.fillText(`${e} 330`,Oy/2,62,452),t.font=`700 54px ${a}`,t.fillText(`あ`,62,168),t.font=`700 124px "JDMG Cond", ${a}`,t.fillText(r,296,168,362),n.needsUpdate=!0}return{texture:n,draw(e){let t=r;r=e.parts.plate!==`plate-jp`,r?t||i():a(e.plateRegion,e.plateNumber)},tick(){return r?(i(),!0):!1}}}var My=18,Ny=14,Py=22,Fy=.9;function Iy(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ly(e,t,n){let r=n*2;return t-n+((e-t+n)%r+r)%r}function Ry(e){let t=Iy(7),n=new Float32Array(e*6);for(let r=0;r<e;r++){let e=(t()*2-1)*My,i=t()*Ny,a=(t()*2-1)*My;n.set([e,i+Fy,a,e,i,a],r*6)}let r=new gs,i=new ts(n,3);i.setUsage(Di),r.setAttribute(`position`,i);let a=new Rc({color:11451600,transparent:!0,opacity:.32,depthWrite:!1,fog:!1}),o=new Xc(r,a);return o.frustumCulled=!1,{object:o,update(t,r,a){let o=Py*a;for(let i=0;i<e;i++){let e=i*6,a=n[e+4]-o;a<0&&(a+=Ny);let s=Ly(n[e+3],t,My),c=Ly(n[e+5],r,My);n[e]=s,n[e+1]=a+Fy,n[e+2]=c,n[e+3]=s,n[e+4]=a,n[e+5]=c}i.needsUpdate=!0},dispose(){r.dispose(),a.dispose()}}}var zy=.55;function By(e,t,n,r){let i=new po,a=new Ds({map:r,color:10135222,transparent:!0,opacity:.25,depthWrite:!1}),o=Array.from({length:e},()=>{let e=new Vs(a.clone());return e.visible=!1,i.add(e),{sprite:e,age:zy}}),s=0,c=0;return{object:i,update(r,i,a,l,u){for(let e of o){if(!e.sprite.visible)continue;if(e.age+=u,e.age>=zy){e.sprite.visible=!1;continue}let t=e.age/zy;e.sprite.position.y+=u*1.2,e.sprite.scale.setScalar(.5+t*1.6),e.sprite.material.opacity=.25*(1-t)}if(l<8.333333333333334){c=0;return}c+=Math.min(1,l/40)*(e/zy)*u;let d=Math.cos(a),f=Math.sin(a);for(;c>=1;){--c;let a=s%2==0?1:-1,l=o[s];s=(s+1)%e,l.sprite.position.set(r-d*t-f*a*n,.25,i-f*t+d*a*n),l.sprite.scale.setScalar(.5),l.sprite.material.opacity=.25,l.sprite.visible=!0,l.age=0}},alive:()=>o.filter(e=>e.sprite.visible).length,dispose(){for(let e of o)e.sprite.material.dispose();a.dispose()}}}var Vy=.2,Hy=.3,Uy=8,Wy=.11,Gy=.024,Ky=.55,qy=3093564,Jy=1.1,Yy=.9,Xy=.3,Zy=14;function Qy(e,t,n){let r=new Float32Array(2400),i=new Float32Array(3200),a=[];for(let e=0;e<200;e++)a.push(e*4,e*4+1,e*4+2,e*4+2,e*4+1,e*4+3);let o=new gs;o.setAttribute(`position`,new ts(r,3)),o.setAttribute(`color`,new ts(i,4)),o.setIndex(a);let s=new Z(o,new Js({color:qy,vertexColors:!0,transparent:!0,depthWrite:!1,side:2}));s.frustumCulled=!1,s.name=`skid:marks`;let c=new Float32Array(120),l=new Float32Array(160),u=new Float32Array(40).fill(Jy),d=new gs;d.setAttribute(`position`,new ts(c,3)),d.setAttribute(`color`,new ts(l,4));let f=new rl(d,new Qc({color:14672874,size:1.7,map:n,vertexColors:!0,transparent:!0,depthWrite:!1,sizeAttenuation:!0}));f.frustumCulled=!1,f.name=`skid:smoke`;let p=new po;p.add(s,f);let m=[{fore:-1,side:-1},{fore:-1,side:1},{fore:1,side:-1},{fore:1,side:1}].map(e=>({...e,last:null,emit:0})),h=0,g=0,_=0;function v(){for(let e=0;e<g;e++){let t=(h-1-e+200)%200,n=Ky*(1-e/200);for(let e=0;e<4;e++)i.set([1,1,1,n],(t*4+e)*4)}o.getAttribute(`color`).needsUpdate=!0,o.getAttribute(`position`).needsUpdate=!0}return{object:p,marks:s,smoke:f,update(n,i,a,o,s,f){let p=Math.cos(a),y=Math.sin(a),b=!1;for(let a of m){let l=a.fore>0?o.front:o.rear,d=n+p*e*a.fore-y*t*a.side,m=i+y*e*a.fore+p*t*a.side;if(l<=Vy){a.last=null,a.emit=0;continue}let[v,x]=[y,-p];if(a.last){let[e,t]=[d-a.last.x,m-a.last.z],n=Math.hypot(e,t);n>1e-4&&([v,x]=[t/n,-e/n])}let S={x:d,z:m,lx:d+v*Wy,lz:m+x*Wy,rx:d-v*Wy,rz:m-x*Wy};if(!a.last)a.last=S;else{let e=Math.hypot(d-a.last.x,m-a.last.z);e>Uy?a.last=S:e>=Hy&&(r.set([a.last.lx,Gy,a.last.lz,a.last.rx,Gy,a.last.rz,S.lx,Gy,S.lz,S.rx,Gy,S.rz],h*12),h=(h+1)%200,g=Math.min(g+1,200),a.last=S,b=!0)}if(f)for(a.emit+=l*Zy*s;a.emit>=1;)--a.emit,c.set([d,.2,m],_*3),u[_]=0,_=(_+1)%40}b&&v();for(let e=0;e<40;e++){if(u[e]>=Jy)continue;u[e]=Math.min(Jy,u[e]+s),c[e*3+1]+=Yy*s;let t=u[e]/Jy;l.set([1,1,1,Xy*(1-t)],e*4)}d.getAttribute(`position`).needsUpdate=!0,d.getAttribute(`color`).needsUpdate=!0},reset(){r.fill(0),i.fill(0),l.fill(0),u.fill(Jy),h=0,g=0;for(let e of m)e.last=null,e.emit=0;for(let e of[o,d])e.getAttribute(`position`).needsUpdate=!0,e.getAttribute(`color`).needsUpdate=!0},dispose(){o.dispose(),d.dispose(),s.material.dispose(),f.material.dispose()}}}function $y(e,t,n,r,i,a=0,o=e.samples,s=1){let c=new Float32Array((o+1)*6),l=[];for(let u=0;u<=o;u++){let d=(a+u*s)%e.samples,f=e.headings[d],p=-Math.sin(f),m=Math.cos(f);c.set([e.xs[d]+p*t,r,e.zs[d]+m*t,e.xs[d]+p*n,i,e.zs[d]+m*n],u*6),u<o&&l.push(u*2,u*2+1,u*2+2,u*2+1,u*2+3,u*2+2)}let u=new gs;return u.setAttribute(`position`,new ts(c,3)),u.setIndex(l),u}function eb(e,t){let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,e),i.addColorStop(1,t),r.fillStyle=i,r.fillRect(0,0,64,64);let a=new ol(n);return a.colorSpace=xi,a}function tb(e){let t=e;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var nb=.6,rb={front:0,rear:0},ib=700,ab=28;function ob(e,t,n,r=`dry`,i=!1){let a=r===`wet`,o=new th({canvas:e,antialias:!0});o.setPixelRatio(Math.min(window.devicePixelRatio,Gg.mid.pixelRatioCap)),o.toneMapping=4;let s=new So,c=a?790808:461586;s.background=new X(c);let l=new xo(c,a?30:50,Gg.mid.fogFar*(a?nb:1));s.fog=l;let u=new ff(o),d=u.fromScene(new r_,.04).texture;s.environment=d,s.environmentIntensity=.35,u.dispose(),s.add(new $u(12175590,1053722,.9));let f=new vd(14674175,a?.35:1.2);f.position.set(-40,80,30),s.add(f);let p=[d],m=(e,t={})=>{let n=new Js({color:e,...t});return p.push(n),n},g=(e,t)=>{p.push(e);let n=new Z(e,t);return s.add(n),n},_=t.width/2,v=_+t.shoulder,y=i?3:1,b=Math.ceil(t.samples/y),[x,S,C]=i?[600,150,4200]:[70,80,1600],w=g(new Ql(C,C),m(i?329741:527627));if(w.rotation.x=-Math.PI/2,w.position.set(x,-.02,S),g($y(t,-v,v,0,0,0,b,y),m(i?1316894:989716)),a){let e=new du({color:856343,roughness:.3,metalness:0,envMapIntensity:1.1});p.push(e);let n=$y(t,-_,_,.01,.01,0,b,y);n.computeVertexNormals(),g(n,e)}else g($y(t,-_,_,.01,.01,0,b,y),m(1777703));for(let e of[-1,1])g($y(t,e*(_-.35),e*(_-.2),.02,.02,0,b,y),m(13225168));let T=m(9212313);for(let e=0;e<t.samples-4*y;e+=9*y)g($y(t,-.08,.08,.02,.02,e,4,y),T);g($y(t,-_,_,.025,.025,0,1),m(15657696));let E=m(9081500,{side:2}),D=m(4936541,{side:2});for(let e of[-1,1])g($y(t,e*v,e*v,.45,.8,0,b,y),E),g($y(t,e*v,e*v,0,.45,0,b,y),D);let O=new Ds({color:16765503,fog:!0});p.push(O);for(let e=0;e<t.samples;e+=12*y)for(let n of[-1,1]){let r=t.headings[e],i=new Vs(O);i.position.set(t.xs[e]-Math.sin(r)*n*(v-.05),.62,t.zs[e]+Math.cos(r)*n*(v-.05)),i.scale.setScalar(.16),s.add(i)}let k=eb(`rgba(255,177,90,1)`,`rgba(255,177,90,0)`),A=eb(`rgba(255,160,70,0.5)`,`rgba(255,160,70,0)`);p.push(k,A);let j=new Ds({map:k,blending:2,depthWrite:!1}),M=m(16777215,{map:A,transparent:!0,blending:2,depthWrite:!1});p.push(j);let N=new ul(.14,6.4,.14),P=new Ql(a?26:15,15);P.rotateX(-Math.PI/2),p.push(N,P);let F=46*y,I=Math.floor(t.samples/F),ee=new jc(N,m(2764856),I),L=new jc(P,M,I),te=new Ra;for(let e=0;e<I;e++){let n=e*F+10,r=e%2?1:-1,i=t.headings[n],a=t.xs[n]-Math.sin(i)*r*(v+.6),o=t.zs[n]+Math.cos(i)*r*(v+.6);ee.setMatrixAt(e,te.makeTranslation(a,3.2,o)),L.setMatrixAt(e,te.makeTranslation(t.xs[n]-Math.sin(i)*r*2,.03,t.zs[n]+Math.cos(i)*r*2));let c=new Vs(j);c.position.set(a- -Math.sin(i)*r*1.2,6.3,o-Math.cos(i)*r*1.2),c.scale.setScalar(3.2),s.add(c)}s.add(ee,L);let R=tb(7),ne=new pl(2.4,9,5);p.push(ne);let re=[];for(let e=0;!i&&e<4e3&&re.length<520;e++){let e=Math.floor(R()*t.samples),n=R()>.5?1:-1,r=v+3+R()*38,i=t.headings[e],a=t.xs[e]-Math.sin(i)*n*r,o=t.zs[e]+Math.cos(i)*n*r;Math.abs(t.project(a,o).offset)<v+2.5||re.push([a,o,.7+R()*.9])}let z=new jc(ne,m(793108),re.length),ie=new Y,B=new ma;if(re.forEach(([e,t,n],r)=>{z.setMatrixAt(r,te.compose(new Y(e,4.5*n,t),B,ie.set(n,n,n)))}),s.add(z),i){let e=document.createElement(`canvas`);e.width=32,e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#080c14`,t.fillRect(0,0,32,64);for(let e=2;e<64;e+=4)for(let n=2;n<32;n+=4)R()<.3&&(t.fillStyle=R()<.75?`#e9b676`:`#b9d0ea`,t.fillRect(n,e,2,2));let n=new ol(e);n.colorSpace=xi,n.magFilter=tr;let r=new ul(1,1,1);p.push(n,r);let i=new jc(r,m(16777215,{map:n,fog:!1}),90);for(let e=0;e<90;e++){let t=e/90*Math.PI*2+R()*.05,n=1+R()*.35,r=70+R()*230,a=50+R()*70;i.setMatrixAt(e,te.compose(new Y(x+Math.cos(t)*1500*n,r/2,S+Math.sin(t)*900*n),B,ie.set(a,r,a)))}s.add(i)}else{let e=new pl(220,150,6);p.push(e);let t=new jc(e,m(725275,{fog:!1}),9);for(let e=0;e<9;e++){let n=e/9*Math.PI*2+.3,r=.7+R()*.8;t.setMatrixAt(e,te.compose(new Y(70+Math.cos(n)*620,55*r,80+Math.sin(n)*620),B,ie.set(r,r,r)))}s.add(t)}let ae=jy();ae.draw(n),p.push(ae.texture);let oe=Ty(n,{plateMap:ae.texture}),se=oe.getObjectByName(`body`),ce=oe.getObjectByName(`slot:wheelStyle`).children.slice(0,2),le=eb(`rgba(255,240,205,0.55)`,`rgba(255,240,205,0)`);p.push(le);let ue=new Z(new Ql(a?19:13,7),m(16777215,{map:le,transparent:!0,blending:2,depthWrite:!1}));ue.rotation.x=-Math.PI/2,ue.position.set(a?11:8,.04,0),oe.add(ue);let de=h(n.carId),fe=a?Ry(ib):null,pe=a?eb(`rgba(255,255,255,0.9)`,`rgba(255,255,255,0)`):null,me=pe?By(ab,de.wheelbase/2,de.width/2-.15,pe):null;fe&&me&&pe&&(p.push(fe,me,pe),s.add(fe.object,me.object));let he=a?null:eb(`rgba(255,255,255,0.9)`,`rgba(255,255,255,0)`),_e=he?Qy(de.wheelbase/2,de.width/2-.15,he):null,V=!0;_e&&he&&(p.push(_e,he),s.add(_e.object));let ve=new Z(new Ql(5.4,2.8),m(0,{map:eb(`rgba(255,255,255,0.8)`,`rgba(255,255,255,0)`),transparent:!0,depthWrite:!1}));ve.rotation.x=-Math.PI/2,ve.position.y=.03,oe.add(ve),s.add(oe);let ye=null,be=!0;function H(){ye&&=(s.remove(ye),Dy(ye),null)}let xe=new dd(60,1,.3,i?2600:1200),U=null,W=0,Se=0,Ce=0,we=new Y,Te=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,Ee=null;return{draw(e,t,n){oe.position.set(e.x,0,e.z),oe.rotation.y=-e.heading;let r=e.steer*tn(Math.abs(e.u));for(let e of ce)e.rotation.y=-r;let i=pa.clamp(-e.u*e.r*.004,-.055,.055);W+=(i-W)*Math.min(1,t*8),se.rotation.x=Te?0:W;let a=Math.hypot(e.u,e.v);if(Ee)xe.position.set(Ee.x,Ee.y,Ee.z),we.set(Ee.lookX,Ee.lookY,Ee.lookZ),xe.lookAt(we),Math.abs(Ee.fov-xe.fov)>.05&&(xe.fov=Ee.fov,xe.updateProjectionMatrix()),U=null;else{U===null&&(U=e.heading);let n=e.heading-U;n=Math.atan2(Math.sin(n),Math.cos(n)),U+=n*Math.min(1,t*5);let r=6.2+a*.035,i=xe.aspect<1;xe.position.set(e.x-Math.cos(U)*r*(i?1.5:1),(i?3.6:2.5)+a*.008,e.z-Math.sin(U)*r*(i?1.5:1)),we.set(e.x+Math.cos(U)*5,1,e.z+Math.sin(U)*5),xe.lookAt(we);let o=(i?72:60)+(Te?0:Math.min(10,a*.16));Math.abs(o-xe.fov)>.05&&(xe.fov=o,xe.updateProjectionMatrix())}fe&&fe.object.visible&&fe.update(xe.position.x,xe.position.z,t),me&&me.object.visible&&me.update(e.x,e.z,e.heading,a,t),_e&&_e.update(e.x,e.z,e.heading,n??rb,t,V),o.render(s,xe)},setTier(e){let t=Gg[e];o.setPixelRatio(Math.min(window.devicePixelRatio,t.pixelRatioCap)),z.count=Math.round(re.length*t.treeShare),l.far=t.fogFar*(a?nb:1),fe&&(fe.object.visible=t.weatherFx),me&&(me.object.visible=t.weatherFx),L.visible=t.lightPools,V=t.weatherFx,be=e!==`low`,Cy(oe,be),ye&&Cy(ye,be),Se=0,this.resize()},clearSkid(){_e?.reset()},addFinishLine(e){let n=Math.round(e)%t.samples;for(let e of[0,3])g($y(t,-_,_,.026,.026,n+e,1),m(15657696))},setCamera(e){Ee=e},snapshot(){return o.render(s,xe),new Promise(t=>e.toBlob(t,`image/png`))},setGhost(e,t){H(),e&&(ye=Ty(ge(e,t)),Cy(ye,be),Ey(ye,.32),ye.visible=!1,s.add(ye))},placeGhost(e){ye&&(ye.visible=e!==null,e&&(ye.position.set(e.x,0,e.z),ye.rotation.y=-e.heading))},resize(){let t=e.clientWidth,n=e.clientHeight;(t!==Se||n!==Ce)&&t&&n&&(Se=t,Ce=n,o.setSize(t,n,!1),xe.aspect=t/n,xe.setViewOffset(t,n,0,n*(t>n?.14:.06),t,n),xe.updateProjectionMatrix())},dispose(){H(),s.traverse(e=>{e instanceof Z&&!e.geometry.userData.shared&&e.geometry.dispose()});for(let e of oe.userData.materials??[])e.dispose();for(let e of p)e.dispose();o.dispose(),o.forceContextLoss()}}}var sb=.16,cb=.05,lb=.28;function ub(e){let t=e.createOscillator();t.type=`sawtooth`;let n=e.createOscillator();n.type=`square`;let r=e.createGain();r.gain.value=.5;let i=e.createBiquadFilter();i.type=`lowpass`,i.Q.value=1.2;let a=e.createGain();a.gain.value=0,t.frequency.value=55,n.frequency.value=55/2,t.connect(i),n.connect(r),r.connect(i),i.connect(a),a.connect(e.destination),t.start(),n.start();let o=e.createBuffer(1,Math.ceil(e.sampleRate*lb),e.sampleRate),s=o.getChannelData(0),c=1;for(let e=0;e<s.length;e++)c=c*16807%2147483647,s[e]=c/2147483647*2-1;return{set(r){let o=e.currentTime;t.frequency.setTargetAtTime(r.freq,o,cb),n.frequency.setTargetAtTime(r.freq/2,o,cb),i.frequency.setTargetAtTime(r.cutoff,o,cb),a.gain.setTargetAtTime(r.gain*sb,o,cb)},blowOff(){let t=e.createBufferSource();t.buffer=o;let n=e.createBiquadFilter();n.type=`bandpass`,n.frequency.value=3200,n.Q.value=.8;let r=e.createGain(),i=e.currentTime;r.gain.setValueAtTime(sb*.9,i),r.gain.exponentialRampToValueAtTime(5e-4,i+lb),t.connect(n),n.connect(r),r.connect(e.destination),t.start(i)},stop(){t.stop(),n.stop()}}}function db(){let e=null,t=null,n=!1,r=!1,i=()=>{e&&(n&&!r?e.resume():e.suspend()).catch(()=>void 0)};return{setOn(r){if(n=r,n&&!e){let n=window.AudioContext??window.webkitAudioContext;if(!n)return;e=new n,t=ub(e)}i()},setHidden(e){r=e,i()},running(){return e?.state===`running`},update(e,r){n&&t&&(t.set(e),r&&t.blowOff())},dispose(){t?.stop(),e?.close().catch(()=>void 0),e=null,t=null}}}var fb=180,pb=[0,55,95,135,180,230,400];function mb(e,t){if(t)return{gear:`R`,rev:Math.min(1,.25+e/60)};let n=1;for(;n<pb.length-1&&e>pb[n];)n++;let r=pb[n-1],i=pb[n];return{gear:String(n),rev:Math.min(1,.22+.78*(e-r*.6)/(i-r*.6))}}function hb(e,t){let n=(e-t)/60;return`${n<0?`−`:`+`}${Math.abs(n).toFixed(3)}`}function gb(e){return e>120?`3`:e>60?`2`:e>0?`1`:e>-30?`出發`:``}function _b(e,t,n=6){let r=1/0,i=-1/0,a=1/0,o=-1/0;for(let t=0;t<e.samples;t++)r=Math.min(r,e.xs[t]),i=Math.max(i,e.xs[t]),a=Math.min(a,e.zs[t]),o=Math.max(o,e.zs[t]);let s=(t-n*2)/Math.max(i-r,o-a),c=(t-(i-r)*s)/2,l=(t-(o-a)*s)/2;return(e,t)=>[c+(e-r)*s,l+(t-a)*s]}function vb(e,t,n=``){let r=document.createElement(e);return r.className=t,n&&(r.textContent=n),r}function yb(e,t){e.textContent!==t&&(e.textContent=t)}function bb(e,t){e.className!==t&&(e.className=t)}function xb(e,t,n,r,i=`dry`,a=`touge`,o={}){let{accepted:s}=o,c=Ne(a),l=c.track,u=pn(t),d=Ve(i,u),f=Jn(n,i,c.id),p=vb(`div`,`drive`),m=vb(`canvas`,`drive-canvas`),h=vb(`div`,`hud-label`,`暖胎圈`),g=vb(`div`,`hud-time`,`0:00.000`),_=vb(`div`,`hud-row`),v=vb(`span`,`hud-label`,`最佳 `),y=vb(`span`,`hud-num`,`—`);_.append(v,y);let b=vb(`div`,`hud-row`),x=vb(`span`,`hud-label`,`上一圈 `),S=vb(`span`,`hud-num`,`—`),C=vb(`span`,`hud-delta`);b.append(x,S,C);let w=vb(`div`,`hud hud-timing`);w.append(h,g,_,b);let T=s&&s.trackId===c.id&&s.weather===i?s:pt(n,c.id,i),E=o.targets??Bn(c.id,i),D=vb(`div`,`hud-row hud-medal`),O=vb(`div`,`hud-row`);T&&O.append(vb(`span`,`hud-label`,`對手 `),vb(`span`,`hud-num`,gt(T.ghost.ticks)));let k=vb(`button`,`hud-mini`,`下戰帖`),A=vb(`button`,`hud-mini`,``);k.type=A.type=`button`;let j=vb(`div`,`hud-minis`);j.append(k,A),w.append(D,...T?[O]:[],j),i===`wet`&&w.append(vb(`div`,`hud-tag`,`${ze.wet}・圈速另計`)),c.id!==`touge`&&w.append(vb(`div`,`hud-tag`,c.name)),o.tag&&w.append(vb(`div`,`hud-tag`,o.tag));let M=vb(`div`,`hud-gear`,`1`),N=vb(`div`,`hud-speed`,`0`),P=vb(`div`,`hud-label`,`km/h`),F=vb(`div`,`hud-revs`),I=Array.from({length:12},()=>F.appendChild(vb(`i`,``))),L=vb(`div`,`hud hud-dash`),te=vb(`div`,`hud-speedbox`);te.append(N,P),L.append(M,te,F);let R=vb(`button`,`hud-btn`,`回車庫`),ne=vb(`button`,`hud-btn`,`重來`),re=vb(`button`,`hud-btn`,``),z=vb(`button`,`hud-btn hud-fps`,``);for(let e of[R,ne,re,z])e.type=`button`;re.setAttribute(`aria-label`,`切換畫質`),z.setAttribute(`aria-label`,`顯示或隱藏每秒畫面張數`);let ie=vb(`div`,`hud-tools`);ie.append(z,re,ne,R);let B=vb(`canvas`,`hud-map`),ae=Math.min(window.devicePixelRatio,2);B.width=B.height=96*ae,B.setAttribute(`aria-hidden`,`true`);let oe=B.getContext(`2d`),se=_b(l,96),ce=new Path2D;for(let e=0;e<=l.samples;e++){let[t,n]=se(l.xs[e%l.samples],l.zs[e%l.samples]);e===0?ce.moveTo(t,n):ce.lineTo(t,n)}let le=vb(`div`,`hud-center`);le.setAttribute(`role`,`status`);let ue=(e,t,n)=>{let r=vb(`button`,`pedal ${e}`,t);return r.type=`button`,r.setAttribute(`aria-label`,n),r},de={left:ue(`p-left`,`◀`,`左轉`),right:ue(`p-right`,`▶`,`右轉`),gas:ue(`p-gas`,`油門`,`油門`),brake:ue(`p-brake`,`煞車`,`煞車`),handbrake:ue(`p-hand`,`手煞`,`手煞車`)},fe=vb(`div`,`pedals`);fe.append(...Object.values(de));let pe=vb(`div`,`hud-hint`),me=matchMedia(`(pointer: coarse)`).matches;pe.textContent=me?matchMedia(`(orientation: portrait)`).matches?`橫著拿視野更大`:``:`方向鍵或 WASD 開車 · 空白鍵手煞車 · R 重來 · Esc 回車庫`,pe.hidden=pe.textContent===``;let he=vb(`button`,`hud-btn hud-sound`,``);he.type=`button`;let ge=vb(`div`,`toast`);ge.setAttribute(`role`,`status`),ge.hidden=!0;let V=0,ye=e=>{ge.textContent=e,ge.hidden=!1,clearTimeout(V),V=window.setTimeout(()=>ge.hidden=!0,2600)};p.append(m,w,B,he,L,ie,le,fe,pe,ge),e.append(p);let be=ob(m,l,t,i),H=Vg(de),xe=f.best,U=f.ghost,W=T?`rival`:`mine`,Se=()=>W===`rival`&&T?T.ghost:U;function Ce(){W===`rival`&&T?be.setGhost(T.ghost,T.build):be.setGhost(U),yb(A,`幽靈車：${W===`rival`?`對手`:`自己`}`),A.setAttribute(`aria-label`,`現在跟${W===`rival`?`對手`:`自己最佳圈`}的幽靈車跑，按一下換另一台`),A.hidden=!T,k.hidden=!U||o.noChallenge===!0}Ce();for(let e of new Set([U,T?.ghost]))e&&Sg(e.carId)&&xg(e.carId).then(t=>{t&&Se()===e&&!Ze&&Ce()});let we=U&&U.carId!==t.carId?{...ee(U.carId),paintColor:U.paintColor}:t,Te=ve(t),Ee=Xg(n),De=qg(Ee,me);be.setTier(De);let Oe=[];function ke(){yb(re,`畫質 ${Wg[Ee]}${Ee===`auto`?`（${Wg[De]}）`:``}`)}ke();let Ae=t_(n),je=[],Me=0;yb(z,e_(Ae,null));let Pe=db(),Fe=kg(n),Ie=0;function Le(){yb(he,Fe?`聲音 開`:`聲音 關`),he.setAttribute(`aria-label`,`引擎聲：${Fe?`開`:`關`}，按一下切換`)}Le();function Re(){Fe&&!Pe.running()&&Pe.setOn(!0)}Fe&&Pe.setOn(!0),window.addEventListener(`pointerup`,Re),window.addEventListener(`keydown`,Re);let Be=()=>Pe.setHidden(document.hidden);document.addEventListener(`visibilitychange`,Be);let He=Mn(l,xe);tt();let Ue=He.car,We=xe,Ge=fb,Ke=0,qe=performance.now(),Je=Zt,Ye=0,Xe=0,Ze=!1,Qe=window.setTimeout(()=>pe.classList.add(`gone`),5e3);function $e(e,t){yb(le,e),bb(le,`hud-center ${t}`),Ke=performance.now()+1500}function et(e){let{lastLapTicks:n,bestLapTicks:r}=He.lap;if(n===null)return;if(yb(S,gt(n)),We!==null){let e=hb(n,We),t=n<We;yb(C,` ${e}`),C.className=`hud-delta ${t?`good`:`bad`}`,$e(e,t?`good`:`bad`)}else yb(C,` 首圈`),C.className=`hud-delta good`,$e(gt(n),`good`);let i=Gn({targets:E,lapTicks:n,bestBefore:We,rivalTicks:T?T.ghost.ticks:null});i&&$e(i.text,`good`),r!==null&&(We===null||r<We)&&f.save(r,e)&&e&&(U=e,we=t,Ce()),i?.beatRival&&yb(k,`回戰帖`),tt(),We=r}function tt(){let e=Hn(E,He.lap.bestLapTicks);yb(D,e?`下一面：${In[e.medal]} ${gt(e.ticks)}`:`金牌`)}function nt(){let e=an(He.car),t=mb(e,He.car.u<-.5);yb(N,String(Math.round(e))),yb(M,t.gear);let n=Math.round(t.rev*12);if(I.forEach((e,t)=>bb(e,t<n?t>=10?`on red`:t>=8?`on amber`:`on`:``)),bb(M,n>=11&&t.gear!==`R`&&t.gear!==`6`?`hud-gear shift`:`hud-gear`),yb(h,He.lap.started?`第 ${He.lap.laps+1} 圈`:`過起跑線開始計時`),yb(g,gt(He.lap.lapTicks)),yb(y,He.lap.bestLapTicks===null?`—`:gt(He.lap.bestLapTicks)),Ge>-30){let e=gb(Ge);yb(le,e),bb(le,Ge>0?`hud-center hud-count`:`hud-center hud-go`)}else Ke&&performance.now()>Ke&&(Ke=0,yb(le,``))}function rt(e){if(!oe)return;oe.setTransform(ae,0,0,ae,0,0),oe.clearRect(0,0,96,96),oe.lineWidth=3,oe.lineJoin=`round`,oe.strokeStyle=`rgba(238, 234, 224, 0.35)`,oe.stroke(ce);let t=(e,t,n,r)=>{let[i,a]=se(e,t);oe.fillStyle=n,oe.beginPath(),oe.arc(i,a,r,0,Math.PI*2),oe.fill()};e&&t(e.x,e.z,`rgba(238, 234, 224, 0.45)`,3),t(He.car.x,He.car.z,`#eeeae0`,3.5)}function it(e){if(Ze)return;Xe=requestAnimationFrame(it);let n=Math.min(.25,(e-qe)/1e3);if(qe=e,Ye=Math.min(Ye+n,Wt*5),Ae&&!document.hidden&&(je.push(n*1e3),je.length>60&&je.shift(),e>=Me&&(Me=e+500,yb(z,e_(!0,$g(je))))),Ge>0){for(document.hidden||Oe.push(n*1e3);Ye>=.016666666666666666&&Ge>0;)Ge--,Ye-=Wt;if(Ge<=0){let e=Jg(Ee,De,Oe);e!==De&&(De=e,be.setTier(De),ke()),Ye=0}}else{let e=H.read();for(Je=e;Ye>=Wt;){let t=He.lap.laps;Ue=He.car,He=Nn(He,e,u,l,d);let n=He.lap.laps!==t,r=Te.step(He,n);n&&et(r),Ye-=Wt,Ge>-30&&(Ge--,Ge===-30&&!Ke&&yb(le,``))}}be.resize();let r=Ge>0?0:Ye/Wt,i=He.car,a=(e,t)=>e+(t-e)*r,o=Se(),s=o&&He.lap.started?_e(o,He.lap.lapTicks-1+r):null;if(be.placeGhost(s),be.draw({...i,x:a(Ue.x,i.x),z:a(Ue.z,i.z),heading:Ue.heading+Math.atan2(Math.sin(i.heading-Ue.heading),Math.cos(i.heading-Ue.heading))*r},n,Ge>0?void 0:Rg(i,Je,u,d)),nt(),rt(s),Fe){let e=mb(an(i),i.u<-.5).rev,n=Ge>0?0:Je.throttle;Pe.update(Eg(e,n,t.parts.exhaust),Dg(t.perf.turbo,e,Ie,n)),Ie=n}}function at(){Ze||(Ze=!0,cancelAnimationFrame(Xe),clearTimeout(Qe),clearTimeout(V),window.removeEventListener(`keydown`,ot),window.removeEventListener(`pointerup`,Re),window.removeEventListener(`keydown`,Re),document.removeEventListener(`visibilitychange`,Be),H.dispose(),Pe.dispose(),be.dispose(),p.remove(),r())}function ot(e){e.ctrlKey||e.metaKey||e.altKey||(e.code===`Escape`&&at(),e.code===`KeyR`&&ut())}function ut(){He=Mn(l,He.lap.bestLapTicks),Ue=He.car,We=He.lap.bestLapTicks,Te.reset(),Ge=fb,Oe.length=0,Ke=0,Je=Zt,be.clearSkid(),yb(S,`—`),yb(C,``)}window.addEventListener(`keydown`,ot),A.addEventListener(`click`,()=>{W=W===`rival`?`mine`:`rival`,Ce()}),k.addEventListener(`click`,()=>{if(!U)return;let e=st(c.id,i,we,U),t=lt(wt(location.href,Ot()),e);if(t.length>3e3||!ct(e))return ye(`這一圈太久，戰帖連結裝不下。跑快一點的圈再下戰帖`);It(t,ye,`戰帖連結已複製，貼給對方就能跟你的最佳圈比`)}),R.addEventListener(`click`,at),ne.addEventListener(`click`,ut),he.addEventListener(`click`,()=>{Fe=!Fe,Ag(n,Fe),Pe.setOn(Fe),Le()}),z.addEventListener(`click`,()=>{Ae=!Ae,n_(n,Ae),je.length=0,yb(z,e_(Ae,null))}),re.addEventListener(`click`,()=>{Ee=Yg(Ee),Zg(n,Ee),De=qg(Ee,me),be.setTier(De),ke()}),be.resize(),Xe=requestAnimationFrame(it)}var Sb=90,Cb=20;function wb(e){return{sim:Mn(e),phase:`hold`,ticks:0,t100Ticks:null,maxKmh:0,half:!1,runs:0,controls:Zt}}function Tb(e,t,n){if(e.phase===`hold`)return e.ticks+1<Sb?{...e,ticks:e.ticks+1,controls:Zt}:{...e,phase:`go`,ticks:0,t100Ticks:null,maxKmh:0,half:!1,controls:Zt};let r=Pn(e.sim,t,n),i=e.phase===`brake`,a=e.sim.s>n.length/2?Math.max(n.length-Cb-e.sim.s,.5):.5,o=e.sim.car.u*e.sim.car.u/(2*a)/en(t),s=i?{...r,throttle:0,brake:Math.min(1,Math.max(.15,o))}:r,c=Nn(e.sim,s,t,n),l=e.ticks+1,u=c.car.u*3.6;if(i){if(c.car.u>.3)return{...e,sim:c,ticks:l,controls:s};let t=Qt(c.car.x,c.car.z,c.car.heading);return{...e,sim:{...c,car:t,lap:mt(c.s),hitWall:!1},phase:`hold`,ticks:0,runs:e.runs+1,controls:Zt}}let d=e.half||c.s>n.length*.25&&c.s<n.length*.75,f={...e,sim:c,ticks:l,half:d,controls:s,t100Ticks:e.t100Ticks??(u>=100?l:null),maxKmh:Math.max(e.maxKmh,u)},p=n.length-Cb-c.s,m=c.car.u*c.car.u/(2*en(t)*.7)+5;return d&&c.s>n.length*.75&&p<=m?{...f,phase:`brake`,ticks:0}:f}var Eb=[{name:`跟車`,seconds:7},{name:`側面並行`,seconds:6},{name:`低角度迎面`,seconds:5},{name:`車頭特寫`,seconds:6},{name:`空拍`,seconds:6},{name:`後輪特寫`,seconds:5}],Db=Eb.reduce((e,t)=>e+t.seconds*60,0);function Ob(e){let t=(e%Db+Db)%Db;for(let e=0;e<Eb.length;e++)if(t-=Eb[e].seconds*60,t<0)return e;return 0}function kb(e,t,n){let r=Math.cos(t.heading),i=Math.sin(t.heading),a=-i,o=r,s=(e,n,s,c,l,u)=>({x:t.x+r*e+a*n,y:s,z:t.z+i*e+o*n,lookX:t.x+r*c,lookY:l,lookZ:t.z+i*c,fov:u}),c=Math.sin(n*.5);switch(e){case 1:return s(.5+c*1.2,4.2,1,0,.7,50);case 2:return s(18+c,1.2,.55,0,.6,24);case 3:return s(3.6,2.2,.9,-.6,.7,50);case 4:return s(-6,0,16,0,.6,45);case 5:return s(-2.8,2.4,.5,-.8,.45,42);default:return s(-7,0,2.2,3,.9,58)}}function Ab(e){let t=gn(e,`perf`).slice(0,4).map(e=>`${e.label} ${e.value}`),n=ee(e.carId);if(k.every(t=>e.perf[t]===n.perf[t]))return t;let r=pn(e),i=pn(n),a=on(r),o=on(i),s=e=>e>0?`+${e}`:`−${-e}`,c=Math.round(r.powerKw*mn)-Math.round(i.powerKw*mn);c&&t.push(`比原廠 馬力 ${s(c)} 匹`);let l=r.mass-i.mass;l&&t.push(`比原廠 車重 ${s(l)} 公斤`);let u=Number((o.t100-a.t100).toFixed(1));u&&t.push(`比原廠 0–100 ${u>0?`快`:`慢`} ${Math.abs(u).toFixed(1)} 秒`);let d=Math.round(a.topKmh)-Math.round(o.topKmh);return d&&t.push(`比原廠 極速 ${s(d)} 公里`),t}function jb(e){return e===`drag`?Me[0].id:e===Me[Me.length-1].id?`drag`:Pe(e)}var Mb=`jdmg.play.drag`;function Nb(e){try{return e.getItem(Mb)===`1`}catch{return!1}}function Pb(e,t){try{e.setItem(Mb,t?`1`:`0`)}catch{}}var Fb=210;function Ib(e,t,n=``){let r=document.createElement(e);return r.className=t,n&&(r.textContent=n),r}function Lb(e,t){e.textContent!==t&&(e.textContent=t)}function Rb(e){return{accel:e.t100Ticks===null&&e.phase===`go`?`${(e.ticks*Wt).toFixed(1)} 秒`:e.t100Ticks===null?`—`:`${(e.t100Ticks*Wt).toFixed(1)} 秒`,top:e.maxKmh<1?`—`:`${Math.round(e.maxKmh)}`}}function zb(e,t,n,r,i,a){let o=je,s=pn(t),c=Ab(t),l=Ib(`div`,`drive showcase`),u=Ib(`canvas`,`drive-canvas`),d=Ib(`div`,`hud-speed`,`0`),f=Ib(`div`,`hud-label`,`km/h`),p=Ib(`div`,`hud-speedbox`);p.append(d,f);let m=Ib(`b`,`hud-num`,`—`),h=Ib(`b`,`hud-num`,`—`),g=Ib(`div`,`hud-row`);g.append(Ib(`span`,`hud-label`,`0–100 `),m);let _=Ib(`div`,`hud-row`);_.append(Ib(`span`,`hud-label`,`這一趟最高 `),h);let v=Ib(`div`,`hud show-dash`);v.append(p,g,_);let y=Ib(`div`,`show-caption`),b=Ib(`button`,`hud-btn`,`回車庫`),x=Ib(`button`,`hud-btn`,`拍照`),S=Ib(`button`,`hud-btn`,``),C=Ib(`button`,`hud-btn show-drive`,`自己開`),w=Ib(`button`,`hud-btn`,``);for(let e of[b,x,S,C,w])e.type=`button`;let T=Ie(n),E=Nb(n),D=()=>{if(E){Lb(w,`直線加速`),w.setAttribute(`aria-label`,`自己開的玩法：直線加速，按一下換下一個`);return}let e=Un(T,a,Jn(n,a,T).best);Lb(w,e?`${Ne(T).name}・${Ln[e]}`:Ne(T).name),w.setAttribute(`aria-label`,`自己開的賽道：${Ne(T).name}，按一下換下一條`)};D();let O=Ib(`div`,`hud-tools show-tools`);O.append(S,x,w,C,b);let k=Ib(`div`,`toast`);k.setAttribute(`role`,`status`),k.hidden=!0;let A=0,j=e=>{k.textContent=e,k.hidden=!1,clearTimeout(A),A=window.setTimeout(()=>k.hidden=!0,2600)};l.append(u,v,y,O,k),e.append(l);let M=ob(u,o,t,`dry`,!0),N=Xg(n),P=qg(N,matchMedia(`(pointer: coarse)`).matches);M.setTier(P);let F=[],I=!1,ee=db(),L=kg(n),te=0,R=()=>{Lb(S,L?`聲音 開`:`聲音 關`),S.setAttribute(`aria-label`,`引擎聲：${L?`開`:`關`}，按一下切換`)};R();let ne=()=>{L&&!ee.running()&&ee.setOn(!0)};L&&ee.setOn(!0),window.addEventListener(`pointerup`,ne),window.addEventListener(`keydown`,ne);let re=()=>ee.setHidden(document.hidden);document.addEventListener(`visibilitychange`,re);let z=wb(o),ie=z.sim.car,B=0,ae=0,oe=performance.now(),se=0,ce=!1;for(let e=0;e<0;e++)ie=z.sim.car,z=Tb(z,s,o),B++;function le(e){if(ce)return;se=requestAnimationFrame(le);let n=Math.min(.25,(e-oe)/1e3);for(oe=e,ae=Math.min(ae+n,Wt*5),!I&&!document.hidden&&F.push(n*1e3);ae>=Wt;)if(ie=z.sim.car,z=Tb(z,s,o),B++,ae-=Wt,!I&&z.phase!==`hold`){I=!0;let e=Jg(N,P,F);e!==P&&(P=e,M.setTier(P))}M.resize();let r=ae/Wt,i=z.sim.car,a=(e,t)=>e+(t-e)*r,l={...i,x:a(ie.x,i.x),z:a(ie.z,i.z),heading:ie.heading+Math.atan2(Math.sin(i.heading-ie.heading),Math.cos(i.heading-ie.heading))*r};M.setCamera(kb(Ob(B),l,B*Wt)),M.draw(l,n,z.phase===`hold`?void 0:Rg(i,z.controls,s,1));let u=Math.abs(an(i));Lb(d,String(Math.round(u)));let f=Rb(z);if(Lb(m,f.accel),Lb(h,f.top),Lb(y,c[Math.floor(B/Fb)%c.length]),L){let e=mb(u,!1).rev,n=z.controls.throttle;ee.update(Eg(e,n,t.parts.exhaust),Dg(t.perf.turbo,e,te,n)),te=n}}function ue(){ce||(ce=!0,cancelAnimationFrame(se),clearTimeout(A),window.removeEventListener(`keydown`,de),window.removeEventListener(`pointerup`,ne),window.removeEventListener(`keydown`,ne),document.removeEventListener(`visibilitychange`,re),ee.dispose(),M.dispose(),l.remove())}function de(e){e.key===`Escape`&&(ue(),r())}window.addEventListener(`keydown`,de),b.addEventListener(`click`,()=>{ue(),r()}),C.addEventListener(`click`,()=>{ue(),i(E?`drag`:T)}),w.addEventListener(`click`,()=>{let e=jb(E?`drag`:T);E=e===`drag`,e!==`drag`&&(T=e,Le(n,T)),Pb(n,E),D()}),S.addEventListener(`click`,()=>{L=!L,Ag(n,L),ee.setOn(L),R()}),x.addEventListener(`click`,()=>{M.snapshot().then(e=>e?Ft(e,j):j(`拍照失敗`))}),se=requestAnimationFrame(le)}var Bb=[.5,.75],Vb=[.84,1],Hb=[.24,.38,.53,.69,.85,1.05],Ub=72,Wb={perfect:1,low:.6,high:1},Gb={perfect:1,low:.65,high:.75},Kb={perfect:9,early:24,late:24},qb=.3,Jb=.015;function Yb(){return{phase:`stage`,ticks:0,needle:0,car:Qt(0,0,0),gear:1,cut:0,launch:null,shifts:[],finish:null}}function Xb(e){let t=Math.cbrt(e.powerKw*1e3*.85/e.dragK);return e.limiter===null?t:Math.min(t,e.limiter)}function Zb(e){let t=Xb(e);return Hb.map(e=>e*t)}function Qb(e,t){return e.phase===`stage`?e.needle:Math.min(1,Math.max(0,e.car.u)/Zb(t)[e.gear-1])}function $b(e){return e<Vb[0]?`early`:e<Vb[1]?`perfect`:`late`}function ex(e){return e<Bb[0]?`low`:e<=Bb[1]?`perfect`:`high`}function tx(e,t,n){if(e.phase===`stage`){let n=Math.min(1,Math.max(0,e.needle+(t.throttle?Jb:-.02)));return e.ticks+1<180?{...e,ticks:e.ticks+1,needle:n}:{...e,phase:`run`,ticks:0,needle:n,launch:ex(n)}}if(e.phase===`done`){let t=Math.abs(e.car.u)<.3?{...e.car,u:0,v:0,r:0}:rn(e.car,{...Zt,brake:1},n);return{...e,ticks:e.ticks+1,car:t}}let{gear:r,cut:i}=e,a=e.shifts,o=Qb(e,n);if(t.shift&&r<Hb.length&&i===0){let e=$b(o);a=[...a,e],i=Kb[e],r++}let s=1;i>0?s=0:o>=1&&r<Hb.length&&(s=qb);let c=e.ticks<Ub;c&&(s*=Wb[e.launch??`perfect`]);let l=e.car,u=rn(l,{...Zt,throttle:s},n,c?Gb[e.launch??`perfect`]:1),d=e.ticks+1,f={...e,ticks:d,car:u,gear:r,cut:Math.max(0,i-1),shifts:a};if(u.x<400)return f;let p=(400-l.x)/(u.x-l.x);return{...f,phase:`done`,ticks:0,finish:{seconds:(e.ticks+p)/60,kmh:u.u*3.6}}}function nx(e){let t=Yb();for(let n=0;n<7200&&t.finish===null;n++)t=tx(t,{throttle:t.needle<(Bb[0]+Bb[1])/2,shift:t.phase===`run`&&Qb(t,e)>=(Vb[0]+Vb[1])/2},e);if(t.finish===null)throw Error(`完美操作兩分鐘內跑不完 400 公尺`);return t.finish.seconds}var rx=6,ix=e=>`jdmg.drag.${e}`;function ax(e,t){try{let n=JSON.parse(e.getItem(ix(t))??`null`);if(typeof n!=`object`||!n)return null;let r=n;return r.v!==1||typeof r.ms!=`number`||!Number.isInteger(r.ms)||r.ms<3e3||r.ms>12e4||!Array.isArray(r.trace)||r.trace.length<2||r.trace.length>2e3||!r.trace.every(e=>typeof e==`number`&&Number.isInteger(e)&&e>=0)||typeof r.n!=`number`||!Number.isInteger(r.n)||r.trace.length!==Math.ceil(r.n/rx)+1?null:{seconds:r.ms/1e3,steps:r.n,trace:r.trace.map(e=>e/10)}}catch{return null}}function ox(e,t,n,r){let i=ax(e,t);if(i&&Math.round(i.seconds*1e3)<=Math.round(n*1e3))return!1;let a=[0];for(let e=rx;e<=r.length;e+=rx)a.push(Math.round(r[e-1]*10));r.length%rx&&a.push(Math.round(r[r.length-1]*10));try{return e.setItem(ix(t),JSON.stringify({v:1,ms:Math.round(n*1e3),n:r.length,trace:a})),!0}catch{return!1}}function sx(e,t){let n=e.trace.length-1;if(t>=e.steps)return e.trace[n];let r=Math.min(Math.floor(Math.max(0,t)/rx),n-1),i=r===n-1?e.steps-r*rx:rx;return e.trace[r]+(e.trace[r+1]-e.trace[r])*((Math.max(0,t)-r*rx)/i)}var cx={perfect:`完美`,low:`轉速太低`,high:`轉速太高（空轉）`},lx={perfect:`完美`,early:`太早`,late:`太晚`},ux=2.6;function dx(e,t){if(!e.finish)return[];let n=Math.round(e.finish.seconds*1e3)-(t===null?0:Math.round(t*1e3)),r=t===null?`第一次紀錄`:n===0?`平紀錄`:n<0?`比紀錄快 ${(-n/1e3).toFixed(3)} 秒`:`比紀錄慢 ${(n/1e3).toFixed(3)} 秒`;return[`${e.finish.seconds.toFixed(3)} 秒`,`過終點時速 ${Math.round(e.finish.kmh)} 公里`,`起步：${cx[e.launch??`perfect`]}`,`換檔：${e.shifts.length?e.shifts.map((e,t)=>`${t+1}→${t+2} ${lx[e]}`).join(`、`):`沒有換檔`}`,r]}function fx(e,t,n=``){let r=document.createElement(e);return r.className=t,n&&(r.textContent=n),r}function px(e,t){e.textContent!==t&&(e.textContent=t)}function mx(e,t,n,r){let i=pn(t),a=je.pointAt(0),o=(e,t)=>({x:a.x+e,z:a.z+t,heading:a.heading,u:0,v:0,r:0,steer:0}),s=fx(`div`,`drive drag`),c=fx(`canvas`,`drive-canvas`),l=fx(`div`,`drag-track`),u=fx(`i`,`drag-dot me`),d=fx(`i`,`drag-dot rival`);l.append(d,u),l.setAttribute(`aria-hidden`,`true`);let f=fx(`div`,`drag-gauge`),p=fx(`i`,`drag-zone`),m=fx(`i`,`drag-fill`);f.append(p,m);let h=fx(`div`,`hud-gear`,`1`),g=fx(`div`,`hud-speed`,`0`),_=fx(`div`,`hud-speedbox`);_.append(g,fx(`div`,`hud-label`,`km/h`));let v=fx(`div`,`hud drag-dash`);v.append(h,_,f);let y=fx(`div`,`hud-center`);y.setAttribute(`role`,`status`);let b=fx(`div`,`hud-hint`,`按住油門讓指針停在綠色區，倒數結束會自己起步；之後指針進綠色區就按換檔`),x=fx(`button`,`drag-btn drag-gas`,`油門`),S=fx(`button`,`drag-btn drag-shift`,`換檔`),C=fx(`button`,`hud-btn`,`回車庫`),w=fx(`button`,`hud-btn`,`重來`),T=fx(`button`,`hud-btn`,``);for(let e of[x,S,C,w,T])e.type=`button`;x.setAttribute(`aria-label`,`油門：起步前按住拉高轉速（空白鍵）`),S.setAttribute(`aria-label`,`換檔（向上鍵或 Enter）`);let E=fx(`div`,`hud-tools`);E.append(T,w,C);let D=fx(`div`,`hud drag-result`);D.hidden=!0;let O=fx(`div`,`drag-lines`),k=fx(`button`,`hud-btn drag-retry`,`再一次`),A=fx(`button`,`hud-btn`,`回車庫`);k.type=A.type=`button`;let j=fx(`div`,`drag-result-btns`);j.append(k,A),D.append(O,j),s.append(c,l,v,y,b,x,S,E,D),e.append(s);let M=ob(c,je,t,`dry`,!0);M.setTier(qg(Xg(n),matchMedia(`(pointer: coarse)`).matches)),M.addFinishLine(400);let N=db(),P=kg(n),F=0,I=()=>{px(T,P?`聲音 開`:`聲音 關`),T.setAttribute(`aria-label`,`引擎聲：${P?`開`:`關`}，按一下切換`)};I();let ee=()=>{P&&!N.running()&&N.setOn(!0)};P&&N.setOn(!0),window.addEventListener(`pointerup`,ee),window.addEventListener(`keydown`,ee);let L=()=>N.setHidden(document.hidden);document.addEventListener(`visibilitychange`,L);let te=null,R=Yb(),ne=0,re=0,z=[],ie=!1,B=!1,ae=0,oe=performance.now(),se=0,ce=!1;function le(){te=ax(n,t.carId),M.setGhost(te?{v:1,carId:t.carId,paintColor:t.paintColor,ticks:0,frames:[]}:null,t),R=Yb(),ne=0,re=0,z=[],B=!1,D.hidden=!0,d.hidden=!te,M.clearSkid()}le();let ue=0;function de(e=!0){if(!R.finish)return;let r=dx(R,te?te.seconds:null);e&&ox(n,t.carId,R.finish.seconds,z),O.replaceChildren(...r.map((e,t)=>fx(`div`,t===0?`drag-time`:`drag-line`,e))),D.hidden=!1,he(!1),k.disabled=A.disabled=!0,clearTimeout(ue),ue=window.setTimeout(()=>{k.disabled=A.disabled=!1,!ce&&!D.hidden&&k.focus()},800)}function fe(e,t){ne=R.car.x;let n=R.finish!==null;R=tx(R,e,i),R.phase!==`stage`&&re++,(R.phase===`run`||!n&&R.finish)&&z.push(R.car.x),!n&&R.finish&&de(t)}function pe(e){if(ce)return;se=requestAnimationFrame(pe);let n=Math.min(.25,(e-oe)/1e3);for(oe=e,ae=Math.min(ae+n,Wt*5);ae>=Wt;)fe({throttle:ie,shift:B},!0),B=!1,ae-=Wt;M.resize();let r=ne+(R.car.x-ne)*(ae/Wt),s={...o(r,ux),u:R.car.u},l=te?sx(te,Math.max(0,re-1+ae/Wt)):0;M.placeGhost(te?{x:a.x+l,z:a.z-ux,heading:a.heading}:null);let _=c.clientWidth<c.clientHeight;M.setCamera(_?{x:s.x-13,y:5.2,z:a.z,lookX:s.x+8,lookY:.8,lookZ:a.z,fov:62}:{x:s.x-7.5,y:2.3,z:s.z+3.2,lookX:s.x+6,lookY:.9,lookZ:a.z+.6,fov:58}),M.draw(s,n);let v=Qb(R,i),x=R.phase===`stage`,[S,C]=x?Bb:Vb;p.style.left=`${S*100}%`,p.style.width=`${(C-S)*100}%`,m.style.width=`${Math.min(1,v)*100}%`,p.hidden=R.phase===`done`||!x&&R.gear>=6;let w=v>=S&&v<(x?C+1e-9:C);f.className=`drag-gauge${w?` in`:``}${!x&&v>=1&&R.gear<6?` over`:``}`,px(h,String(R.gear)),px(g,String(Math.round(Math.max(0,R.car.u)*3.6))),u.style.left=`${Math.min(1,R.car.x/400)*100}%`,te&&(d.style.left=`${Math.min(1,l/400)*100}%`);let T=x?180-R.ticks:R.phase===`run`?-R.ticks:-99;if(px(y,gb(T)),y.className=T>0?`hud-center hud-count`:`hud-center hud-go`,b.classList.toggle(`gone`,!x),P){let e=x?+!!ie:+(R.phase===`run`&&R.cut===0);N.update(Eg(Math.max(.15,v),e,t.parts.exhaust),Dg(t.perf.turbo,v,F,e)),F=e}}function me(){ce||(ce=!0,cancelAnimationFrame(se),clearTimeout(ue),window.removeEventListener(`keydown`,_e),window.removeEventListener(`keyup`,V),window.removeEventListener(`pointerup`,ee),window.removeEventListener(`keydown`,ee),window.removeEventListener(`blur`,ge),document.removeEventListener(`visibilitychange`,L),N.dispose(),M.dispose(),s.remove(),r())}let he=e=>{ie=e,x.classList.toggle(`held`,e)},ge=()=>he(!1);function _e(e){if(!(e.ctrlKey||e.metaKey||e.altKey)){if(e.code===`Escape`)me();else if(e.code===`Space`){if(!D.hidden)return;e.preventDefault(),he(!0)}else(e.code===`ArrowUp`||e.code===`Enter`)&&!e.repeat&&D.hidden?(e.preventDefault(),B=!0):e.code===`KeyR`&&le()}}function V(e){e.code===`Space`&&he(!1)}window.addEventListener(`keydown`,_e),window.addEventListener(`keyup`,V),x.addEventListener(`pointerdown`,e=>{e.preventDefault(),x.setPointerCapture(e.pointerId),he(!0)}),x.addEventListener(`pointerup`,ge),x.addEventListener(`pointercancel`,ge),window.addEventListener(`blur`,ge),S.addEventListener(`pointerdown`,e=>{e.preventDefault(),B=!0}),C.addEventListener(`click`,me),A.addEventListener(`click`,me),w.addEventListener(`click`,le),k.addEventListener(`click`,le),T.addEventListener(`click`,()=>{P=!P,Ag(n,P),N.setOn(P),I()});for(let e=0;e<0;e++)fe({throttle:R.needle<(Bb[0]+Bb[1])/2,shift:R.phase===`run`&&Qb(R,i)>=.94},!1);M.resize(),se=requestAnimationFrame(pe)}var hx=[`touge`,`circuit`,`drag`],gx={stock:`原廠對決`,tuned:`改裝對決`},_x=288e5;function vx(e){return new Date(e+_x).toISOString().slice(0,10)}function yx(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function bx(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e),n=t?Date.UTC(Number(t[1]),Number(t[2])-1,Number(t[3])):NaN;if(Number.isNaN(n)||new Date(n).toISOString().slice(0,10)!==e)throw Error(`日期不對：${e}`);let r=Math.round(n/864e5),i=yx(e),a=hx[(r%3+3)%3],o=p[Math.floor(i()*p.length)].id,s=i()<.4,c=i()<.5?`stock`:`tuned`;return{date:e,mode:a,weather:a===`drag`||!s?Re[0]:`wet`,carId:o,rule:c}}function xx(e){let t=ee(e.carId);return e.rule===`stock`?t:En(t,`track`).build}function Sx(e){let t=xx(e);if(e.mode===`drag`){let e=nx(pn(t)),n=e=>Math.round(e*1e3)/1e3;return{bronze:n(e+.8),silver:n(e+.4),gold:n(e+.15)}}let n=Wn(t,Ne(e.mode).track,e.weather),r=e=>Math.round(e*60)/60;return{bronze:r(n*1.08),silver:r(n),gold:r(n*.95)}}function Cx(e,t){return t===null?null:t<=e.gold?`gold`:t<=e.silver?`silver`:t<=e.bronze?`bronze`:null}function wx(e,t){if(e.mode===`drag`)return`${t.toFixed(3)} 秒`;let n=Math.round(t*1e3);return`${Math.floor(n/6e4)}:${String(Math.floor(n/1e3)%60).padStart(2,`0`)}.${String(n%1e3).padStart(3,`0`)}`}function Tx(e){let t=h(e.carId)?.displayName??e.carId,n=e.mode===`drag`?`直線加速`:`${ze[e.weather]}・${Ne(e.mode).name}`;return`${e.date.slice(5,7)}/${e.date.slice(8,10)} 今日挑戰：${n}・${t}・${gx[e.rule]}`}function Ex(e,t,n){return`JDM Garage ${Tx(e)}——${wx(e,t)}${n?`（${In[n]}）`:``}`}var Dx=[`jdmg.best.`,`jdmg.ghost.`,`jdmg.rival.`,`jdmg.drag.`],Ox=e=>Dx.some(t=>e.startsWith(t))?`jdmg.daily.s.${e.slice(5)}`:e;function kx(e){return{getItem:t=>e.getItem(Ox(t)),setItem:(t,n)=>e.setItem(Ox(t),n)}}var Ax=`jdmg.daily.day`;function jx(e,t){try{let n=e.getItem(Ax);if(n===t.date)return;if(n)try{Lx(e,bx(n))}catch{}let r=kx(e);for(let e of Me)for(let t of Re){let n=`${e.id}${t===`wet`?`.wet`:``}`;for(let e of[`best`,`ghost`,`rival`])r.setItem(`jdmg.${e}.${n}`,``)}for(let e of p)r.setItem(`jdmg.drag.${e.id}`,``);e.setItem(Ax,t.date)}catch{}}function Mx(e,t){let n=kx(e);if(t.mode===`drag`)return ax(n,t.carId)?.seconds??null;let r=Jn(n,t.weather,t.mode).best;return r===null?null:r/60}var Nx=`jdmg.daily.log`,Px=30;function Fx(e){try{let t=JSON.parse(e.getItem(Nx)??`null`),n=typeof t==`object`&&t?t.days:null;if(typeof n!=`object`||!n)return[];let r=[];for(let[e,t]of Object.entries(n)){if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||typeof t!=`object`||!t)continue;let n=t;typeof n.s!=`number`||!Number.isFinite(n.s)||n.s<=0||typeof n.t!=`string`||r.push({date:e,seconds:n.s,title:n.t.slice(0,80),medal:Fn.find(e=>e===n.m)??null})}return r.sort((e,t)=>e.date<t.date?1:e.date>t.date?-1:0).slice(0,Px)}catch{return[]}}function Ix(e,t){let n=Fx(e),r=n.find(e=>e.date===t.date);if(r&&r.seconds<=t.seconds)return!1;let i=[t,...n.filter(e=>e.date!==t.date)].sort((e,t)=>e.date<t.date?1:e.date>t.date?-1:0).slice(0,Px);try{return e.setItem(Nx,JSON.stringify({v:1,days:Object.fromEntries(i.map(e=>[e.date,{s:e.seconds,t:e.title,m:e.medal}]))})),!0}catch{return!1}}function Lx(e,t,n=Sx(t)){let r=Mx(e,t);return r!==null&&Ix(e,{date:t.date,seconds:r,title:Tx(t),medal:Cx(n,r)}),r}function Rx(e,t,n=``){let r=document.createElement(e);return r.className=t,n&&(r.textContent=n),r}function zx(e,t,n=7){return e.filter(e=>e.date!==t).slice(0,n).map(e=>`${e.title.replace(` 今日挑戰：`,` `)}——${wx({mode:e.title.includes(`直線加速`)?`drag`:`touge`},e.seconds)}${e.medal?`（${In[e.medal]}）`:``}`)}function Bx(e,t,n,r){let i=bx(vx(n.now()));jx(t,i);let a=xx(i),o=Sx(i),s=h(i.carId)?.displayName??i.carId,c=Rx(`div`,`daily`),l=Rx(`div`,`daily-card`);l.setAttribute(`role`,`dialog`),l.setAttribute(`aria-label`,`今日挑戰`);let u=Rx(`h2`,`daily-title`,Tx(i)),d=Rx(`p`,`daily-about`,`車是系統給的 ${s}（${i.rule===`stock`?`性能零件全原廠`:`套好的一套賽道改裝`}），不是你車庫裡的車；你和對方開的一模一樣。成績不算進你自己的紀錄。`),f=Rx(`div`,`daily-goals`);for(let e of[...Fn].reverse()){let t=Rx(`div`,`daily-goal`);t.append(Rx(`span`,`daily-medal`,In[e]),Rx(`b`,`hud-num`,wx(i,o[e]))),f.append(t)}let p=Rx(`p`,`daily-mine`);p.setAttribute(`role`,`status`);let m=Rx(`button`,`daily-start`,`開始`),g=Rx(`button`,`notice-btn`,`分享成績`),_=Rx(`button`,`notice-btn`,`關閉`);for(let e of[m,g,_])e.type=`button`;let v=Rx(`div`,`daily-btns`);v.append(m,g,_);let y=Rx(`div`,`daily-past`);l.append(u,d,f,p,v,y),c.append(l),e.append(c);let b=null;function x(){b=Lx(t,i,o);let e=Cx(o,b);p.textContent=b===null?`今天還沒跑`:`今天的最佳：${wx(i,b)}${e?`（${In[e]}）`:`（還沒到銅牌）`}`,g.hidden=b===null;let n=zx(Fx(t),i.date);y.replaceChildren(...n.length?[Rx(`h3`,`daily-past-title`,`最近幾天`),...n.map(e=>Rx(`div`,`daily-past-line`,e))]:[])}x(),m.focus();function S(){window.removeEventListener(`keydown`,C),c.remove(),r()}function C(e){e.key===`Escape`&&!c.hidden&&S()}window.addEventListener(`keydown`,C),_.addEventListener(`click`,S),c.addEventListener(`click`,e=>{e.target===c&&S()}),g.addEventListener(`click`,()=>{b!==null&&n.share(`${Ex(i,b,Cx(o,b))} ${Ct}`)}),m.addEventListener(`click`,()=>{vx(n.now())===i.date?(m.disabled=!0,m.textContent=`載入中…`,n.prepare(i).then(()=>{m.disabled=!1,m.textContent=`開始`,c.isConnected&&(c.hidden=!0,n.start(i,a,o,()=>{c.hidden=!1,x(),m.focus()}))})):(window.removeEventListener(`keydown`,C),c.remove(),Bx(e,t,n,r))})}var Vx={type:`change`},Hx={type:`start`},Ux={type:`end`},Wx=new qs,Gx=new ws,Kx=Math.cos(70*pa.DEG2RAD),qx=new Y,Jx=2*Math.PI,Yx={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xx=1e-6,Zx=class extends Vd{constructor(e,t=null){super(e,t),this.state=Yx.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:Yn.ROTATE,MIDDLE:Yn.DOLLY,RIGHT:Yn.PAN},this.touches={ONE:Xn.ROTATE,TWO:Xn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new ma,this._lastTargetPosition=new Y,this._quat=new ma().setFromUnitVectors(e.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bd,this._sphericalDelta=new Bd,this._scale=1,this._panOffset=new Y,this._rotateStart=new J,this._rotateEnd=new J,this._rotateDelta=new J,this._panStart=new J,this._panEnd=new J,this._panDelta=new J,this._dollyStart=new J,this._dollyEnd=new J,this._dollyDelta=new J,this._dollyDirection=new Y,this._mouse=new J,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$x.bind(this),this._onPointerDown=Qx.bind(this),this._onPointerUp=eS.bind(this),this._onContextMenu=sS.bind(this),this._onMouseWheel=rS.bind(this),this._onKeyDown=iS.bind(this),this._onTouchStart=aS.bind(this),this._onTouchMove=oS.bind(this),this._onMouseDown=tS.bind(this),this._onMouseMove=nS.bind(this),this._interceptControlDown=cS.bind(this),this._interceptControlUp=lS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=Yx.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vx),this.update(),this.state=Yx.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;qx.copy(t).sub(this.target),qx.applyQuaternion(this._quat),this._spherical.setFromVector3(qx),this.autoRotate&&this.state===Yx.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Jx:n>Math.PI&&(n-=Jx),r<-Math.PI?r+=Jx:r>Math.PI&&(r-=Jx),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(qx.setFromSpherical(this._spherical),qx.applyQuaternion(this._quatInverse),t.copy(this.target).add(qx),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=qx.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new Y(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new Y(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=qx.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Wx.origin.copy(this.object.position),Wx.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wx.direction))<Kx?this.object.lookAt(this.target):(Gx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wx.intersectPlane(Gx,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Xx||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xx||this._lastTargetPosition.distanceToSquared(this.target)>Xx?(this.dispatchEvent(Vx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Jx/60/60*this.autoRotateSpeed:Jx/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){qx.setFromMatrixColumn(t,0),qx.multiplyScalar(-e),this._panOffset.add(qx)}_panUp(e,t){this.screenSpacePanning===!0?qx.setFromMatrixColumn(t,1):(qx.setFromMatrixColumn(t,0),qx.crossVectors(this.object.up,qx)),qx.multiplyScalar(e),this._panOffset.add(qx)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;qx.copy(r).sub(this.target);let i=qx.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Jx*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jx*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jx*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jx*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jx*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jx*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Jx*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jx*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new J,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Qx(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function $x(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function eS(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Ux),this.state=Yx.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function tS(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Yn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Yx.DOLLY;break;case Yn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Yx.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Yx.ROTATE}break;case Yn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Yx.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Yx.PAN}break;default:this.state=Yx.NONE}this.state!==Yx.NONE&&this.dispatchEvent(Hx)}function nS(e){switch(this.state){case Yx.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Yx.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Yx.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function rS(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Yx.NONE&&(e.preventDefault(),this.dispatchEvent(Hx),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ux))}function iS(e){this.enabled!==!1&&this._handleKeyDown(e)}function aS(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Xn.ROTATE:if(this.enableRotate===!1){this.state=Yx.NONE;break}this._handleTouchStartRotate(e),this.state=Yx.TOUCH_ROTATE;break;case Xn.PAN:if(this.enablePan===!1){this.state=Yx.NONE;break}this._handleTouchStartPan(e),this.state=Yx.TOUCH_PAN;break;default:this.state=Yx.NONE}break;case 2:switch(this.touches.TWO){case Xn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Yx.TOUCH_DOLLY_PAN;break;case Xn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Yx.TOUCH_DOLLY_ROTATE;break;default:this.state=Yx.NONE}break;default:this.state=Yx.NONE}this.state!==Yx.NONE&&this.dispatchEvent(Hx)}function oS(e){switch(this._trackPointer(e),this.state){case Yx.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Yx.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Yx.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Yx.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Yx.NONE}}function sS(e){this.enabled!==!1&&e.preventDefault()}function cS(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function lS(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var uS={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},dS=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},fS=new gd(-1,1,1,-1,0,1),pS=new class extends gs{constructor(){super(),this.setAttribute(`position`,new is([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new is([0,2,0,0,2,0],2))}},mS=class{constructor(e){this._mesh=new Z(pS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},hS=class extends dS{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof lu?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ou.clone(e.uniforms),this.material=new lu({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new mS(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},gS=class extends dS{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},_S=class extends dS{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},vS=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new J);this._width=n.width,this._height=n.height,t=new Fa(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mr}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hS(uS),this.copyPass.material.blending=0,this.timer=new Ed}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}gS!==void 0&&(r instanceof gS?n=!0:r instanceof _S&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new J);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},yS={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},bS=class extends dS{constructor(){super(),this.isOutputPass=!0,this.uniforms=ou.clone(yS.uniforms),this.material=new uu({name:yS.name,uniforms:this.uniforms,vertexShader:yS.vertexShader,fragmentShader:yS.fragmentShader}),this._fsQuad=new mS(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Sa.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},xS=class extends dS{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new X}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},SS={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new X(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},CS=class e extends dS{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new J(256,256):new J(e.x,e.y),this.clearColor=new X(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Fa(i,a,{type:mr,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Fa(i,a,{type:mr,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Fa(i,a,{type:mr,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=SS;this.highPassUniforms=ou.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lu({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new J(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ou.clone(uS.uniforms),this.blendMaterial=new lu({uniforms:this.copyUniforms,vertexShader:uS.vertexShader,fragmentShader:uS.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new X,this._oldClearAlpha=1,this._basic=new Js,this._fsQuad=new mS(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new J(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new lu({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new J(.5,.5)},direction:{value:new J(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new lu({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};CS.BlurDirectionX=new J(1,0),CS.BlurDirectionY=new J(0,1);function wS(e=!0){let t=e,n=e,r=NaN,i=[];return{get calibrating(){return n},get enabled(){return t},disable(){t=!1,n=!1},frame(e){if(!n)return;let a=e-r;if(r=e,!(a>0)||(i.push(a),i.length<14))return;n=!1;let o=i.slice(2).sort((e,t)=>e-t);t=o[Math.floor(o.length/2)]<=42}}}var TS={length:6.4,width:3.6,px:[256,144]},ES=`
uniform sampler2D map;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  // 九點高斯
  float a = texture2D(map, vUv).r * 0.2270270270;
  a += (texture2D(map, vUv + dir * 1.3846153846).r + texture2D(map, vUv - dir * 1.3846153846).r) * 0.3162162162;
  a += (texture2D(map, vUv + dir * 3.2307692308).r + texture2D(map, vUv - dir * 3.2307692308).r) * 0.0702702703;
  gl_FragColor = vec4(a, a, a, 1.0);
}`,DS=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;function OS(e){let[t,n]=TS.px,r=()=>new Fa(t,n,{depthBuffer:!0,minFilter:ir,magFilter:ir}),i=r(),a=r(),o=new gd(-TS.length/2,TS.length/2,TS.width/2,-TS.width/2,.1,10);o.position.set(0,5,0),o.up.set(0,0,-1),o.lookAt(0,0,0);let s=new Js({color:16777215,side:2}),c=new So;c.overrideMaterial=s;let l=new lu({uniforms:{map:{value:null},dir:{value:new J}},vertexShader:DS,fragmentShader:ES,depthTest:!1,depthWrite:!1}),u=new Z(new Ql(2,2),l);u.frustumCulled=!1;let d=new sd,f=(r,i,a,o)=>{l.uniforms.map.value=r.texture,l.uniforms.dir.value.set(a/t,o/n),e.setRenderTarget(i),e.render(u,d)},p=new Js({color:0,alphaMap:i.texture,transparent:!0,opacity:.88,depthWrite:!1,fog:!1}),m=new Z(new Ql(TS.length,TS.width),p);m.rotation.x=-Math.PI/2,m.position.y=.006;let h=0;return{mesh:m,get updates(){return h},update(t,n){let r=t.parent,s=n?.visible;n&&(n.visible=!1),c.add(t);let l=e.getRenderTarget(),u=e.getClearColor(new X),d=e.getClearAlpha();e.setClearColor(0,1),e.setRenderTarget(i),e.clear(),e.render(c,o),f(i,a,2,0),f(a,i,0,2),f(i,a,3,0),f(a,i,0,3),e.setRenderTarget(l),e.setClearColor(u,d),c.remove(t),r?.add(t),n&&s!==void 0&&(n.visible=s),h++},dispose(){i.dispose(),a.dispose(),s.dispose(),l.dispose(),u.geometry.dispose(),m.geometry.dispose(),p.dispose()}}}var kS=[[10,.55,0,4.6,0,Math.PI/2,0,16],[10,.4,0,4.4,2.6,Math.PI/2,0,11],[10,.4,0,4.4,-2.6,Math.PI/2,0,11],[9,2.4,0,2,7,0,Math.PI,2.2],[9,2.4,0,2,-7,0,0,2.2],[11,.2,0,1.3,6.6,0,Math.PI,13],[11,.2,0,1.3,-6.6,0,0,13],[5,2,9,2.2,0,0,-Math.PI/2,1.2],[5,2,-9,2.2,0,0,Math.PI/2,1.2]];function AS(){let e=new So,t=[],n=(n,r)=>{t.push(n,r);let i=new Z(n,r);return e.add(i),i},r=n(new ul(26,10,26),new Js({color:658448,side:1}));r.position.y=4.9;for(let[e,t,r,i,a,o,s,c]of kS){let l=new Js({side:2});l.color.setScalar(c);let u=n(new Ql(e,t),l);u.position.set(r,i,a),u.rotation.set(o,s,0)}return{scene:e,dispose:()=>t.forEach(e=>e.dispose())}}function jS(e){let t=new ff(e),n=AS(),r=t.fromScene(n.scene,.03).texture;return n.dispose(),t.dispose(),r}var MS={default:{theta:.95,phi:1.27},front:{theta:1.3,phi:1.36},rear:{theta:-1.05,phi:1.27},side:{theta:.12,phi:1.44},top:{theta:1.15,phi:.98}},NS={strength:.45,radius:.3,threshold:.05,scale:.5,mix:.4},PS=class extends dS{scene;camera;hide;depthOnly=new Js({colorWrite:!1,side:2});constructor(e,t,n){super(),this.scene=e,this.camera=t,this.hide=n,this.needsSwap=!1}render(e,t,n){let{scene:r,camera:i}=this,[a,o,s,c,l]=[r.background,r.fog,i.layers.mask,e.autoClear,r.overrideMaterial],u=this.hide.map(e=>e.visible);for(let e of this.hide)e.visible=!1;e.setRenderTarget(n),e.setClearColor(0,1),e.clear(),e.autoClear=!1,r.background=null,r.fog=null,r.overrideMaterial=this.depthOnly,i.layers.set(0),e.render(r,i),r.overrideMaterial=null,i.layers.set(1),e.render(r,i),r.overrideMaterial=l,this.hide.forEach((e,t)=>e.visible=u[t]),i.layers.mask=s,r.background=a,r.fog=o,e.autoClear=c}dispose(){this.depthOnly.dispose()}},FS={uniforms:{tDiffuse:{value:null},tBloom:{value:null},mixAmount:{value:NS.mix}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform sampler2D tBloom; uniform float mixAmount; varying vec2 vUv; void main() { gl_FragColor = texture2D(tDiffuse, vUv) + vec4(texture2D(tBloom, vUv).rgb * mixAmount, 0.0); }`},IS=35,LS=new Y(0,.55,0);function RS(e,t){let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`),i=r.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,e),i.addColorStop(1,t),r.fillStyle=i,r.fillRect(0,0,128,128);let a=new ol(n);return a.colorSpace=xi,a}function zS(e){let t=new th({canvas:e,antialias:!0});t.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),t.toneMapping=4,t.toneMappingExposure=1.05;let r=new So;r.background=new X(461069);let i=new xo(461069,11,24);r.fog=i,r.environment=jS(t),r.environmentIntensity=1;let a=new $u(14674687,1712169,.55);r.add(a);let o=new vd(16777215,1.9);o.position.set(2,6,3);let s=new vd(16747038,3);s.position.set(-5,2.2,-4),r.add(o,s);let c=new Z(new dl(16,48),new Js({color:1317410}));c.rotation.x=-Math.PI/2,r.add(c);let l=(e,t,n,r)=>{let i=new Z(new Ql(t,n),new Js({map:e,transparent:!0,depthWrite:!1,blending:r?2:1,fog:!1}));return i.rotation.x=-Math.PI/2,i},u=OS(t),d=!0,f=l(RS(`rgba(255,138,30,0.16)`,`rgba(255,138,30,0)`),7,7,!0);f.position.set(-2.6,.004,-2.4),r.add(u.mesh,f);let p=RS(`rgba(170,190,225,0.2)`,`rgba(170,190,225,0)`),m=[];for(let[e,t]of[[0,2.2],[2.6,1.5],[-2.6,1.5]]){let n=l(p,15,t,!0);n.position.set(0,.002,e),r.add(n),m.push(n)}for(let e of[-1.55,1.55]){let t=new Z(new Ql(5.6,.1),new Js({color:4871266}));t.rotation.x=-Math.PI/2,t.position.set(0,.003,e),r.add(t)}let h=[],g=RS(`rgba(255,177,90,0.9)`,`rgba(255,177,90,0)`);for(let[e,t,n,i]of[[-9,4.2,-8,2.6],[-2,4.6,-12,2.2],[7,4.4,-10,2.4]]){let a=new Vs(new Ds({map:g,blending:2,depthWrite:!1,fog:!1}));a.position.set(e,t,n),a.scale.setScalar(i),r.add(a),h.push(a)}let _=new dd(IS,1,.1,80),v=new Zx(_,e);v.target.copy(LS),v.enablePan=!1,v.minPolarAngle=.5,v.maxPolarAngle=1.5,v.rotateSpeed=.8;let y=e=>new Fa(1,1,{type:mr,samples:e}),b=new vS(t,y(0));b.renderToScreen=!1,b.addPass(new PS(r,_,h)),b.addPass(new CS(new J(1,1),NS.strength,NS.radius,NS.threshold));let x=new vS(t,y(4));x.addPass(new xS(r,_));let S=new hS(FS,`tDiffuse`);S.uniforms.tBloom.value=b.readBuffer.texture,x.addPass(S),x.addPass(new bS);let C=wS(t.capabilities.isWebGL2&&(t.extensions.has(`EXT_color_buffer_half_float`)||t.extensions.has(`EXT_color_buffer_float`))),w=jy(),T=null,E={top:0,right:0,bottom:0,left:0},D=0,O=0,k=0,A=null,j=null,M=10,N=1,P=!1,F=[],I=!1,ee=!1;function L(){!k&&!I&&(k=requestAnimationFrame(te))}function te(e){k=0;let n=!1;if(A){let t=Math.min(1,(e-A.start)/180);A.obj.scale.setScalar(.96+.04*t),t<1?n=!0:A=null}if(j){let t=Math.min(1,(e-j.start)/700),r=t*t*(3-2*t),i=new Bd(M*N,j.from.phi+(j.to.phi-j.from.phi)*r,j.from.theta+(j.to.theta-j.from.theta)*r);_.position.setFromSpherical(i).add(LS),_.lookAt(LS),t<1?n=!0:(j=null,v.update())}if(d&&T){let e=A?.obj.scale.x;A?.obj.scale.setScalar(1),u.update(T,T.getObjectByName(`underglow`)),A&&e!==void 0&&A.obj.scale.setScalar(e),d=!1}if(C.enabled){if(b.render(),x.render(),!ee){ee=!0;let e=t.getContext();e.getError()!==e.NO_ERROR&&(C.disable(),t.setRenderTarget(null),t.render(r,_))}}else t.render(r,_);C.calibrating&&T&&(C.frame(e),n=!0);for(let e of F)Dy(e);F=[],n&&L()}function R(){return new Bd().setFromVector3(_.position.clone().sub(LS))}function ne(e){if(!D||!O)return;let t=Math.max(120,D-E.left-E.right),n=Math.max(120,O-E.top-E.bottom),r=Math.tan(pa.degToRad(IS/2));P&&(N=pa.clamp(R().radius/M,.6,1.4)),M=1.6+Math.max(4.1*O/(2*r*t),2.3*O/(2*r*n)),i.near=M+3,i.far=M+14,v.minDistance=M*.6,v.maxDistance=M*1.4;let a=e&&P?R():new Bd(M,MS.default.phi,MS.default.theta);a.radius=M*N,P=!0,_.position.setFromSpherical(a).add(LS),_.aspect=D/O,_.setViewOffset(D,O,(E.right-E.left)/2,(E.bottom-E.top)/2,D,O),_.updateProjectionMatrix(),v.update()}return v.addEventListener(`change`,L),v.addEventListener(`start`,()=>{j=null}),document.addEventListener(`visibilitychange`,()=>{document.hidden||L()}),e.addEventListener(`webglcontextrestored`,()=>{r.environment?.dispose(),r.environment=jS(t),d=!0,L()}),setInterval(()=>{!document.hidden&&w.tick()&&L()},320),{setBuild(e,t){w.draw(e);let n=Ty(e,{plateMap:w.texture});T&&(r.remove(T),F.push(T)),T=n,r.add(T),d=!0;let i=t&&T.getObjectByName(`slot:${t}`);A=i?{obj:i,start:performance.now()}:null,L()},setInsets(e){E=e,ne(!0),L()},focus(e,t=!1){let n=R(),r=MS[e],i=r.theta;for(;i-n.theta>Math.PI;)i-=Math.PI*2;for(;i-n.theta<-Math.PI;)i+=Math.PI*2;t||=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,j={from:n,to:new Bd(n.radius,r.phi,i),start:performance.now()-(t?700:0)},L()},resize(){let n=e.clientWidth,r=e.clientHeight;if(n===D&&r===O)return;D=n,O=r,t.setSize(n,r,!1);let i=t.getPixelRatio();x.setPixelRatio(i),x.setSize(n,r),b.setPixelRatio(i*NS.scale),b.setSize(n,r),ne(!0),k&&cancelAnimationFrame(k),te(performance.now())},setPaused(e){I=e,I||L()},setMood(e){let l=n(e);r.background.setHex(l.background),i.color.setHex(l.background),a.color.setHex(l.hemi.sky),a.groundColor.setHex(l.hemi.ground),a.intensity=l.hemi.intensity,o.color.setHex(l.key.color),o.intensity=l.key.intensity,s.color.setHex(l.rim.color),s.intensity=l.rim.intensity,c.material.color.setHex(l.floor),t.toneMappingExposure=l.exposure;let u=(e,[t,n,r],i)=>{let a=e[0].map,o=RS(`rgba(${t},${n},${r},${i})`,`rgba(${t},${n},${r},0)`);for(let t of e)t.map=o;a?.dispose()};u([f.material],l.pool,.16),u(m.map(e=>e.material),l.band,.2),u(h.map(e=>e.material),l.lamp,.9),L()},snapshot(){return k&&cancelAnimationFrame(k),te(performance.now()),new Promise(t=>e.toBlob(t,`image/png`))}}}function $(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))e===`class`?r.className=String(n):typeof n==`boolean`?r.toggleAttribute(e,n):r.setAttribute(e,String(n));return r.append(...n),r}var BS={gloss:`亮面`,matte:`消光`,pearl:`珠光`,metallic:`金屬漆`,satin:`緞面`,chameleon:`變色龍`},VS=[`#e8e8ea`,`#101216`,`#c8102e`,`#ffd23f`,`#1f4fd8`,`#0f6b4a`,`#ff8a1e`,`#6b7280`,`#7b3fc4`,`#9fd3e6`,`#5a3a22`,`#f2a7c3`];function HS(e,t,n){let r=D(e).map((r,i)=>{let a=$(`button`,{class:`card`,type:`button`,"data-id":r.id},$(`span`,{class:`card-code`},`${t}-${String(i+1).padStart(2,`0`)}`),$(`span`,{class:`card-name`},r.name));return a.addEventListener(`click`,()=>n.setPart(e,r.id)),a});return{nodes:r,sync(t){let n=h(t.carId)?.hiddenParts??[];for(let i of r){let r=i.dataset.id===t.parts[e];i.setAttribute(`aria-pressed`,String(r)),i.hidden=n.includes(i.dataset.id)}}}}function US(e,t,n,r){let i=t.map(e=>{let t=$(`button`,{class:`seg`,type:`button`},e.text);return t.addEventListener(`click`,()=>r(e.value)),t});return{el:$(`div`,{class:`row`},$(`span`,{class:`row-label`},e),$(`div`,{class:`segs`},...i)),sync(e){let r=n(e);i.forEach((e,n)=>e.setAttribute(`aria-pressed`,String(t[n].value===r)))}}}function WS(e,t,n,r,i,a,o){let s=e=>e[o],c=$(`input`,{type:`range`,min:r,max:i,step:a,"aria-label":t}),l=$(`output`,{class:`row-value`}),u=(n,r)=>{let i=$(`button`,{class:`nudge`,type:`button`,"aria-label":`${t}${n<0?`減少`:`增加`}`},r);return i.addEventListener(`click`,()=>e.session.apply({[o]:Number(c.value)+n*a})),i};return c.addEventListener(`input`,()=>e.session.apply({[o]:Number(c.value)},o)),c.addEventListener(`change`,()=>e.session.endCoalesce()),{el:$(`div`,{class:`row`},$(`span`,{class:`row-label`},t,l),$(`div`,{class:`slider`},u(-1,`−`),c,u(1,`＋`))),sync(e){let t=s(e);Number(c.value)!==t&&(c.value=String(t)),l.textContent=`${t} ${n}`}}}function GS(e,t,n,r,i={}){let a=[...i.off?[{name:i.off,hex:``}]:[],...n],o=a.map(n=>{let i=$(`button`,{class:n.hex?`swatch`:`swatch swatch-off`,type:`button`,"aria-label":`${t}：${n.name}`,title:n.name,"data-color":n.hex});return n.hex&&i.style.setProperty(`--c`,n.hex),i.addEventListener(`click`,()=>e.session.apply({[r]:n.hex})),i}),s=i.custom?$(`input`,{type:`color`,class:`swatch-custom`,"aria-label":`${t}：自訂顏色`}):null;s&&(s.addEventListener(`input`,()=>e.session.apply({[r]:s.value},r)),s.addEventListener(`change`,()=>e.session.endCoalesce()));let c=$(`output`,{class:`row-note`});return{el:$(`div`,{class:`row`},$(`span`,{class:`row-label`},t,c),$(`div`,{class:`swatches`},...o,...s?[$(`label`,{class:`swatch-label`},s,`自訂`)]:[])),sync(e){let t=e[r];for(let e of o)e.setAttribute(`aria-pressed`,String(e.dataset.color===t));s&&t&&s.value!==t&&(s.value=t),c.textContent=a.find(e=>e.hex===t)?.name??`自訂`}}}function KS(e,t){let n=(n,r)=>e.session.apply({partColors:{...e.session.current().partColors,[t]:n}},r),r=[``,...VS].map(e=>{let r=$(`button`,{class:e?`swatch`:`swatch swatch-off`,type:`button`,"aria-label":e?`${v[t]}顏色 ${e}`:`${v[t]}顏色：預設`,title:e||`預設`,"data-color":e});return e&&r.style.setProperty(`--c`,e),r.addEventListener(`click`,()=>n(e)),r}),i=$(`input`,{type:`color`,class:`swatch-custom`,"aria-label":`${v[t]}：自訂顏色`});i.addEventListener(`input`,()=>n(i.value,`tint:${t}`)),i.addEventListener(`change`,()=>e.session.endCoalesce());let a=$(`output`,{class:`row-note`}),o=$(`div`,{class:`row`},$(`span`,{class:`row-label`},`顏色`,a),$(`div`,{class:`swatches`},...r,$(`label`,{class:`swatch-label`},i,`自訂`)));return{el:o,sync(e){let n=e.partColors[t];o.toggleAttribute(`hidden`,e.parts[t]===x[t]||e.parts[t]===`sp-none`);for(let e of r)e.setAttribute(`aria-pressed`,String(e.dataset.color===n));n&&i.value!==n&&(i.value=n),a.textContent=n?``:`預設`}}}function qS(e,t,n){let r=HS(e,t,n);return{el:$(`div`,{class:`cards`},...r.nodes),sync:r.sync}}function JS(e){let t=$(`div`,{class:`stats`}),n=``;return{el:t,sync(r){let i=gn(r,e),a=JSON.stringify(i);a!==n&&(n=a,t.replaceChildren(...i.map(e=>$(`span`,{class:`stat`},e.label,$(`b`,{},e.value)))))}}}function YS(e,t,n,r,i=!1){return{id:e,label:t,view:r,build(t){let r=HS(e,n,t),a={el:$(`div`,{class:`cards`},...r.nodes),sync:r.sync},o=_.includes(e)?[KS(t,e)]:[];return i||o.length?ZS(...i?[JS(`aero`)]:[],a,...o):a}}}function XS(e,t,n,r){let i=qS(t,n,r),a=_.includes(t)?KS(r,t):null;return{el:$(`div`,{class:`form`},$(`span`,{class:`row-label`},e),i.el,...a?[a.el]:[]),sync(e){i.sync(e),a?.sync(e)}}}function ZS(...e){return{el:$(`div`,{class:`form`},...e.map(e=>e.el)),sync:t=>e.forEach(e=>e.sync(t))}}function QS(){return{id:`style`,label:`風格`,view:`default`,build(e){let t=$(`p`,{class:`preset-note`,"aria-live":`polite`}),n=(e,t)=>JSON.stringify(e)===JSON.stringify(t),r=null,i=(i,a,o)=>{let s=e.session.current();n(a,s)||confirm(`套用「${i}」會蓋掉這台車現在的改裝（車名、車牌、圈速紀錄不會動）。要套用嗎？`)&&(r=a,e.session.applyBuild(a),t.textContent=o.length?`已套用「${i}」。這台車沒有的零件換成：${o.map(e=>`${v[e.slot]}「${e.wanted}」→「${e.got}」`).join(`、`)}。不喜歡可以按「復原」。`:`已套用「${i}」。不喜歡可以按「復原」。`)},a=(e,t,n,r)=>{let i=$(`button`,{class:`card card-preset`,type:`button`},$(`span`,{class:`card-code`},e),$(`span`,{class:`card-name`},t),$(`span`,{class:`card-sub`},n));return i.addEventListener(`click`,r),i},o=yn.map((t,n)=>a(`ST-${String(n+1).padStart(2,`0`)}`,t.name,t.note,()=>{let n=En(e.session.current(),t.id);i(t.name,n.build,n.replaced)})),s=$(`div`,{class:`cards`}),c=``,l=[];return{el:$(`div`,{class:`form`},$(`div`,{class:`row-label`},`一鍵風格`),$(`div`,{class:`cards`},...o),$(`div`,{class:`row-label`},`這台車的專屬配置`),s,t),sync(u){r&&!n(r,u)&&(r=null,t.textContent=``),c!==u.carId&&(c=u.carId,l=Sn(u.carId).map((t,n)=>({id:t.id,el:a(`PK-${String(n+1).padStart(2,`0`)}`,t.name,`外觀＋性能整套`,()=>i(t.name,Dn(e.session.current(),t.id),[]))})),s.replaceChildren(...l.map(e=>e.el))),yn.forEach((e,t)=>o[t].setAttribute(`aria-pressed`,String(n(En(u,e.id).build,u))));for(let e of l)e.el.setAttribute(`aria-pressed`,String(n(Dn(u,e.id),u)))}}}}}function $S(e,t,n){return{id:`perf-${e}`,label:t,view:`default`,perf:!0,build(t){let r=N(e).map((r,i)=>{let a=$(`button`,{class:`card`,type:`button`,"data-id":r.id},$(`span`,{class:`card-code`},`${n}-${String(i+1).padStart(2,`0`)}`),$(`span`,{class:`card-name`},r.name));return a.addEventListener(`click`,()=>t.session.setPerf(e,r.id)),a}),i=JS(`perf`);return{el:$(`div`,{class:`form`},i.el,$(`div`,{class:`cards`},...r)),sync(t){for(let n of r)n.setAttribute(`aria-pressed`,String(n.dataset.id===t.perf[e]));i.sync(t)}}}}}var eC=[QS(),YS(`frontBumper`,`前保桿`,`FB`,`front`,!0),YS(`rearBumper`,`後保桿`,`RB`,`rear`,!0),YS(`sideSkirt`,`側裙`,`SS`,`side`,!0),YS(`spoiler`,`尾翼`,`SP`,`rear`,!0),YS(`hood`,`引擎蓋`,`HD`,`top`),{id:`wheel`,label:`輪圈`,view:`side`,build(e){let t=HS(`wheelStyle`,`WH`,e),n=US(`尺寸`,[15,16,17,18,19].map(e=>({value:e,text:`${e} 吋`})),e=>e.wheelSize,t=>e.session.apply({wheelSize:t})),r=GS(e,`輪圈顏色`,C,`wheelColor`,{off:`跟款式`}),i=GS(e,`卡鉗顏色`,w,`caliperColor`),a=XS(`輪胎字`,`tireLetter`,`TL`,e);return{el:$(`div`,{class:`form`},n.el,$(`div`,{class:`cards`},...t.nodes),r.el,i.el,a.el),sync(e){n.sync(e),t.sync(e),r.sync(e),i.sync(e),a.sync(e)}}}},YS(`exhaust`,`排氣`,`EX`,`rear`),{id:`paint`,label:`烤漆`,view:`default`,build(e){let t=VS.map(t=>{let n=$(`button`,{class:`swatch`,type:`button`,"aria-label":`顏色 ${t}`,"data-color":t});return n.style.setProperty(`--c`,t),n.addEventListener(`click`,()=>e.session.apply({paintColor:t})),n}),n=$(`input`,{type:`color`,class:`swatch-custom`,"aria-label":`自訂顏色`});n.addEventListener(`input`,()=>e.session.apply({paintColor:n.value},`paintColor`)),n.addEventListener(`change`,()=>e.session.endCoalesce());let r=US(`質感`,F.map(e=>({value:e,text:BS[e]})),e=>e.paintFinish,t=>e.session.apply({paintFinish:t}));return{el:$(`div`,{class:`form`},$(`div`,{class:`swatches`},...t,$(`label`,{class:`swatch-label`},n,`自訂`)),r.el),sync(e){for(let n of t)n.setAttribute(`aria-pressed`,String(n.dataset.color===e.paintColor));n.value!==e.paintColor&&(n.value=e.paintColor),r.sync(e)}}}},{id:`livery`,label:`拉花`,view:`default`,build(e){let t=qS(`livery`,`LV`,e),n=GS(e,`拉花顏色`,E,`liveryColor`,{custom:!0}),r=WS(e,`車門號碼`,`號`,0,99,1,`doorNumber`);return{el:$(`div`,{class:`form`},t.el,r.el,n.el),sync(e){t.sync(e),n.sync(e),r.sync(e),r.el.toggleAttribute(`hidden`,e.parts.livery!==`lv-roundel`),n.el.toggleAttribute(`hidden`,e.parts.livery===`lv-none`)}}}},{id:`lights`,label:`燈光`,view:`front`,build:e=>ZS(qS(`headlight`,`HL`,e),GS(e,`底盤燈`,T,`underglow`,{off:`關`}))},{id:`stance`,label:`姿態`,view:`side`,build:e=>ZS(JS(`aero`),WS(e,`車高`,`毫米`,-60,0,5,`rideHeight`),WS(e,`外傾角`,`度`,-8,0,1,`camber`))},{id:`glass`,label:`玻璃`,view:`default`,build:e=>ZS(US(`隔熱紙`,[`透明`,`淺`,`深`,`全黑`].map((e,t)=>({value:t,text:e})),e=>e.tint,t=>e.session.apply({tint:t})),XS(`前擋橫幅`,`banner`,`BN`,e))},{id:`extras`,label:`配件`,view:`default`,build:e=>ZS(JS(`aero`),XS(`車頂`,`roof`,`RF`,e),XS(`拖車鉤（預設顏色跟卡鉗）`,`towHook`,`TH`,e),XS(`擋泥板`,`mudFlap`,`MF`,e),XS(`輔助燈`,`lightPod`,`LP`,e),XS(`引擎蓋扣`,`hoodPin`,`HP`,e),XS(`後擋百葉窗`,`louver`,`RL`,e))},{id:`plate`,label:`車牌`,view:`front`,build(e){let t=HS(`plate`,`PL`,e),n=(t,n,r)=>{let i=$(`input`,{type:`text`,maxlength:n,class:`text`,"aria-label":t,autocomplete:`off`});return i.addEventListener(`input`,()=>e.session.apply({[r]:i.value},r)),i.addEventListener(`blur`,()=>{e.session.endCoalesce(),i.value=e.session.current()[r]}),{input:i,el:$(`label`,{class:`field`},$(`span`,{},t),i),key:r}},r=n(`地名`,4,`plateRegion`),i=n(`號碼`,8,`plateNumber`),a=$(`div`,{class:`fields`},r.el,i.el);return{el:$(`div`,{class:`form`},$(`div`,{class:`cards`},...t.nodes),a),sync(e){t.sync(e),a.toggleAttribute(`hidden`,e.parts.plate!==`plate-jp`);for(let t of[r,i])document.activeElement!==t.input&&t.input.value!==e[t.key]&&(t.input.value=e[t.key])}}}},$S(`engine`,`引擎`,`EN`),$S(`turbo`,`渦輪`,`TB`),$S(`tires`,`輪胎`,`TI`),$S(`suspension`,`懸掛`,`SU`),$S(`weight`,`減重`,`WT`),$S(`brakes`,`煞車`,`BR`),$S(`drivetrain`,`驅動`,`DT`)];function tC(e){return e.name||h(e.carId)?.displayName||e.carId}function nC(){try{return window.localStorage}catch{let e=()=>{throw Error(`storage blocked`)};return{getItem:e,setItem:e}}}function rC(e){let t=nC(),o=ue(t),s=Et(location.hash),c=!s||s.ok?``:s.reason===`version`?`這條分享連結是不同版本的，讀不了。`:s.reason===`car`?`這版還沒有連結裡的那台車。`:`這條分享連結讀不了。`,l=()=>history.replaceState(null,``,location.pathname+location.search),u=ut(location.hash),f=u?ct(u):null,m=u!==null&&f===null,g=new Set,_=e=>`${[...e].map(e=>h(e)?.displayName??e).join(`、`)} 的車身模型沒載到，先用簡化的車殼顯示。重新整理可以再試一次。`,v=``,y=pe(o.current()),b=$(`canvas`,{id:`stage`,"aria-label":`車子 3D 預覽，可拖曳旋轉`}),x=zS(b),S=$(`input`,{type:`text`,class:`name`,maxlength:24,"aria-label":`車名`,autocomplete:`off`}),C=(e,t)=>{let n=$(`button`,{class:`tool`,type:`button`},e);return n.addEventListener(`click`,t),n},w=C(`復原`,()=>y.undo()),T=C(`車庫`,()=>oe()),E=We(t),D=C(``,()=>{E=E===`dry`?`wet`:`dry`,Ge(t,E),O()});function O(){D.textContent=ze[E],D.setAttribute(`aria-label`,`自己開時的天氣：${ze[E]}，按一下切換（自動展示固定是晴天）`)}O();function k(e){E=e,Ge(t,E),O()}let A=C(`拍照`,()=>ve(!0)),j=$(`header`,{class:`topbar`},T,S,w,D,A,C(`分享`,()=>void ye())),M=$(`div`,{class:`notice`,role:`status`,hidden:!0}),N=$(`div`,{class:`toast`,role:`status`,"aria-live":`polite`,hidden:!0}),P=0;function F(e){N.textContent=e,N.hidden=!1,clearTimeout(P),P=window.setTimeout(()=>N.hidden=!0,2600)}let I={session:y,setPart(e,t){ee=e,y.setPart(e,t),ee=void 0}},ee,L=new Map,te=$(`div`,{class:`options`}),R=eC[0],ne=eC.map(e=>{let t=$(`button`,{class:e.perf?`cat perf`:`cat`,type:`button`},e.label);return t.addEventListener(`click`,()=>ie(e)),t}),re=$(`button`,{class:`handle`,type:`button`,"aria-label":`收合或展開零件面板`,"aria-expanded":`true`}),z=$(`section`,{class:`panel`,"aria-label":`改裝零件`},re,$(`nav`,{class:`cats`},...ne),te);re.addEventListener(`click`,()=>{re.setAttribute(`aria-expanded`,String(z.classList.toggle(`collapsed`)===!1)),Ce()});function ie(e,t=!1){R=e;let n=L.get(e.id);n||(n=e.build(I),L.set(e.id,n),te.append(n.el));for(let[t,n]of L)n.el.hidden=t!==e.id;ne.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(eC[n]===e))),n.sync(y.current()),z.classList.contains(`collapsed`)&&(z.classList.remove(`collapsed`),re.setAttribute(`aria-expanded`,`true`),Ce()),x.focus(e.view,t)}let B=$(`dialog`,{class:`garage`,"aria-label":`車庫`});function ae(){return o.active()===null?confirm(`分享來的這台車還沒存進車庫，離開就沒了。要離開嗎？`)?(l(),!0):!1:!0}function oe(){let e=$(`ul`,{class:`garage-list`});o.builds().forEach((t,n)=>{let r=$(`button`,{class:`garage-pick`,type:`button`,"aria-pressed":String(o.active()===n)},$(`span`,{class:`garage-name`},tC(t)),$(`span`,{class:`garage-car`},h(t.carId)?.displayName??t.carId));r.addEventListener(`click`,()=>{ae()&&(o.select(n),y.replace(o.current()),B.close())});let i=$(`button`,{class:`garage-del`,type:`button`,"aria-label":`刪除 ${tC(t)}`},`刪除`);i.addEventListener(`click`,()=>{if(!confirm(`確定刪除「${tC(t)}」？刪掉就回不來了。`))return;let e=o.active()===n;o.remove(n),e&&y.replace(o.current()),oe()}),e.append($(`li`,{},r,i))});let t=p.map(e=>{let t=$(`button`,{class:`tool`,type:`button`},`＋ ${e.displayName}`);return t.addEventListener(`click`,()=>{ae()&&(o.add(e.id),y.replace(o.current()),B.close())}),t}),n=$(`button`,{class:`tool`,type:`button`},`關閉`);n.addEventListener(`click`,()=>B.close());let r=$(`button`,{class:`tool`,type:`button`},`模型作者標示`);r.addEventListener(`click`,()=>Ht(d)),B.replaceChildren($(`h2`,{},`車庫`),e,$(`p`,{class:`garage-hint`},`新增一台原廠車：`),$(`div`,{class:`garage-add`},...t),r,n),B.open||B.showModal()}function se(){let e=o.problem(),n=[];if(v){let e=$(`button`,{class:`notice-btn`,type:`button`},`知道了`);e.addEventListener(`click`,()=>{v=``,se()}),n.push(v,e)}else if(m){let e=$(`button`,{class:`notice-btn`,type:`button`},`知道了`);e.addEventListener(`click`,()=>{m=!1,l(),se()}),n.push(`這條戰帖讀不出來（連結可能被截斷，或是不同版本的）。`,e)}else if(f&&u){let e=f,r=e.build.name||(h(e.build.carId)?.displayName??``),i=$(`button`,{class:`notice-btn`,type:`button`},`接受`),a=$(`button`,{class:`notice-btn`,type:`button`},`不要`),o=()=>{f=null,l(),se()};i.addEventListener(`click`,()=>{if(be.disabled)return F(`車子還在載入，等一下再按一次`);ft(t,u),o(),k(e.weather),Se(e.trackId,e)}),a.addEventListener(`click`,o),n.push(`收到戰帖：${Ne(e.trackId).name}・${ze[e.weather]} ${gt(e.ghost.ticks)}（${r}）`,i,a)}else if(c){let e=$(`button`,{class:`notice-btn`,type:`button`},`知道了`);e.addEventListener(`click`,()=>{c=``,l(),se()}),n.push(`${c}你自己的車庫沒有被動到。`,e)}else if(o.active()===null){let e=$(`button`,{class:`notice-btn`,type:`button`},`存進我的車庫`);e.addEventListener(`click`,()=>{o.keepPreview(),l(),se(),F(o.problem()?`還沒存進去，請看上方說明`:`已存進車庫`)}),n.push(`這是分享來的車，還沒存。`,e)}else if(e?.kind===`unavailable`)n.push(`這台裝置無法存檔，關掉網頁後改裝會消失。`);else if(e?.kind===`save-failed`)n.push(`剛剛沒存成功（儲存空間可能滿了）。`);else if(e?.kind===`unreadable`){let t=e.status===`newer`?`舊存檔是較新版本存的，這版讀不了`:e.status===`corrupt`?`舊存檔讀不了`:`舊存檔裡有 ${e.dropped} 台車這版讀不了`,r=e.backedUp?`原始資料已備份。`:`而且備份失敗，繼續存檔會永久蓋掉它。`,i=$(`button`,{class:`notice-btn`,type:`button`},`我知道了，繼續存檔`);i.addEventListener(`click`,()=>{o.confirmOverwrite(),se()}),n.push(`${t}。${r}現在的改裝還沒存。`,i)}let r=n.map(e=>typeof e==`string`?e:e.textContent).join(`|`);M.dataset.key!==r&&(M.dataset.key=r,M.replaceChildren(...n),M.hidden=n.length===0,Ce())}async function ce(){let e=await x.snapshot();if(!e)return F(`拍照失敗`);await Ft(e,F)}let le=!1,de=i(t);x.setMood(de);let fe=[[`左前`,`default`],[`正側`,`side`],[`車尾`,`rear`],[`車頭`,`front`],[`俯視`,`top`]],me=$(`button`,{class:`photo-btn`,type:`button`}),he=()=>{me.textContent=`燈光：${n(de).name}`,me.setAttribute(`aria-label`,`車庫燈光：${n(de).name}，按一下換下一種`)};he(),me.addEventListener(`click`,()=>{de=r(de),a(t,de),x.setMood(de),he()});let ge=$(`button`,{class:`photo-btn photo-shutter`,type:`button`,"aria-label":`拍照並存成圖片`},`快門`);ge.addEventListener(`click`,()=>void ce());let _e=$(`button`,{class:`photo-btn`,type:`button`},`完成`);_e.addEventListener(`click`,()=>ve(!1));let V=$(`div`,{class:`photo-bar`,role:`toolbar`,"aria-label":`拍照模式`,hidden:!0},$(`div`,{class:`photo-row`},...fe.map(([e,t])=>{let n=$(`button`,{class:`photo-btn`,type:`button`},e);return n.addEventListener(`click`,()=>x.focus(t)),n})),$(`div`,{class:`photo-row`},me,ge,_e));function ve(t){le=t,e.classList.toggle(`photo`,t),V.hidden=!t,Ce(),t?ge.focus():(x.focus(R.view),A.focus())}window.addEventListener(`keydown`,e=>{e.key===`Escape`&&le&&ve(!1)});async function ye(){await It(Tt(wt(location.href,Ot()),y.current()),F,`連結已複製，貼給對方就能看到這台車`)}let be=$(`button`,{class:`go`,type:`button`},`出發`),H=$(`button`,{class:`go-daily`,type:`button`},`今日挑戰`);H.addEventListener(`click`,()=>{W||Bx(e,t,{now:()=>Date.now(),share:e=>void Lt(e,F),prepare:e=>(Sg(e.carId)?xg(e.carId).catch(()=>!1):Promise.resolve(!0)).then(e=>{e||F(`車身模型沒載到，先用簡化的車殼跑`)}),start(n,r,i,a){{if(W)return a();W=!0,y.endCoalesce(),x.setPaused(!0),e.classList.add(`driving`);let o=()=>{W=!1,e.classList.remove(`driving`),x.setPaused(!1),Ce(),a()},s=kx(t);n.mode===`drag`?mx(e,r,s,o):xb(e,r,s,o,n.weather,n.mode,{targets:zn(i),tag:`今日挑戰・成績另計`,noChallenge:!0})}}},()=>H.focus())});let xe=$(`div`,{class:`go-row`},H,be),U=$(`p`,{class:`body-loading`,role:`status`});U.hidden=!0;let W=!1;be.addEventListener(`click`,()=>{if(W)return;W=!0,y.endCoalesce(),x.setPaused(!0),e.classList.add(`driving`);let n=()=>{W=!1,e.classList.remove(`driving`),x.setPaused(!1),Ce(),be.focus()};zb(e,y.current(),t,n,r=>r===`drag`?mx(e,y.current(),t,n):xb(e,y.current(),t,n,E,r),E)});function Se(n,r){W||(W=!0,y.endCoalesce(),x.setPaused(!0),e.classList.add(`driving`),xb(e,y.current(),t,()=>{W=!1,e.classList.remove(`driving`),x.setPaused(!1),Ce(),be.focus()},E,n,{accepted:r}))}function Ce(){if(W)return;x.resize();let e=z.getBoundingClientRect(),t=window.innerWidth,n=b.clientHeight;if(le){xe.style.bottom=``,x.setInsets({top:0,right:0,bottom:Math.max(0,n-V.getBoundingClientRect().top),left:0});return}let r=j.getBoundingClientRect().bottom+(M.hidden?0:M.offsetHeight);xe.style.bottom=e.width>t*.9?`${Math.max(0,n-e.top)+12}px`:``,e.width>t*.9?x.setInsets({top:r,right:0,bottom:Math.max(0,n-e.top),left:0}):e.left<10?x.setInsets({top:r,right:0,bottom:0,left:e.right}):x.setInsets({top:r,right:Math.max(0,t-e.left),bottom:0,left:0})}let we=``;function Te(){let e=y.current();o.update(e);let t=JSON.stringify({...e,name:``});for(let t of g)t!==e.carId&&g.delete(t);let n=Sg(e.carId)&&!g.has(e.carId);if(U.hidden=!n,be.disabled=n,n){U.textContent=`${h(e.carId)?.displayName??``} 載入中…`;let t=e.carId;xg(t).then(e=>{e||(g.add(t),v=_([t])),Te()})}else t!==we&&(we=t,x.setBuild(e,ee));L.get(R.id)?.sync(e),w.disabled=!y.canUndo(),S.placeholder=h(e.carId)?.displayName??`車名`,document.activeElement!==S&&S.value!==e.name&&(S.value=e.name),se()}S.addEventListener(`input`,()=>y.apply({name:S.value},`name`)),S.addEventListener(`blur`,()=>{y.endCoalesce(),S.value=y.current().name}),e.append(b,U,j,M,z,xe,V,N,B),o.swapped&&F(`車庫裡有 ${o.swapped} 個零件現在裝不上，已換成裝得上的`),s?.ok&&(o.preview(s.build),y.replace(s.build),s.warnings.length&&F(`有 ${s.warnings.length} 個零件這台車裝不上，已換成裝得上的`)),y.subscribe(Te),Ce(),ie(R,!0),Te(),new ResizeObserver(Ce).observe(z),window.addEventListener(`resize`,Ce),document.fonts?.addEventListener(`loadingdone`,()=>{Sg(y.current().carId)||x.setBuild(y.current())}),window.addEventListener(`hashchange`,()=>{(Et(location.hash)||ut(location.hash))&&location.reload()})}var iC=document.getElementById(`app`);Dt({prod:!0,supported:`serviceWorker`in navigator,secure:window.isSecureContext,native:Ot()});function aC(){try{let e=document.createElement(`canvas`);return!!(e.getContext(`webgl2`)||e.getContext(`webgl`))}catch{return!1}}function oC(e){let t=document.createElement(`p`);t.className=`fallback`,t.textContent=e,iC.replaceChildren(t)}if(!aC())oC(`這個瀏覽器沒有開啟 3D 繪圖功能（WebGL），所以畫不出車子。請換用新版的 Chrome 或 Safari。`);else try{rC(iC)}catch(e){console.error(e),oC(`車庫開不起來。請重新整理一次；還是不行的話，換一個瀏覽器試試。`)}