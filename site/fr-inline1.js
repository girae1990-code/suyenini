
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
/* Instagram reel views as of 2026-12-25 (889/890 recipes) */
var IG_VIEWS={"DhT5kvNIrKA":795849,"DhRVZNTsgc1":814903,"DhOwTCiSuK0":922467,"DhMLsHkoLFT":1065660,"DhHBPs9IiMq":2574944,"DhB2rB7ow2F":1006549,"Dg_S5opoNGl":1976800,"Dg8ufibo5M7":1125425,"Dg1A6ppopUU":1765564,"Dgyb3HkophS":1612625,"DgtQvQbspfA":3900005,"Dgqs0b-IyAz":1730356,"Dgi_cdHsYyn":1686171,"DggZbCasoPP":2420326,"Dgd1XIRMJJy":1991307,"DgbQ3WxMrzd":1230982,"DgJNZNdoRML":2178045,"DgGoLozyhAn":3163507,"DgBhmOBoRhs":3892998,"DflKXe0BzrG":2192225,"DfgB9FRBNPU":1502473,"Dfa5fnDBcm9":2572392,"DfVt6Ashy2D":1391714,"DfTIuffhO2i":2701103,"DfDr_67Bz4p":1641119,"DfBHWcLBkIU":1575128,"De-iiD9BIyt":2857922,"De5ZJ_shhiM":9746372,"DexrYdFhJd7":7339216,"Dep8bVzh8I2":1810897,"DenXmpghMzv":3039851,"DeiNXB3hy2-":1959372,"Defp5lYBmKG":3513785,"DeX6UMRBUJN":1490043,"DeVVXRiB5Oj":1477869,"DeSw-KEBpY9":2338262,"DeQNI0thFWz":1881095,"DeLDmDEhQt0":2055169,"DeF7i0XhRDe":1427122,"DeAyYljhXix":1347407,"Dd-MeHSBCT7":1587758,"Dd7nr0JBj8p":3244440,"Ddz4gKpBEB1":1972698,"Ddpld02BtXC":1174241,"DdnBDkMBcun":1408511,"Ddh4RakhsSL":2223179,"DdfRkxWBxTu":1115588,"DdcuSVuheFk":1874741,"DdXlP7ohlKs":1268116,"DdSZsrgBOC9":2650322,"DdKtspQBx2C":2520236,"DdIIhebhT4K":1265579,"DdC-x0KB9Rf":1376302,"DdAYM8mhNSM":2315061,"Dc9z1jSh_pj":2260153,"Dc4qnvgBU48":1599644,"Dc2FHS9hnJd":3468642,"DczhK6phASE":1483287,"DcuW0aNhYOr":2979559,"Dcrzs1DypxC":1218009,"DcmpizQBHnb":1597439,"DckD1XHh-dJ":3386582,"DchfSzDBSQ_":2192299,"DccVVN3BVVz":1121599,"DcZxgscB4Uq":4017114,"DcUnxEChTmj":1617329,"DcSBjXwBMKI":4086550,"DcPdQzNhMa9":1020376,"DcAA8qgBYf0":2198723,"Db636tthF9B":1521761,"Db4Tkryhxpd":1471522,"Db1sqQThsi4":1495346,"DbzH7GkBa5F":1287287,"DbwmLozBJAy":1063516,"Dbra7xjhtZX":1807236,"Dbo2yNChTly":728306,"DbmQud2BJTm":3158648,"DbURsOVBsJJ":2086055,"DbPGuXjhs7A":2273078,"DbJ8IUxBmhe":1686168,"DbHXVQ8BeTp":1468074,"DbEzmQDhHob":1986801,"DbCN_lLB8Bx":1398621,"Da_qDKdhN8_":1837602,"Da6f8xIBKnB":2301203,"Da37xzUh4sA":2035946,"Da1XZ-RBfky":1390969,"DawMWfqBGt-":1249157,"DatogAXBdKs":1410280,"DarEKRMhtI2":2411738,"Daoc_dtBTQY":1004734,"DajVZUsB2SB":1135372,"Dagwp7ABukI":1247663,"DaeKwXBhy61":1031620,"DaZAp_uBRHW":1684280,"DaWdiRUBHNT":1186274,"DaRTtFuBDRB":4903167,"DaOtdhqhi8X":1028381,"DaMIgBSBCl1":1263522,"DaJjD3iBTAZ":2472294,"DaHAQTUhWL0":2360848,"DaB6gTJBsvg":1882053,"DZ_SH6JB08K":1231641,"DZ6IDk4Br26":1345768,"DZ3ixfthuRx":1607070,"DZyaDHnBM4X":2575189,"DZtPA1rhCVB":2170211,"DZqqaGRhH5b":1436384,"DZlgEbJh4QI":1212988,"DZdy0-ghn5u":1719634,"DZYn6aiBu5m":1482237,"DZWEGb8BIcB":1774792,"DZTe16LhWi_":1767691,"DZQ7spuBr4z":2711847,"DZOVcMkBLG0":1875960,"DZJLWeWBw0G":1450100,"DZGnVUfB3U6":3217308,"DY8UXfphqSQ":1557122,"DY3IrPJhr1R":1261546,"DY0mRAYBUCq":3428149,"DYyCjpbh_Fc":1543131,"DYs3n7Nh-h1":4578461,"DYqTmXHBuW4":1317026,"DYgBXtHhGhB":2509632,"DYa2IQ6Bu00":2157905,"DYTITzRhGSd":2029830,"DYN9s_XhL_E":1985227,"DYLaWu2B0rw":1744228,"DYI1SxnhMCQ":1023982,"DYDrz67BaFm":1006797,"DYBGw5Kyvum":1346456,"DX-hf9ZB42S":1508338,"DX5ZrrIhTFB":1517819,"DX2zrOvBzqG":1204783,"DXxovYMBpvU":1531051,"DXsgYpVAYb-":2336661,"DXp8EfYgVen":1943834,"DXkyPLmAWz3":925407,"DXfmj5yAcJd":1765638,"DXdD2ZDgRHC":1758343,"DXaeV9rASlQ":3379744,"DXVUbCRgSN6":1848655,"DXQL6niAfbU":2889601,"DXLB5qOgVI3":11013309,"DXIdEpAAW9U":1151207,"DXDTRLpgdQ7":1730406,"DXAwVHKgTzX":2031379,"DW7lfG_AUys":9528279,"DW5AQxhgb9p":3748014,"DW2apGQgUD4":1643514,"DWz2nJlAR1L":1938551,"DWuvEzYgdUv":1885846,"DWpjviqgTwv":1637175,"DWh1zPgAZpU":1448293,"DWfPl5WksiU":1566042,"DWcquHMgSE2":2473056,"DWXhR70gWAl":1360447,"DWU81cVAT0F":2760515,"DWSW-zGgawV":2639005,"DWNOdoXAT9G":2254968,"DWDvszHDIuz":1547910,"DWFgMvRgWSM":1704397,"DWAWNmiAdNP":1476727,"DV9w6H6gXoc":1955573,"DV7NYnTgYJI":1624031,"DV2DWKqgcvI":2402736,"DVzd3ppgRPv":2489768,"DVuUXddAV29":1572776,"DVqdmPdDOiI":1156990,"DVrvcn9gRZJ":8688178,"DVmnIQ1gZ20":13891790,"DVhbwg-gWj9":1328939,"DVe4owmgToM":1897315,"DVcSY0ZksE5":1379749,"DVPdiJrEsxB":1525598,"DVKTqJjEpJm":1232190,"DVHtTL0Em03":2294936,"DVFILOOEue3":1582637,"DU_8pVHEjRU":1305786,"DU9a7SuksMD":972878,"DU62C3FEt0n":1611063,"DU4RWVpEpI9":1676651,"DUwlMx6EpiV":2649064,"DUrY7aykvyV":6431971,"DUozo2vEsa6":1664339,"DUmP-bDkm5b":2655856,"DUhGRtNkkBc":1192652,"DUb8v3SkmKo":2350862,"DUZXXdvEgEN":1314428,"DUWyXbskiHH":1466263,"DURpqLDEgDI":1149532,"DUJ7HXYkt9p":1703953,"DUEyOYvkgrt":1404287,"DUCMWmNEiFF":3760488,"DT_nZNLkhNu":1907327,"DT9Cm2BEgQi":1514067,"DT1Ux5OEhee":1635976,"DTywRoCkn-m":1320164,"DTtl8sBkpOh":3190840,"DTrBKIyksBK":1097374,"DTl3dFNkv-x":2352048,"DTguPXUEq8C":5264577,"DTbkSn3kn3T":1984512,"DTZAEb8Eutn":1301477,"DTT3oeykuDg":1289296,"DTOsxwWEuAQ":2014179,"DTMH_IcEmbH":2071087,"DTJjj0HEpwR":1438424,"DTG-hXMkkBk":1560267,"DTEZ1YGko1E":7099807,"DS_QwpcEjeL":1799024,"DS6FZGlEpKU":1622629,"DS3ikr3Err7":1631236,"DS08J9UElnV":3615389,"DStOIwOkutS":4874713,"DSoGS-6kp7A":1590145,"DSlgQ2SkltM":2756731,"DSi77YIkvL1":2140219,"DSbNIX8EuVp":1889394,"DSYnn3tEgwO":2446650,"DSWDidVEmT-":2280374,"DSTds_lkpZm":3119983,"DSQ3-PGkh4W":1299332,"DSOXIAqEjkc":1492339,"DSJKMAHEvEH":1735870,"DSGmaS1kp-v":6222614,"DSBbzoPkuQO":1583130,"DR-28_PEhuR":13124116,"DR3Js3Rkrxz":1623398,"DR0mSx4koyn":1112025,"DRvcrk4kmsU":2305620,"DRs38ggkl8P":1386013,"DRns_h7kjVU":1728072,"DRioyjSAYg1":1959077,"DRdaEQVEoy_":1757872,"DRa0vuCEs3W":1721808,"DRYQFfvkhAJ":1588781,"DRTG0s7EgZb":1878494,"DRN89AiElYa":2416713,"DRLYx5kkrO8":1389536,"DRIz0-KEnqt":2900551,"DRBFcZjEvgP":1732319,"DQ-gQB9EnWS":1837346,"DQ5YBMhkv34":3250002,"DQvDVTREq5Z":1126358,"DQseqQaErwX":1288601,"DQp5xxEEtL6":3412771,"DQnVHINEk7c":1463069,"DQiLYq_Eoc_":2227616,"DQadLNrkkUQ":1291049,"DQX4_nrEmPW":1161790,"DQVTYiUEqXG":8885529,"DQQJONEEnYL":1679536,"DQLAgPZkr3q":1373337,"DQF2oWvEkaC":1822836,"DQDSBSqErbJ":2545235,"DQAsyDuEvPa":1248605,"DP7iHhiEgNO":6041936,"DP494WTkofK":1531641,"DP2Za3hkpOr":5534302,"DPxPcHVkp0V":2766687,"DPup1xDko6I":2499509,"DPm9q_sAbX-":2555223,"DPkYX_bgZfr":6039329,"DPhxPJugX5U":2493383,"DPSWBlxjI_0":3060945,"DPNL19Sktdh":1764477,"DPKmmbDkojL":4621562,"DPC3l_GEiCA":1780223,"DPAUNn8kr6r":7419569,"DO9vQGmEthE":3012922,"DO7LczUEqyx":3321225,"DO4nuPrkr_G":3812150,"DO2CNRhEqrv":5448844,"DOuTTZdki2a":5956420,"DOpJo2BkgPj":45625217,"DOmrH-tgdWe":1934808,"DOe23cWktwl":4516102,"DOcP_-rElIf":5049106,"DOZqwSzEgVd":4056593,"DOXG0BIEraf":2593789,"DOUihCcEiKg":3263828,"DOR7uebkgcQ":5550127,"DOKP1gAEqFd":1924343,"DOHp5k-ErWQ":1686943,"DOFEPYGEria":1334464,"DOCgamdEkhi":987701,"DN_8d3yEg2i":2340008,"DN6yUrvkgun":2099505,"DN4NZkWEh7n":3166841,"DN1oXhX5Db3":7637130,"DNzDeR-5OsA":4628961,"DNjorjHygHR":1850610,"DNedSlJy-qO":1502346,"DNb54jLSlUs":3512899,"DNWuvwiycHH":2966710,"DNUJ9VWyzyc":1847221,"DNEtkRxBLQ-":6412541,"DM9ATEnBNb1":2789578,"DM33jN1haKc":2335746,"DMys3WdhSbE":2364736,"DMthlTsBVJ4":1562174,"DMq9jo4h2Fz":3842462,"DMocfLTBhec":3181735,"DMgqcQLBQAh":4287094,"DMbhyVtBCVG":6729440,"DMY8oaYScfN":4004237,"DMWWUOYBrkV":2194507,"DMOoxeThauN":2622255,"DMMFHSshg8n":2307119,"DMJeH6whs7F":2324509,"DMEWIFihCwn":2329817,"DMByk9kBJqa":2736682,"DL8ntuRBELu":2568114,"DL6B9pwhH9Y":1867310,"DL04ycyBXHz":2634771,"DLvu_LHBufz":2041349,"DLtKp_3hY1S":1433274,"DLn_2m8hqXc":1769347,"DLi27ZDBXA0":2286671,"DLgQ3JlB42a":2957635,"DLdvnD8BQrW":2928723,"DLbIUtyB1dS":1792796,"DLYjKHNB0gF":2731285,"DLTYsCfhnHQ":2274172,"DLQ2clvh3gT":3198505,"DLORceCBbcg":1022752,"DLLtfVThlLg":2314515,"DLGi3YYBUL9":2855317,"DLD_UDohGZN":11976567,"DLBZXILhNB1":4172148,"DK-0bP4BgFS":2834775,"DK8PNQphIFc":2208389,"DK3Eovgha0n":1573449,"DK0gkJRhxhD":1877657,"DKx7TmxBJBR":2773059,"DKvX6LGhFRr":3748968,"DKsyCr4h0xL":2285357,"DKnpdydB8Hl":4166103,"DKlCG1gBlsI":2604756,"DKf57pjBgK6":2109121,"DKawhwdhei8":3672466,"DKYLXYvBP2B":3674922,"DKTBs8mhVVZ":3970500,"DKQc8TYBGhG":2080932,"DKN48PWhzV5":6288585,"DKLTOZ_hQzI":3063308,"DKIusBxBdVX":2537037,"DKGJkIRBhPy":2486821,"DJ-coLqhQO9":1432923,"DJ72pUyBX-p":6543130,"DJ5SUEnB8oG":5388140,"DJ2uNkUhOZV":7287715,"DJ0ImUbBzBw":2826058,"DJvAZvcSj5p":3113100,"DJp2zBThOJM":1514967,"DJnRTd5BXaA":2586396,"DJkt6BrB0ID":3342140,"DJiJn3Qh_kr":3767404,"DJfiZO0hNrh":4259997,"DJc9DKyBZkk":4162871,"DJaajsDhA_p":5843223,"DJX0JtPBJ6Y":4496291,"DJSr19yBR9T":15428521,"DJQFcI1BQwu":1670860,"DJNhCViBRFn":4365003,"DJIW5wah-43":7021541,"DJDNMnohCMW":2393015,"DJApHwVhZKz":2007929,"DI-EnGEBh2w":3812343,"DI7gxwahXeS":2761924,"DI2Vj4_hgsY":2972799,"DIzxi-ihIgp":2015489,"DIsCA2qhw1Z":1454835,"DIpem6jhir0":8650822,"DIm7I6uhJtg":958101,"DIhu1X7BDE4":1965026,"DIfJu6YBLOk":1472988,"DIclkawhBt2":2012457,"DIaAeafhzSu":8915836,"DIXZV4EhtAq":1487748,"DISSLLPB9k8":948221,"DINH_brh-Z6":1104335,"DIKj3ASBA_R":901274,"DIH_HrqBvbq":1553795,"DIFaVU8BtvS":729337,"DIAQPPPhHNj":1055716,"DH9sUSYhlmL":825160,"DH7F65XBZnd":1131662,"DH4iNI6BYNt":3732353,"DHuQIM5B7bp":3752674,"DHrq-lshSwK":1070640,"DHmfgJ2B52y":1270049,"DHj-XRbhkvu":1294000,"DHheLWNhnor":1140524,"DHezi9xhiNl":1961208,"DHZohdMhEJv":1402108,"DHXGSeXhiAz":2445795,"DHUgdbrhZEb":951893,"DHR63eiBI5F":998597,"DHPUGX7h0zZ":1011017,"DHKLs-dh87c":1245658,"DHHm-z6hmKk":1745475,"DHCdfrzBa_3":1940473,"DG_6bumhbI4":1558731,"DG9UnA2hlNL":1555647,"DG1k_Snh_Zv":1405018,"DGzAjqQhQUG":1309557,"DGwb5UlBdaz":1702287,"DGt4XVTBAxe":1053067,"DGmJBJ1hZem":3924787,"DGjkUWQB6JR":1485162,"DGg-iCbhaf-":2063815,"DGedK-Vh0dV":1159764,"DGZQ6XahWLy":2408095,"DGWs-jHBUKx":1450200,"DGUIAvsBdmX":2979204,"DGRjZ1QBPMP":1005096,"DGO9Pd-hENF":760349,"DGJ0M0QSUuW":768812,"DGHOlEchC3h":5631035,"DGEqAUIB5mf":1282630,"DGCEmqiBhAX":2689157,"DF87QhQBI2W":844787,"DF6X8xnBmAV":752160,"DF3yIFrBdA_":1687765,"DFyohOjhivA":1047197,"DFwC8vuB5Io":1112803,"DFtfN-jBYOK":1822630,"DFq5-TOBnMK":4893692,"DFoU7JxhoKP":6938115,"DFlxLZQBI3H":2153997,"DFgmasfBR9I":1926270,"DFeFUWmBRWX":831442,"DFWTuwdhe_8":1119037,"DFTvS6nBZcJ":1289106,"DFRKsi0BaUH":1741082,"DFMApTvh9sA":1404471,"DFJcxLKhilg":8296252,"DFG5bDABidA":875172,"DFER9DIBTu1":881280,"DFBtn5_hHnu":1423403,"DE_IUluhfpi":946252,"DE8k976h6k0":1156910,"DE6DdAsBk_K":899931,"DE3fDaqB4-l":1384838,"DE049FYBeA0":1446578,"DEyRPD2hLf7":2167889,"DEvtLCsByxX":3605085,"DEtIx4gB4-M":1085156,"DEqjQyThbQ2":15325869,"DEn-OZNhQ0K":1157682,"DElZHWtBJk9":926193,"DEi4JDABTiV":1082826,"DEgS8czh9Wr":668992,"DEdq5jYB5N6":1591764,"DEbFvx5BqJ7":1090134,"DEYgWpWhNsH":2798068,"DEWA_K1BmL5":1000448,"DETV_kuBtOC":3001084,"DEQwqSLB7eR":1858426,"DEJGZ3vh7V5":1157369,"DEGeoEPBifR":939992,"DEBZsFYh1St":997052,"DD-25ZnBIR0":905782,"DD8T-piS0Rm":1009016,"DD5tBEYhLEK":1109034,"DD0fmQ1hbor":796265,"DDyBuc4y8_I":729116,"DDvbtRnywvp":1549528,"DDs9kq2yaHf":783470,"DDqTo4jS1_d":909352,"DDnwteUy5WE":1043723,"DDjsy1CS25_":920573,"DDlJLrcyBQf":1115959,"DDgCyafPJJF":1649776,"DDdbXbKyXqr":871282,"DDawpkXhJZ3":889038,"DDYNOTMh-Wr":817450,"DDVmModhEJ1":951042,"DDTGp7wy9Ac":1168604,"DDN9mijSsf1":1927805,"DDLVSfLhuxz":1328748,"DDIxnJbhxB6":1038379,"DDGMYiahwGs":1212854,"DDDsXMOyeFT":1639400,"DDBAICGBhoO":699683,"DC-aexfSc0-":626632,"DC75R-oh126":825740,"DC5WMDhyjQM":874466,"DC2xmLmSEi9":652476,"DC0M01lBZvr":4451689,"DCxlwlxBp1a":890304,"DCu8GoPh5pB":1336071,"DCsY2fCh1SA":1217871,"DCp40YIhOV7":537417,"DCnVaTzyFUd":659749,"DCkvcL5BhLx":742077,"DCiM_jsStAC":1191956,"DCfnCM3yrt6":1119166,"DCdD74RS1DG":774408,"DCaazg5Bw_k":1132515,"DCXz-0ThuB7":888741,"DCVOWMPhziV":811625,"DCSsqcwBWbw":685077,"DCQrkxgyeFd":1253550,"DCNmc8xSSie":747668,"DCK9VDjhh3B":1147222,"DCIbjyMSUYv":952833,"DCF2MUSyRkz":664457,"DCDUY0rSG8v":598546,"DCAuMD3yYO5":1099718,"DB-LE3ssQvX":940581,"DB6MO6wsgLe":978326,"DB2ToAeMGxD":970283,"DBzzH_LMtAS":631052,"DBxQo_6sC2k":1024025,"DBuxGCDs6qw":1532712,"DBtM21usXE8":1993185,"DBpiUEBMPZv":2490973,"DBm5fsGMu0d":1290930,"DBkWnkqsINw":1051766,"DBhvwrjspIk":923635,"DBfTLzxMkaw":1277626,"DBcpQpbsAD4":811139,"DBaFSbdslef":3407398,"DBWQgsSsxKm":1862502,"DBXj3rmMoMK":741243,"DBSZi7JsUm-":802711,"DBPxDAVsJdz":1093939,"DBNLwMgsoS_":1203474,"DBLKT2AMMnF":832305,"DBIQET0ssFo":8061140,"DBF_gopsqII":3991432,"DBC568isPHJ":1915855,"DA9yMGJMxQh":1477167,"DA7OlFLM9Ub":685373,"DA4nWjnMefP":1029212,"DA2C_L5MSGl":702921,"DAzZsJsMhfF":922259,"DAx78GmM1gX":1000212,"DAuPQFIMBAS":1000293,"DArwmD_MgSx":4219661,"DApFQ_mMMP1":1005142,"DAmkZ8BMduL":3791317,"DAj-E5eMKzB":1431782,"DAhkj7LMGGI":981769,"DAfZBFWMRnS":746957,"DAdgLA0swVy":924310,"DAckluNMNdp":684432,"DAaP9k-Mowx":1044727,"DAXpjcAsPe_":741004,"DAVEaxqMtih":719416,"DASfmS-sCaU":966569,"DAP6b0RMcho":4052644,"DANV8EcMxNI":919164,"DAKxzy0szlJ":1172993,"DAIPgKwszyx":1033303,"DAFnv4asAfU":1011578,"DADC8aWsUW7":1407907,"C_95veHsn4_":1657968,"C_7UrzcMkgA":1669914,"C_4wFt2sBKY":1762809,"C_1h8fjM2bQ":1507533,"C_y_XQ6sA5A":919654,"C_wc4--MbYO":1264797,"C_t6a5Bs-Vo":681618,"C_rUhYosovg":755461,"C_oumcVs_8I":1677060,"C_mJGi8MvbY":1050511,"C_hAjLtsdgY":813884,"C_eY6gKsop1":763536,"C_bw6FSM-54":7972356,"C_ZUFx6slR6":5609639,"C_WpzBHMjx7":17318542,"C_UGmJiMY1v":4439372,"C_RYL0pMmCt":2902814,"C_O56n1s4CQ":1101859,"C_MZFVDM89I":14346861,"C_J1GcLsx4e":1336894,"C_HO-s1sN4H":4227966,"C_EplTtMk_8":1145409,"C_CDXOhMsK-":714827,"C-_fxJ3M1gF":1248757,"C-86SE2srmp":8037335,"C-6VGyBMVd6":8224456,"C-3wMizsQY3":1808966,"C-1KypIMHA3":1396274,"C-ypvWyMGcx":1188715,"C-wDiwgscCE":8227282,"C-thDtAsPM9":1379540,"C-q2qOrsDL9":6336881,"C-oXZ12MunN":680345,"C-l0VB7MDql":755423,"C-h89gRMiqz":908687,"C-jOxRssdCb":892105,"C-fYN4NMmHN":988983,"C-bcKS9Mz57":862207,"C-Y1bMSswt4":2274323,"C-WRQPysLp9":1803450,"C-TzPh2MI5I":991882,"C-RM3fjMcJ1":768761,"C-OkgyOMIJY":3777591,"C-L_YATMZDb":837493,"C-Jgx8tsxAO":1084543,"C-G1mZDsAPj":1136645,"C-EXCWcMomu":890090,"C-ByqvkMXpT":909786,"C9_MnfjMOgB":1079360,"C98hJD6sWWg":712325,"C95_uknMBuf":754861,"C93dlLtMbXR":816029,"C905KdqMvPB":585717,"C9yVvNFMmk7":1312809,"C9vvnUNsyGI":930197,"C9tKazeshBc":1394166,"C9qg8NqM6sv":1807551,"C9n9yZVMSL2":8092537,"C9lg3ZNMfms":5351573,"C9ixxccslR-":3262814,"C9gXeDqs7S7":817777,"C9bKrS2sNAC":3213027,"C9Yn_o0sQVq":738372,"C9WDxl_ySsX":905843,"C9TelnvMHAh":1326201,"C9Q5qZ_sHq4":963745,"C9OPxuNM9uB":3164738,"C9LxOT9MGWl":660940,"C9JMB74Pvd5":895809,"C9Gh0G3yEz4":712350,"C9EBScrvqxe":989913,"C9BcsBuPAih":529740,"C8-1oV0Srsm":1314325,"C88PxIGyQXI":864277,"C85st-Jykr2":747933,"C84cWsRPzq4":1392292,"C83JG0ov70_":446775,"C813JV1PBWL":367421,"C80glfRSnxL":2376168,"C8x_7H7POkd":898071,"C8vaWDip82C":768961,"C8s2ibCPWJm":1186236,"C8qQiHMvhXK":723891,"C8nsKenP4UQ":623475,"C8lHtyBPGfC":704960,"C8ii7ErPIst":953198,"C8f_ug5PYNO":1037694,"C8dZumoP-in":584884,"C8a0wJSP5Hc":1112869,"C8YPkY3vmk8":884433,"C8VrQ6lvZAx":943035,"C8TIqt2vlS4":2480365,"C8QgEXOPW_F":1781441,"C8N8leAvnk9":1157805,"C8LYGR9vFeV":1396881,"C8IzXxbPgq2":1466142,"C8GOjTxv85z":1356154,"C8DphdlvHBI":886069,"C8BHUj_PtBy":1109673,"C7-fzIWv4YP":999086,"C773QcFSX17":1029253,"C75WprVyhM8":752507,"C70M8tGPtoa":678015,"C7xn37CP4O7":1088315,"C7vDe6OPv-N":1894870,"C7seSqbvm4R":754056,"C7p5CEtPoSz":1021140,"C7nVKLyPQB5":1988982,"C7kwpW_PeqT":683403,"C7iHTUtvjnl":897996,"C7fmmOzPfLS":785960,"C7dB4Q0POdw":1200388,"C7adrOvvkI1":918224,"C7X3vKBPzoK":586933,"C7VT3RrvDsS":809851,"C7SuKepPiv8":605208,"C7QLEb_P33g":1150201,"C7NlKOPPRHn":1027188,"C7LB_NrvWik":1096582,"C7IY-hKPkCJ":1261207,"C7F32scvaJp":2450354,"C7DSs_IvhnW":593385,"C7AxKOYP8B5":931527,"C6-CSDYvi3G":1485280,"C67iD3AvlJ4":1005361,"C65AR82P0U8":772265,"C62Yn4PPf_9":2768950,"C6zxEMLPAcI":713607,"C6xRJz0PvV6":576524,"C6usLRsvv1Q":884470,"C6sHnNsve_3":1246659,"C6phHlPvy0T":1498009,"C6m84T0vKfd":1279933,"C6kXUXOPR1T":672650,"C6hxThvPr7S":808215,"C6fPxXev1Li":1412975,"C6csBBXPtLu":784078,"C6aImAevpEL":1349552,"C6XgjhHvPx_":720784,"C6U9RPePbql":1527107,"C6STWNxvx47":1000043,"C6Pt-Tbv6xR":7747073,"C6NN7hnPZB3":4112467,"C6KpiYsPosL":624537,"C6IEg4mP4KF":776393,"C6Ff6FjvZwv":833551,"C6C7U2LvpkA":619073,"C6AV95Vvscx":744249,"C59xXyoPby2":1238437,"C57Lpoav3cj":725373,"C54nQ2Avvk8":1719038,"C52D0YyP9qU":793517,"C5zeaT1vTve":794306,"C5w3FBYvugL":660653,"C5uVrzivfEf":855885,"C5rqqBMvoUu":437634,"C5pL1smPQuB":523051,"C5mmnnivxfn":574455,"C5kBov6v3dF":996165,"C5hc_WhPSNw":388265,"C5e5H3QvKSn":615321,"C5cTj58vULl":398732,"C5ZuiEPP4fK":511270,"C5XKcXyvnRH":591739,"C5UlDwGPdoi":760512,"C5SAgpuvPlc":554332,"C5PbqMlvbKI":621848,"C5M2J-GvvXU":434905,"C5KTIl1vS6Q":341206,"C5Hs9qwv0yR":4417960,"C5FIZ0Evjrd":405158,"C5ClWsdvKmX":752187,"C4_-_SDPhC1":452066,"C49aGm-PxPk":1817737,"C461dCDPNv-":958472,"C44QqV1vfmL":842425,"C41rfjzPknX":1117770,"C4zG2LdPZ6j":370930,"C4wiGZFPA9F":508207,"C4t9W-1PIc-":3195034,"C4rYUgvPfyk":1208677,"C4oz5ZqPiaI":3101134,"C4mPO7BPQ4F":943213,"C4jqNXpvvc5":741777,"C4hFvNYPytU":879743,"C4egxxDPQzR":567090,"C4b7oTFPnZC":419663,"C4ZWPFfvXF4":508168,"C4WxaayPfzH":1607439,"C4UNeadvpq9":360359,"C4RosWivpi-":902174,"C4PD2fWP46f":549294,"C4Md6kuPuQA":1565755,"C4J48bjvqqX":470828,"C4HWGjjPUlo":6693086,"C4ExgUNPJ_Y":3016343,"C4CMNeBSc9S":1611395,"C3_mRzpv97Y":700611,"C39AUr7vThB":526170,"C36dj-rPj0I":630992,"C34_5Z7vKqI":234373,"C3349JhvXd_":1283943,"C31TzvJPL2C":445189,"C3yvV7FPFpz":354153,"C3wKl3SvKNK":2649692,"C3tls6ePvd5":718122,"C3sD0yHvW8V":316721,"C3rBFmKPtvH":4726178,"C3ob-24P611":471937,"C3kXgf9vVyx":254886,"C3lxxIDP2kN":160893,"C3jUXTNPD0e":230612,"C3gvQAjPePA":459366,"C3eJBcuPZ7P":297282,"C3aHRZKPmYl":180156,"C3ZApzjvAZC":370407,"C3WcUjLvx1Q":310753,"C3T1ue0vGaN":222789,"C3Py0Hvvyis":526928,"C3RQsybvNDF":1538457,"C3OsWNOv6eN":196789,"C3NT9XzPsvw":437833,"C3MGUIuvr-b":547426,"C3Kbcf1v4yK":417098,"C3EaEZ_v1dm":819326,"C3AV5t1PGtP":175262,"C3B06i9PSKm":192220,"C2_Nxh1v4mz":148189,"C28slmqP0l-":872204,"C27NvsvvMEE":868014,"C24pvTsP-Hv":150947,"C22BpD6vkmf":111034,"C23ZRCXvjIH":813692,"C203Uc7PBwf":159070,"C2w4RFLPVdI":283790,"C2yYZQCvFnx":125584,"C2vi9Payua6":224465,"C2rxWOOvzyp":121893,"C2tqp18PsWv":237504,"C2pORhDvvtj":112768,"C2qqJeJP8hI":114244,"C2oDPacPyH3":107449,"C2lZn88vV-i":89872,"C2i7fZOP-cO":93163,"C2gWzncPZ6w":101230,"C2dyHAwPdIo":110501,"C2cWWiuv-9V":96337,"C2bNldhvF2p":74668,"C2YpOImvCbI":77389,"C2WCYwgvs7b":157097,"C2SAKZlv9ql":128014,"C2Tf1ELPQcW":82033,"C2Q6vxAvkFW":99466,"C2OVYFjPzwI":125435,"C2KUB23P8Uz":541736,"C2LxuSIvY_-":82199,"C2HsgQlvnjm":446352,"C2Jnd6XPO-D":104551,"C2D-Sr8P_eu":87234,"C1_-6idv0JI":170055,"C2BeAAJv2pP":111570,"C1-4prsvSJl":100482,"C18TJymvRNi":75810,"C15wNKbPjmf":91824,"C13KORHPRtC":157562,"C10l2QxPWVr":94033,"C1zJ4XDvHr5":212801,"C1yBmRbvJZf":146580,"C1t1iHQvQW8":203636,"C1vcjmXP3HV":89945,"C1s4M-cPeca":212578,"C1qTjSdPNWE":136327,"C1ntR1EPqPG":82847,"C1mH64bvXa_":119412,"C1joTWdvOCI":229287,"C1lKBGRPaV1":68155,"C1ijuK4Pskm":109201,"C1gMTVOvsXc":93636,"C1dbLtbvoOt":81167,"C1b58amvWQE":129030,"C1a2sM2PGJ7":194679,"C1YRTG6Punk":63132,"C1Vy88uvSiY":77738,"C1ULgg9PM4o":246968,"C1TJPpQvKt4":62757,"C1Rp_DRPjFj":136110,"C1QihBXP1zt":121564,"C1N9H_Sv1Z0":56788,"C1LY9F8vQSy":64911,"C1I1nFdP_2I":79182,"C1HVHhovKcQ":107957,"C1GQ9Tbvtj6":58134,"C1Dq9XzPEmz":77164,"C1BL-ulPQ_X":67565,"C0-h0YxPmUU":252151,"C08faCavJL2":86669,"C06cufRPfJ5":398601,"C03xd3EPRMM":84017,"C05QSEpPtLB":54107,"C02ysh-PP96":58805,"C01MpusPyWC":118590,"C00NIegvBTU":145142,"C0xqWYOPEGw":86907,"C0wBs-YP3qh":336287,"C0vE3_ZPUq0":52788,"C0tfcxhvFyK":75208,"C0sgwD2P4tF":152348,"C0p8fNuPZEJ":75515,"C0nSu58PJSJ":64555,"C0lu1MiPBaf":71807,"C0kxJD_PoZR":65572,"C0jKDnqvBNf":473987,"C0iM5T-PGzB":45483,"C0glTi3vVlv":151827,"C0d_3MLvuEr":119925,"C0fno12P_Aj":66115,"C0dO8s-vxhJ":47411,"C0afvFGvkz-":744398,"C0WTAixvt54":87400,"C0YJ4AOv7JR":186255,"C0T1saFvSRj":36295,"C0VL2cIvAm-":82911,"C0RKIcbveyc":42462,"C0SxpTaPqcH":39760,"C0QQqwWPFjL":3012988,"C0NmBpzP5ZX":104131,"C0JdJQvPzDM":183313,"C0Ib0ikP44R":102852,"C0A9IZWPltP":532781};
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
function scaleItem(text,serv,base){
  base=base||6;
  if(!serv||serv===base)return text;
  if(/^[\(（]?\s*(?:for|based on|para|pour|für|untuk|cho|สำหรับ|auf basis von|según|verser|com base em|อิงจาก|tính theo|以)?\s*\d+\s*(?:인분\s*기준|인분|人分|servings?|Portionen|portions?|porciones|porções|porsi|份|เสิร์ฟ|khẩu phần)\s*(?:の分量|為準|为准)?\s*[\)）]?$/i.test(String(text).trim()))return text;
  var f=serv/base;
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
function scaleStep(text,serv,base){
  base=base||6;
  if(!serv||serv===base)return text;
  var f=serv/base;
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

function baseServ(r){
  var m=String((r&&r.servings)||'').match(/(\d+)\s*(?:인분\s*기준|인분|人分|servings?|Portionen|portions?|porciones|porções|porsi|份|เสิร์ฟ|khẩu phần)/i);
  if(m)return parseInt(m[1],10);
  var items=[];
  ((r&&r.groups)||[]).forEach(function(g){items=items.concat(g.items||[]);});
  for(var i=0;i<items.length;i++){
    var t=String(items[i].text||items[i]).trim();
    var mm=t.match(/^[\(（]?\s*(?:for|based on|para|pour|für|untuk|cho|สำหรับ|auf basis von|según|verser|com base em|อิงจาก|tính theo|以)?\s*(\d+)\s*(?:인분\s*기준|인분|人分|servings?|Portionen|portions?|porciones|porções|porsi|份|เสิร์ฟ|khẩu phần)\s*(?:の分量|為準|为准)?\s*[\)）]?$/i);
    if(mm)return parseInt(mm[1],10);
  }
  return 6;
}
function servUI(base){
  base=base||6;var opts=[2,3,4,6];if(opts.indexOf(base)<0)opts.push(base);opts.sort(function(a,b){return a-b;});
  var btns=opts.map(function(n){
    return '<button type="button" data-serv="'+n+'" aria-pressed="'+(S.serv===n)+'">'
      +n+' portions'+(n===base?' (original)':'')+'</button>';
  }).join('');
  return '<div class="serv"><p class="serv-label">Portion</p>'
    +'<div class="serv-btns" role="group" aria-label="Choisir les portions">'+btns+'</div>'
    +'<p class="serv-note">Les quantités originales sont pour '+base+' portions. Les quantités d’ingrédients et d’instructions pour 2, 3 ou 4 portions sont simplement divisées de l’original, servez-vous-en comme guide et assaisonnez à votre goût. 1 cuillère = 15 ml.</p></div>';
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
    return '<h4>'+esc(g.label)+'</h4><ul>'+g.items.map(function(t){return '<li>'+hl(scaleItem(t,S.serv,baseServ(r)))+'</li>';}).join('')+'</ul>';
  }).join('');
  if(groups)groups=servUI(baseServ(r))+groups;
  var st=splitTips(r.steps);
  var steps=st.steps.map(function(s){return '<li>'+hl(scaleStep(s.replace(/^-\s*/,''),S.serv,baseServ(r)))+'</li>';}).join('');
  var allTips=(r.tip||[]).concat(st.tips);
  var tips=allTips.length?'<div class="tips"><b>TIP</b><ul>'+allTips.map(function(t){return '<li>'+esc(scaleStep(String(t).replace(/^-\s*/,''),S.serv,baseServ(r)))+'</li>';}).join('')+'</ul></div>':'';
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
    +'<div class="dhead"><button type="button" id="detailClose" aria-label="Fermer le détail">✕</button></div>'
    +'<div class="dbody">'+img+'<div class="chead"><h3>'+esc(r.name)+'</h3>'+badge+'</div>'
    +(r.sub?'<p class="csub">'+esc(r.sub)+'</p>':'')
    +(meta?'<p class="meta">'+esc(meta)+'</p>':'')
    +'<div class="acts">'+link+favBtn+copyBtn+'<button type="button" id="shareBtn">Partager</button></div>'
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
      +'<span class="rcard-meta"><span class="rcard-serv">'+baseServ(r)+' portions</span><span class="rcard-date">'+fmtDate(r.date)+'</span></span></span>'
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
    S.serv=baseServ(R[S.sel]);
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
      copyText(r.name+' ('+S.serv+' portions'+(S.serv===baseServ(r)?', original':', divisé de l’original de '+baseServ(r)+' portions à titre indicatif. 1 cuillère = 15 ml')+')\n'+r.groups.map(function(g){return '['+g.label+']\n'+g.items.map(function(t){return scaleItem(t,S.serv,baseServ(r));}).join('\n');}).join('\n'),'Ingrédients');
    }else{
      var st2=splitTips(r.steps);
      var tipTxt=st2.tips.length?('\n\n💡 TIP\n'+st2.tips.map(function(t){return scaleStep(t,S.serv,baseServ(r));}).join('\n')):'';
      copyText(r.name+' ('+S.serv+' servings)\n'+st2.steps.map(function(s){return scaleStep(s,S.serv,baseServ(r));}).join('\n')+tipTxt,'Instructions');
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
    if(R[hi].code===hCode){S.sel=hi;S.pin=true;S.serv=baseServ(R[hi]);S.detailOpen=true;break;}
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
    S.sel=slotPick;S.pin=true;S.serv=baseServ(R[slotPick]);S.detailOpen=true;
    draw();
  });
}
$('randomBtn').addEventListener('click',spinRandom);
$('favBtn').addEventListener('click',function(){
  if(document.body.classList.contains('yt-mode')||document.body.classList.contains('xmas-mode'))showRecipes();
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
    if(navigator.share){navigator.share({title:r3.name,url:rlink}).catch(function(){});}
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
var YT={"latest":[{"id":"ANwO-LwMu8k","title":"오남매 월동 준비 완료! 귀여운 겨울옷 가득 쇼핑했어요🤗🛒","views":"3.3만","date":"6일 전"},{"id":"tJi8kj7QAs4","title":"아내에게 사랑받는 법? 생각보다 간단합니다😉 | 남편용 초간단 레시피","views":"3.6만","date":"13일 전"}],"popular":[{"id":"iHnWRk0D-HI","title":"벽난로에 다락방까지! 오남매 육아에 최적화 된 단독 주택🏡 | 수연이네 집들이","views":"79만","date":"1개월 전"},{"id":"4tPhsF3Dewo","title":"아들 셋, 딸 하나 엄마의 마지막 젠더리빌 파티🎊 과연 다섯째의 성별은…?!","views":"22만","date":"6개월 전"}],"educational":[{"id":"rkcAzkFFvLc","title":"1살 아기에게도 필요한 성교육? 영유아 성고민 전부 물어보고 왔습니다!👶🏻","views":"8.3만","date":"9개월 전"},{"id":"dDVX9exhgGg","title":"아이를 위한 필수 영상‼️ 소아질병 예방부터 대처법까지! | 유치 관리•포경수술•성조숙증•응급실 가는 기준","views":"3.8만","date":"6개월 전"}]};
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
  document.body.classList.remove('xmas-mode');
  var x0=$('xmasTab');if(x0){x0.classList.remove('active');x0.removeAttribute('aria-current');}
  document.body.classList.add('yt-mode');
  var r=$('recipeTab'),y=$('ytTab');
  if(r){r.classList.remove('active');r.removeAttribute('aria-current');}
  if(y){y.classList.add('active');y.setAttribute('aria-current','page');}
  drawYT();
  window.scrollTo(0,0);
};
window.showRecipes=function(){
  document.body.classList.remove('yt-mode');
  document.body.classList.remove('xmas-mode');
  var x1=$('xmasTab');if(x1){x1.classList.remove('active');x1.removeAttribute('aria-current');}
  var r=$('recipeTab'),y=$('ytTab');
  if(y){y.classList.remove('active');y.removeAttribute('aria-current');}
  if(r){r.classList.add('active');r.setAttribute('aria-current','page');}
  window.scrollTo(0,0);
};

/* 크리스마스 탭 (2026-12-24): 시즌 지나면 CHRISTMAS_TAB을 false로 바꾸면 탭과 화면이 모두 숨겨진다 */
var CHRISTMAS_TAB=true;
var XMAS_CODES=["DhWeKQpsJ8Q", "DbPGuXjhs7A", "Dfa5fnDBcm9", "De5ZJ_shhiM", "DDgCyafPJJF", "DHHm-z6hmKk", "C4WxaayPfzH", "DaeKwXBhy61", "DdSZsrgBOC9", "DIFaVU8BtvS", "DatogAXBdKs"];
var XMAS_VIEW="Voir la recette";
function drawChristmas(){
  var el=$('xmasGrid');if(!el||el.dataset.done)return;el.dataset.done='1';
  el.innerHTML=XMAS_CODES.map(function(code){
    var idx=-1;for(var i=0;i<R.length;i++){if(R[i].code===code){idx=i;break;}}
    if(idx<0)return '';
    var r=R[idx];
    return '<button type="button" class="xmas-card" data-i="'+idx+'">'
      +'<img src="/thumbs-lg/'+code+'.jpg" alt="" loading="lazy" onerror="this.style.display=\'none\'">'
      +'<span style="margin:0"><b>'+esc(r.name)+'</b><span>'+esc(XMAS_VIEW)+' &rsaquo;</span></span></button>';
  }).join('');
  el.addEventListener('click',function(e){
    var card=e.target.closest?e.target.closest('.xmas-card'):null;if(!card)return;
    var idx=parseInt(card.getAttribute('data-i'),10);if(isNaN(idx)||!R[idx])return;
    S.sel=idx;S.pin=true;S.serv=baseServ(R[idx]);S.detailOpen=true;
    if(window.track)track('recipe_view',{recipe:R[idx].name.slice(0,80)});
    place();
    try{if(R[idx].code)history.replaceState(null,'','#'+R[idx].code);}catch(err){}
  });
}
window.showChristmas=function(){
  if(!CHRISTMAS_TAB)return;
  document.body.classList.remove('yt-mode');
  document.body.classList.add('xmas-mode');
  var r=$('recipeTab'),y=$('ytTab'),x=$('xmasTab');
  if(r){r.classList.remove('active');r.removeAttribute('aria-current');}
  if(y){y.classList.remove('active');y.removeAttribute('aria-current');}
  if(x){x.classList.add('active');x.setAttribute('aria-current','page');}
  drawChristmas();
  window.scrollTo(0,0);
};
if(CHRISTMAS_TAB){var _xt=$('xmasTab');if(_xt)_xt.hidden=false;}
if(window.location.hash==='#youtube'){window.showYT();}
if(window.location.hash==='#christmas'){window.showChristmas();}
drawCounts();
drawYears();drawChips();draw();
})();

