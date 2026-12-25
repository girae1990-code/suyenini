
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
function fmtIgViews(n){if(n>=10000000)return Math.round(n/10000).toLocaleString('en-US')+'\uB9CC';if(n>=100000)return Math.round(n/10000)+'\uB9CC';if(n>=10000)return (n/10000).toFixed(1)+'\uB9CC';return n.toLocaleString('en-US');}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function norm(s){return String(s).toLowerCase().replace(/\s+/g,'');}
/* 레시피 고유 URL용 slug: 요리명을 로마자로 변환 (2026-12-16).
   build_recipes.py의 Python slugify와 동일한 규칙이어야 한다.
   URL은 /recipes/<slug>-<인스타코드> (예: /recipes/bakute-Dg_S5opoNGl). */
function slugify(name){
  var INITIAL=['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'];
  var VOWEL=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
  var FINAL=['','k','k','k','n','n','n','t','l','l','l','l','l','l','l','l','m','p','p','t','t','ng','t','t','k','t','p','t'];
  var out='';
  for(var i=0;i<name.length;i++){
    var ch=name[i],o=name.charCodeAt(i);
    if(o>=0xAC00&&o<=0xD7A3){
      var s=o-0xAC00;
      out+=INITIAL[Math.floor(s/(21*28))]+VOWEL[Math.floor((s%(21*28))/28)]+FINAL[s%28];
    }else if(/[A-Za-z0-9]/.test(ch)){
      out+=ch.toLowerCase();
    }else{
      out+='-';
    }
  }
  return out.replace(/-+/g,'-').replace(/^-|-$/g,'')||'recipe';
}
var nameCounts={};
R.forEach(function(r){var k=norm(r.name);nameCounts[k]=(nameCounts[k]||0)+1;});
var CH=[
['고기·해산물',[['소고기',/소고기|한우|차돌|소갈비|양지|사태|채끝|^(?!.*(돼지|돈가스|돈까스|닭)).*(등심|안심)/],['돼지고기',/돼지|앞다리|삼겹|목살|항정|등갈비|제육|베이컨/],['닭',/닭/],['오리',/오리/],['명란',/명란/],['고등어',/고등어/],['연어',/연어/],['새우',/새우(?!젓)/],['오징어',/오징어/],['굴',/(^|[^가-힣])굴($|[^가-힣소])/],['황태',/황태/],['게살',/게살|대게|꽃게/],['어묵',/어묵|오뎅/],['참치',/참치캔|참치(?!액)/]]],
['채소',[['대파',/대파/],['양파',/양파/],['감자',/감자(?!전분)/],['고구마',/고구마/],['단호박',/단호박/],['애호박',/애호박/],['양배추',/양배추/],['배추',/배추/],['봄동',/봄동/],['미나리',/미나리/],['쪽파',/쪽파/],['시금치',/시금치/],['무',/(^|[^가-힣])무($|[^가-힣말])|월동무/],['버섯',/버섯|새송이|표고|양송이|팽이|느타리/],['토마토',/토마토/],['오이',/오이(?!고추)/],['가지',/가지/],['부추',/부추/],['깻잎',/깻잎/],['쑥',/쑥/],['당근',/당근/],['파프리카',/파프리카|피망/],['콩나물',/콩나물/],['숙주',/숙주/],['브로콜리',/브로콜리/],['미역',/미역/],['레몬',/레몬/],['사과',/사과/]]],
['그 밖에',[['두부',/두부/],['달걀',/계란|달걀|메추리알/],['치즈',/치즈/],['떡',/떡(?!갈비)/],['국수·면',/소면|칼국수|수제비|국수|파스타|라면|우동|냉면|쫄면|면 /],['당면',/당면/],['빵',/빵(?!가루)|또띠아|바게트|식빵|모닝빵/],['쌀·밥',/(^|[^가-힣])쌀(?!가루)|찹쌀|누룽지/],['우유',/우유/],['들깨가루',/들깨가루/],['김',/(^|[^가-힣])김($|[^가-힣치])|김가루/],['옥수수',/옥수수/]]]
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
var QUICK=['소고기','돼지고기','오리','닭'];
var PAGE=60;
var S={q:'',y:0,on:{},sel:0,more:false,limit:PAGE,pin:false,serv:6,favOnly:false,detailOpen:false,compact:store('suyenini-compact',false),type:'전체'};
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
/* 동의어 통합 (2026-12-16 검색 개선): 같은 재료의 다른 이름은 하나로 찾는다. */
var SYN_GROUPS=[
['달걀','계란'],
['어묵','오뎅'],
['소고기','쇠고기'],
['돼지고기','돈육'],
['닭고기','닭'],
['다짐육','다진고기','다진소고기','다진돼지고기','간고기'],
['파스타','스파게티'],
['올리브유','올리브오일'],
['고춧가루','고추가루'],
['후추','후춧가루'],
['맛술','미림'],
['생크림','휘핑크림'],
['쪽파','실파'],
['우동','우동면'],
['새송이','새송이버섯'],
['방울토마토','방토'],
['아보카도','아보가도'],
['스팸','햄'],
['소시지','소세지'],
['떡볶이떡','떡볶이용떡'],
['모짜렐라','모짜렐라치즈','모차렐라'],
['베이컨','베이컨칩']
];
function synOf(t){
  for(var i=0;i<SYN_GROUPS.length;i++){
    if(SYN_GROUPS[i].indexOf(t)!==-1)return SYN_GROUPS[i];
  }
  return [t];
}
function chipFor(t){
  for(var i=0;i<chips.length;i++){
    if(chips[i].label===t)return chips[i];
  }
  return null;
}
function chipForGroup(t){
  var g=synOf(t);
  for(var k=0;k<g.length;k++){
    var c=chipFor(g[k]);
    if(c)return c;
  }
  return null;
}
function termHit(i,t){
  var g=synOf(t);
  for(var k=0;k<g.length;k++){
    if(hay[i].txt.indexOf(g[k])!==-1)return true;
  }
  var c=chipForGroup(t);
  return c?chipHit(i,c.re):false;
}
function termNameHit(i,t){
  var g=synOf(t);
  for(var k=0;k<g.length;k++){
    if(hay[i].name.indexOf(g[k])!==-1)return true;
  }
  var c=chipForGroup(t);
  return c?c.re.test(R[i].name):false;
}
/* 요리 종류 필터 (2026-12-16 검색 개선): 요리 이름 기준 정규식. */
var TYPES=[
['전체',null],
['국·찌개',/국$|국밥|탕$|찌개|전골|스프|수프|스튜|짜글이|샤브|나베|청국장|육개장|수제비|옹심이|개장|바쿠테|순두부|된장|사골|굴라쉬|보르쉬|포토푀|닭한마리|닭두마리/],
['덮밥·카레',/덮밥|돈부리|카레|마파|[^우]동$|덮$|로코모코|하이라이스|포케/],
['솥밥·밥',/솥밥|볶음밥|김밥|초밥|리조또|리조토|밥$|누룽지|룽지|누룽|오므라이스|타코라이스|나시고랭/],
['면·파스타',/면|국수|파스타|우동|짬뽕|잡채|라면|냉면|쫄면|소면|칼국수|수제비|스파게티|짜장|모밀|차우멘|팟타이|분짜|투움바/],
['고기·생선',/볶음|[^떡]볶이|볶$|조림|찜|구이|불고기|보쌈|스테이크|갈비|삼겹|돈까스|돈가스|탕수|깐풍기|제육|항정|닭갈비|수육|치킨|함박|콩불|불백|폭찹|폭립|윙|너겟|튀김|자박이|지삼선|어향|갈매기|마요|북경오리|오리산더미|크림닭|크림단호박|크림오징어|크림감자/],
['토스트·빵',/토스트|샌드|빵|팬케이크|파이|버거|바게트|또띠아|핫도그|크로와상|와플|도넛|베이글|피자|케이크|타코(?!라이스)|랩|반미|판콘토마테/],
['전·반찬',/전$|부침|오믈렛|무침|샐러드|샥슈카|나물$|장아찌|젓갈|깍두기|겉절이|지짐|만두|오꼬노미야끼|프리타타|말이|범벅|(^|[^보])쌈/],
['간식·죽',/죽$|떡$|떡볶이|약밥|배숙|모찌|인절미|경단|약과|식혜|푸딩|젤리|빙수|호떡|쿠키|아이스크림/]
];
function typeHit(i){
  if(!S.type||S.type==='전체')return true;
  for(var k=0;k<TYPES.length;k++){
    if(TYPES[k][0]===S.type){
      var re=TYPES[k][1];
      return re?re.test(norm(R[i].name)):true;
    }
  }
  return true;
}
function match(i){
  var r=R[i];
  if(S.favOnly&&!isFav(i))return false;
  if(S.y&&r.year!==S.y)return false;
  for(var k=0;k<chips.length;k++){
    if(S.on[chips[k].label]&&!chipHit(i,chips[k].re))return false;
  }
  return typeHit(i);
}
function score(i){
  var t=terms();
  return (t.length&&t.every(function(x){return termNameHit(i,x);}))?0:1;
}
function hl(s){
  var out=esc(s);
  var seen={};
  terms().forEach(function(t){
    synOf(t).forEach(function(w){
      if(seen[w])return;seen[w]=1;
      var pat=esc(w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      out=out.replace(new RegExp(pat,'gi'),function(m){return '<mark>'+m+'</mark>';});
    });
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
  var ys=[[0,'전체'],[2023,'2023'],[2024,'2024'],[2025,'2025'],[2026,'2026']];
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
  h+='<button class="more" type="button" id="more">'+(S.more?'재료 버튼 접기':'재료 전체 보기 ('+chips.length+'개)')+'</button>';
  $('chips').innerHTML=h;
}
function drawTypes(){
  var h=TYPES.map(function(t){
    return '<button type="button" class="type" data-t="'+esc(t[0])+'" aria-pressed="'+(S.type===t[0])+'">'+esc(t[0])+'</button>';
  }).join('');
  $('types').innerHTML=h;
}
function syncTypeBtns(){
  var btns=$('types').querySelectorAll('.type');
  for(var i=0;i<btns.length;i++){
    btns[i].setAttribute('aria-pressed',String(btns[i].getAttribute('data-t')===S.type));
  }
}
function fmtDate(d,long){
  if(!d)return '';
  var p=d.split('-');
  return long?(p[0]+'년 '+(+p[1])+'월 '+(+p[2])+'일'):(p[0]+'.'+String(p[1]).padStart(2,'0')+'.'+String(p[2]).padStart(2,'0'));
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
  return fmtNum(x)+unit;
}
var SCALE_UNITS='스푼|국자|컵|인분|개|장|마리|대|모|통|알|톨|봉지|봉|포기|캔|뿌리|줄기|줄|송이|단|조각|팩|줌|잎|병|kg|ml|L|l|g|T|t';
function scaleItem(text,serv,base){
  base=base||6;
  if(!serv||serv===base)return text;
  if(/^[\(（]?\s*(?:for|based on|para|pour|für|untuk|cho|สำหรับ|auf basis von|según|verser|com base em|อิงจาก|tính theo|以)?\s*\d+\s*(?:인분\s*기준|인분|人分|servings?|Portionen|portions?|porciones|porções|porsi|份|เสิร์ฟ|khẩu phần)\s*(?:の分量|為準|为准)?\s*[\)）]?$/i.test(String(text).trim()))return text;
  var f=serv/base;
  var done=[];
  function keep(str){done.push(str);return '\uE000'+(done.length-1)+'\uE001';}
  var out=String(text);
  // 한 스푼 반 / 한스푼
  out=out.replace(/한\s*스푼\s*반/g,function(){return keep('약 '+scaleVal(1.5,'스푼',f));});
  out=out.replace(/한\s*스푼/g,function(){return keep('약 '+scaleVal(1,'스푼',f));});
  // 반 + 단위 (반 스푼, 반개, 반 포기)
  out=out.replace(new RegExp('반\\s*('+SCALE_UNITS+')','g'),function(m,u){
    return keep('약 '+scaleVal(0.5,u,f));
  });
  // 범위: 2~3스푼, 500~600ml
  out=out.replace(new RegExp('(\\d+(?:\\.\\d+)?)\\s*~\\s*(\\d+(?:\\.\\d+)?)\\s*('+SCALE_UNITS+')','g'),
    function(m,a,b,u){
      var lo=scaleVal(parseFloat(a),u,f),hi=scaleVal(parseFloat(b),u,f);
      var loNum=lo.replace(/(kg|ml|L|g|스푼|국자|컵|인분|개|장|마리|대|모|통|알|톨|봉지|봉|포기|캔|뿌리|줄기|줄|송이|단|조각|팩|줌|잎|병|T|t)$/,'');
      return keep('약 '+loNum+'~'+hi);
    });
  // 분수: 1/2개
  out=out.replace(new RegExp('(\\d+)\\s*/\\s*(\\d+)\\s*('+SCALE_UNITS+')','g'),
    function(m,a,b,u){return keep('약 '+scaleVal(parseInt(a,10)/parseInt(b,10),u,f));});
  // 일반 숫자+단위 (앞에 이미 '약'이 있으면 중복 방지)
  out=out.replace(new RegExp('(약\\s*)?(\\d+(?:\\.\\d+)?)\\s*('+SCALE_UNITS+')','g'),
    function(m,approx,v,u){return keep('약 '+scaleVal(parseFloat(v),u,f));});
  return out.replace(/\uE000(\d+)\uE001/g,function(m,i){return done[+i];});
}
// 만드는 법 단계 분량 조절: 시간(분·시간·초), 온도(도), 인덕션 단, 인분 기준, 등분은 바꾸지 않음
var STEP_UNITS='스푼|국자|컵|개|장|마리|대|모|통|알|톨|봉지|봉|포기|캔|뿌리|줄기|줄|송이|팩|줌|잎|병|kg|ml|L|l|g|T|t';
function scaleStep(text,serv,base){
  base=base||6;
  if(!serv||serv===base)return text;
  var f=serv/base;
  var done=[];
  function keep(str){done.push(str);return '\uE000'+(done.length-1)+'\uE001';}
  var out=String(text);
  // '달걀 1개씩 넣어'처럼 하나씩 넣는 동작은 분량이 아니므로 그대로 둠
  out=out.replace(/\d+(?:\.\d+)?\s*개씩/g,function(m){return keep(m);});
  // 한/두/세... + 계량 단위 (한 스푼 반 포함). 개수 단위는 '젓가락 두 개' 같은 오탐을 피해 제외
  var words={'한':1,'두':2,'세':3,'네':4,'다섯':5,'여섯':6,'일곱':7,'여덟':8,'아홉':9,'열':10};
  out=out.replace(/(한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*(스푼|컵|국자)(\s*반(?![가-힣]))?/g,
    function(m,w,u,half){return keep('약 '+scaleVal(words[w]+(half?0.5:0),u,f));});
  // 반 + 단위 ('반대쪽' 오탐을 피해 대는 제외)
  out=out.replace(new RegExp('반\\s*(스푼|국자|컵|개|장|마리|모|통|알|톨|봉지|봉|포기|캔|뿌리|줄기|줄|송이|팩|줌|잎|병)(?![A-Za-z])','g'),
    function(m,u){return keep('약 '+scaleVal(0.5,u,f));});
  // 범위: 2~3스푼, 500~600ml
  out=out.replace(new RegExp('(\\d+(?:\\.\\d+)?)\\s*~\\s*(\\d+(?:\\.\\d+)?)\\s*('+STEP_UNITS+')(?![A-Za-z])','g'),
    function(m,a,b,u){
      var lo=scaleVal(parseFloat(a),u,f),hi=scaleVal(parseFloat(b),u,f);
      var loNum=lo.replace(new RegExp('('+STEP_UNITS+')$'),'');
      return keep('약 '+loNum+'~'+hi);
    });
  // 분수: 1/2개 (2/3 정도 같은 비율은 단위가 없어 그대로 둠)
  out=out.replace(new RegExp('(\\d+)\\s*/\\s*(\\d+)\\s*('+STEP_UNITS+')(?![A-Za-z])','g'),
    function(m,a,b,u){return keep('약 '+scaleVal(parseInt(a,10)/parseInt(b,10),u,f));});
  // 일반 숫자+단위
  out=out.replace(new RegExp('(약\\s*)?(\\d+(?:\\.\\d+)?)\\s*('+STEP_UNITS+')(?![A-Za-z])','g'),
    function(m,approx,v,u){return keep('약 '+scaleVal(parseFloat(v),u,f));});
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
      +n+'인분'+(n===base?' (원본)':'')+'</button>';
  }).join('');
  return '<div class="serv"><p class="serv-label">인분 조절</p>'
    +'<div class="serv-btns" role="group" aria-label="인분 고르기">'+btns+'</div>'
    +'<p class="serv-note">원본은 '+base+'인분 양이에요. 다른 인분은 '+base+'인분 기준 재료와 만드는 법 분량을 단순히 나눈 양이라 참고만 하세요. 양념은 입맛에 따라 조절해 주세요. 1스푼은 15ml예요.</p></div>';
}
// Shopping: Korean edition uses Coupang. Other languages default to Amazon,
// except Japanese (Qoo10). See LANGUAGES/SHOP_DEFAULT near the end of this file.
var COUPANG_PID='AF8202531';
// 재료별 대표 제품 (사용자 승인 2026-12-12: 흙 묻은 생물 원물, 로켓프레시/새벽배송)
// 새 재료를 추가할 때는 이 표에 '재료명':'제품 주소' 한 줄만 넣으면 됩니다.
var COUPANG_PRODUCTS={
  '대파':'https://www.coupang.com/vp/products/6528172171?itemId=5911958170&vendorItemId=73210037048',
  '양파':'https://www.coupang.com/vp/products/1074470755?itemId=2573048645&vendorItemId=70565380605',
  '감자':'https://www.coupang.com/vp/products/7708669850?itemId=2281123044&vendorItemId=70278244188',
  '애호박':'https://www.coupang.com/vp/products/4697181411?itemId=5911958981&vendorItemId=73210037770',
  '당근':'https://www.coupang.com/vp/products/1771785217?itemId=3016815201&vendorItemId=71004989271',
  '양배추':'https://www.coupang.com/vp/products/4778232493?itemId=6106533654&vendorItemId=73402883858',
  '토마토':'https://www.coupang.com/vp/products/7217231257?itemId=13051028811&vendorItemId=80313833615',
  '무':'https://www.coupang.com/vp/products/8908729637?itemId=26021211183&vendorItemId=93002965584',
  '쪽파':'https://www.coupang.com/vp/products/4713040136?itemId=5948686003&vendorItemId=73246622113',
  '오이':'https://www.coupang.com/vp/products/2233944921?itemId=5617626770&vendorItemId=72916817045',
  '배추':'https://www.coupang.com/vp/products/2305469305?itemId=3973733722&vendorItemId=71958076222',
  '가지':'https://www.coupang.com/vp/products/6201953323?itemId=6106221109&vendorItemId=73402571733',
  '깻잎':'https://www.coupang.com/vp/products/6357346236?itemId=13404238888&vendorItemId=80658954948',
  '콩나물':'https://www.coupang.com/vp/products/1275124832?itemId=2281054168&vendorItemId=70278175584',
  // 닭정육: 하림 동물복지 인증 닭다리살 냉장 500g (사용자 지정)
  '닭정육':'https://www.coupang.com/vp/products/7942495454?itemId=26460116636&vendorItemId=93435435481',
  '닭다리살':'https://www.coupang.com/vp/products/7942495454?itemId=26460116636&vendorItemId=93435435481',
  // 맛술: 사랑과정성 사랑담은 요리맛샘 230g 2개 (사용자 지정, 조미료 제외의 예외)
  '맛술':'https://www.coupang.com/vp/products/1079438164?itemId=2031105413&vendorItemId=70030574460',
  // 쯔유·생크림·버터·카레 (사용자 지정 2026-12-12, 조미료 제외의 예외)
  '쯔유':'https://www.coupang.com/vp/products/193942663?itemId=10177122302&vendorItemId=3000937174',
  '생크림':'https://www.coupang.com/vp/products/5643862234?itemId=14221657683&vendorItemId=90940652166',
  '버터':'https://www.coupang.com/vp/products/169632751?itemId=485448184&vendorItemId=4223289510',
  '카레':'https://www.coupang.com/vp/products/9499099417?itemId=28297775656&vendorItemId=95250577990',
  // 시오콘부: 분센 시오페 점보 시오콘부 47g (사용자 지정, 다시마는 연결 안 함)
  '시오콘부':'https://www.coupang.com/vp/products/9715393352?itemId=29043136676&vendorItemId=95964290230'
};
// 공식 파트너스 링크 (2026-12-14 생성, link.coupang.com): 고정 제품은 이 링크로, 검색 재료는 아래 검색 링크로 엽니다.
// 닭정육은 공식 검색 링크로 연결됨(2026-12-15). 닭다리살은 파트너스 링크 생성이 제한돼 공식 링크가 없어 기존 방식 유지.
var COUPANG_OFFICIAL_PRODUCTS={
  "가지":"https://link.coupang.com/a/jsO15U7sNE",
  "감자":"https://link.coupang.com/a/jsOELj6yaa",
  "깻잎":"https://link.coupang.com/a/jsO2LRc8gC",
  "굴소스":"https://link.coupang.com/a/jx0DgdzA4G",
  "당근":"https://link.coupang.com/a/jsOGimPxL2",
  "대파":"https://link.coupang.com/a/jsODilKTAW",
  "맛술":"https://link.coupang.com/a/jsO5E3Fjl6",
  "무":"https://link.coupang.com/a/jsOWRISQyO",
  "배추":"https://link.coupang.com/a/jsOY8d8atw",
  "버터":"https://link.coupang.com/a/jsO98QZ4MK",
  "생크림":"https://link.coupang.com/a/jsO9q7l3cq",
  "시오콘부":"https://link.coupang.com/a/jsPbEwuwKW",
  "애호박":"https://link.coupang.com/a/jsOFxVqAjA",
  "양배추":"https://link.coupang.com/a/jsOVugxz8S",
  "양파":"https://link.coupang.com/a/jsOD1zTTZQ",
  "오이":"https://link.coupang.com/a/jsOYgL65hQ",
  "쪽파":"https://link.coupang.com/a/jsOXzILh48",
  "쯔유":"https://link.coupang.com/a/jsO6phyoNg",
  "카레":"https://link.coupang.com/a/jsPaUfAI6S",
  "콩나물":"https://link.coupang.com/a/jsO3tpajZY",
  "토마토":"https://link.coupang.com/a/jsOWdoZz0C"
};
var COUPANG_OFFICIAL_SEARCH={
  "* 달걀":"https://link.coupang.com/a/juLGyf4LfM",
  "* 돼지고기 다짐육":"https://link.coupang.com/a/juLDqMC9hA",
  "* 돼지고기 목살":"https://link.coupang.com/a/juTbfRE1fw",
  "* 딜":"https://link.coupang.com/a/juK5uVceEm",
  "* 리코타치즈":"https://link.coupang.com/a/juK4gcdBYW",
  "* 물":"https://link.coupang.com/a/juLoJApx5o",
  "* 백명란":"https://link.coupang.com/a/juLE3LGlwq",
  "* 사과":"https://link.coupang.com/a/juK2ytnz7k",
  "* 샌드위치용 빵":"https://link.coupang.com/a/juLaYXd4h2",
  "* 소고기 다짐육":"https://link.coupang.com/a/juLxN4Hr9E",
  "LA갈비":"https://link.coupang.com/a/ju1t4zUeZ2",
  "LA갈비 냉동상태":"https://link.coupang.com/a/ju1t4zUeZ2",
  "가브리살":"https://link.coupang.com/a/juUxHIar5U",
  "가쓰오부시":"https://link.coupang.com/a/jsP62AyRzM",
  "가자미":"https://link.coupang.com/a/juGowbkwvt",
  "각종 야채":"https://link.coupang.com/a/juGYKiWQbA",
  "각종 채소":"https://link.coupang.com/a/juKRHmsW7M",
  "간 돼지고기":"https://link.coupang.com/a/ju67UJT4fI",
  "간 마늘":"https://link.coupang.com/a/ju7StN12rI",
  "간마늘":"https://link.coupang.com/a/ju7StN12rI",
  "갈릭 난":"https://link.coupang.com/a/ju8l0YL0ii",
  "갈매기":"https://link.coupang.com/a/ju0ycMGTvw",
  "갈매기살":"https://link.coupang.com/a/juGD6doWoC",
  "갈비":"https://link.coupang.com/a/ju1EkMm63g",
  "갈비살":"https://link.coupang.com/a/juTV9Ry18u",
  "갑오징어":"https://link.coupang.com/a/juKqmHd18S",
  "강낭콩":"https://link.coupang.com/a/juUi6vEftY",
  "강력분":"https://link.coupang.com/a/ju25xXWbLw",
  "건고사리":"https://link.coupang.com/a/juZUNaMyWq",
  "건새우":"https://link.coupang.com/a/juKoMVYe5c",
  "건조 크랜베리":"https://link.coupang.com/a/juTNysi65Q",
  "건조 톳":"https://link.coupang.com/a/ju7fsr4nim",
  "건조가지":"https://link.coupang.com/a/ju7uZFQcYC",
  "건조표고버섯":"https://link.coupang.com/a/ju7tSy2YWi",
  "건포도":"https://link.coupang.com/a/juWb38i0Iu",
  "건홍합":"https://link.coupang.com/a/ju7PGO5kn6",
  "견과류":"https://link.coupang.com/a/juISow0eyG",
  "견과류 한 줌":"https://link.coupang.com/a/juS7PGfWtU",
  "계란":"https://link.coupang.com/a/jsPses4e16",
  "계람":"https://link.coupang.com/a/juXLV51VZI",
  "고구마":"https://link.coupang.com/a/jsPAx6I8EC",
  "고구마 중간 크기":"https://link.coupang.com/a/juJFL4b1zg",
  "고등어":"https://link.coupang.com/a/jsPWyy8ZPM",
  "고메소바바 치킨":"https://link.coupang.com/a/ju4Px0RbtA",
  "고사리":"https://link.coupang.com/a/juG0k52a7w",
  "고수":"https://link.coupang.com/a/jsQnyzYGzY",
  "고추":"https://link.coupang.com/a/juHrGGB4ns",
  "곤드레":"https://link.coupang.com/a/ju6kkma7TU",
  "골든커리":"https://link.coupang.com/a/juJkSQFYu4",
  "골든커리 순한 맛":"https://link.coupang.com/a/ju2gqdmzAa",
  "골든커리 순한맛":"https://link.coupang.com/a/jsPaUfAI6S",
  "곰탕뼈":"https://link.coupang.com/a/juUWNaWC9Q",
  "공심채":"https://link.coupang.com/a/juIKCBE1Tg",
  "관자":"https://link.coupang.com/a/juHSynN3am",
  "구르메 치즈":"https://link.coupang.com/a/juTCuY6Zl6",
  "국거리 소고기":"https://link.coupang.com/a/juU1My4fg4",
  "국거리 한우":"https://link.coupang.com/a/juLjT1BuHA",
  "국거리용 소고기":"https://link.coupang.com/a/juIO20lMvR",
  "국물용 멸치":"https://link.coupang.com/a/juF9UaZrwa",
  "국물용멸치":"https://link.coupang.com/a/ju3wKvp4Oy",
  "국수":"https://link.coupang.com/a/juIw0w0uGW",
  "굴":"https://link.coupang.com/a/juG3DHYYkS",
  "귤":"https://link.coupang.com/a/ju3MPDOsjA",
  "그라나파다노 치즈":"https://link.coupang.com/a/juUaTZlGQC",
  "그라다파다노치즈":"https://link.coupang.com/a/ju1azOFTwq",
  "그릭요거트":"https://link.coupang.com/a/juFVvuXegK",
  "그린빈":"https://link.coupang.com/a/juZkFjggIS",
  "그린올리브":"https://link.coupang.com/a/juVuWf6PQW",
  "그릴리 직화 후랑크":"https://link.coupang.com/a/ju2LKvW8E8",
  "김":"https://link.coupang.com/a/jsQn7KtWhg",
  "김가류":"https://link.coupang.com/a/ju2ZLASeZ2",
  "김밥용 김":"https://link.coupang.com/a/juH3YVRqrk",
  "김자반":"https://link.coupang.com/a/jsQNjmT2DQ",
  "김치":"https://link.coupang.com/a/juGxIM30iy",
  "김치 반포기":"https://link.coupang.com/a/juZavXiMKa",
  "김치찌개용 참치":"https://link.coupang.com/a/ju6Y6c7Mqa",
  "깍두기":"https://link.coupang.com/a/ju8dqpMQ1c",
  "꼬마 새송이버섯":"https://link.coupang.com/a/ju6MdR0QP6",
  "꼰길리에 파스타":"https://link.coupang.com/a/juT8QmUStM",
  "꽁치캔":"https://link.coupang.com/a/ju2UlEwPHo",
  "꽃새우":"https://link.coupang.com/a/juUnIl2xWe",
  "나또":"https://link.coupang.com/a/juKiUtk4XI",
  "나루토마끼":"https://link.coupang.com/a/juIfCfXSlE",
  "낙지":"https://link.coupang.com/a/juIHCbThoy",
  "남해 시금치":"https://link.coupang.com/a/juXNJjuyKy",
  "납작당면":"https://link.coupang.com/a/juTpdHzo8y",
  "낫또":"https://link.coupang.com/a/jsQT2UFEDA",
  "냉동 LA 갈비":"https://link.coupang.com/a/ju331iTJSu",
  "냉동 다슬기":"https://link.coupang.com/a/juWzPHeXUi",
  "냉동 만두":"https://link.coupang.com/a/juZheVtFf2",
  "냉동 산딸기":"https://link.coupang.com/a/juH61bJVdY",
  "냉동 손질 꽃게":"https://link.coupang.com/a/juHGLvWzGS",
  "냉동 손질 코다리":"https://link.coupang.com/a/ju3BTOmQFw",
  "냉동 오리고기":"https://link.coupang.com/a/juXvZFSMsC",
  "냉동 쭈꾸미":"https://link.coupang.com/a/juXxKnDGyi",
  "냉동갈비":"https://link.coupang.com/a/ju4ukSgNav",
  "냉동꽃게":"https://link.coupang.com/a/ju0pavl7sa",
  "냉동만두":"https://link.coupang.com/a/juH2p4FGCq",
  "냉동새우":"https://link.coupang.com/a/juH8w6wsDc",
  "냉동소갈비":"https://link.coupang.com/a/ju6QMGUl3Y",
  "냉동오리":"https://link.coupang.com/a/ju4NWHuclE",
  "냉동유부":"https://link.coupang.com/a/ju6hwbVNCe",
  "냉이":"https://link.coupang.com/a/jsQYx3Mk1I",
  "냉장 연어":"https://link.coupang.com/a/juWBoIK5q8",
  "노른자":"https://link.coupang.com/a/ju4fMWeosm",
  "누룽지":"https://link.coupang.com/a/jsPyu0YrPE",
  "느타리버섯":"https://link.coupang.com/a/jsPk8CV7Aa",
  "다시마":"https://link.coupang.com/a/jsPXtQmTts",
  "다시마 손바닥 크기":"https://link.coupang.com/a/ju5hSR30ou",
  "다시마채":"https://link.coupang.com/a/jupJ36henc",
  "다진 돼지고기":"https://link.coupang.com/a/juHtFMhlv2",
  "다진 돼지고기 등심":"https://link.coupang.com/a/ju0QFv6uoS",
  "다진 마늘":"https://link.coupang.com/a/ju05iWw1RY",
  "다진 마늘 반스푼":"https://link.coupang.com/a/ju7GwyhrJ6",
  "다진 마늘 크게":"https://link.coupang.com/a/juHgdXSl76",
  "다진 마늘:":"https://link.coupang.com/a/ju05iWw1RY",
  "다진 생강":"https://link.coupang.com/a/juHRfM86uG",
  "다진 소고기":"https://link.coupang.com/a/juGfXZbV92",
  "다진마늘":"https://link.coupang.com/a/jsPfdLF1wG",
  "다진마늘 반스푼":"https://link.coupang.com/a/ju05iWw1RY",
  "다진마늘 크게":"https://link.coupang.com/a/ju05iWw1RY",
  "다진마늘:":"https://link.coupang.com/a/ju05iWw1RY",
  "다진마들":"https://link.coupang.com/a/juX1OyzyP6",
  "다진머늘":"https://link.coupang.com/a/juVpnYnEnk",
  "다진소고기":"https://link.coupang.com/a/ju6l9OnuAT",
  "다짐 육 소고기":"https://link.coupang.com/a/ju5UG7f9sO",
  "다짐육":"https://link.coupang.com/a/juXWx5SMJE",
  "다짐육 소고기":"https://link.coupang.com/a/juGd54BGYC",
  "다짐육소고기":"https://link.coupang.com/a/juY7wYV4Vw",
  "단호박":"https://link.coupang.com/a/jsPBdvj8LY",
  "단호박 반개":"https://link.coupang.com/a/ju1vthvGjQ",
  "단호박 큰 거":"https://link.coupang.com/a/juKytyM0fk",
  "단호박 큰 거 한 개":"https://link.coupang.com/a/ju56d4hdTM",
  "달걀":"https://link.coupang.com/a/jsPfOyoH4C",
  "달걀:":"https://link.coupang.com/a/ju0gkWBgku",
  "달래":"https://link.coupang.com/a/juG89uSfpk",
  "닭 가슴살":"https://link.coupang.com/a/ju656yqqSy",
  "닭 가슴살 안심":"https://link.coupang.com/a/ju5lgz67t6",
  "닭 날개":"https://link.coupang.com/a/juZ2O8jurA",
  "닭 다리 북채":"https://link.coupang.com/a/ju1JgAsQSG",
  "닭 다리 정육":"https://link.coupang.com/a/ju45TmPxNA",
  "닭 윙 날개":"https://link.coupang.com/a/ju57mbC1zU",
  "닭가슴살":"https://link.coupang.com/a/juCwK3boQ0",
  "닭고기":"https://link.coupang.com/a/ju7BMOT8sC",
  "닭고기다짐육":"https://link.coupang.com/a/juZBnnW7eS",
  "닭곰탕":"https://link.coupang.com/a/ju75FlLIaq",
  "닭날개":"https://link.coupang.com/a/ju57mbC1zU",
  "닭다리":"https://link.coupang.com/a/jsQzN4jAmy",
  "닭다리 정육":"https://link.coupang.com/a/juHDen4tVc",
  "닭다리 정육살":"https://link.coupang.com/a/ju50J0xNtI",
  "닭볶음탕용":"https://link.coupang.com/a/ju7EQea4HI",
  "닭볶음탕용 닭":"https://link.coupang.com/a/juHbaz9yDY",
  "닭봉":"https://link.coupang.com/a/juI55MeLPE",
  "닭안심":"https://link.coupang.com/a/ju3OjuyPZI",
  "닭정육":"https://link.coupang.com/a/jut1c5nSWi",
  "당면":"https://link.coupang.com/a/jsPGULo7b2",
  "당면 한 줌":"https://link.coupang.com/a/juUv3rKrEO",
  "대게살":"https://link.coupang.com/a/juVdSb38Pk",
  "대구":"https://link.coupang.com/a/ju7rLiaLWS",
  "대구살":"https://link.coupang.com/a/ju5Np6VfZk",
  "대추":"https://link.coupang.com/a/jsQmQ10sUK",
  "대추방울토마토":"https://link.coupang.com/a/juUJgN1No4",
  "대패":"https://link.coupang.com/a/ju7qIpwnAa",
  "대패 삼겹살":"https://link.coupang.com/a/juXKJsulrw",
  "대패삼겹":"https://link.coupang.com/a/jsQTnNZDiK",
  "대패삼겹살":"https://link.coupang.com/a/jut2gzb1Q4",
  "대패오리고기":"https://link.coupang.com/a/juTI5cBxwO",
  "대하":"https://link.coupang.com/a/juLp0QTima",
  "더미식 육즙고기교자/김치교자/육즙새우교자":"https://link.coupang.com/a/juXt5fu0se",
  "데친 문어":"https://link.coupang.com/a/ju6z4a17Jc",
  "데친 시금치":"https://link.coupang.com/a/juZIgWtyqy",
  "데친 시래기":"https://link.coupang.com/a/ju5XMTZYPs",
  "데친 우거지":"https://link.coupang.com/a/juUpmaov5o",
  "데친고사리":"https://link.coupang.com/a/juZvU00oaO",
  "도라지":"https://link.coupang.com/a/juWfnRvVFA",
  "도토리묵":"https://link.coupang.com/a/ju1FV39kqq",
  "돈가스용 등심":"https://link.coupang.com/a/ju4xG8Pik8",
  "동태":"https://link.coupang.com/a/ju4hEjjYia",
  "돼지 앞다리살":"https://link.coupang.com/a/ju3J8NxxaS",
  "돼지 앞다리살 찌개용":"https://link.coupang.com/a/juZZRgGYyO",
  "돼지갈비":"https://link.coupang.com/a/ju7pFphD7Q",
  "돼지고기":"https://link.coupang.com/a/jsP7NHaWpU",
  "돼지고기 국거리용":"https://link.coupang.com/a/juXITD49V6",
  "돼지고기 다짐육":"https://link.coupang.com/a/jsPWQlGiyH",
  "돼지고기 등갈비":"https://link.coupang.com/a/juYj5qN4Qm",
  "돼지고기 등심 잡채용":"https://link.coupang.com/a/ju000ofhJY",
  "돼지고기 목살":"https://link.coupang.com/a/jsQMgYei2m",
  "돼지고기 목살 대패":"https://link.coupang.com/a/ju2Ep3d72i",
  "돼지고기 불고기용":"https://link.coupang.com/a/ju61d47Kmb",
  "돼지고기 불고기용 앞다리살":"https://link.coupang.com/a/juKwDM21V6",
  "돼지고기 사태":"https://link.coupang.com/a/ju3bzGBeP6",
  "돼지고기 수육용":"https://link.coupang.com/a/juZjf1y3wG",
  "돼지고기 안심":"https://link.coupang.com/a/ju7Aia5Pvo",
  "돼지고기 앞다리":"https://link.coupang.com/a/juKDvJ0qkL",
  "돼지고기 앞다리살":"https://link.coupang.com/a/jsP2T0jFL2",
  "돼지고기 앞다리살 불고기용":"https://link.coupang.com/a/juKP4N56jc",
  "돼지고기 앞다리살 제육용":"https://link.coupang.com/a/ju1TJFiwNM",
  "돼지고기 앞다리살 찌개용":"https://link.coupang.com/a/juI3kJOK1Q",
  "돼지고기 잡채용":"https://link.coupang.com/a/ju1VNibjTE",
  "돼지고기 찌개용 목살":"https://link.coupang.com/a/ju1CXahukC",
  "돼지다짐육":"https://link.coupang.com/a/juWHyVMfO8",
  "돼지앞다리살":"https://link.coupang.com/a/ju3J8NxxaS",
  "두릅":"https://link.coupang.com/a/ju0zzIX3oi",
  "두부":"https://link.coupang.com/a/jsPgpKAFG0",
  "두부 반모":"https://link.coupang.com/a/ju6FgEnsvQ",
  "두부 한 모":"https://link.coupang.com/a/juGbZs8Foa",
  "두부 한 팩":"https://link.coupang.com/a/ju7ZV76toq",
  "두유":"https://link.coupang.com/a/juKBnFZmfI",
  "두유 한 팩":"https://link.coupang.com/a/ju6NCSlOKa",
  "드시모네 요거트":"https://link.coupang.com/a/juUP3i8m9k",
  "등갈비":"https://link.coupang.com/a/jsP1v0b8Sq",
  "등심":"https://link.coupang.com/a/ju141z8T4S",
  "딜":"https://link.coupang.com/a/juGCpQRPmm",
  "땅콩":"https://link.coupang.com/a/juWpNV0Gv6",
  "땅콩버터":"https://link.coupang.com/a/jsP2hWmElE",
  "떡":"https://link.coupang.com/a/ju79v0JjJA",
  "떡국떡":"https://link.coupang.com/a/jsQBtHTfO0",
  "떡국떡 인당":"https://link.coupang.com/a/ju2hU0OmCi",
  "떡꼬치용 떡":"https://link.coupang.com/a/juLfOzYfUi",
  "떡볶이 떡":"https://link.coupang.com/a/jsQLmc445Y",
  "또띠아":"https://link.coupang.com/a/jsQAvMPdqC",
  "또띠아 큰 사이즈":"https://link.coupang.com/a/ju5jkDHCfs",
  "라면사리 또는 우동사리":"https://link.coupang.com/a/juTHV8DQxo",
  "라이스페이퍼":"https://link.coupang.com/a/juIXqpUcvI",
  "라이스페이퍼 or 또띠야":"https://link.coupang.com/a/ju0T9WIdVc",
  "레드페퍼":"https://link.coupang.com/a/juLtWtx4Vg",
  "레몬":"https://link.coupang.com/a/juCsEjkytg",
  "레지아노 칩 치즈":"https://link.coupang.com/a/juTMqJV0Ro",
  "로메인":"https://link.coupang.com/a/ju5mGYFaY8",
  "로즈마리":"https://link.coupang.com/a/juHT9sOmSO",
  "루꼴라":"https://link.coupang.com/a/jsQrPgScdE",
  "리오마레 참치":"https://link.coupang.com/a/juJhUQMqGq",
  "리오마레 참치:":"https://link.coupang.com/a/juYf06YvKK",
  "리오마레 참치캔":"https://link.coupang.com/a/juUOaBpgSi",
  "리코타치즈":"https://link.coupang.com/a/juTK9vOOAK",
  "마늘":"https://link.coupang.com/a/jsPsQZI0bs",
  "마늘 가득":"https://link.coupang.com/a/ju2WqbBmkS",
  "마늘 반 스푼":"https://link.coupang.com/a/ju7C7Ux39w",
  "마늘종":"https://link.coupang.com/a/ju3zS4g5VQ",
  "마늘쫑":"https://link.coupang.com/a/jsQXh2j6JM",
  "마른 미역":"https://link.coupang.com/a/juTXQw2HrU",
  "만가닥 버섯":"https://link.coupang.com/a/ju59oAG3RA",
  "만두":"https://link.coupang.com/a/juZOD3mDRY",
  "만두피":"https://link.coupang.com/a/ju7cSALGcm",
  "만들어 둔 장조림":"https://link.coupang.com/a/ju5y8t67c4",
  "말린 송이 한 줌":"https://link.coupang.com/a/juTwv2yhO0",
  "말린미역":"https://link.coupang.com/a/ju4oRfoq4W",
  "매생이":"https://link.coupang.com/a/juHz0qL5Hg",
  "매실":"https://link.coupang.com/a/jsQt20U860",
  "매운 고추":"https://link.coupang.com/a/ju5SEGUbg4",
  "머쉬멜로 버섯":"https://link.coupang.com/a/juUkRHCjFk",
  "메밀국수":"https://link.coupang.com/a/juKz1Ln6s0",
  "메밀면":"https://link.coupang.com/a/juJzOrUhoG",
  "메추리알":"https://link.coupang.com/a/juU3rvYg32",
  "면":"https://link.coupang.com/a/ju8b10rGHQ",
  "면수":"https://link.coupang.com/a/juH5gZg3i0",
  "멸치":"https://link.coupang.com/a/juGm5iB1gW",
  "명란":"https://link.coupang.com/a/jsPDQCIl8C",
  "명란젓":"https://link.coupang.com/a/jsPGiggbYW",
  "모닝빵":"https://link.coupang.com/a/juGzfm0ny8",
  "모둠쌈 채소":"https://link.coupang.com/a/ju3DMedGwe",
  "모짜렐라":"https://link.coupang.com/a/juVH7C9yM0",
  "모짜렐라 슬라이스 치즈":"https://link.coupang.com/a/juWox5TWE0",
  "모짜렐라 치즈":"https://link.coupang.com/a/jsQytjk5D2",
  "모차렐라 치즈":"https://link.coupang.com/a/ju2orNRhbU",
  "목살":"https://link.coupang.com/a/jsQheFyKyW",
  "목이버섯":"https://link.coupang.com/a/juJpuwDg0y",
  "무 반 토막":"https://link.coupang.com/a/ju6CJklpOS",
  "무 중간 크기":"https://link.coupang.com/a/ju6nmqhA16",
  "무가당 두유":"https://link.coupang.com/a/ju6SDK5Dc4",
  "무말랭이 한줌":"https://link.coupang.com/a/juIQVNKf5U",
  "무순":"https://link.coupang.com/a/ju1AEuRq0a",
  "무작은 거":"https://link.coupang.com/a/ju7HNtm3wG",
  "무화과":"https://link.coupang.com/a/juZxemMKrc",
  "묵은지":"https://link.coupang.com/a/jsQFpqNdfw",
  "묵은지 넉넉히":"https://link.coupang.com/a/juK1f0Mhjg",
  "묵은지 반 포기":"https://link.coupang.com/a/juGBgdn1wq",
  "묵은지 반포":"https://link.coupang.com/a/ju6T4PAdie",
  "문어":"https://link.coupang.com/a/juHBs43K8G",
  "문어: 익힌 문어":"https://link.coupang.com/a/ju029hamgm",
  "물로 씻어낸 묵은지":"https://link.coupang.com/a/juXXYCdehw",
  "미나리":"https://link.coupang.com/a/jsPmrmM6DI",
  "미나리 한 봉":"https://link.coupang.com/a/ju1fjYMCXI",
  "미나리 한단":"https://link.coupang.com/a/ju4kNS8nIq",
  "미니 단호박":"https://link.coupang.com/a/juGLxVyL5o",
  "미니새송이":"https://link.coupang.com/a/juF04OrkZg",
  "미니새송이버섯":"https://link.coupang.com/a/jsQQDYIOM8",
  "미역":"https://link.coupang.com/a/jsP3xoDErs",
  "미역:":"https://link.coupang.com/a/juYef1KH1w",
  "미역줄기":"https://link.coupang.com/a/juTl7vbRUi",
  "바게트":"https://link.coupang.com/a/juVGEgAs3w",
  "바게트빵":"https://link.coupang.com/a/juJmjRCQvs",
  "바나나":"https://link.coupang.com/a/jsQH1aYt4u",
  "바나나 큰 사이즈":"https://link.coupang.com/a/juZJLnRcKO",
  "바지락":"https://link.coupang.com/a/juIqUzxBwO",
  "바지락살":"https://link.coupang.com/a/juUMf69V4C",
  "바질":"https://link.coupang.com/a/jsQXSzbvAy",
  "바질 잎":"https://link.coupang.com/a/juICKjjFF6",
  "바질 한줌":"https://link.coupang.com/a/ju3PCltS1I",
  "밤":"https://link.coupang.com/a/juGsqb4vhQ",
  "밤양갱":"https://link.coupang.com/a/ju3QWG8NEa",
  "밥":"https://link.coupang.com/a/jsPEwXg7uC",
  "밥새우":"https://link.coupang.com/a/jsQ0DB5508",
  "방아잎":"https://link.coupang.com/a/juY5G5hAyW",
  "방울토마토":"https://link.coupang.com/a/jsPxRqMBdQ",
  "방울토마토 한팩":"https://link.coupang.com/a/juWFVTRpZs",
  "방울토마토🍅":"https://link.coupang.com/a/ju8prf35l6",
  "배":"https://link.coupang.com/a/jsQF2XkwKX",
  "배춧잎":"https://link.coupang.com/a/ju2JvnMeL6",
  "백명란":"https://link.coupang.com/a/juG44EqvQI",
  "백숙용 한방재료":"https://link.coupang.com/a/juXBWJGxno",
  "버섯":"https://link.coupang.com/a/jsQtpAHvDU",
  "베이컨":"https://link.coupang.com/a/jsP9LNtzWe",
  "베이컨 또는 햄":"https://link.coupang.com/a/ju8gacayiq",
  "베이크드빈":"https://link.coupang.com/a/juKkHlNn5M",
  "병아리콩":"https://link.coupang.com/a/juJU5dHoSy",
  "보리":"https://link.coupang.com/a/ju8eFP7kmy",
  "보리굴비":"https://link.coupang.com/a/juHETCOzKe",
  "보리새우":"https://link.coupang.com/a/juGp3VIvO8",
  "보리쌀":"https://link.coupang.com/a/ju0sfYS18e",
  "보쌈용 목살":"https://link.coupang.com/a/ju3ytVhDBQ",
  "보쌈용 삼겹":"https://link.coupang.com/a/juIVAy3rRk",
  "보쌈용 삼겹살":"https://link.coupang.com/a/juJOxtMiQu",
  "보쌈용 오겹살":"https://link.coupang.com/a/ju0bmpI08i",
  "복숭아":"https://link.coupang.com/a/juIhcyIkKW",
  "볶음탕용 닭":"https://link.coupang.com/a/juUrswfBwi",
  "봄동":"https://link.coupang.com/a/jsQa7ERo0i",
  "봄동 한 봉":"https://link.coupang.com/a/ju1N81MluD",
  "부챗살 소고기":"https://link.coupang.com/a/ju7hiMOXhQ",
  "부추":"https://link.coupang.com/a/jsPnE8JafI",
  "부추<":"https://link.coupang.com/a/ju6iQUprFs",
  "부침용 두부":"https://link.coupang.com/a/ju0eYjxRls",
  "부침용 두부:":"https://link.coupang.com/a/ju0eYjxRls",
  "불고기용 소고기":"https://link.coupang.com/a/jsPXLfUZQi",
  "불리지 않은 찹쌀":"https://link.coupang.com/a/ju3ZczdJuK",
  "불리지않은쌀":"https://link.coupang.com/a/ju2axSDVv2",
  "불린 녹두":"https://link.coupang.com/a/juZLv6D86S",
  "불린 미역":"https://link.coupang.com/a/jsQeBGoTYa",
  "불린 쌀":"https://link.coupang.com/a/juHeeCLRKe",
  "불린 찹쌀":"https://link.coupang.com/a/juZNgjsL1w",
  "불린 채다시마":"https://link.coupang.com/a/juva3hvfgq",
  "브로첸 빵":"https://link.coupang.com/a/ju5IvAcVEq",
  "브로콜리":"https://link.coupang.com/a/jsPzUDpfRQ",
  "브로콜리 반 송이":"https://link.coupang.com/a/juY81a1DOK",
  "브로콜리 줄기 부분":"https://link.coupang.com/a/ju4vWNma0y",
  "브로콜리 한 송이":"https://link.coupang.com/a/juKarjgtAO",
  "브로콜리:":"https://link.coupang.com/a/ju1nwD3wJw",
  "블랙올리브":"https://link.coupang.com/a/juUCkQ2iYu",
  "비비고통새우만두":"https://link.coupang.com/a/ju5BcStSYm",
  "비트":"https://link.coupang.com/a/juZoCqBmi4",
  "빵":"https://link.coupang.com/a/jsQRcxOiQe",
  "빵에 넣을 사과":"https://link.coupang.com/a/ju4CdlKFjM",
  "사각 페스츄리 생지":"https://link.coupang.com/a/juLv2AbHyu",
  "사각 페이스트리 생지":"https://link.coupang.com/a/juTAQiihO0",
  "사각오뎅":"https://link.coupang.com/a/juY4hs9ILQ",
  "사골":"https://link.coupang.com/a/juUU9NP9uS",
  "사골곰탕":"https://link.coupang.com/a/juXDCB69K0",
  "사과":"https://link.coupang.com/a/jsQlizNqxw",
  "사태":"https://link.coupang.com/a/ju58j4QozQ",
  "삶아 진 병아리콩":"https://link.coupang.com/a/ju0ZGl3R4m",
  "삶은 계란":"https://link.coupang.com/a/juCpHYKZZ6",
  "삶은 달걀":"https://link.coupang.com/a/juJQDIRgKi",
  "삶은계란":"https://link.coupang.com/a/juVBBijK7o",
  "삼겹살":"https://link.coupang.com/a/jsQZdPmQGi",
  "삼치":"https://link.coupang.com/a/juKZmI4CGW",
  "상추":"https://link.coupang.com/a/juKnoRX7sq",
  "새송이":"https://link.coupang.com/a/juWCOiFIK4",
  "새송이버섯":"https://link.coupang.com/a/jsPq3AiVbg",
  "새싹":"https://link.coupang.com/a/juFZoTgxsO",
  "새우":"https://link.coupang.com/a/jsPg0ZA1v2",
  "새우 한 줌":"https://link.coupang.com/a/ju4l9bI2mG",
  "새우<":"https://link.coupang.com/a/juKNfiSV52",
  "샌드위치 햄":"https://link.coupang.com/a/juLcXrxatU",
  "샌드위치용 빵":"https://link.coupang.com/a/juLaYXd4h2",
  "샐러리":"https://link.coupang.com/a/jsQGGThXgW",
  "생 절단 낙지":"https://link.coupang.com/a/ju6D0shxTw",
  "생강":"https://link.coupang.com/a/jsPigWTuAm",
  "생강 아주":"https://link.coupang.com/a/ju3WGlVkDA",
  "생강 진짜":"https://link.coupang.com/a/ju3XYpNSPQ",
  "생강 큰 거":"https://link.coupang.com/a/ju5Y2GxZJY",
  "생강 한 톨":"https://link.coupang.com/a/ju1PsBQsp2",
  "생강강루":"https://link.coupang.com/a/ju0VFZCfSu",
  "생닭":"https://link.coupang.com/a/juVcupNFMy",
  "생대구 작은 거":"https://link.coupang.com/a/ju7rLiaLWS",
  "생메밀면":"https://link.coupang.com/a/juItXuI3Y4",
  "생면칼국수":"https://link.coupang.com/a/ju5gkDkDEi",
  "생미역":"https://link.coupang.com/a/juVwpV7I2S",
  "생수":"https://link.coupang.com/a/juHqdKrFJY",
  "생쌀":"https://link.coupang.com/a/juHhyooHx6",
  "생쌀 흑미":"https://link.coupang.com/a/juZ1nP25vh",
  "생연어":"https://link.coupang.com/a/juT0VlJ5KS",
  "생중화면":"https://link.coupang.com/a/juZ7wAFh0K",
  "생칼국수 면":"https://link.coupang.com/a/juJ6UsXjuS",
  "생칼국수면":"https://link.coupang.com/a/ju0c3RzjAi",
  "샤브샤브용 소고기":"https://link.coupang.com/a/juZugYc7YO",
  "샤브용 소고기":"https://link.coupang.com/a/juIjfTxpLw",
  "소갈비":"https://link.coupang.com/a/juITTIM1Bs",
  "소갈빗살":"https://link.coupang.com/a/ju1Hwo91Ma",
  "소고기":"https://link.coupang.com/a/jsP8u01IKO",
  "소고기 국거리용":"https://link.coupang.com/a/juI72nUVXg",
  "소고기 꽃등심":"https://link.coupang.com/a/ju0BptLp9w",
  "소고기 다짐육":"https://link.coupang.com/a/jsPEVMYV7k",
  "소고기 등심":"https://link.coupang.com/a/juCrpnRz40",
  "소고기 불고기용":"https://link.coupang.com/a/jsQlzgDnFY",
  "소고기 소고기 샤부샤부용":"https://link.coupang.com/a/ju7k57TqRU",
  "소고기 안심·등심":"https://link.coupang.com/a/juTyxlKuwS",
  "소고기 양지":"https://link.coupang.com/a/jsQAQjWpoq",
  "소고기 양지 국거리":"https://link.coupang.com/a/juX0a4yq72",
  "소고기 양지 부위":"https://link.coupang.com/a/ju4R5Adzb2",
  "소고기 양지차돌":"https://link.coupang.com/a/ju4A1BaqYu",
  "소고기 치마살":"https://link.coupang.com/a/juVs9XcuEm",
  "소면":"https://link.coupang.com/a/jsPQKR1h3k",
  "소불고기":"https://link.coupang.com/a/jsQZVNsajs",
  "소불고기용":"https://link.coupang.com/a/juHyrQmkQm",
  "소불고기용 소고기":"https://link.coupang.com/a/ju1dZeSZga",
  "소세지":"https://link.coupang.com/a/juUe1SEt3Y",
  "소시지":"https://link.coupang.com/a/juTjkuXGIm",
  "손질 고사리":"https://link.coupang.com/a/juYc5oW5jU",
  "손질 꽃게":"https://link.coupang.com/a/juUAH7yQuX",
  "손질 대게 다리살":"https://link.coupang.com/a/juX30wFKvY",
  "손질 대구":"https://link.coupang.com/a/ju0qTgFieG",
  "손질 오징어":"https://link.coupang.com/a/ju0tVfNvxI",
  "손질 쭈꾸미":"https://link.coupang.com/a/juJBwiq4R2",
  "손질 홍합":"https://link.coupang.com/a/juTZvotnO0",
  "손질가자미":"https://link.coupang.com/a/juVjGzMH3k",
  "손질동태":"https://link.coupang.com/a/juYbl3u2Ro",
  "손질된 고사리":"https://link.coupang.com/a/ju4UjbwuyG",
  "손질오징어":"https://link.coupang.com/a/juZQnFa3Cm",
  "송이버섯":"https://link.coupang.com/a/juThMgkGd2",
  "송편":"https://link.coupang.com/a/juLMcn9bjM",
  "수박":"https://link.coupang.com/a/ju0GytWOlg",
  "수삼":"https://link.coupang.com/a/ju48rRuEcC",
  "숙주":"https://link.coupang.com/a/jsPlN7uHqS",
  "숙주나물":"https://link.coupang.com/a/juJZgOQ7Ay",
  "순대":"https://link.coupang.com/a/juI9opMhBA",
  "순두부":"https://link.coupang.com/a/jsPN8ej47E",
  "순살고등어":"https://link.coupang.com/a/ju74i3KSoC",
  "슈가파우더":"https://link.coupang.com/a/juIEs1fmoe",
  "슈레드 파마산 치즈":"https://link.coupang.com/a/juVfWTpMIu",
  "슈레드모짜렐라 치즈":"https://link.coupang.com/a/ju4QMdR0Fw",
  "슈레드치즈":"https://link.coupang.com/a/jsQMwExjK8",
  "스지":"https://link.coupang.com/a/juURsGRgKi",
  "스트링 치즈":"https://link.coupang.com/a/ju8nKtwHnw",
  "스파게티":"https://link.coupang.com/a/juKbT5eXQa",
  "스파게티 면":"https://link.coupang.com/a/ju7sNomkvI",
  "스파게티면":"https://link.coupang.com/a/juJ8vpixu8",
  "슬라이스 햄":"https://link.coupang.com/a/ju7T56XJdc",
  "슬라이스치즈":"https://link.coupang.com/a/ju5KuIIb5E",
  "시금치":"https://link.coupang.com/a/jsPOOKwoOi",
  "시금치 또는 루꼴라":"https://link.coupang.com/a/ju2GqcM3H2",
  "시금치 잎":"https://link.coupang.com/a/ju28hXICRg",
  "시래기":"https://link.coupang.com/a/juCvefAGfk",
  "시판 병아리콩":"https://link.coupang.com/a/ju017x7QCy",
  "식빵":"https://link.coupang.com/a/jsQf0eVa7U",
  "신라명과 작은바게트":"https://link.coupang.com/a/juVDJ7x2WW",
  "쌀":"https://link.coupang.com/a/jsPmZG9HvU",
  "쌀 두 컵":"https://link.coupang.com/a/ju5OC3aFDo",
  "쌀:":"https://link.coupang.com/a/juJaGATkzs",
  "쌀국수 면":"https://link.coupang.com/a/juJHrZTLLo",
  "쌀국수면":"https://link.coupang.com/a/ju2HYZrdrU",
  "쌈추":"https://link.coupang.com/a/juT6PKtPt6",
  "쌈피":"https://link.coupang.com/a/juZCCgpnqe",
  "쑥":"https://link.coupang.com/a/juGW95ZMHt",
  "쑥갓":"https://link.coupang.com/a/jsQuI9dzaK",
  "아기치즈":"https://link.coupang.com/a/jsQfkSEfzo",
  "아롱사태":"https://link.coupang.com/a/juIJaMChFI",
  "아몬드":"https://link.coupang.com/a/ju4y1ZTSeW",
  "아몬드 슬라이스":"https://link.coupang.com/a/juIdAO0ecv",
  "아보카도":"https://link.coupang.com/a/juFTRnTY7M",
  "아삭이 상추":"https://link.coupang.com/a/ju49EL8hd6",
  "아욱":"https://link.coupang.com/a/juIyohGbYW",
  "안 불린 당면":"https://link.coupang.com/a/ju3cQD4sGO",
  "알밤":"https://link.coupang.com/a/juXQtXZHbM",
  "알배기 배추":"https://link.coupang.com/a/juGNniTfc4",
  "알배기배추":"https://link.coupang.com/a/juIvHUj6wm",
  "앞다리살":"https://link.coupang.com/a/juGQjl9gKi",
  "앞다리살 불고기용":"https://link.coupang.com/a/ju62QQ0woe",
  "애사비":"https://link.coupang.com/a/jsQRRn55Oe",
  "애플민트":"https://link.coupang.com/a/juUdEBBTki",
  "야채":"https://link.coupang.com/a/juTJ6csgU0",
  "얇게 썬 돼지고기 앞다리":"https://link.coupang.com/a/ju6G2zD7Yq",
  "양상추":"https://link.coupang.com/a/jsQL0z9dBc",
  "양송이버섯":"https://link.coupang.com/a/jsP2x20LsW",
  "양송이버섯 큰 거":"https://link.coupang.com/a/ju5GQ1f1Ou",
  "양지":"https://link.coupang.com/a/juI4JvOECq",
  "어린이 치즈":"https://link.coupang.com/a/ju7MHf9uIS",
  "어린잎":"https://link.coupang.com/a/juXPaXqhJA",
  "어린잎 채소":"https://link.coupang.com/a/juTnLlasTc",
  "어묵":"https://link.coupang.com/a/jsQNTA1UUm",
  "어묵바":"https://link.coupang.com/a/ju8aQCaWB2",
  "얼리지 않은 수박":"https://link.coupang.com/a/ju5xDyekdE",
  "얼린수박":"https://link.coupang.com/a/ju5wqMUJ76",
  "얼음":"https://link.coupang.com/a/juJyiibSjQ",
  "에그파스타":"https://link.coupang.com/a/ju5WkLoyVE",
  "에스비 화이트 스튜":"https://link.coupang.com/a/ju0DGxygPk",
  "연근":"https://link.coupang.com/a/juGrgn9rwa",
  "연두부":"https://link.coupang.com/a/juJnYfZCAm",
  "연어":"https://link.coupang.com/a/jsQEHINuVg",
  "열무김치":"https://link.coupang.com/a/ju4396gNdA",
  "오니히모가와우동":"https://link.coupang.com/a/juYh1rniay",
  "오뎅":"https://link.coupang.com/a/juVAcYaczk",
  "오렌지주스":"https://link.coupang.com/a/ju0FjBjL3s",
  "오리":"https://link.coupang.com/a/ju6aoxMZ0C",
  "오리 다리살 슬라이스":"https://link.coupang.com/a/juVh547Eho",
  "오리 슬라이스":"https://link.coupang.com/a/juIGk2j7YG",
  "오리 정육":"https://link.coupang.com/a/juUmmGuDlc",
  "오리고기":"https://link.coupang.com/a/jsPP8clRUO",
  "오리로스":"https://link.coupang.com/a/jsQsCnb6fA",
  "오리정육":"https://link.coupang.com/a/ju0SkuwjZY",
  "오마뎅 모듬 어묵탕":"https://link.coupang.com/a/juXzXmHJiS",
  "오이고추":"https://link.coupang.com/a/jsQaxai2Mu",
  "오이고추 한봉":"https://link.coupang.com/a/ju1Q2k0Hjo",
  "오징어":"https://link.coupang.com/a/jsPuedMtOe",
  "오징어 두 마리":"https://link.coupang.com/a/ju5s1D3qUK",
  "오징어 실채":"https://link.coupang.com/a/juWhdG8tDU",
  "오징어:":"https://link.coupang.com/a/ju1g9h8Igu",
  "오트떡":"https://link.coupang.com/a/juJ3zwoayG",
  "오트밀":"https://link.coupang.com/a/juHnanCfrE",
  "옥수수":"https://link.coupang.com/a/juFWUxay3E",
  "옥수수 면":"https://link.coupang.com/a/ju5ey4cGkK",
  "옥수수콘":"https://link.coupang.com/a/juS942Hmjk",
  "올리브":"https://link.coupang.com/a/jsQhR2KkH6",
  "올리브 먹고 싶은 만큼":"https://link.coupang.com/a/ju32EqSyWG",
  "올리브:":"https://link.coupang.com/a/ju04g2vYjs",
  "요거트":"https://link.coupang.com/a/ju0MXtAQo0",
  "우거지":"https://link.coupang.com/a/ju72DVi8yW",
  "우동면":"https://link.coupang.com/a/jsQHmESsVw",
  "우동사리":"https://link.coupang.com/a/juHVF7S7Ay",
  "우렁":"https://link.coupang.com/a/juKKeMx6Pc",
  "우삼겹":"https://link.coupang.com/a/ju5LXLeACa",
  "우엉":"https://link.coupang.com/a/juGOIC9bQ4",
  "우유":"https://link.coupang.com/a/jsPhDUAMF2",
  "우유 or 두유":"https://link.coupang.com/a/ju71dM7YjI",
  "우유:":"https://link.coupang.com/a/ju1oSUrJFA",
  "유부":"https://link.coupang.com/a/juGtH5B4tU",
  "유부피":"https://link.coupang.com/a/ju7ehOQdm8",
  "육전용 소고기":"https://link.coupang.com/a/juWdTBVm3M",
  "은행":"https://link.coupang.com/a/ju4644O8nQ",
  "이스트":"https://link.coupang.com/a/ju26YDmgfc",
  "익힌 문어":"https://link.coupang.com/a/juTcmoGMTI",
  "인삼":"https://link.coupang.com/a/juKS5JeQVg",
  "자두":"https://link.coupang.com/a/juUceiHyP6",
  "자른 미역":"https://link.coupang.com/a/juTuVf81m0",
  "자른미역":"https://link.coupang.com/a/juWl9j9jiK",
  "자숙바지락":"https://link.coupang.com/a/juVq9zziMf",
  "잔멸치":"https://link.coupang.com/a/jut4KhGGzc",
  "잡채용 돼지고기":"https://link.coupang.com/a/juJDEavlca",
  "잡채용 돼지고기 등심":"https://link.coupang.com/a/juLKIDJMES",
  "잡채용 소고기":"https://link.coupang.com/a/ju0mcLuAeW",
  "잣":"https://link.coupang.com/a/juLd7RNI6u",
  "장조림":"https://link.coupang.com/a/ju5y8t67c4",
  "저민마늘":"https://link.coupang.com/a/ju7QZqjtjU",
  "전복":"https://link.coupang.com/a/jut1V45Bim",
  "전복 내장":"https://link.coupang.com/a/ju6fWswFW0",
  "제육용 돼지고기 앞다리살":"https://link.coupang.com/a/juLig9mFAi",
  "제육용 앞다리살":"https://link.coupang.com/a/juG2pOHxJs",
  "제주 오겹살":"https://link.coupang.com/a/juLIjVcxS8",
  "죽순":"https://link.coupang.com/a/jut3cpXnsi",
  "중간 크기 브로콜리":"https://link.coupang.com/a/ju7OerraAS",
  "중간크기 고구마":"https://link.coupang.com/a/juX5s5KPsq",
  "중력분":"https://link.coupang.com/a/juHOls9cxo",
  "중면":"https://link.coupang.com/a/ju6O0I0NfU",
  "직화통살구이 닭가슴살":"https://link.coupang.com/a/ju2XCoH0cC",
  "쫄면 사리":"https://link.coupang.com/a/ju6bt2AU5k",
  "쭈꾸미":"https://link.coupang.com/a/juGRONYISW",
  "찌개두부":"https://link.coupang.com/a/juWrj2KzMi",
  "찌개용 목살":"https://link.coupang.com/a/ju3u5OZNq8",
  "찐 고구마":"https://link.coupang.com/a/ju8kwpyplQ",
  "찐옥수수":"https://link.coupang.com/a/juTDXWc9kq",
  "차돌":"https://link.coupang.com/a/juGhAl50Kq",
  "차돌박이":"https://link.coupang.com/a/jsPzbNI2aO",
  "차돌양지":"https://link.coupang.com/a/juJ45OEbPE",
  "찰보리":"https://link.coupang.com/a/ju1710AI3w",
  "참나물":"https://link.coupang.com/a/juJjkHt3Qa",
  "참소라살":"https://link.coupang.com/a/ju0nHWBT52",
  "참외":"https://link.coupang.com/a/juGFtH4hno",
  "참치":"https://link.coupang.com/a/jsQl8UEBIO",
  "참치캔":"https://link.coupang.com/a/juU6HNOEmq",
  "참치캔 소":"https://link.coupang.com/a/ju2Vnqvjsi",
  "찹쌀":"https://link.coupang.com/a/jsQgB0tyCq",
  "채끝":"https://link.coupang.com/a/ju4nkV1FzV",
  "채다시마":"https://link.coupang.com/a/juva3hvfgq",
  "천혜향":"https://link.coupang.com/a/ju1bSnrsrs",
  "청경채":"https://link.coupang.com/a/jsPRmPofXV",
  "청국장":"https://link.coupang.com/a/jsQzczSFMG",
  "청귤":"https://link.coupang.com/a/juTkC4LPZQ",
  "청양고추":"https://link.coupang.com/a/juJS1mdQCi",
  "청정원 생 수제비":"https://link.coupang.com/a/juWthjz1Fc",
  "체다치즈":"https://link.coupang.com/a/jsQvrqDReK",
  "초당옥수수":"https://link.coupang.com/a/juHlzytRUO",
  "치아바타":"https://link.coupang.com/a/juVFiHdCEv",
  "치즈":"https://link.coupang.com/a/jsPrEs41Ku",
  "카스테라":"https://link.coupang.com/a/ju2k2s7wR3",
  "칼국수면":"https://link.coupang.com/a/jsQSAEx8P6",
  "캐슈넛":"https://link.coupang.com/a/juS6M8BRJY",
  "케일":"https://link.coupang.com/a/juCtOk28Au",
  "코끼리마늘":"https://link.coupang.com/a/juZ9o0NIZw",
  "콜리플라워":"https://link.coupang.com/a/juJXbU70cm",
  "콩비지":"https://link.coupang.com/a/ju0Okc2XDg",
  "쿠스쿠스":"https://link.coupang.com/a/juUzbt2yLk",
  "크래미":"https://link.coupang.com/a/ju7YBwuTyC",
  "크루아상 빵":"https://link.coupang.com/a/ju42wrpD6O",
  "크림치즈":"https://link.coupang.com/a/juF7OcP8uG",
  "클렌즈워터":"https://link.coupang.com/a/juZcePyRae",
  "키위":"https://link.coupang.com/a/juGJGCisge",
  "탄산수":"https://link.coupang.com/a/ju5uRmFONg",
  "토란":"https://link.coupang.com/a/juZnt5UpvU",
  "토란대":"https://link.coupang.com/a/juKl5qmHYG",
  "토마토즙":"https://link.coupang.com/a/juZmfvRmqy",
  "톳":"https://link.coupang.com/a/ju6Byt4AfY",
  "통 소라":"https://link.coupang.com/a/juWElwqQY8",
  "통닭":"https://link.coupang.com/a/juIkELthZs",
  "통마늘":"https://link.coupang.com/a/jsPFCOxBqS",
  "통마늘 또는 편마늘":"https://link.coupang.com/a/juZXyoU51w",
  "통삼겹":"https://link.coupang.com/a/juTSYqEyv6",
  "통식빵":"https://link.coupang.com/a/juKLQKB0tU",
  "틸라피아 필렛":"https://link.coupang.com/a/juUEdYrPtk",
  "파르메산 치즈":"https://link.coupang.com/a/ju1sHyeeSi",
  "파르메산 치즈:":"https://link.coupang.com/a/ju1sHyeeSi",
  "파마산":"https://link.coupang.com/a/ju19oelzSm",
  "파마산 체즈":"https://link.coupang.com/a/juLrOPkRnU",
  "파마산 치즈":"https://link.coupang.com/a/juImAYlwLQ",
  "파뿌리":"https://link.coupang.com/a/juWkIgvwBM",
  "파뿌리 넉넉히":"https://link.coupang.com/a/juWkIgvwBM",
  "파스타":"https://link.coupang.com/a/juHcDTjsOG",
  "파스타면":"https://link.coupang.com/a/jsPU5ynqpM",
  "파슬리":"https://link.coupang.com/a/jsP4bSu78m",
  "파인애플":"https://link.coupang.com/a/juHoNsNKj6",
  "파프리카":"https://link.coupang.com/a/jsPtystzhI",
  "팥":"https://link.coupang.com/a/juKXZTols4",
  "팬케이크 믹스":"https://link.coupang.com/a/juH0P8uB6i",
  "팽이버섯":"https://link.coupang.com/a/jsPVU8nb2q",
  "페스토":"https://link.coupang.com/a/juV9d0OIiO",
  "편마늘":"https://link.coupang.com/a/jut3Zrlhfw",
  "편마늘 한 줌":"https://link.coupang.com/a/juUKJfCtWe",
  "표고버섯":"https://link.coupang.com/a/jsPonrzrX2",
  "표고버섯 양은":"https://link.coupang.com/a/ju64vg1LjM",
  "표고버섯 원하는 만큼":"https://link.coupang.com/a/juTUyz4XZs",
  "표고버섯:":"https://link.coupang.com/a/ju1iCAiKqW",
  "풀무원 생칼국수":"https://link.coupang.com/a/ju2YKH7tRs",
  "피망":"https://link.coupang.com/a/juFX8edxzU",
  "피자":"https://link.coupang.com/a/ju29s7mhVY",
  "피자치즈":"https://link.coupang.com/a/ju1XiKx31g",
  "하드롤빵":"https://link.coupang.com/a/juKFact3ym",
  "하루견과":"https://link.coupang.com/a/ju31gfn2UC",
  "하바타치즈":"https://link.coupang.com/a/ju2mFB5CA8",
  "하이라이스 토로케루하야시":"https://link.coupang.com/a/ju7iYenwBg",
  "한방 티백":"https://link.coupang.com/a/ju13FmUZVI",
  "한우 불고기":"https://link.coupang.com/a/juU5eG3hKK",
  "한우 양지 국거리":"https://link.coupang.com/a/juS8Zvf47o",
  "한우 채끝등심":"https://link.coupang.com/a/juVbhEAUIC",
  "항정살":"https://link.coupang.com/a/jsPPrDCvaC",
  "호두":"https://link.coupang.com/a/juHPEfkPjU",
  "호랑이 콩":"https://link.coupang.com/a/ju2js7ahYy",
  "호랑이콩":"https://link.coupang.com/a/juVnJk0nZs",
  "호박떡":"https://link.coupang.com/a/juWaFgFNGC",
  "홍합":"https://link.coupang.com/a/juIshAV0wu",
  "후레쉬 모짜렐라 치즈":"https://link.coupang.com/a/juZzqingiG",
  "훈제오리":"https://link.coupang.com/a/ju4Te4Rypw",
  "흑돼지":"https://link.coupang.com/a/juZV8DdmY8",
  "흑마늘":"https://link.coupang.com/a/ju16ytyI56"
};
var COUPANG_OFFICIAL_HWANGTAE='https://link.coupang.com/a/jsOGEYDTSS';
function coupangProductKey(name){
  var n=String(name||'').replace(/\s+/g,'');
  if(!n)return null;
  if(COUPANG_PRODUCTS[name])return name;
  // 가공품·다른 재료와 헷갈리는 경우는 제품 연결 없이 검색으로 둡니다.
  if(/(가루|전분|건조|말린|냉동|즙|알배기|방울토마토|오이고추|열무|무말랭이|땅콩버터)/.test(n))return null;
  // 긴 이름부터 검사해 양배추/배추, 쪽파/대파 같은 구분을 지킵니다.
  // 카레가루는 위 가루 검사에서 걸러져 골든커리 고형으로 연결되지 않습니다.
  var keys=['닭다리살','닭정육','시오콘부','애호박','양배추','콩나물','토마토','생크림','쪽파','대파','양파','감자','당근','오이','배추','가지','깻잎','맛술','쯔유','버터','카레'];
  for(var i=0;i<keys.length;i++){if(n.indexOf(keys[i])!==-1)return keys[i];}
  // '제주 월동무'처럼 무로 끝나는 경우만 무 제품으로 연결합니다.
  if(/무$/.test(n))return '무';
  return null;
}
function coupangUrl(q){
  var key=coupangProductKey(q);
  if(key&&COUPANG_OFFICIAL_PRODUCTS[key])return COUPANG_OFFICIAL_PRODUCTS[key];
  // 황태는 제품 하나가 아니라 '용대리황태' 검색 페이지로 (사용자 지시 2026-12-13, 공식 링크)
  if(String(q||'').replace(/\s+/g,'').indexOf('황태')!==-1)return COUPANG_OFFICIAL_HWANGTAE;
  // 공식 검색 링크가 있는 재료는 그 링크로 엽니다 (여러 제품 중 고를 수 있게 검색 화면).
  var nq=String(q||'').replace(/\s+/g,'');
  for(var sk in COUPANG_OFFICIAL_SEARCH){if(nq===sk.replace(/\s+/g,''))return COUPANG_OFFICIAL_SEARCH[sk];}
  if(key)return COUPANG_PRODUCTS[key]+'&lptag='+COUPANG_PID+'&subchannel='+COUPANG_PID;
  return 'https://www.coupang.com/np/search?q='+encodeURIComponent(q)
    +'&channel=user&component=&eventCategory=SRP&trcid=&traid=&sorter=saleCountDesc'
    +'&minPrice=&maxPrice=&priceRange=&filterType=&listSize=36&filter=&isPriceRange=false'
    +'&brand=&offerCondition=&rating=0&isChannel=false'
    +'&lptag='+COUPANG_PID+'&subchannel='+COUPANG_PID;
}
function ingName(t){
  var q=parseQty(t);
  var name=q?q.name:String(t);
  name=name.replace(/\([^)]*\)/g,' ')
    .replace(/\s*(약간|조금|취향껏|적당량|많이|듬뿍|한\s*꼬집).*$/,'')
    .replace(/\s*[\d½¼].*$/,'')
    .replace(/\s+(반|한|두|세)$/,'')
    .replace(/[+·,]+$/,'')
    .trim();
  return name;
}
// 조미료·양념류는 쿠팡 링크 제외 (사용자 지시 2026-12-12: 간장·소금은 직접 출시 예정, 조미료류 전부 제외)
// 재료명에 아래 단어가 포함되면 제외합니다. 새 조미료는 이 목록에 한 단어만 추가하면 됩니다.
var COUPANG_EXCLUDED=[
  // 간장·소금·물
  '간장','소금','물',
  // 기름류 (버터는 신선 재료라 유지)
  '참기름','들기름','올리브유','올리브오일','식용유','오일','기름','땅콩버터',
  // 액·젓갈 양념
  '참치액','매실액','액젓','새우젓','농축액','쯔유','육수','스톡','다시다','미원',
  // 장류 (청국장은 주재료라 유지)
  '된장','고추장','쌈장','춘장','두반장','장아찌',
  // 소스류
  '소스','케첩','마요네즈','머스터드','겨자','와사비','고추냉이','타바스코','스리라차','드레싱','잼',
  // 단맛·신맛
  '설탕','마스코바도','꿀','올리고당','물엿','조청','시럽','알룰로스','스테비아','식초','발사믹','레몬즙','생강즙',
  // 술 (요리용)
  '맛술','미림','청주','소주','맥주','와인',
  // 가루·향신료·깨 (깻잎은 채소라 아래에서 따로 처리)
  '가루','분말','전분','후추','계피','시나몬','월계수','팔각','정향','큐민','카레',
  '통깨','참깨','검은깨','들깨','깨소금','시즈닝','조미료','양념장'
];
function coupangExcluded(name){
  var n=String(name||'').replace(/\s+/g,'');
  if(!n)return true;
  // 맛술·쯔유·카레는 사용자 지정 제품 매핑이 조미료 제외보다 우선합니다.
  var pk=coupangProductKey(name);
  if(pk==='맛술'||pk==='쯔유'||pk==='카레')return false;
  if(n==='물')return true;
  // '깨' 단독·복합 표기만 제외하고 깻잎(채소)은 유지
  if(/(^|[\s,·])깨($|[\s,·])/.test(name||''))return true;
  for(var i=0;i<COUPANG_EXCLUDED.length;i++){
    var w=COUPANG_EXCLUDED[i];
    if(w==='물')continue; // '물'은 단독일 때만 제외 (물엿은 목록에 따로 있음)
    if(n.indexOf(w)!==-1)return true;
  }
  return false;
}
function mainIngredient(r){
  var skip={'물':1,'설탕':1,'기름':1,'식용유':1,'올리브유':1,'올리브오일':1,'참기름':1,'들기름':1};
  var groups=r.groups.filter(function(g){return g.label.indexOf('양념')===-1;});
  if(!groups.length)groups=r.groups;
  for(var i=0;i<groups.length;i++){
    for(var j=0;j<groups[i].items.length;j++){
      var n=ingName(groups[i].items[j]);
      if(n&&!skip[n]&&!coupangExcluded(n))return n;
    }
  }
  return r.name;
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
  var servings=S.serv+'인분';
  var time=r.time?r.time.replace(/\s*minutes?/,'분'):'';
  var meta=[fmtDate(r.date,true),servings,time].filter(Boolean).join(' · ');
  var badge='<span class="issue">'+r.year+'년</span>';
  var groups=r.groups.map(function(g){
    return '<h4>'+esc(g.label)+'</h4><ul>'+g.items.map(function(t){
      var nm=ingName(t);
      var cp=(nm&&nm!=='물'&&!coupangExcluded(nm))?'<a class="cp-link" href="'+esc(coupangUrl(nm))+'" target="_blank" rel="noopener sponsored" aria-label="'+esc(nm)+' 쿠팡에서 보기">쿠팡 ↗</a>':'';
      return '<li>'+hl(scaleItem(t,S.serv,baseServ(r)))+cp+'</li>';
    }).join('')+'</ul>';
  }).join('');
  if(groups)groups=servUI(baseServ(r))+groups;
  var st=splitTips(r.steps);
  var steps=st.steps.map(function(s){return '<li>'+hl(scaleStep(s.replace(/^-\s*/,''),S.serv,baseServ(r)))+'</li>';}).join('');
  var allTips=(r.tip||[]).concat(st.tips);
  var tips=allTips.length?'<div class="tips"><b>TIP</b><ul>'+allTips.map(function(t){return '<li>'+esc(scaleStep(String(t).replace(/^-\s*/,''),S.serv,baseServ(r)))+'</li>';}).join('')+'</ul></div>':'';
  var link=/^https:\/\/www\.instagram\.com\/(reel|p)\/[\w-]+\/$/.test(r.link)
    ?'<a class="ig-btn" href="'+esc(r.link)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.2" fill="#fff" stroke="none"/></svg>릴스 보기</a>':'';
  var copyBtn=groups?'<button type="button" id="copy">재료 복사</button>'
    :(steps?'<button type="button" id="copy">만드는 법 복사</button>':'');
  var favBtn='<button type="button" id="favToggle" aria-pressed="'+isFav(i)+'">'+(isFav(i)?'♥ 찜':'♡ 찜')+'</button>';
  var note=r.note?'<p class="note">'+esc(r.note)+'</p>':'';
  var body;
  if(groups&&steps){
    body='<div class="body two"><div class="ing">'+groups+'</div><div class="how"><h4>만드는 법</h4><ol>'+steps+'</ol>'+tips+note+'</div></div>';
  }else if(groups){
    body='<div class="body"><div class="ing">'+groups+'</div>'+note+'</div>';
  }else if(steps){
    body='<div class="body"><div class="how"><h4>만드는 법</h4><ol>'+steps+'</ol>'+tips+note+'</div></div>';
  }else{
    body='<p class="detail-empty">재료와 만드는 법은 인스타그램 원본에서 확인해 주세요.</p>';
  }
  var coupangBtn=groups?'<div class="coupang-row"><a class="coupang-btn" href="'+esc(coupangUrl(mainIngredient(r)))+'" target="_blank" rel="noopener sponsored">🛒 쿠팡에서 재료 사러가기</a></div>':'';
  var img=r.code?'<a class="detail-img-link" href="'+esc(r.link)+'" target="_blank" rel="noopener"><img class="detail-img" src="/thumbs-lg/'+r.code+'.jpg" alt="" loading="lazy" onerror="this.parentNode.remove()"></a>':'';
  return '<div class="card" id="detail">'
    +'<div class="dhead"><button type="button" id="detailClose" aria-label="상세 닫기">✕</button></div>'
    +'<div class="dbody">'+img+'<div class="chead"><h3>'+esc(r.name)+'</h3>'+badge+'</div>'
    +'<p class="aff-note">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p>'
    +(r.sub?'<p class="csub">'+esc(r.sub)+'</p>':'')
    +(meta?'<p class="meta">'+esc(meta)+'</p>':'')
    +'<div class="acts">'+link+favBtn+copyBtn+'<button type="button" id="shareBtn">공유</button></div>'
    +body+coupangBtn+'</div></div>';
}
function place(){
  if(S.sel<0||!S.detailOpen)return;
  $('sheet').classList.add('detail-sheet');
  openModal(card(S.sel));
}
/* 재료 개수 순위 검색 (2026-12-16 검색 개선): 검색어가 2개 이상이면 절반 이상(올림)
   들어간 레시피까지 보여주고, 들어간 재료가 많은 순 → 이름에 다 들어간 것 우선 → 최신순.
   검색어+필터 기준으로 결과를 캐시해 매 입력마다 다시 계산하지 않는다. */
var hitsCache={};
function hitsKey(){
  return [S.q,S.y,Object.keys(S.on).sort().join(','),S.favOnly,S.type].join('|');
}
function hits(){
  var k=hitsKey();
  if(hitsCache[k])return hitsCache[k];
  var ts=terms();
  var need=ts.length?Math.ceil(ts.length/2):0;
  var full=[],part=[];
  var counts={},missing={};
  for(var i=0;i<R.length;i++){
    if(!match(i))continue;
    var m=0,miss=[];
    for(var j=0;j<ts.length;j++){
      if(termHit(i,ts[j]))m++;
      else miss.push(ts[j]);
    }
    if(ts.length===0||m>=need){
      counts[i]=m;missing[i]=miss;
      if(m===ts.length)full.push(i);
      else part.push(i);
    }
  }
  function cmp(a,b){
    var d=counts[b]-counts[a];
    if(d)return d;
    var na=ts.every(function(t){return termNameHit(a,t);});
    var nb=ts.every(function(t){return termNameHit(b,t);});
    if(na!==nb)return na?-1:1;
    if(R[a].sort<R[b].sort)return 1;
    if(R[a].sort>R[b].sort)return -1;
    return (R[a].m-R[b].m)||((parseInt(R[a].page,10)||0)-(parseInt(R[b].page,10)||0));
  }
  full.sort(cmp);part.sort(cmp);
  var res={ids:full.concat(part),full:full.length,part:part.length,counts:counts,missing:missing,terms:ts};
  if(Object.keys(hitsCache).length>60)hitsCache={};
  hitsCache[k]=res;
  return res;
}
function filteredIds(){return hits().ids;}
function keyIng(i){
  var g=R[i].groups&&R[i].groups[0];
  if(!g||!g.items)return '';
  return g.items.slice(0,3).map(function(t){
    var s=String(t).replace(/^\s*\*\s*/,'').replace(/\s*[\d½¼].*$/,'').replace(/\s*(약간|조금|취향껏).*$/,'').trim();
    if(s.indexOf(')')!==-1&&s.indexOf('(')===-1)return '';
    s=s.replace(/:\s*$/,'').replace(/\s*\/개\s*$/,'').trim();
    return s;
  }).filter(Boolean).join(' · ');
}
window.cardImgErr=function(el){
  if(!el.dataset.fb){el.dataset.fb='1';el.src='/thumbs/'+el.dataset.code+'.jpg';}
  else{el.style.display='none';}
};
function draw(){
  var hh=hits();
  var ids=hh.ids;
  var pos=ids.indexOf(S.sel);
  if(pos===-1){S.sel=ids.length?ids[0]:-1;pos=0;}
  else if(pos>=S.limit){
    if(S.pin){S.limit=pos+1;}
    else{S.sel=ids[0];pos=0;}
  }
  $('count').textContent=ids.length?((hh.terms.length>=2&&hh.part>0)?('다 들어간 '+hh.full+'개 · 일부 들어간 '+hh.part+'개'):('레시피 '+ids.length+'개')):'맞는 레시피가 없어요';
  var anyOn=Object.keys(S.on).length>0;
  $('reset').hidden=!(S.q||S.y||anyOn||S.favOnly||(S.type&&S.type!=='전체'));
  $('clr').hidden=!S.q;
  if(!ids.length){
    $('list').innerHTML='<li class="empty">'+(S.favOnly?'아직 찜한 레시피가 없어요. 레시피를 열고 찜을 눌러보세요.':'다른 이름이나 재료로 찾아보거나, 고른 재료 버튼을 하나 풀어 보세요.')+'</li>';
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
    var isPart=hh.terms.length>=2&&hh.counts[i]<hh.terms.length;
    var badge=isPart?'<span class="rcard-part">재료 '+hh.terms.length+'개 중 '+hh.counts[i]+'개'+(hh.missing[i].length?' · '+esc(hh.missing[i].join('·'))+' 없이':'')+'</span>':'';
    return '<li class="card-item"><div class="rcard" role="button" tabindex="0" data-i="'+i+'" aria-current="'+(i===S.sel)+'" aria-label="'+esc(r.name)+' 레시피 보기">'
      +img
      +'<span class="rcard-main"><span class="rcard-text"><span class="rn">'+esc(r.name)+'</span>'
      +'<span class="rcard-ing">'+esc(keyIng(i))+'</span>'+badge
      +'<span class="rcard-meta"><span class="rcard-serv">'+baseServ(r)+'인분</span><span class="rcard-date">'+fmtDate(r.date)+'</span></span></span>'
      +'<button type="button" class="rcard-fav" data-i="'+i+'" aria-pressed="'+fav+'" aria-label="'+(fav?'찜 취소':'찜하기')+'">'+(fav?'♥':'♡')+'</button></span>'
      +'</div></li>';
  }).join('');
  if(ids.length>shown.length){
    h+='<li class="more-li"><button class="more-list" type="button" id="moreList">더 보기 · 남은 레시피 '+(ids.length-shown.length)+'개</button></li>';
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
  function done(){toast(label+'를 복사했어요');}
  function fail(){
    var ta=document.createElement('textarea');
    ta.value=t;
    ta.style.position='fixed';ta.style.opacity='0';
    document.body.appendChild(ta);
    ta.select();
    try{
      if(document.execCommand('copy'))done();
      else toast('복사할 수 없었어요');
    }catch(e){toast('복사할 수 없었어요');}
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
  S.q='';$('q').value='';S.y=0;S.on={};S.favOnly=false;S.type='전체';drawCounts();
  drawYears();drawChips();syncTypeBtns();refilter();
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
$('types').addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('[data-t]'):null;
  if(!b)return;
  S.type=b.getAttribute('data-t');
  syncTypeBtns();
  refilter();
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
  var pop=e.target.closest?e.target.closest('.pop-row'):null;
  if(pop){
    var pi=parseInt(pop.getAttribute('data-i'),10);
    if(!isNaN(pi)&&pi>=0){
      closeModal();
      S.sel=pi;S.pin=true;S.serv=baseServ(R[pi]);S.detailOpen=true;
      draw();
    }
    return;
  }
  var fv=e.target.closest?e.target.closest('.rcard-fav'):null;
  if(fv){
    var fi=parseInt(fv.getAttribute('data-i'),10);
    var fr=R[fi];if(!fr)return;
    var fid=rid(fr),fidx=FAVS.indexOf(fid);
    if(fidx===-1){FAVS.push(fid);toast('찜했어요');fv.textContent='♥';}
    else{FAVS.splice(fidx,1);toast('찜을 취소했어요');fv.textContent='♡';}
    fv.setAttribute('aria-pressed',String(fidx===-1));
    fv.setAttribute('aria-label',fidx===-1?'찜 취소':'찜하기');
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
      copyText(r.name+' ('+S.serv+'인분'+(S.serv===baseServ(r)?', 원본':', '+baseServ(r)+'인분 기준을 단순히 나눈 양이라 참고만 하세요. 1스푼은 15ml예요')+')\n'+r.groups.map(function(g){return '['+g.label+']\n'+g.items.map(function(t){return scaleItem(t,S.serv,baseServ(r));}).join('\n');}).join('\n'),'재료');
    }else{
      var st2=splitTips(r.steps);
      var tipTxt=st2.tips.length?('\n\n💡 TIP\n'+st2.tips.map(function(t){return scaleStep(t,S.serv,baseServ(r));}).join('\n')):'';
      copyText(r.name+' ('+S.serv+'인분)\n'+st2.steps.map(function(s){return scaleStep(s,S.serv,baseServ(r));}).join('\n')+tipTxt,'만드는 법');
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

/* ---- 인기 메뉴 탭 (2026-12-13) ---- */
/* 순위는 Umami recipe_view 기준. popular.json은 시간별 통계 크론이 매시간 갱신.
   code(인스타 코드)로 매칭하므로 다른 언어판에서도 같은 파일을 쓸 수 있다. */
var POPULAR_FALLBACK=[
  {code:'Dgyb3HkophS',name:'황태묵은지지짐',views:152},
  {code:'Dgd1XIRMJJy',name:'항정국밥',views:140},
  {code:'Dg1A6ppopUU',name:'포슬포슬감자',views:92},
  {code:'DgBhmOBoRhs',name:'누룽닭',views:85},
  {code:'Dd7nr0JBj8p',name:'바쿠테',views:41}
];
var popularCache=null;
function popularIndex(entry){
  if(!entry)return -1;
  for(var i=0;i<R.length;i++){
    if(entry.code&&R[i].code===entry.code)return i;
  }
  for(var j=0;j<R.length;j++){
    if(entry.name&&R[j].name===entry.name)return j;
  }
  return -1;
}
function openPopular(){
  function render(top,updated){
    if(!top||!top.length)top=POPULAR_FALLBACK;
    top=top.slice(0,10);
    var rows=top.map(function(e,idx){
      var ri=popularIndex(e);
      var views=e.views?(' · '+e.views+'회 봤어요'):'';
      if(idx===0){
        return '<li><button class="pop-row top1" type="button" data-i="'+ri+'">'
          +'<span class="pop-rank">👑 지금 1위</span>'
          +'<span class="pop-name">'+esc(ri>=0?R[ri].name:e.name)+'</span>'
          +'<span class="pop-views">'+e.views+'회 봤어요</span></button></li>';
      }
      return '<li><button class="pop-row" type="button" data-i="'+ri+'">'
        +'<span class="pop-rank">'+(idx+1)+'</span>'
        +'<span class="pop-name">'+esc(ri>=0?R[ri].name:e.name)+'</span>'
        +'<span class="pop-views">'+e.views+'회</span></button></li>';
    }).join('');
    openModal('<h3>🔥 지금 가장 인기있는 메뉴</h3><p class="sub">오늘 가장 많이 본 레시피예요. 순위를 눌러 바로 볼 수 있어요.</p>'
      +'<ul class="pop-list">'+rows+'</ul>'
      +'<p class="pop-foot">최근 24시간 기준 · '+(updated||'')+'</p>'
      +'<div class="sheet-btns"><button type="button" class="primary" id="popClose">닫기</button></div>');
    $('popClose').addEventListener('click',closeModal);
  }
  if(popularCache){render(popularCache.top,popularCache.updated);return;}
  openModal('<h3>🔥 지금 가장 인기있는 메뉴</h3><p class="sub">순위를 불러오는 중이에요…</p>');
  fetch('popular.json').then(function(r){return r.json();}).then(function(d){
    popularCache=d;render(d.top,d.updated);
  }).catch(function(){render(POPULAR_FALLBACK,'');});
}
$('popularBtn').addEventListener('click',openPopular);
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
  if(!pool.length){toast('뽑을 레시피가 없어요. 조건을 풀어보세요');return;}
  openModal('<h3>오늘 뭐 먹지?</h3><p class="sub">지금 조건 안에서 무작위로 뽑아요.</p>'
    +'<div class="slot-name" id="slotName">…</div>'
    +'<div class="sheet-btns"><button type="button" id="slotAgain">다시 뽑기</button>'
    +'<button type="button" class="primary" id="slotGo" disabled>이 레시피 보기</button>'
    +'<button type="button" id="slotClose">닫기</button></div>');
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
  if(S.favOnly&&!FAVS.length)toast('아직 찜한 레시피가 없어요');
});
var favTop=$('favBtnTop');
if(favTop)favTop.addEventListener('click',function(){$('favBtn').click();});
function parseQty(t){
  var m=String(t).match(/^(.*?)\s*(?:약\s*)?(\d+(?:\.\d+)?)(?:\s*~\s*(\d+(?:\.\d+)?))?\s*(kg|ml|L|l|g|스푼|국자|컵|개|장|마리|대|모|통|알|톨|봉지|봉|포기|캔|뿌리|줄기|줄|송이|단|조각|팩|줌|잎|병|인분)$/);
  if(!m||!m[1].trim())return null;
  return {name:m[1].trim(),lo:parseFloat(m[2]),hi:m[3]?parseFloat(m[3]):parseFloat(m[2]),unit:m[4]};
}
document.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('#favToggle')){
    var r=R[S.sel];if(!r)return;
    var id=rid(r),idx=FAVS.indexOf(id);
    if(idx===-1){FAVS.push(id);toast('찜했어요');}
    else{FAVS.splice(idx,1);toast('찜을 취소했어요');}
    save('suyenini-favs',FAVS);drawCounts();draw();
    return;
  }
  if(e.target.closest&&e.target.closest('#shareBtn')){
    var r3=R[S.sel];if(!r3)return;
    var rlink=r3.code?('https://suyenini.co.kr/recipes/'+slugify(r3.name)+'-'+r3.code):'https://suyenini.co.kr/';
    var st=r3.name+' - '+rlink;
    if(navigator.share){navigator.share({title:r3.name,url:rlink}).catch(function(){});}
    else{copyText(st,'레시피');}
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
    vt.textContent=S.compact?'크게 보기':'촘촘히 보기';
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
var YT_ROWS=[["latest","최신 영상"],["popular","조회수 높은 영상"],["educational","전문가 Q&A"]];
var YT_META={pre:"조회수 ",post:""};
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
var XMAS_VIEW="레시피 보기";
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
/* URL 쿼리 (?q=, ?type=) 읽기 — 이유식 180일 이후 안내 등에서 연결 (2026-12-17) */
try{
  var _qp=new URLSearchParams(window.location.search);
  var _qq=_qp.get('q');
  if(_qq){ S.q=_qq; var _qi=$('q'); if(_qi)_qi.value=_qq; }
  var _qt=_qp.get('type');
  if(_qt){ for(var _ti=0;_ti<TYPES.length;_ti++){ if(TYPES[_ti][0]===_qt){ S.type=_qt; break; } } }
}catch(e){}
drawCounts();
drawYears();drawChips();drawTypes();draw();
})();

