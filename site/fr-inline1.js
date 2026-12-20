
(function(){
"use strict";
var R=JSON.parse(document.getElementById('data').textContent).map(function(d){
  return {
    name:d.n, sub:d.s||'', date:d.d||'', year:d.y, m:d.m||0, page:d.p||'',
    groups:(d.g||[]).map(function(g){return {label:g[0],items:g[1]};}),
    steps:d.t||[], tip:d.tip||[], note:d.note||'', link:d.l, extra:d.x||'',
    servings:d.v||'', time:d.tm||'',
    sort:d.d||('2026-0'+(d.m||1)+'-01'),
    code:(d.l.match(/instagram\.com\/(?:reel|p)\/([\w-]+)/)||[])[1]||''
  };
});
/* Instagram reel views as of 2026-12-19 (885/886 recipes) */
var IG_VIEWS={"DhHBPs9IiMq":272308,"DhB2rB7ow2F":794954,"Dg_S5opoNGl":1668242,"Dg8ufibo5M7":1015595,"Dg1A6ppopUU":1624715,"Dgyb3HkophS":1493851,"DgtQvQbspfA":3783083,"Dgqs0b-IyAz":1656542,"Dgi_cdHsYyn":1630835,"DggZbCasoPP":2322948,"Dgd1XIRMJJy":1935684,"DgbQ3WxMrzd":1195675,"DgJNZNdoRML":2115342,"DgGoLozyhAn":3070056,"DgBhmOBoRhs":3830686,"DflKXe0BzrG":2148288,"DfgB9FRBNPU":1482518,"Dfa5fnDBcm9":2511428,"DfVt6Ashy2D":1382229,"DfTIuffhO2i":2631290,"DfDr_67Bz4p":1620010,"DfBHWcLBkIU":1555977,"De-iiD9BIyt":2762956,"De5ZJ_shhiM":9559081,"DexrYdFhJd7":7278905,"Dep8bVzh8I2":1802877,"DenXmpghMzv":2965483,"DeiNXB3hy2-":1922618,"Defp5lYBmKG":3463624,"DeX6UMRBUJN":1473323,"DeVVXRiB5Oj":1461874,"DeSw-KEBpY9":2300249,"DeQNI0thFWz":1876218,"DeLDmDEhQt0":2025336,"DeF7i0XhRDe":1417333,"DeAyYljhXix":1331483,"Dd-MeHSBCT7":1553384,"Dd7nr0JBj8p":3165306,"Ddz4gKpBEB1":1946545,"Ddpld02BtXC":1166311,"DdnBDkMBcun":1402660,"Ddh4RakhsSL":2219254,"DdfRkxWBxTu":1113658,"DdcuSVuheFk":1870136,"DdXlP7ohlKs":1266813,"DdSZsrgBOC9":2647248,"DdKtspQBx2C":2505707,"DdIIhebhT4K":1264454,"DdC-x0KB9Rf":1375137,"DdAYM8mhNSM":2306944,"Dc9z1jSh_pj":2256443,"Dc4qnvgBU48":1598662,"Dc2FHS9hnJd":3465371,"DczhK6phASE":1482521,"DcuW0aNhYOr":2978720,"Dcrzs1DypxC":1213379,"DcmpizQBHnb":1596506,"DckD1XHh-dJ":3384291,"DchfSzDBSQ_":2191505,"DccVVN3BVVz":1120722,"DcZxgscB4Uq":4013971,"DcUnxEChTmj":1616638,"DcSBjXwBMKI":4085714,"DcPdQzNhMa9":1019849,"DcAA8qgBYf0":2198164,"Db636tthF9B":1521287,"Db4Tkryhxpd":1469667,"Db1sqQThsi4":1494768,"DbzH7GkBa5F":1286888,"DbwmLozBJAy":1063078,"Dbra7xjhtZX":1804140,"Dbo2yNChTly":727868,"DbmQud2BJTm":3152799,"DbURsOVBsJJ":2082634,"DbPGuXjhs7A":2260346,"DbJ8IUxBmhe":1685607,"DbHXVQ8BeTp":1467649,"DbEzmQDhHob":1986495,"DbCN_lLB8Bx":1398239,"Da_qDKdhN8_":1837202,"Da6f8xIBKnB":2300875,"Da37xzUh4sA":2035593,"Da1XZ-RBfky":1390698,"DawMWfqBGt-":1248828,"DatogAXBdKs":1409899,"DarEKRMhtI2":2411264,"Daoc_dtBTQY":1004466,"DajVZUsB2SB":1135119,"Dagwp7ABukI":1247276,"DaeKwXBhy61":1031372,"DaZAp_uBRHW":1684026,"DaWdiRUBHNT":1186031,"DaRTtFuBDRB":4902312,"DaOtdhqhi8X":1028124,"DaMIgBSBCl1":1263279,"DaJjD3iBTAZ":2471976,"DaHAQTUhWL0":2360395,"DaB6gTJBsvg":1881832,"DZ_SH6JB08K":1231360,"DZ6IDk4Br26":1345430,"DZ3ixfthuRx":1606820,"DZyaDHnBM4X":2574849,"DZtPA1rhCVB":2169767,"DZqqaGRhH5b":1436100,"DZlgEbJh4QI":1212773,"DZdy0-ghn5u":1719362,"DZYn6aiBu5m":1481915,"DZWEGb8BIcB":1774583,"DZTe16LhWi_":1767508,"DZQ7spuBr4z":2711661,"DZOVcMkBLG0":1875735,"DZJLWeWBw0G":1449935,"DZGnVUfB3U6":3217110,"DY8UXfphqSQ":1556928,"DY3IrPJhr1R":1261393,"DY0mRAYBUCq":3427959,"DYyCjpbh_Fc":1542941,"DYs3n7Nh-h1":4578238,"DYqTmXHBuW4":1316822,"DYgBXtHhGhB":2509443,"DYa2IQ6Bu00":2157714,"DYTITzRhGSd":2029670,"DYN9s_XhL_E":1985076,"DYLaWu2B0rw":1744095,"DYI1SxnhMCQ":1023880,"DYDrz67BaFm":1006689,"DYBGw5Kyvum":1346353,"DX-hf9ZB42S":1508187,"DX5ZrrIhTFB":1517674,"DX2zrOvBzqG":1204657,"DXxovYMBpvU":1530905,"DXsgYpVAYb-":2336541,"DXp8EfYgVen":1943620,"DXkyPLmAWz3":925233,"DXfmj5yAcJd":1765526,"DXdD2ZDgRHC":1758224,"DXaeV9rASlQ":3365181,"DXVUbCRgSN6":1848538,"DXQL6niAfbU":2889458,"DXLB5qOgVI3":11013130,"DXIdEpAAW9U":1151094,"DXDTRLpgdQ7":1730252,"DXAwVHKgTzX":2031262,"DW7lfG_AUys":9500247,"DW5AQxhgb9p":3747820,"DW2apGQgUD4":1643400,"DWz2nJlAR1L":1938330,"DWuvEzYgdUv":1885597,"DWpjviqgTwv":1636991,"DWh1zPgAZpU":1448190,"DWfPl5WksiU":1565928,"DWcquHMgSE2":2472961,"DWXhR70gWAl":1360364,"DWU81cVAT0F":2760430,"DWSW-zGgawV":2625440,"DWNOdoXAT9G":2254867,"DWDvszHDIuz":1547830,"DWFgMvRgWSM":1704277,"DWAWNmiAdNP":1476609,"DV9w6H6gXoc":1955479,"DV7NYnTgYJI":1623883,"DV2DWKqgcvI":2402550,"DVzd3ppgRPv":2489644,"DVuUXddAV29":1572692,"DVqdmPdDOiI":1156870,"DVrvcn9gRZJ":8688015,"DVmnIQ1gZ20":13891683,"DVhbwg-gWj9":1328848,"DVe4owmgToM":1897237,"DVcSY0ZksE5":1379634,"DVPdiJrEsxB":1525478,"DVKTqJjEpJm":1232075,"DVHtTL0Em03":2294867,"DVFILOOEue3":1582563,"DU_8pVHEjRU":1305728,"DU9a7SuksMD":972822,"DU62C3FEt0n":1611001,"DU4RWVpEpI9":1668193,"DUwlMx6EpiV":2648975,"DUrY7aykvyV":6431879,"DUozo2vEsa6":1664274,"DUmP-bDkm5b":2655731,"DUhGRtNkkBc":1192589,"DUb8v3SkmKo":2350738,"DUZXXdvEgEN":1314377,"DUWyXbskiHH":1466153,"DURpqLDEgDI":1149415,"DUJ7HXYkt9p":1703888,"DUEyOYvkgrt":1404157,"DUCMWmNEiFF":3746244,"DT_nZNLkhNu":1907268,"DT9Cm2BEgQi":1513987,"DT1Ux5OEhee":1635875,"DTywRoCkn-m":1320105,"DTtl8sBkpOh":3190726,"DTrBKIyksBK":1097298,"DTl3dFNkv-x":2352000,"DTguPXUEq8C":5264489,"DTbkSn3kn3T":1984430,"DTZAEb8Eutn":1301427,"DTT3oeykuDg":1289245,"DTOsxwWEuAQ":2014126,"DTMH_IcEmbH":2070949,"DTJjj0HEpwR":1438375,"DTG-hXMkkBk":1555638,"DTEZ1YGko1E":7088189,"DS_QwpcEjeL":1798973,"DS6FZGlEpKU":1622578,"DS3ikr3Err7":1625702,"DS08J9UElnV":3602428,"DStOIwOkutS":4874581,"DSoGS-6kp7A":1589992,"DSlgQ2SkltM":2756636,"DSi77YIkvL1":2140086,"DSbNIX8EuVp":1885175,"DSYnn3tEgwO":2445071,"DSWDidVEmT-":2273618,"DSTds_lkpZm":3099710,"DSQ3-PGkh4W":1299263,"DSOXIAqEjkc":1492304,"DSJKMAHEvEH":1734809,"DSGmaS1kp-v":6222491,"DSBbzoPkuQO":1582953,"DR-28_PEhuR":13077275,"DR3Js3Rkrxz":1623327,"DR0mSx4koyn":1111981,"DRvcrk4kmsU":2305577,"DRs38ggkl8P":1385927,"DRns_h7kjVU":1727898,"DRioyjSAYg1":1959032,"DRdaEQVEoy_":1757762,"DRa0vuCEs3W":1721697,"DRYQFfvkhAJ":1588729,"DRTG0s7EgZb":1878408,"DRN89AiElYa":2416671,"DRLYx5kkrO8":1389474,"DRIz0-KEnqt":2895142,"DRBFcZjEvgP":1732284,"DQ-gQB9EnWS":1837272,"DQ5YBMhkv34":3249937,"DQvDVTREq5Z":1126302,"DQseqQaErwX":1288561,"DQp5xxEEtL6":3407164,"DQnVHINEk7c":1463022,"DQiLYq_Eoc_":2220807,"DQadLNrkkUQ":1291007,"DQX4_nrEmPW":1161752,"DQVTYiUEqXG":8856415,"DQQJONEEnYL":1671623,"DQLAgPZkr3q":1368452,"DQF2oWvEkaC":1822771,"DQDSBSqErbJ":2535590,"DQAsyDuEvPa":1248559,"DP7iHhiEgNO":6030251,"DP494WTkofK":1531608,"DP2Za3hkpOr":5516102,"DPxPcHVkp0V":2760472,"DPup1xDko6I":2499438,"DPm9q_sAbX-":2555186,"DPkYX_bgZfr":6029658,"DPhxPJugX5U":2493345,"DPSWBlxjI_0":3046463,"DPNL19Sktdh":1764451,"DPKmmbDkojL":4608247,"DPC3l_GEiCA":1780154,"DPAUNn8kr6r":7401166,"DO9vQGmEthE":3012879,"DO7LczUEqyx":3320830,"DO4nuPrkr_G":3803447,"DO2CNRhEqrv":5420278,"DOuTTZdki2a":5945622,"DOpJo2BkgPj":45515590,"DOmrH-tgdWe":1929255,"DOe23cWktwl":4515922,"DOcP_-rElIf":5049054,"DOZqwSzEgVd":4045435,"DOXG0BIEraf":2593745,"DOUihCcEiKg":3257943,"DOR7uebkgcQ":5543349,"DOKP1gAEqFd":1919535,"DOHp5k-ErWQ":1686918,"DOFEPYGEria":1334431,"DOCgamdEkhi":987679,"DN_8d3yEg2i":2335946,"DN6yUrvkgun":2099441,"DN4NZkWEh7n":3166815,"DN1oXhX5Db3":7637097,"DNzDeR-5OsA":4628934,"DNjorjHygHR":1850581,"DNedSlJy-qO":1502327,"DNb54jLSlUs":3512813,"DNWuvwiycHH":2966682,"DNUJ9VWyzyc":1847202,"DNEtkRxBLQ-":6412460,"DM9ATEnBNb1":2789548,"DM33jN1haKc":2335671,"DMys3WdhSbE":2364659,"DMthlTsBVJ4":1562148,"DMq9jo4h2Fz":3842407,"DMocfLTBhec":3181710,"DMgqcQLBQAh":4287065,"DMbhyVtBCVG":6729355,"DMY8oaYScfN":4004078,"DMWWUOYBrkV":2194461,"DMOoxeThauN":2622173,"DMMFHSshg8n":2307089,"DMJeH6whs7F":2324487,"DMEWIFihCwn":2329746,"DMByk9kBJqa":2736661,"DL8ntuRBELu":2568097,"DL6B9pwhH9Y":1867292,"DL04ycyBXHz":2634693,"DLvu_LHBufz":2041293,"DLtKp_3hY1S":1433251,"DLn_2m8hqXc":1769322,"DLi27ZDBXA0":2286648,"DLgQ3JlB42a":2957615,"DLdvnD8BQrW":2928690,"DLbIUtyB1dS":1792779,"DLYjKHNB0gF":2731247,"DLTYsCfhnHQ":2274148,"DLQ2clvh3gT":3198486,"DLORceCBbcg":1022732,"DLLtfVThlLg":2314503,"DLGi3YYBUL9":2855293,"DLD_UDohGZN":11976502,"DLBZXILhNB1":4172133,"DK-0bP4BgFS":2834758,"DK8PNQphIFc":2208361,"DK3Eovgha0n":1573425,"DK0gkJRhxhD":1877622,"DKx7TmxBJBR":2773022,"DKvX6LGhFRr":3748949,"DKsyCr4h0xL":2285323,"DKnpdydB8Hl":4166021,"DKlCG1gBlsI":2604728,"DKf57pjBgK6":2109096,"DKawhwdhei8":3672451,"DKYLXYvBP2B":3674906,"DKTBs8mhVVZ":3970412,"DKQc8TYBGhG":2080913,"DKN48PWhzV5":6288559,"DKLTOZ_hQzI":3063299,"DKIusBxBdVX":2537022,"DKGJkIRBhPy":2486786,"DJ-coLqhQO9":1432860,"DJ72pUyBX-p":6543100,"DJ5SUEnB8oG":5388125,"DJ2uNkUhOZV":7287631,"DJ0ImUbBzBw":2825730,"DJvAZvcSj5p":3113075,"DJp2zBThOJM":1514957,"DJnRTd5BXaA":2586342,"DJkt6BrB0ID":3342107,"DJiJn3Qh_kr":3767384,"DJfiZO0hNrh":4259980,"DJc9DKyBZkk":4162805,"DJaajsDhA_p":5843142,"DJX0JtPBJ6Y":4496202,"DJSr19yBR9T":15428458,"DJQFcI1BQwu":1670829,"DJNhCViBRFn":4364986,"DJIW5wah-43":7021509,"DJDNMnohCMW":2392979,"DJApHwVhZKz":2007903,"DI-EnGEBh2w":3812321,"DI7gxwahXeS":2761654,"DI2Vj4_hgsY":2972783,"DIzxi-ihIgp":2015454,"DIsCA2qhw1Z":1454817,"DIpem6jhir0":8607638,"DIm7I6uhJtg":958081,"DIhu1X7BDE4":1964971,"DIfJu6YBLOk":1472956,"DIclkawhBt2":2012434,"DIaAeafhzSu":8915794,"DIXZV4EhtAq":1487725,"DISSLLPB9k8":948126,"DINH_brh-Z6":1104321,"DIKj3ASBA_R":901253,"DIH_HrqBvbq":1553766,"DIFaVU8BtvS":729325,"DIAQPPPhHNj":1055689,"DH9sUSYhlmL":825140,"DH7F65XBZnd":1131638,"DH4iNI6BYNt":3716871,"DHuQIM5B7bp":3745440,"DHrq-lshSwK":1070615,"DHmfgJ2B52y":1270029,"DHj-XRbhkvu":1293966,"DHheLWNhnor":1140509,"DHezi9xhiNl":1949949,"DHZohdMhEJv":1402088,"DHXGSeXhiAz":2445758,"DHUgdbrhZEb":951881,"DHR63eiBI5F":998573,"DHPUGX7h0zZ":1010993,"DHKLs-dh87c":1245525,"DHHm-z6hmKk":1745405,"DHCdfrzBa_3":1940438,"DG_6bumhbI4":1558713,"DG9UnA2hlNL":1555625,"DG1k_Snh_Zv":1404994,"DGzAjqQhQUG":1309546,"DGwb5UlBdaz":1702223,"DGt4XVTBAxe":1053012,"DGmJBJ1hZem":3924754,"DGjkUWQB6JR":1485012,"DGg-iCbhaf-":2063787,"DGedK-Vh0dV":1159737,"DGZQ6XahWLy":2408025,"DGWs-jHBUKx":1450184,"DGUIAvsBdmX":2979164,"DGRjZ1QBPMP":1005085,"DGO9Pd-hENF":760326,"DGJ0M0QSUuW":768803,"DGHOlEchC3h":5631011,"DGEqAUIB5mf":1282595,"DGCEmqiBhAX":2689106,"DF87QhQBI2W":844766,"DF6X8xnBmAV":752141,"DF3yIFrBdA_":1687692,"DFyohOjhivA":1047190,"DFwC8vuB5Io":1112777,"DFtfN-jBYOK":1822618,"DFq5-TOBnMK":4893551,"DFoU7JxhoKP":6938030,"DFlxLZQBI3H":2153983,"DFgmasfBR9I":1926205,"DFeFUWmBRWX":831428,"DFWTuwdhe_8":1119022,"DFTvS6nBZcJ":1289071,"DFRKsi0BaUH":1741063,"DFMApTvh9sA":1404456,"DFJcxLKhilg":8296236,"DFG5bDABidA":875160,"DFER9DIBTu1":881271,"DFBtn5_hHnu":1423319,"DE_IUluhfpi":946245,"DE8k976h6k0":1156890,"DE6DdAsBk_K":899912,"DE3fDaqB4-l":1384816,"DE049FYBeA0":1446540,"DEyRPD2hLf7":2167873,"DEvtLCsByxX":3605065,"DEtIx4gB4-M":1085146,"DEqjQyThbQ2":15325832,"DEn-OZNhQ0K":1157667,"DElZHWtBJk9":926182,"DEi4JDABTiV":1082801,"DEgS8czh9Wr":668981,"DEdq5jYB5N6":1591688,"DEbFvx5BqJ7":1090100,"DEYgWpWhNsH":2798001,"DEWA_K1BmL5":1000438,"DETV_kuBtOC":3001060,"DEQwqSLB7eR":1858400,"DEJGZ3vh7V5":1157355,"DEGeoEPBifR":939982,"DEBZsFYh1St":997037,"DD-25ZnBIR0":905772,"DD8T-piS0Rm":1008990,"DD5tBEYhLEK":1109019,"DD0fmQ1hbor":796254,"DDyBuc4y8_I":729085,"DDvbtRnywvp":1549486,"DDs9kq2yaHf":783435,"DDqTo4jS1_d":909339,"DDnwteUy5WE":1043704,"DDjsy1CS25_":920565,"DDlJLrcyBQf":1115950,"DDgCyafPJJF":1649756,"DDdbXbKyXqr":871280,"DDawpkXhJZ3":889017,"DDYNOTMh-Wr":817430,"DDVmModhEJ1":951028,"DDTGp7wy9Ac":1168596,"DDN9mijSsf1":1927792,"DDLVSfLhuxz":1328720,"DDIxnJbhxB6":1038320,"DDGMYiahwGs":1212832,"DDDsXMOyeFT":1639344,"DDBAICGBhoO":699673,"DC-aexfSc0-":626625,"DC75R-oh126":825723,"DC5WMDhyjQM":874439,"DC2xmLmSEi9":652455,"DC0M01lBZvr":4451655,"DCxlwlxBp1a":890297,"DCu8GoPh5pB":1336006,"DCsY2fCh1SA":1217853,"DCp40YIhOV7":537392,"DCnVaTzyFUd":659729,"DCkvcL5BhLx":742012,"DCiM_jsStAC":1191848,"DCfnCM3yrt6":1118888,"DCdD74RS1DG":774383,"DCaazg5Bw_k":1132499,"DCXz-0ThuB7":888707,"DCVOWMPhziV":811581,"DCSsqcwBWbw":685057,"DCQrkxgyeFd":1253512,"DCNmc8xSSie":747656,"DCK9VDjhh3B":1147200,"DCIbjyMSUYv":952818,"DCF2MUSyRkz":664447,"DCDUY0rSG8v":598534,"DCAuMD3yYO5":1099706,"DB-LE3ssQvX":940569,"DB6MO6wsgLe":978310,"DB2ToAeMGxD":970247,"DBzzH_LMtAS":630987,"DBxQo_6sC2k":1024006,"DBuxGCDs6qw":1532684,"DBtM21usXE8":1993171,"DBpiUEBMPZv":2490961,"DBm5fsGMu0d":1290889,"DBkWnkqsINw":1051750,"DBhvwrjspIk":923622,"DBfTLzxMkaw":1277617,"DBcpQpbsAD4":811132,"DBaFSbdslef":3407356,"DBWQgsSsxKm":1862494,"DBXj3rmMoMK":741224,"DBSZi7JsUm-":802593,"DBPxDAVsJdz":1093915,"DBNLwMgsoS_":1203425,"DBLKT2AMMnF":832265,"DBIQET0ssFo":8061108,"DBF_gopsqII":3991377,"DBC568isPHJ":1915826,"DA9yMGJMxQh":1477149,"DA7OlFLM9Ub":685352,"DA4nWjnMefP":1029194,"DA2C_L5MSGl":702900,"DAzZsJsMhfF":922232,"DAx78GmM1gX":1000203,"DAuPQFIMBAS":1000281,"DArwmD_MgSx":4219566,"DApFQ_mMMP1":1005129,"DAmkZ8BMduL":3791221,"DAj-E5eMKzB":1431737,"DAhkj7LMGGI":981748,"DAfZBFWMRnS":746942,"DAdgLA0swVy":924284,"DAckluNMNdp":684413,"DAaP9k-Mowx":1044709,"DAXpjcAsPe_":740989,"DAVEaxqMtih":719401,"DASfmS-sCaU":966526,"DAP6b0RMcho":4052550,"DANV8EcMxNI":919155,"DAKxzy0szlJ":1172989,"DAIPgKwszyx":1033289,"DAFnv4asAfU":1011565,"DADC8aWsUW7":1407902,"C_95veHsn4_":1657959,"C_7UrzcMkgA":1669884,"C_4wFt2sBKY":1762793,"C_1h8fjM2bQ":1507480,"C_y_XQ6sA5A":919641,"C_wc4--MbYO":1264709,"C_t6a5Bs-Vo":681600,"C_rUhYosovg":755451,"C_oumcVs_8I":1676910,"C_mJGi8MvbY":1050479,"C_hAjLtsdgY":813870,"C_eY6gKsop1":763530,"C_bw6FSM-54":7972346,"C_ZUFx6slR6":5609619,"C_WpzBHMjx7":17318361,"C_UGmJiMY1v":4439364,"C_RYL0pMmCt":2902800,"C_O56n1s4CQ":1101856,"C_MZFVDM89I":14346854,"C_J1GcLsx4e":1336880,"C_HO-s1sN4H":4227941,"C_EplTtMk_8":1145379,"C_CDXOhMsK-":714796,"C-_fxJ3M1gF":1248731,"C-86SE2srmp":8037235,"C-6VGyBMVd6":8224432,"C-3wMizsQY3":1808960,"C-1KypIMHA3":1396269,"C-ypvWyMGcx":1188691,"C-wDiwgscCE":8227252,"C-thDtAsPM9":1379527,"C-q2qOrsDL9":6336675,"C-oXZ12MunN":680326,"C-l0VB7MDql":755406,"C-h89gRMiqz":908662,"C-jOxRssdCb":892059,"C-fYN4NMmHN":988970,"C-bcKS9Mz57":862193,"C-Y1bMSswt4":2274303,"C-WRQPysLp9":1803441,"C-TzPh2MI5I":991833,"C-RM3fjMcJ1":768751,"C-OkgyOMIJY":3777589,"C-L_YATMZDb":837474,"C-Jgx8tsxAO":1084522,"C-G1mZDsAPj":1136623,"C-EXCWcMomu":890076,"C-ByqvkMXpT":909773,"C9_MnfjMOgB":1079333,"C98hJD6sWWg":712307,"C95_uknMBuf":754855,"C93dlLtMbXR":816007,"C905KdqMvPB":585713,"C9yVvNFMmk7":1312788,"C9vvnUNsyGI":930188,"C9tKazeshBc":1394017,"C9qg8NqM6sv":1807493,"C9n9yZVMSL2":8092417,"C9lg3ZNMfms":5351564,"C9ixxccslR-":3262758,"C9gXeDqs7S7":817771,"C9bKrS2sNAC":3212936,"C9Yn_o0sQVq":738365,"C9WDxl_ySsX":905833,"C9TelnvMHAh":1326186,"C9Q5qZ_sHq4":963710,"C9OPxuNM9uB":3164681,"C9LxOT9MGWl":660922,"C9JMB74Pvd5":895797,"C9Gh0G3yEz4":712341,"C9EBScrvqxe":989903,"C9BcsBuPAih":529728,"C8-1oV0Srsm":1314272,"C88PxIGyQXI":864237,"C85st-Jykr2":747877,"C84cWsRPzq4":1392287,"C83JG0ov70_":446768,"C813JV1PBWL":367415,"C80glfRSnxL":2376157,"C8x_7H7POkd":898060,"C8vaWDip82C":768940,"C8s2ibCPWJm":1186219,"C8qQiHMvhXK":723881,"C8nsKenP4UQ":623443,"C8lHtyBPGfC":704944,"C8ii7ErPIst":953184,"C8f_ug5PYNO":1037671,"C8dZumoP-in":584878,"C8a0wJSP5Hc":1112843,"C8YPkY3vmk8":884403,"C8VrQ6lvZAx":943026,"C8TIqt2vlS4":2480353,"C8QgEXOPW_F":1781386,"C8N8leAvnk9":1157797,"C8LYGR9vFeV":1396870,"C8IzXxbPgq2":1466070,"C8GOjTxv85z":1356149,"C8DphdlvHBI":886052,"C8BHUj_PtBy":1109652,"C7-fzIWv4YP":999074,"C773QcFSX17":1029242,"C75WprVyhM8":752493,"C70M8tGPtoa":678007,"C7xn37CP4O7":1088297,"C7vDe6OPv-N":1894851,"C7seSqbvm4R":754052,"C7p5CEtPoSz":1021133,"C7nVKLyPQB5":1988939,"C7kwpW_PeqT":683387,"C7iHTUtvjnl":897972,"C7fmmOzPfLS":785922,"C7dB4Q0POdw":1200369,"C7adrOvvkI1":918193,"C7X3vKBPzoK":586927,"C7VT3RrvDsS":809833,"C7SuKepPiv8":605173,"C7QLEb_P33g":1150175,"C7NlKOPPRHn":1027180,"C7LB_NrvWik":1096564,"C7IY-hKPkCJ":1261177,"C7F32scvaJp":2450314,"C7DSs_IvhnW":593374,"C7AxKOYP8B5":931507,"C6-CSDYvi3G":1485229,"C67iD3AvlJ4":1005346,"C65AR82P0U8":772249,"C62Yn4PPf_9":2768937,"C6zxEMLPAcI":713580,"C6xRJz0PvV6":576517,"C6usLRsvv1Q":884457,"C6sHnNsve_3":1246638,"C6phHlPvy0T":1497985,"C6m84T0vKfd":1279919,"C6kXUXOPR1T":672644,"C6hxThvPr7S":808207,"C6fPxXev1Li":1412936,"C6csBBXPtLu":784066,"C6aImAevpEL":1349518,"C6XgjhHvPx_":720754,"C6U9RPePbql":1527058,"C6STWNxvx47":1000034,"C6Pt-Tbv6xR":7747004,"C6NN7hnPZB3":4111978,"C6KpiYsPosL":624517,"C6IEg4mP4KF":776347,"C6Ff6FjvZwv":833523,"C6C7U2LvpkA":619044,"C6AV95Vvscx":744235,"C59xXyoPby2":1238404,"C57Lpoav3cj":725366,"C54nQ2Avvk8":1719028,"C52D0YyP9qU":793497,"C5zeaT1vTve":794287,"C5w3FBYvugL":660626,"C5uVrzivfEf":855854,"C5rqqBMvoUu":437628,"C5pL1smPQuB":523034,"C5mmnnivxfn":574440,"C5kBov6v3dF":996135,"C5hc_WhPSNw":388259,"C5e5H3QvKSn":615277,"C5cTj58vULl":398723,"C5ZuiEPP4fK":511259,"C5XKcXyvnRH":591718,"C5UlDwGPdoi":760498,"C5SAgpuvPlc":554325,"C5PbqMlvbKI":621814,"C5M2J-GvvXU":434882,"C5KTIl1vS6Q":341194,"C5Hs9qwv0yR":4400970,"C5FIZ0Evjrd":405143,"C5ClWsdvKmX":752104,"C4_-_SDPhC1":452055,"C49aGm-PxPk":1817726,"C461dCDPNv-":958435,"C44QqV1vfmL":842418,"C41rfjzPknX":1117750,"C4zG2LdPZ6j":370903,"C4wiGZFPA9F":508181,"C4t9W-1PIc-":3195000,"C4rYUgvPfyk":1208653,"C4oz5ZqPiaI":3101124,"C4mPO7BPQ4F":943188,"C4jqNXpvvc5":741770,"C4hFvNYPytU":879731,"C4egxxDPQzR":567081,"C4b7oTFPnZC":419653,"C4ZWPFfvXF4":508155,"C4WxaayPfzH":1607425,"C4UNeadvpq9":360353,"C4RosWivpi-":902165,"C4PD2fWP46f":549266,"C4Md6kuPuQA":1565730,"C4J48bjvqqX":470805,"C4HWGjjPUlo":6693051,"C4ExgUNPJ_Y":3016311,"C4CMNeBSc9S":1611386,"C3_mRzpv97Y":700604,"C39AUr7vThB":526160,"C36dj-rPj0I":630984,"C34_5Z7vKqI":234357,"C3349JhvXd_":1283929,"C31TzvJPL2C":445173,"C3yvV7FPFpz":354143,"C3wKl3SvKNK":2649651,"C3tls6ePvd5":718092,"C3sD0yHvW8V":316710,"C3rBFmKPtvH":4726082,"C3ob-24P611":471909,"C3kXgf9vVyx":254870,"C3lxxIDP2kN":160885,"C3jUXTNPD0e":230587,"C3gvQAjPePA":459357,"C3eJBcuPZ7P":297276,"C3aHRZKPmYl":180148,"C3ZApzjvAZC":370363,"C3WcUjLvx1Q":310749,"C3T1ue0vGaN":222783,"C3Py0Hvvyis":526886,"C3RQsybvNDF":1538444,"C3OsWNOv6eN":196784,"C3NT9XzPsvw":437718,"C3MGUIuvr-b":547420,"C3Kbcf1v4yK":417090,"C3EaEZ_v1dm":819315,"C3AV5t1PGtP":175255,"C3B06i9PSKm":192209,"C2_Nxh1v4mz":148182,"C28slmqP0l-":872179,"C27NvsvvMEE":867991,"C24pvTsP-Hv":150939,"C22BpD6vkmf":111023,"C23ZRCXvjIH":813675,"C203Uc7PBwf":159050,"C2w4RFLPVdI":283767,"C2yYZQCvFnx":125571,"C2vi9Payua6":224410,"C2rxWOOvzyp":121884,"C2tqp18PsWv":237230,"C2pORhDvvtj":112757,"C2qqJeJP8hI":114220,"C2oDPacPyH3":107424,"C2lZn88vV-i":89863,"C2i7fZOP-cO":93148,"C2gWzncPZ6w":101220,"C2dyHAwPdIo":110492,"C2cWWiuv-9V":96325,"C2bNldhvF2p":74659,"C2YpOImvCbI":77374,"C2WCYwgvs7b":157083,"C2SAKZlv9ql":128003,"C2Tf1ELPQcW":82021,"C2Q6vxAvkFW":99458,"C2OVYFjPzwI":125425,"C2KUB23P8Uz":541717,"C2LxuSIvY_-":82187,"C2HsgQlvnjm":446347,"C2Jnd6XPO-D":104545,"C2D-Sr8P_eu":87229,"C1_-6idv0JI":170036,"C2BeAAJv2pP":111565,"C1-4prsvSJl":100470,"C18TJymvRNi":75800,"C15wNKbPjmf":91812,"C13KORHPRtC":157557,"C10l2QxPWVr":94025,"C1zJ4XDvHr5":212794,"C1yBmRbvJZf":146577,"C1t1iHQvQW8":203632,"C1vcjmXP3HV":89940,"C1s4M-cPeca":212570,"C1qTjSdPNWE":136314,"C1ntR1EPqPG":82842,"C1mH64bvXa_":119408,"C1joTWdvOCI":229276,"C1lKBGRPaV1":68148,"C1ijuK4Pskm":109195,"C1gMTVOvsXc":93631,"C1dbLtbvoOt":81160,"C1b58amvWQE":129003,"C1a2sM2PGJ7":194662,"C1YRTG6Punk":63127,"C1Vy88uvSiY":77729,"C1ULgg9PM4o":246879,"C1TJPpQvKt4":62751,"C1Rp_DRPjFj":136103,"C1QihBXP1zt":121554,"C1N9H_Sv1Z0":56780,"C1LY9F8vQSy":64907,"C1I1nFdP_2I":79176,"C1HVHhovKcQ":107840,"C1GQ9Tbvtj6":58118,"C1Dq9XzPEmz":77155,"C1BL-ulPQ_X":67551,"C0-h0YxPmUU":252131,"C08faCavJL2":86655,"C06cufRPfJ5":398577,"C03xd3EPRMM":84003,"C05QSEpPtLB":54092,"C02ysh-PP96":58790,"C01MpusPyWC":118581,"C00NIegvBTU":145130,"C0xqWYOPEGw":86895,"C0wBs-YP3qh":336275,"C0vE3_ZPUq0":52781,"C0tfcxhvFyK":75180,"C0sgwD2P4tF":152334,"C0p8fNuPZEJ":75505,"C0nSu58PJSJ":64537,"C0lu1MiPBaf":71797,"C0kxJD_PoZR":65552,"C0jKDnqvBNf":473969,"C0iM5T-PGzB":45471,"C0glTi3vVlv":151809,"C0d_3MLvuEr":119916,"C0fno12P_Aj":66103,"C0dO8s-vxhJ":47390,"C0afvFGvkz-":744384,"C0WTAixvt54":87376,"C0YJ4AOv7JR":186233,"C0T1saFvSRj":36273,"C0VL2cIvAm-":82897,"C0RKIcbveyc":42416,"C0SxpTaPqcH":39745,"C0QQqwWPFjL":3012950,"C0NmBpzP5ZX":104089,"C0JdJQvPzDM":183296,"C0Ib0ikP44R":102824,"C0A9IZWPltP":532501};
function fmtIgViews(n){if(n>=1000000)return (n/1000000).toFixed(1).replace(/\.0$/,'')+'M';if(n>=1000)return Math.round(n/1000)+'K';return String(n);}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function norm(s){return String(s).toLowerCase().replace(/\s+/g,'');}
var nameCounts={};
R.forEach(function(r){var k=norm(r.name);nameCounts[k]=(nameCounts[k]||0)+1;});
var CH=[
['Viande et fruits de mer',[['Bœuf',/bœuf/i],['Porc',/porc/i],['Poulet',/poulet/i],['Canard',/canard/i],['Œufs de lieu',/œufs\ de\ lieu/i],['Maquereau',/maquereau/i],['Saumon',/saumon/i],['Crevettes',/crevettes/i],['Calamar',/calamar/i],['Huîtres',/huîtres/i],['Lieu séché',/lieu\ séché/i],['Crabe',/crabe/i],['Gâteaux de poisson',/gâteaux\ de\ poisson/i],['Thon',/thon/i]]],
['Légumes',[['Oignons verts',/oignons\ verts/i],['Oignon',/oignon/i],['Pommes de terre',/pommes\ de\ terre/i],['Patates douces',/patates\ douces/i],['Kabocha',/kabocha/i],['Courgette coréenne',/courgette\ coréenne/i],['Chou',/chou/i],['Chou chinois',/chou\ chinois/i],['Bomdong',/bomdong/i],['Minari',/minari/i],['Ciboulette',/ciboulette/i],['Épinards',/épinards/i],['Radis',/radis/i],['Champignons',/champignons/i],['Tomates',/tomates/i],['Concombre',/concombre/i],['Aubergine',/aubergine/i],['Ciboule',/ciboule/i],['Feuilles de périlla',/feuilles\ de\ périlla/i],['Armoise',/armoise/i],['Carottes',/carottes/i],['Poivrons',/poivrons/i],['Germes de soja',/germes\ de\ soja/i],['Germes de haricot mungo',/germes\ de\ haricot\ mungo/i],['Brocoli',/brocoli/i],['Algues',/algues/i],['Citron',/citron/i],['Pommes',/pommes/i]]],
['Plus',[['Tofu',/tofu/i],['Œufs',/œufs/i],['Fromage',/fromage/i],['Gâteaux de riz',/gâteaux\ de\ riz/i],['Nouilles',/nouilles/i],['Nouilles de verre',/nouilles\ de\ verre/i],['Pain',/pain/i],['Riz',/riz/i],['Lait',/lait/i],['Périlla moulue',/périlla\ moulue/i],['Algue gim',/algue\ gim/i],['Maïs',/maïs/i]]]
];
var hay=R.map(function(r){
  var items=[];
  r.groups.forEach(function(g){items=items.concat(g.items);});
  var labels=r.groups.map(function(g){return g.label;});
  var parts=[r.name,r.sub,r.extra].concat(items,labels);
  if(!items.length)parts=parts.concat(r.steps);
  parts.push(String(r.year));
  return {items:items,txt:norm(parts.join(' ')),name:norm(r.name+' '+r.extra)};
});
function chipHit(i,re){
  if(re.test(R[i].name)||re.test(R[i].sub))return true;
  if(hay[i].items.length)return hay[i].items.some(function(t){return re.test(t);});
  return R[i].steps.some(function(t){return re.test(t);});
}
var chips=[];
CH.forEach(function(pair){
  pair[1].forEach(function(c){
    var n=0;
    R.forEach(function(_,i){if(chipHit(i,c[1]))n++;});
    if(n>=9)chips.push({g:pair[0],label:c[0],re:c[1],n:n});
  });
});
var QUICK=['Bœuf','Porc','Canard','Poulet'];
var PAGE=60;
var S={q:'',y:0,on:{},sel:0,more:false,limit:PAGE,pin:false,serv:6,favOnly:false,detailOpen:false,compact:store('suyenini-compact',false)};
function $(id){return document.getElementById(id);}
function store(key,fallback){
  try{var v=localStorage.getItem(key);return v?JSON.parse(v):fallback;}catch(e){return fallback;}
}
function save(key,v){try{localStorage.setItem(key,JSON.stringify(v));}catch(e){}}
var FAVS=store('suyenini-favs',[]);
function rid(r){return r.code||r.link||r.name;}
function isFav(i){return FAVS.indexOf(rid(R[i]))!==-1;}
function drawCounts(){
  $('favCnt').textContent=FAVS.length;
  $('favBtn').setAttribute('aria-pressed',String(S.favOnly));
  var ft=$('favBtnTop');
  if(ft)ft.setAttribute('aria-pressed',String(S.favOnly));
  var fct=$('favCntTop');
  if(fct){fct.textContent=FAVS.length;fct.hidden=!FAVS.length;}
}
var mq=window.matchMedia('(min-width:900px)');
function terms(){return S.q.split(/[\s,]+/).map(norm).filter(Boolean);}
function match(i){
  var r=R[i];
  if(S.favOnly&&!isFav(i))return false;
  if(S.y&&r.year!==S.y)return false;
  for(var k=0;k<chips.length;k++){
    if(S.on[chips[k].label]&&!chipHit(i,chips[k].re))return false;
  }
  return terms().every(function(t){return hay[i].txt.indexOf(t)!==-1;});
}
function score(i){
  var t=terms();
  return (t.length&&t.every(function(x){return hay[i].name.indexOf(x)!==-1;}))?0:1;
}
function hl(s){
  var out=esc(s);
  var raw=S.q.split(/[\s,]+/).filter(Boolean);
  raw.forEach(function(w){
    var pat=esc(w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    out=out.replace(new RegExp(pat,'gi'),function(m){return '<mark>'+m+'</mark>';});
  });
  if(out.indexOf('<mark>')===-1){
    for(var k=0;k<chips.length;k++){
      if(S.on[chips[k].label]&&chips[k].re.test(s))return '<mark>'+esc(s)+'</mark>';
    }
  }
  return out;
}
function chipBtn(c){
  return '<button class="chip" type="button" data-c="'+esc(c.label)+'" aria-pressed="'+(!!S.on[c.label])+'">'+esc(c.label)+'<small>'+c.n+'</small></button>';
}
function drawYears(){
  var ys=[[0,'Tout'],[2023,'2023'],[2024,'2024'],[2025,'2025'],[2026,'2026']];
  var h=ys.map(function(pair){
    var y=pair[0];
    var n=y?R.filter(function(r){return r.year===y;}).length:R.length;
    return '<button class="chip" type="button" data-y="'+y+'" aria-pressed="'+(S.y===y)+'">'+pair[1]+'<small>'+n+'</small></button>';
  }).join('');
  $('years').innerHTML=h;
}
function drawChips(){
  var top={};
  QUICK.forEach(function(l){top[l]=true;});
  var h='';
  if(S.more){
    CH.forEach(function(pair){
      var cs=chips.filter(function(c){return c.g===pair[0];}).sort(function(a,b){return b.n-a.n;});
      if(!cs.length)return;
      h+='<p class="grp">'+esc(pair[0])+'</p><div class="chips">'+cs.map(chipBtn).join('')+'</div>';
    });
  }else{
    h='<div class="chips quick">'+chips.filter(function(c){return top[c.label]||S.on[c.label];}).sort(function(a,b){var ai=QUICK.indexOf(a.label),bi=QUICK.indexOf(b.label);if(ai>=0&&bi>=0)return ai-bi;if(ai>=0)return -1;if(bi>=0)return 1;return b.n-a.n;}).map(chipBtn).join('')+'</div>';
  }
  h+='<button class="more" type="button" id="more">'+(S.more?'Afficher moins d’ingrédients':'Voir tous les ingrédients ('+chips.length+')')+'</button>';
  $('chips').innerHTML=h;
}
function fmtDate(d,long){
  if(!d)return '';
  var p=d.split('-');
  var mon=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'][(+p[1])-1]||'';
  return (+p[2])+' '+mon+' '+p[0];
}
function fmtNum(v){
  var r=Math.round(v*10)/10;
  return (r%1===0)?String(r):r.toFixed(1);
}
function scaleVal(v,unit,f){
  var x=v*f;
  if(unit==='kg'||unit==='g'){
    var grams=(unit==='kg'?v*1000:v)*f;
    if(grams>=1000)return fmtNum(Math.round(grams/10)/100)+'kg';
    return Math.round(grams)+'g';
  }
  if(unit==='L'||unit==='l'||unit==='ml'){
    var ml=(unit==='ml'?v:v*1000)*f;
    if(ml>=1000)return fmtNum(Math.round(ml/10)/100)+'L';
    return Math.round(ml)+'ml';
  }
  return fmtNum(x)+((unit==='kg'||unit==='g'||unit==='ml'||unit==='L')?'':' ')+unit;
}
var SCALE_UNITS='cuillère|bouteille|portions|feuilles|morceaux|poignées|feuilles|gousses|racines|louche|pièces|entier|paquet|tasse|tiges|boîte|botte|tête|bloc|kg|ml|L|l|g';
function scaleItem(text,serv){
  if(!serv||serv===6)return text;
  var f=serv/6;
  var done=[];
  function keep(str){done.push(str);return '\uE000'+(done.length-1)+'\uE001';}
  var out=String(text);
  out=out.replace(new RegExp('(\\d+(?:\\.\\d+)?)\\s*~\\s*(\\d+(?:\\.\\d+)?)\\s*('+SCALE_UNITS+')\\b','g'),
    function(m,a,b,u){
      var lo=scaleVal(parseFloat(a),u,f),hi=scaleVal(parseFloat(b),u,f);
      var loNum=lo.replace(new RegExp('('+SCALE_UNITS+')$'),'');
      return keep('environ '+loNum.trim()+'~'+hi);
    });
  out=out.replace(new RegExp('(\\d+)\\s*/\\s*(\\d+)\\s*('+SCALE_UNITS+')\\b','g'),
    function(m,a,b,u){return keep('environ '+scaleVal(parseInt(a,10)/parseInt(b,10),u,f));});
  out=out.replace(new RegExp('(about\\s*)?(\\d+(?:\\.\\d+)?)\\s*('+SCALE_UNITS+')\\b','g'),
    function(m,approx,v,u){return keep('environ '+scaleVal(parseFloat(v),u,f));});
  // bare count at end, e.g. "Eggs 3", "Onion 1"
  out=out.replace(/(\d+(?:\.\d+)?)\s*$/,function(m,v){return keep('environ '+fmtNum(parseFloat(v)*f));});
  return out.replace(/\uE000(\d+)\uE001/g,function(m,i){return done[+i];});
}
// Scale amounts inside instruction steps. Time (minutes/hours/seconds),
// temperature (degrees), servings statements and "cut into N pieces" are left alone.
var STEP_UNITS='c\.\ à\ soupe|bouteille|c\.\ à\ café|poignées|feuilles|morceaux|portions|racines|gousses|entier|paquet|onions|pièces|louche|boîte|tasse|botte|tiges|eggs|bloc|tête|kg|ml|L|l|g';
function scaleStep(text,serv){
  if(!serv||serv===6)return text;
  var f=serv/6;
  var done=[];
  function keep(str){done.push(str);return '\uE000'+(done.length-1)+'\uE001';}
  var out=String(text);
  out=out.replace(new RegExp('(\\d+(?:\\.\\d+)?)\\s*~\\s*(\\d+(?:\\.\\d+)?)\\s*('+STEP_UNITS+')\\b','g'),
    function(m,a,b,u){
      var lo=scaleVal(parseFloat(a),u,f),hi=scaleVal(parseFloat(b),u,f);
      var loNum=lo.replace(new RegExp('('+STEP_UNITS+')$'),'');
      return keep('environ '+loNum.trim()+'~'+hi);
    });
  out=out.replace(new RegExp('(\\d+)\\s*/\\s*(\\d+)\\s*('+STEP_UNITS+')\\b','g'),
    function(m,a,b,u){return keep('environ '+scaleVal(parseInt(a,10)/parseInt(b,10),u,f));});
  out=out.replace(new RegExp('(about\\s*)?(\\d+(?:\\.\\d+)?)\\s*('+STEP_UNITS+')\\b','g'),
    function(m,approx,v,u){return keep('environ '+scaleVal(parseFloat(v),u,f));});
  return out.replace(/\uE000(\d+)\uE001/g,function(m,i){return done[+i];});
}
function servUI(){
  var opts=[2,3,4,6];
  var btns=opts.map(function(n){
    return '<button type="button" data-serv="'+n+'" aria-pressed="'+(S.serv===n)+'">'
      +n+' portions'+(n===6?' (original)':'')+'</button>';
  }).join('');
  return '<div class="serv"><p class="serv-label">Portion</p>'
    +'<div class="serv-btns" role="group" aria-label="Choisir les portions">'+btns+'</div>'
    +'<p class="serv-note">Les quantités originales nourrissent notre famille de six. Les quantités d’ingrédients et d’instructions pour 2, 3 ou 4 portions sont simplement divisées de l’original, servez-vous-en comme guide et assaisonnez à votre goût. 1 cuillère = 15 ml.</p></div>';
}
// Shopping: Amazon is the default for languages other than Korean (Coupang)
// and Japanese (Qoo10). See LANGUAGES/SHOP_DEFAULT near the end of this file.
// Amazon Associates: set the tag here once the account is approved.
var AMAZON_TAG='';
function amazonUrl(q){
  return 'https://www.amazon.com/s?k='+encodeURIComponent(q)+(AMAZON_TAG?'&tag='+AMAZON_TAG:'');
}
// Korean pantry ingredients that are hard to find in local stores abroad.
// Fresh vegetables/meat are intentionally left out.
var AMAZON_KEYWORDS=['gochujang','doenjang','ssamjang','chunjang','doubanjiang','cheonggukjang','miso',
 'soy sauce','tsuyu','shio kombu','golden curry','curry powder','curry roux','gochugaru','chili flakes',
 'sesame oil','perilla oil','ground perilla','perilla seeds','sesame seeds','gim','seaweed','miyeok','dasima','kelp','hijiki',
 'tteok','rice cakes','kimchi','danmuji','jangajji','fish sauce','salted shrimp','pollock roe','myeongnan',
 'dashida','glass noodles','dangmyeon','somyeon','kalguksu','udon','ramyeon','fish cakes','eomuk','yubu',
 'nurungji','plum extract','cooking wine','mirin','cheongju','soju','oyster sauce','tuna extract',
 'pancake mix','frying mix','potato starch','jocheong','mulyeot','oligosaccharide','allulose','muscovado',
 'jujubes','pine nuts','dried shrimp','dried anchovies','anchovies','mandu','sujebi','doenjang'];
function amazonQuery(name){
  var n=String(name||'').toLowerCase();
  for(var i=0;i<AMAZON_KEYWORDS.length;i++){
    if(n.indexOf(AMAZON_KEYWORDS[i])!==-1)return name;
  }
  return null;
}
function ingName(t){
  var q=parseQty(t);
  var name=q?q.name:String(t);
  name=name.replace(/\([^)]*\)/g,' ')
    .replace(/\s*(environ|un peu|au goût|beaucoup|généreusement|une pincée|selon besoin).*$/i,'')
    .replace(/\s*[\d½¼].*$/,'')
    .replace(/[+·,]+$/,'')
    .trim();
  return name;
}
function mainAmazonIngredient(r){
  for(var i=0;i<r.groups.length;i++){
    for(var j=0;j<r.groups[i].items.length;j++){
      var n=ingName(r.groups[i].items[j]);
      if(n&&amazonQuery(n))return n;
    }
  }
  return null;
}
/* TIP 분리: 만드는 법에서 "💡 TIP" 마커 이후는 단계가 아니라 팁. (2026-12-15) */
function splitTips(steps){
  var out=[],tips=[];
  /* TIP 마커는 언어마다 다름: TIP / CONSEJO(es) / DICA(pt) / เคล็ดลับ(th) / 小贴士(zh) / MẸO(vi) / ASTUCE(fr) / TIPP(de) */
  var MARKERS=['CONSEJO','DICA','เคล็ดลับ','小贴士','MẸO','ASTUCE','TIPP','TIP'];
  for(var i=0;i<steps.length;i++){
    var s=String(steps[i]);
    var t=s.replace(/^\s+/,'').replace(/^💡\s*/,'');
    var rest=null;
    for(var k=0;k<MARKERS.length;k++){
      var mk=MARKERS[k];
      if(t===mk){rest='';break;}
      if(t.indexOf(mk)===0){
        var after=t.slice(mk.length);
        if(after===''||/^[!:\s]/.test(after)){
          rest=after.replace(/^[!:\s]+/,'');
          break;
        }
      }
    }
    if(rest!==null){
      if(rest)tips.push(rest);
      for(var j=i+1;j<steps.length;j++)tips.push(String(steps[j]));
      return {steps:out,tips:tips};
    }
    out.push(s);
  }
  return {steps:out,tips:[]};
}
/* 수연이네 책 3권 (book.html과 동일한 링크). 상세 하단에서 연결. */
var BOOKS=[
 {name:'수연이네 사남매 이유식',short:'사남매 이유식',price:'26,820원',stores:[
  {label:'교보문고',href:'https://product.kyobobook.co.kr/detail/S000220004356'},
  {label:'예스24',href:'https://www.yes24.com/product/search?query=9791192366685'},
  {label:'알라딘',href:'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchTarget=Book&amp;SearchWord=9791192366685'},
  {label:'네이버도서',href:'https://search.shopping.naver.com/book/search?query=9791192366685'}]},
 {name:'수연이네 사 남매 사계절 완밥 레시피',short:'사계절 완밥 레시피',price:'25,200원',stores:[
  {label:'교보문고',href:'https://product.kyobobook.co.kr/detail/S000217065008'},
  {label:'예스24',href:'https://www.yes24.com/product/search?query=9791173573750'},
  {label:'알라딘',href:'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchTarget=Book&amp;SearchWord=9791173573750'},
  {label:'네이버도서',href:'https://search.shopping.naver.com/book/search?query=9791173573750'}]},
 {name:'수연이네 삼 형제 완밥 레시피',short:'삼 형제 완밥 레시피',price:'25,200원',stores:[
  {label:'교보문고',href:'https://product.kyobobook.co.kr/detail/S000215027725'},
  {label:'예스24',href:'https://www.yes24.com/product/search?query=9791171179091'},
  {label:'알라딘',href:'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchTarget=Book&amp;SearchWord=9791171179091'},
  {label:'네이버도서',href:'https://search.shopping.naver.com/book/search?query=9791171179091'}]}
];
function card(i){
  var r=R[i];
  var servings=S.serv+' portions';
  var time=r.time||'';
  var meta=[fmtDate(r.date,true),servings,time].filter(Boolean).join(' · ');
  var badge='<span class="issue">'+r.year+'</span>';
  var groups=r.groups.map(function(g){
    return '<h4>'+esc(g.label)+'</h4><ul>'+g.items.map(function(t){return '<li>'+hl(scaleItem(t,S.serv))+'</li>';}).join('')+'</ul>';
  }).join('');
  if(groups)groups=servUI()+groups;
  var st=splitTips(r.steps);
  var steps=st.steps.map(function(s){return '<li>'+hl(scaleStep(s.replace(/^-\s*/,''),S.serv))+'</li>';}).join('');
  var allTips=(r.tip||[]).concat(st.tips);
  var tips=allTips.length?'<div class="tips"><b>TIP</b><ul>'+allTips.map(function(t){return '<li>'+esc(String(t).replace(/^-\s*/,''))+'</li>';}).join('')+'</ul></div>':'';
  var link=/^https:\/\/www\.instagram\.com\/(reel|p)\/[\w-]+\/$/.test(r.link)
    ?'<a class="ig-btn" href="'+esc(r.link)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.2" fill="#fff" stroke="none"/></svg>Voir le reel</a>':'';
  var copyBtn=groups?'<button type="button" id="copy">Copier les ingrédients</button>'
    :(steps?'<button type="button" id="copy">Copier les instructions</button>':'');
  var favBtn='<button type="button" id="favToggle" aria-pressed="'+isFav(i)+'">'+(isFav(i)?'♥ Enregistré':'♡ Enregistrer')+'</button>';
  var note=r.note?'<p class="note">'+esc(r.note)+'</p>':'';
  var body;
  if(groups&&steps){
    body='<div class="body two"><div class="ing">'+groups+'</div><div class="how"><h4>Préparation</h4><ol>'+steps+'</ol>'+tips+note+'</div></div>';
  }else if(groups){
    body='<div class="body"><div class="ing">'+groups+'</div>'+note+'</div>';
  }else if(steps){
    body='<div class="body"><div class="how"><h4>Préparation</h4><ol>'+steps+'</ol>'+tips+note+'</div></div>';
  }else{
    body='<p class="detail-empty">Consultez la publication Instagram originale pour les ingrédients et les instructions.</p>';
  }
  var amz=groups?mainAmazonIngredient(r):null;
  var coupangBtn=amz?'<div class="coupang-row"><a class="coupang-btn" href="'+esc(amazonUrl(amz))+'" target="_blank" rel="noopener sponsored">🛒 Acheter des ingrédients coréens sur Amazon</a>'
    +'<p class="coupang-note">En tant qu’associés Amazon, nous gagnons sur les achats éligibles.</p></div>':'';
  var img=r.code?'<a class="detail-img-link" href="'+esc(r.link)+'" target="_blank" rel="noopener"><img class="detail-img" src="/thumbs-lg/'+r.code+'.jpg" alt="" loading="lazy" onerror="this.parentNode.remove()"></a>':'';
  return '<div class="card" id="detail">'
    +'<div class="dhead"><button type="button" id="detailClose" aria-label="Fermer le détail">✕</button><button type="button" id="shareBtn">Partager</button></div>'
    +'<div class="dbody">'+img+'<div class="chead"><h3>'+esc(r.name)+'</h3>'+badge+'</div>'
    +(r.sub?'<p class="csub">'+esc(r.sub)+'</p>':'')
    +(meta?'<p class="meta">'+esc(meta)+'</p>':'')
    +'<div class="acts">'+link+favBtn+copyBtn+'</div>'
    +body+coupangBtn+'</div></div>';
}
function place(){
  if(S.sel<0||!S.detailOpen)return;
  $('sheet').classList.add('detail-sheet');
  openModal(card(S.sel));
}
function filteredIds(){
  return R.map(function(_,i){return i;}).filter(match).sort(function(a,b){
    return score(a)-score(b)
      ||(R[a].sort<R[b].sort?1:R[a].sort>R[b].sort?-1:0)
      ||R[a].m-R[b].m
      ||(parseInt(R[a].page,10)||0)-(parseInt(R[b].page,10)||0);
  });
}
function keyIng(i){
  var g=R[i].groups&&R[i].groups[0];
  if(!g||!g.items)return '';
  return g.items.slice(0,3).map(function(t){
    return t.replace(/^\s*\*\s*/,'').replace(/\s*[\d½¼].*$/,'').replace(/\s*(environ|un peu|au goût|beaucoup|généreusement|une pincée|selon besoin).*$/i,'').trim();
  }).filter(Boolean).join(' · ');
}
window.cardImgErr=function(el){
  if(!el.dataset.fb){el.dataset.fb='1';el.src='/thumbs/'+el.dataset.code+'.jpg';}
  else{el.style.display='none';}
};
function draw(){
  var ids=filteredIds();
  var pos=ids.indexOf(S.sel);
  if(pos===-1){S.sel=ids.length?ids[0]:-1;pos=0;}
  else if(pos>=S.limit){
    if(S.pin){S.limit=pos+1;}
    else{S.sel=ids[0];pos=0;}
  }
  $('count').textContent=ids.length?(ids.length+' recettes'):'Aucune recette correspondante';
  var anyOn=Object.keys(S.on).length>0;
  $('reset').hidden=!(S.q||S.y||anyOn||S.favOnly);
  $('clr').hidden=!S.q;
  if(!ids.length){
    $('list').innerHTML='<li class="empty">'+(S.favOnly?'Aucune recette enregistrée. Ouvrez une recette et touchez Enregistrer.':'Essayez un autre nom ou ingrédient, ou effacez un filtre d’ingrédient.')+'</li>';
    closeModal();
    return;
  }
  var shown=ids.slice(0,S.limit);
  var h=shown.map(function(i){
    var r=R[i];
    var code=(r.link||'').match(/instagram\.com\/(?:reel|p)\/([\w-]+)/);
    var igv=code?IG_VIEWS[code[1]]:0;
    var img=code?'<span class="rcard-imgwrap"><img class="rcard-img" src="/thumbs-lg/'+code[1]+'.jpg" data-code="'+code[1]+'" alt="" loading="lazy" onerror="cardImgErr(this)">'+(igv?'<span class="rcard-views">\u25B6 '+fmtIgViews(igv)+'</span>':'')+'</span>':'<span class="rcard-img none"></span>';
    var fav=isFav(i);
    return '<li class="card-item"><div class="rcard" role="button" tabindex="0" data-i="'+i+'" aria-current="'+(i===S.sel)+'" aria-label="'+esc(r.name)+' Voir la recette">'
      +img
      +'<span class="rcard-main"><span class="rcard-text"><span class="rn">'+esc(r.name)+'</span>'
      +'<span class="rcard-ing">'+esc(keyIng(i))+'</span>'
      +'<span class="rcard-meta"><span class="rcard-serv">6 portions</span><span class="rcard-date">'+fmtDate(r.date)+'</span></span></span>'
      +'<button type="button" class="rcard-fav" data-i="'+i+'" aria-pressed="'+fav+'" aria-label="'+(fav?'Retirer':'Enregistrer')+'">'+(fav?'♥':'♡')+'</button></span>'
      +'</div></li>';
  }).join('');
  if(ids.length>shown.length){
    h+='<li class="more-li"><button class="more-list" type="button" id="moreList">Afficher plus · '+(ids.length-shown.length)+' recipes left</button></li>';
  }
  $('list').innerHTML=h;
  place();
}
function refilter(){S.limit=PAGE;S.pin=false;draw();}
var toastTimer=null;
function toast(t){
  var e=$('toast');
  e.textContent=t;
  e.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){e.classList.remove('on');},1600);
}
function copyText(t,label){
  function done(){toast(label+' copié');}
  function fail(){
    var ta=document.createElement('textarea');
    ta.value=t;
    ta.style.position='fixed';ta.style.opacity='0';
    document.body.appendChild(ta);
    ta.select();
    try{
      if(document.execCommand('copy'))done();
      else toast('Copie impossible');
    }catch(e){toast('Copie impossible');}
    document.body.removeChild(ta);
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(t).then(done).catch(fail);
  }else{fail();}
}
$('q').addEventListener('input',function(e){S.q=e.target.value;refilter();});
$('clr').addEventListener('click',function(){
  S.q='';$('q').value='';$('q').focus();refilter();
});
$('reset').addEventListener('click',function(){
  S.q='';$('q').value='';S.y=0;S.on={};S.favOnly=false;drawCounts();
  drawYears();drawChips();refilter();
});
$('years').addEventListener('click',function(e){
  if(!e.target.closest)return;
  var b=e.target.closest('[data-y]');
  if(!b)return;
  S.y=parseInt(b.getAttribute('data-y'),10);
  drawYears();refilter();
  var bar=document.querySelector('.bar');
  if(bar)bar.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
});
$('chips').addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('#more')){
    S.more=!S.more;drawChips();return;
  }
  var b=e.target.closest?e.target.closest('[data-c]'):null;
  if(!b)return;
  var c=b.getAttribute('data-c');
  if(S.on[c])delete S.on[c];else S.on[c]=true;
  drawChips();refilter();
});
document.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('#detailClose')){
    closeModal();
    return;
  }
  var servBtn=e.target.closest?e.target.closest('[data-serv]'):null;
  if(servBtn){
    S.serv=parseInt(servBtn.getAttribute('data-serv'),10)||6;
    place();
    return;
  }
  if(e.target.closest&&e.target.closest('#moreList')){
    S.limit+=PAGE;draw();return;
  }
  var fv=e.target.closest?e.target.closest('.rcard-fav'):null;
  if(fv){
    var fi=parseInt(fv.getAttribute('data-i'),10);
    var fr=R[fi];if(!fr)return;
    var fid=rid(fr),fidx=FAVS.indexOf(fid);
    if(fidx===-1){FAVS.push(fid);toast('Enregistré');fv.textContent='♥';}
    else{FAVS.splice(fidx,1);toast('Retiré des enregistrés');fv.textContent='♡';}
    fv.setAttribute('aria-pressed',String(fidx===-1));
    fv.setAttribute('aria-label',fidx===-1?'Retirer':'Enregistrer');
    save('suyenini-favs',FAVS);drawCounts();
    if(S.favOnly)draw();
    return;
  }
  var row=e.target.closest?e.target.closest('.rcard'):null;
  if(row){
    S.sel=parseInt(row.getAttribute('data-i'),10);
    S.pin=true;
    S.serv=6;
    S.detailOpen=true;
    var rows=document.querySelectorAll('.rcard');
    rows.forEach(function(x){x.setAttribute('aria-current',String(x===row));});
    place();
    try{
      var code=R[S.sel].code;
      if(code&&window.location.hash!=='#'+code)history.replaceState(null,'','#'+code);
    }catch(err){}
    return;
  }
  if(e.target.closest&&e.target.closest('#copy')){
    var r=R[S.sel];
    if(!r)return;
    track('copy_click',{recipe:r.name.slice(0,80),what:r.groups.length?'ingredients':'steps'});
    if(r.groups.length){
      copyText(r.name+' ('+S.serv+' portions'+(S.serv===6?', original':', divisé de l’original de 6 portions à titre indicatif. 1 cuillère = 15 ml')+')\n'+r.groups.map(function(g){return '['+g.label+']\n'+g.items.map(function(t){return scaleItem(t,S.serv);}).join('\n');}).join('\n'),'Ingrédients');
    }else{
      var st2=splitTips(r.steps);
      var tipTxt=st2.tips.length?('\n\n💡 TIP\n'+st2.tips.join('\n')):'';
      copyText(r.name+' ('+S.serv+' servings)\n'+st2.steps.map(function(s){return scaleStep(s,S.serv);}).join('\n')+tipTxt,'Instructions');
    }
  }
});
document.addEventListener('keydown',function(e){
  if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('rcard')){
    e.preventDefault();e.target.click();
  }
});
if(mq.addEventListener)mq.addEventListener('change',place);
var hCode=window.location.hash.replace(/^#/,'');
if(hCode){
  for(var hi=0;hi<R.length;hi++){
    if(R[hi].code===hCode){S.sel=hi;S.pin=true;S.detailOpen=true;break;}
  }
}

/* ---- 랜덤 뽑기 / 즐겨찾기 ---- */
function openModal(html){$('sheet').innerHTML=html;$('modal').hidden=false;}
function closeModal(){
  $('modal').hidden=true;$('sheet').innerHTML='';
  $('sheet').classList.remove('detail-sheet');
  if(S.detailOpen){
    S.detailOpen=false;S.sel=-1;
    try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}
    var rows=document.querySelectorAll('.rcard');
    rows.forEach(function(x){x.setAttribute('aria-current','false');});
  }
}
$('modal').addEventListener('click',function(e){if(e.target===$('modal'))closeModal();});
/* ---- 바텀 시트 아래로 드래그해서 닫기 (2026-12-16) ---- */
(function(){
  var sh=$('sheet');if(!sh)return;
  var startY=0,dy=0,on=false;
  sh.addEventListener('touchstart',function(e){
    if(sh.scrollTop<=0){on=true;startY=e.touches[0].clientY;dy=0;sh.style.transition='none';}
  },{passive:true});
  sh.addEventListener('touchmove',function(e){
    if(!on)return;
    var d=e.touches[0].clientY-startY;
    if(d>0){dy=d;sh.style.transform='translateY('+d+'px)';e.preventDefault();}
    else{dy=0;sh.style.transform='';}
  },{passive:false});
  sh.addEventListener('touchend',function(){
    if(!on)return;on=false;sh.style.transition='';sh.style.transform='';
    if(dy>100)closeModal();
  },{passive:true});
})();
var slotTimer=null,slotPick=-1;
function spinRandom(){
  var pool=filteredIds();
  if(!pool.length){toast('Aucune recette à choisir. Effacez quelques filtres.');return;}
  openModal('<h3>Que mange-t-on aujourd’hui ?</h3><p class="sub">Un choix aléatoire parmi vos filtres actuels.</p>'
    +'<div class="slot-name" id="slotName">…</div>'
    +'<div class="sheet-btns"><button type="button" id="slotAgain">Choisir à nouveau</button>'
    +'<button type="button" class="primary" id="slotGo" disabled>Voir cette recette</button>'
    +'<button type="button" id="slotClose">Fermer</button></div>');
  var steps=0,total=22;
  clearTimeout(slotTimer);
  function tick(){
    slotPick=pool[Math.floor(Math.random()*pool.length)];
    var el=$('slotName');
    if(!el)return;
    el.textContent=R[slotPick].name;
    steps++;
    if(steps<total){
      slotTimer=setTimeout(tick,40+steps*steps*1.6);
    }else{
      var go=$('slotGo');if(go)go.disabled=false;
    }
  }
  tick();
  $('slotAgain').addEventListener('click',spinRandom);
  $('slotClose').addEventListener('click',closeModal);
  $('slotGo').addEventListener('click',function(){
    closeModal();
    S.sel=slotPick;S.pin=true;S.serv=6;S.detailOpen=true;
    draw();
  });
}
$('randomBtn').addEventListener('click',spinRandom);
$('favBtn').addEventListener('click',function(){
  if(document.body.classList.contains('yt-mode'))showRecipes();
  S.favOnly=!S.favOnly;
  drawCounts();refilter();
  if(S.favOnly&&!FAVS.length)toast('Aucune recette enregistrée');
});
var favTop=$('favBtnTop');
if(favTop)favTop.addEventListener('click',function(){$('favBtn').click();});
function parseQty(t){
  var m=String(t).match(/^(.*?)\s*(?:environ\s*)?(\d+(?:\.\d+)?)(?:\s*~\s*(\d+(?:\.\d+)?))?\s*(kg|ml|L|l|g|cuillère|bouteille|portions|feuilles|morceaux|poignées|feuilles|gousses|racines|louche|pièces|entier|paquet|tasse|tiges|boîte|botte|tête|bloc)?$/i);
  if(!m||!m[1].trim())return null;
  return {name:m[1].trim(),lo:parseFloat(m[2]),hi:m[3]?parseFloat(m[3]):parseFloat(m[2]),unit:m[4]?' '+m[4]:''};
}
document.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('#favToggle')){
    var r=R[S.sel];if(!r)return;
    var id=rid(r),idx=FAVS.indexOf(id);
    if(idx===-1){FAVS.push(id);toast('Enregistré');}
    else{FAVS.splice(idx,1);toast('Retiré des enregistrés');}
    save('suyenini-favs',FAVS);drawCounts();draw();
    return;
  }
  if(e.target.closest&&e.target.closest('#shareBtn')){
    var r3=R[S.sel];if(!r3)return;
    var rlink='https://suyenini.co.kr/'+(r3.code?'#'+r3.code:'');
    var st=r3.name+' - '+rlink;
    if(navigator.share){navigator.share({title:r3.name,text:st,url:rlink}).catch(function(){});}
    else{copyText(st,'Recette');}
    return;
  }
});
$('fabSearch').addEventListener('click',function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});
  setTimeout(function(){
    var q=$('q');
    if(q)q.focus({preventScroll:true});
  },reduce?0:450);
});
/* 플로팅 검색 버튼: 상단 검색창이 화면 밖으로 스크롤된 뒤에만 표시 (2026-12-15) */
(function(){
  var fabWrap=document.querySelector('.fab-wrap');
  var sbox=document.querySelector('.sbox');
  if(!fabWrap||!sbox)return;
  function showFab(show){fabWrap.classList.toggle('show',!!show);}
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){showFab(!en.isIntersecting);});
    });
    io.observe(sbox);
  }else{
    var onScroll=function(){
      var r=sbox.getBoundingClientRect();
      showFab(r.bottom<0);
    };
    window.addEventListener('scroll',onScroll,{passive:true});
    onScroll();
  }
})();
/* 크게/촘촘히 보기 토글 (2026-12-15) */
(function(){
  var vt=$('viewToggle');
  if(!vt)return;
  function applyView(){
    document.body.classList.toggle('compact',S.compact);
    vt.setAttribute('aria-pressed',String(S.compact));
    vt.textContent=S.compact?'Vue large':'Vue compacte';
  }
  vt.addEventListener('click',function(){
    S.compact=!S.compact;
    save('suyenini-compact',S.compact);
    applyView();
  });
  applyView();
})();
/* 유튜브 섹션: 채널 @su_ye_nini, 2026-12-15 확인 데이터 */
var YT={"latest":[{"id":"ANwO-LwMu8k","title":"오남매 월동 준비 완료! 귀여운 겨울옷 가득 쇼핑했어요🤗🛒","views":"1.2만","date":"1일 전"},{"id":"tJi8kj7QAs4","title":"아내에게 사랑받는 법? 생각보다 간단합니다😉 | 남편용 초간단 레시피","views":"3.5만","date":"8일 전"}],"popular":[{"id":"iHnWRk0D-HI","title":"벽난로에 다락방까지! 오남매 육아에 최적화 된 단독 주택🏡 | 수연이네 집들이","views":"78만","date":"1개월 전"},{"id":"4tPhsF3Dewo","title":"아들 셋, 딸 하나 엄마의 마지막 젠더리빌 파티🎊 과연 다섯째의 성별은…?!","views":"21만","date":"6개월 전"}],"educational":[{"id":"rkcAzkFFvLc","title":"1살 아기에게도 필요한 성교육? 영유아 성고민 전부 물어보고 왔습니다!👶🏻","views":"8.3만","date":"9개월 전"},{"id":"dDVX9exhgGg","title":"아이를 위한 필수 영상‼️ 소아질병 예방부터 대처법까지! | 유치 관리•포경수술•성조숙증•응급실 가는 기준","views":"3.8만","date":"6개월 전"}]};
var YT_ROWS=[["latest","Vidéos récentes"],["popular","Les plus vues"],["educational","Questions-réponses avec des experts"]];
var YT_META={pre:"",post:" vues"};
function ytCard(v){
  return '<a class="yt-card" href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener" onclick="if(window.track)track(\'youtube_video_click\',{video:\''+v.id+'\'})">'
  +'<span class="yt-thumb"><img src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg" alt="" loading="lazy"></span>'
  +'<b>'+esc(v.title)+'</b><span>'+esc(YT_META.pre+v.views+YT_META.post+' · '+v.date)+'</span></a>';
}
function drawYT(){
  var el=$('ytRows');
  if(!el||el.dataset.done)return;
  el.dataset.done='1';
  el.innerHTML=YT_ROWS.map(function(row){
    return '<div class="yt-row"><h3>'+esc(row[1])+'</h3><div class="yt-grid">'+YT[row[0]].map(ytCard).join('')+'</div></div>';
  }).join('');
}
window.showYT=function(){
  document.body.classList.add('yt-mode');
  var r=$('recipeTab'),y=$('ytTab');
  if(r){r.classList.remove('active');r.removeAttribute('aria-current');}
  if(y){y.classList.add('active');y.setAttribute('aria-current','page');}
  drawYT();
  window.scrollTo(0,0);
};
window.showRecipes=function(){
  document.body.classList.remove('yt-mode');
  var r=$('recipeTab'),y=$('ytTab');
  if(y){y.classList.remove('active');y.removeAttribute('aria-current');}
  if(r){r.classList.add('active');r.setAttribute('aria-current','page');}
  window.scrollTo(0,0);
};
if(window.location.hash==='#youtube'){window.showYT();}
drawCounts();
drawYears();drawChips();draw();
})();

