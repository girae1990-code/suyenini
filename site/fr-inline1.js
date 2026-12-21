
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
var IG_VIEWS={"DhMLsHkoLFT":796272,"DhHBPs9IiMq":2284071,"DhB2rB7ow2F":946357,"Dg_S5opoNGl":1889449,"Dg8ufibo5M7":1087325,"Dg1A6ppopUU":1711982,"Dgyb3HkophS":1569203,"DgtQvQbspfA":3863075,"Dgqs0b-IyAz":1707780,"Dgi_cdHsYyn":1667196,"DggZbCasoPP":2392189,"Dgd1XIRMJJy":1970987,"DgbQ3WxMrzd":1220573,"DgJNZNdoRML":2160244,"DgGoLozyhAn":3136088,"DgBhmOBoRhs":3873974,"DflKXe0BzrG":2174510,"DfgB9FRBNPU":1494577,"Dfa5fnDBcm9":2547749,"DfVt6Ashy2D":1388226,"DfTIuffhO2i":2671231,"DfDr_67Bz4p":1634438,"DfBHWcLBkIU":1562701,"De-iiD9BIyt":2808813,"De5ZJ_shhiM":9686717,"DexrYdFhJd7":7318108,"Dep8bVzh8I2":1806607,"DenXmpghMzv":3010667,"DeiNXB3hy2-":1943639,"Defp5lYBmKG":3489686,"DeX6UMRBUJN":1483232,"DeVVXRiB5Oj":1471413,"DeSw-KEBpY9":2323261,"DeQNI0thFWz":1879345,"DeLDmDEhQt0":2041660,"DeF7i0XhRDe":1424430,"DeAyYljhXix":1340210,"Dd-MeHSBCT7":1576454,"Dd7nr0JBj8p":3219570,"Ddz4gKpBEB1":1960229,"Ddpld02BtXC":1172923,"DdnBDkMBcun":1407495,"Ddh4RakhsSL":2222217,"DdfRkxWBxTu":1115168,"DdcuSVuheFk":1873323,"DdXlP7ohlKs":1267715,"DdSZsrgBOC9":2649485,"DdKtspQBx2C":2513165,"DdIIhebhT4K":1265220,"DdC-x0KB9Rf":1375933,"DdAYM8mhNSM":2311422,"Dc9z1jSh_pj":2258828,"Dc4qnvgBU48":1599275,"Dc2FHS9hnJd":3467483,"DczhK6phASE":1483044,"DcuW0aNhYOr":2979316,"Dcrzs1DypxC":1216477,"DcmpizQBHnb":1597096,"DckD1XHh-dJ":3385787,"DchfSzDBSQ_":2192044,"DccVVN3BVVz":1121282,"DcZxgscB4Uq":4015965,"DcUnxEChTmj":1617101,"DcSBjXwBMKI":4086274,"DcPdQzNhMa9":1020205,"DcAA8qgBYf0":2198520,"Db636tthF9B":1521618,"Db4Tkryhxpd":1470888,"Db1sqQThsi4":1495144,"DbzH7GkBa5F":1287162,"DbwmLozBJAy":1063372,"Dbra7xjhtZX":1806219,"Dbo2yNChTly":728162,"DbmQud2BJTm":3156836,"DbURsOVBsJJ":2084741,"DbPGuXjhs7A":2266403,"DbJ8IUxBmhe":1685955,"DbHXVQ8BeTp":1467938,"DbEzmQDhHob":1986711,"DbCN_lLB8Bx":1398502,"Da_qDKdhN8_":1837487,"Da6f8xIBKnB":2301102,"Da37xzUh4sA":2035832,"Da1XZ-RBfky":1390888,"DawMWfqBGt-":1249054,"DatogAXBdKs":1410149,"DarEKRMhtI2":2411568,"Daoc_dtBTQY":1004651,"DajVZUsB2SB":1135299,"Dagwp7ABukI":1247547,"DaeKwXBhy61":1031536,"DaZAp_uBRHW":1684206,"DaWdiRUBHNT":1186214,"DaRTtFuBDRB":4902868,"DaOtdhqhi8X":1028301,"DaMIgBSBCl1":1263458,"DaJjD3iBTAZ":2472198,"DaHAQTUhWL0":2360713,"DaB6gTJBsvg":1881989,"DZ_SH6JB08K":1231557,"DZ6IDk4Br26":1345675,"DZ3ixfthuRx":1607015,"DZyaDHnBM4X":2575104,"DZtPA1rhCVB":2170099,"DZqqaGRhH5b":1436305,"DZlgEbJh4QI":1212923,"DZdy0-ghn5u":1719567,"DZYn6aiBu5m":1482150,"DZWEGb8BIcB":1774736,"DZTe16LhWi_":1767639,"DZQ7spuBr4z":2711798,"DZOVcMkBLG0":1875898,"DZJLWeWBw0G":1450062,"DZGnVUfB3U6":3217255,"DY8UXfphqSQ":1557074,"DY3IrPJhr1R":1261503,"DY0mRAYBUCq":3428094,"DYyCjpbh_Fc":1543084,"DYs3n7Nh-h1":4578393,"DYqTmXHBuW4":1316965,"DYgBXtHhGhB":2509568,"DYa2IQ6Bu00":2157846,"DYTITzRhGSd":2029794,"DYN9s_XhL_E":1985177,"DYLaWu2B0rw":1744195,"DYI1SxnhMCQ":1023956,"DYDrz67BaFm":1006767,"DYBGw5Kyvum":1346429,"DX-hf9ZB42S":1508298,"DX5ZrrIhTFB":1517783,"DX2zrOvBzqG":1204744,"DXxovYMBpvU":1530997,"DXsgYpVAYb-":2336624,"DXp8EfYgVen":1943764,"DXkyPLmAWz3":925354,"DXfmj5yAcJd":1765608,"DXdD2ZDgRHC":1758299,"DXaeV9rASlQ":3371707,"DXVUbCRgSN6":1848614,"DXQL6niAfbU":2889550,"DXLB5qOgVI3":11013246,"DXIdEpAAW9U":1151175,"DXDTRLpgdQ7":1730350,"DXAwVHKgTzX":2031352,"DW7lfG_AUys":9519605,"DW5AQxhgb9p":3747962,"DW2apGQgUD4":1643486,"DWz2nJlAR1L":1938472,"DWuvEzYgdUv":1885774,"DWpjviqgTwv":1637103,"DWh1zPgAZpU":1448260,"DWfPl5WksiU":1566003,"DWcquHMgSE2":2473026,"DWXhR70gWAl":1360422,"DWU81cVAT0F":2760494,"DWSW-zGgawV":2632897,"DWNOdoXAT9G":2254932,"DWDvszHDIuz":1547892,"DWFgMvRgWSM":1704370,"DWAWNmiAdNP":1476691,"DV9w6H6gXoc":1955544,"DV7NYnTgYJI":1623966,"DV2DWKqgcvI":2402672,"DVzd3ppgRPv":2489730,"DVuUXddAV29":1572753,"DVqdmPdDOiI":1156954,"DVrvcn9gRZJ":8688120,"DVmnIQ1gZ20":13891762,"DVhbwg-gWj9":1328917,"DVe4owmgToM":1897295,"DVcSY0ZksE5":1379710,"DVPdiJrEsxB":1525564,"DVKTqJjEpJm":1232149,"DVHtTL0Em03":2294920,"DVFILOOEue3":1582617,"DU_8pVHEjRU":1305770,"DU9a7SuksMD":972860,"DU62C3FEt0n":1611054,"DU4RWVpEpI9":1673090,"DUwlMx6EpiV":2649040,"DUrY7aykvyV":6431939,"DUozo2vEsa6":1664315,"DUmP-bDkm5b":2655823,"DUhGRtNkkBc":1192630,"DUb8v3SkmKo":2350821,"DUZXXdvEgEN":1314412,"DUWyXbskiHH":1466230,"DURpqLDEgDI":1149483,"DUJ7HXYkt9p":1703928,"DUEyOYvkgrt":1404241,"DUCMWmNEiFF":3753451,"DT_nZNLkhNu":1907311,"DT9Cm2BEgQi":1514038,"DT1Ux5OEhee":1635948,"DTywRoCkn-m":1320133,"DTtl8sBkpOh":3190800,"DTrBKIyksBK":1097341,"DTl3dFNkv-x":2352031,"DTguPXUEq8C":5264545,"DTbkSn3kn3T":1984484,"DTZAEb8Eutn":1301459,"DTT3oeykuDg":1289277,"DTOsxwWEuAQ":2014149,"DTMH_IcEmbH":2071032,"DTJjj0HEpwR":1438402,"DTG-hXMkkBk":1558187,"DTEZ1YGko1E":7094122,"DS_QwpcEjeL":1798996,"DS6FZGlEpKU":1622600,"DS3ikr3Err7":1629341,"DS08J9UElnV":3611068,"DStOIwOkutS":4874675,"DSoGS-6kp7A":1590036,"DSlgQ2SkltM":2756676,"DSi77YIkvL1":2140155,"DSbNIX8EuVp":1888010,"DSYnn3tEgwO":2445648,"DSWDidVEmT-":2277830,"DSTds_lkpZm":3113399,"DSQ3-PGkh4W":1299300,"DSOXIAqEjkc":1492325,"DSJKMAHEvEH":1735608,"DSGmaS1kp-v":6222565,"DSBbzoPkuQO":1583054,"DR-28_PEhuR":13104366,"DR3Js3Rkrxz":1623361,"DR0mSx4koyn":1112008,"DRvcrk4kmsU":2305600,"DRs38ggkl8P":1385979,"DRns_h7kjVU":1727994,"DRioyjSAYg1":1959056,"DRdaEQVEoy_":1757826,"DRa0vuCEs3W":1721747,"DRYQFfvkhAJ":1588759,"DRTG0s7EgZb":1878460,"DRN89AiElYa":2416686,"DRLYx5kkrO8":1389494,"DRIz0-KEnqt":2899123,"DRBFcZjEvgP":1732298,"DQ-gQB9EnWS":1837317,"DQ5YBMhkv34":3249972,"DQvDVTREq5Z":1126334,"DQseqQaErwX":1288581,"DQp5xxEEtL6":3409312,"DQnVHINEk7c":1463044,"DQiLYq_Eoc_":2225488,"DQadLNrkkUQ":1291032,"DQX4_nrEmPW":1161776,"DQVTYiUEqXG":8874876,"DQQJONEEnYL":1672852,"DQLAgPZkr3q":1372490,"DQF2oWvEkaC":1822807,"DQDSBSqErbJ":2542192,"DQAsyDuEvPa":1248587,"DP7iHhiEgNO":6037968,"DP494WTkofK":1531625,"DP2Za3hkpOr":5526040,"DPxPcHVkp0V":2764458,"DPup1xDko6I":2499470,"DPm9q_sAbX-":2555205,"DPkYX_bgZfr":6035569,"DPhxPJugX5U":2493369,"DPSWBlxjI_0":3050885,"DPNL19Sktdh":1764466,"DPKmmbDkojL":4615983,"DPC3l_GEiCA":1780191,"DPAUNn8kr6r":7412918,"DO9vQGmEthE":3012903,"DO7LczUEqyx":3320951,"DO4nuPrkr_G":3809682,"DO2CNRhEqrv":5438908,"DOuTTZdki2a":5952498,"DOpJo2BkgPj":45589663,"DOmrH-tgdWe":1931830,"DOe23cWktwl":4516040,"DOcP_-rElIf":5049084,"DOZqwSzEgVd":4052205,"DOXG0BIEraf":2593767,"DOUihCcEiKg":3262300,"DOR7uebkgcQ":5547383,"DOKP1gAEqFd":1922745,"DOHp5k-ErWQ":1686932,"DOFEPYGEria":1334448,"DOCgamdEkhi":987692,"DN_8d3yEg2i":2337528,"DN6yUrvkgun":2099476,"DN4NZkWEh7n":3166825,"DN1oXhX5Db3":7637117,"DNzDeR-5OsA":4628949,"DNjorjHygHR":1850596,"DNedSlJy-qO":1502338,"DNb54jLSlUs":3512852,"DNWuvwiycHH":2966700,"DNUJ9VWyzyc":1847214,"DNEtkRxBLQ-":6412508,"DM9ATEnBNb1":2789557,"DM33jN1haKc":2335710,"DMys3WdhSbE":2364699,"DMthlTsBVJ4":1562160,"DMq9jo4h2Fz":3842438,"DMocfLTBhec":3181719,"DMgqcQLBQAh":4287078,"DMbhyVtBCVG":6729411,"DMY8oaYScfN":4004155,"DMWWUOYBrkV":2194488,"DMOoxeThauN":2622219,"DMMFHSshg8n":2307109,"DMJeH6whs7F":2324499,"DMEWIFihCwn":2329792,"DMByk9kBJqa":2736669,"DL8ntuRBELu":2568107,"DL6B9pwhH9Y":1867302,"DL04ycyBXHz":2634732,"DLvu_LHBufz":2041315,"DLtKp_3hY1S":1433261,"DLn_2m8hqXc":1769333,"DLi27ZDBXA0":2286662,"DLgQ3JlB42a":2957625,"DLdvnD8BQrW":2928707,"DLbIUtyB1dS":1792789,"DLYjKHNB0gF":2731276,"DLTYsCfhnHQ":2274160,"DLQ2clvh3gT":3198496,"DLORceCBbcg":1022741,"DLLtfVThlLg":2314508,"DLGi3YYBUL9":2855308,"DLD_UDohGZN":11976534,"DLBZXILhNB1":4172143,"DK-0bP4BgFS":2834770,"DK8PNQphIFc":2208382,"DK3Eovgha0n":1573435,"DK0gkJRhxhD":1877641,"DKx7TmxBJBR":2773044,"DKvX6LGhFRr":3748959,"DKsyCr4h0xL":2285347,"DKnpdydB8Hl":4166054,"DKlCG1gBlsI":2604745,"DKf57pjBgK6":2109116,"DKawhwdhei8":3672462,"DKYLXYvBP2B":3674914,"DKTBs8mhVVZ":3970449,"DKQc8TYBGhG":2080927,"DKN48PWhzV5":6288578,"DKLTOZ_hQzI":3063303,"DKIusBxBdVX":2537030,"DKGJkIRBhPy":2486810,"DJ-coLqhQO9":1432895,"DJ72pUyBX-p":6543120,"DJ5SUEnB8oG":5388136,"DJ2uNkUhOZV":7287671,"DJ0ImUbBzBw":2825935,"DJvAZvcSj5p":3113091,"DJp2zBThOJM":1514965,"DJnRTd5BXaA":2586373,"DJkt6BrB0ID":3342127,"DJiJn3Qh_kr":3767400,"DJfiZO0hNrh":4259991,"DJc9DKyBZkk":4162854,"DJaajsDhA_p":5843197,"DJX0JtPBJ6Y":4496238,"DJSr19yBR9T":15428497,"DJQFcI1BQwu":1670846,"DJNhCViBRFn":4364999,"DJIW5wah-43":7021525,"DJDNMnohCMW":2392998,"DJApHwVhZKz":2007921,"DI-EnGEBh2w":3812340,"DI7gxwahXeS":2761762,"DI2Vj4_hgsY":2972796,"DIzxi-ihIgp":2015472,"DIsCA2qhw1Z":1454830,"DIpem6jhir0":8637580,"DIm7I6uhJtg":958095,"DIhu1X7BDE4":1965007,"DIfJu6YBLOk":1472981,"DIclkawhBt2":2012449,"DIaAeafhzSu":8915823,"DIXZV4EhtAq":1487740,"DISSLLPB9k8":948179,"DINH_brh-Z6":1104329,"DIKj3ASBA_R":901269,"DIH_HrqBvbq":1553786,"DIFaVU8BtvS":729332,"DIAQPPPhHNj":1055701,"DH9sUSYhlmL":825150,"DH7F65XBZnd":1131650,"DH4iNI6BYNt":3727409,"DHuQIM5B7bp":3750089,"DHrq-lshSwK":1070631,"DHmfgJ2B52y":1270040,"DHj-XRbhkvu":1293988,"DHheLWNhnor":1140520,"DHezi9xhiNl":1957509,"DHZohdMhEJv":1402102,"DHXGSeXhiAz":2445776,"DHUgdbrhZEb":951889,"DHR63eiBI5F":998578,"DHPUGX7h0zZ":1011009,"DHKLs-dh87c":1245546,"DHHm-z6hmKk":1745453,"DHCdfrzBa_3":1940461,"DG_6bumhbI4":1558729,"DG9UnA2hlNL":1555636,"DG1k_Snh_Zv":1405014,"DGzAjqQhQUG":1309556,"DGwb5UlBdaz":1702256,"DGt4XVTBAxe":1053037,"DGmJBJ1hZem":3924776,"DGjkUWQB6JR":1485084,"DGg-iCbhaf-":2063806,"DGedK-Vh0dV":1159753,"DGZQ6XahWLy":2408061,"DGWs-jHBUKx":1450194,"DGUIAvsBdmX":2979186,"DGRjZ1QBPMP":1005094,"DGO9Pd-hENF":760344,"DGJ0M0QSUuW":768809,"DGHOlEchC3h":5631028,"DGEqAUIB5mf":1282617,"DGCEmqiBhAX":2689139,"DF87QhQBI2W":844777,"DF6X8xnBmAV":752156,"DF3yIFrBdA_":1687752,"DFyohOjhivA":1047195,"DFwC8vuB5Io":1112798,"DFtfN-jBYOK":1822623,"DFq5-TOBnMK":4893617,"DFoU7JxhoKP":6938086,"DFlxLZQBI3H":2153990,"DFgmasfBR9I":1926246,"DFeFUWmBRWX":831437,"DFWTuwdhe_8":1119031,"DFTvS6nBZcJ":1289098,"DFRKsi0BaUH":1741077,"DFMApTvh9sA":1404467,"DFJcxLKhilg":8296248,"DFG5bDABidA":875165,"DFER9DIBTu1":881277,"DFBtn5_hHnu":1423342,"DE_IUluhfpi":946252,"DE8k976h6k0":1156907,"DE6DdAsBk_K":899921,"DE3fDaqB4-l":1384826,"DE049FYBeA0":1446565,"DEyRPD2hLf7":2167881,"DEvtLCsByxX":3605074,"DEtIx4gB4-M":1085153,"DEqjQyThbQ2":15325851,"DEn-OZNhQ0K":1157677,"DElZHWtBJk9":926191,"DEi4JDABTiV":1082820,"DEgS8czh9Wr":668991,"DEdq5jYB5N6":1591733,"DEbFvx5BqJ7":1090124,"DEYgWpWhNsH":2798033,"DEWA_K1BmL5":1000445,"DETV_kuBtOC":3001075,"DEQwqSLB7eR":1858414,"DEJGZ3vh7V5":1157364,"DEGeoEPBifR":939990,"DEBZsFYh1St":997051,"DD-25ZnBIR0":905780,"DD8T-piS0Rm":1009003,"DD5tBEYhLEK":1109030,"DD0fmQ1hbor":796261,"DDyBuc4y8_I":729110,"DDvbtRnywvp":1549506,"DDs9kq2yaHf":783457,"DDqTo4jS1_d":909348,"DDnwteUy5WE":1043717,"DDjsy1CS25_":920568,"DDlJLrcyBQf":1115956,"DDgCyafPJJF":1649759,"DDdbXbKyXqr":871280,"DDawpkXhJZ3":889028,"DDYNOTMh-Wr":817443,"DDVmModhEJ1":951034,"DDTGp7wy9Ac":1168599,"DDN9mijSsf1":1927797,"DDLVSfLhuxz":1328735,"DDIxnJbhxB6":1038351,"DDGMYiahwGs":1212845,"DDDsXMOyeFT":1639371,"DDBAICGBhoO":699680,"DC-aexfSc0-":626629,"DC75R-oh126":825733,"DC5WMDhyjQM":874458,"DC2xmLmSEi9":652471,"DC0M01lBZvr":4451676,"DCxlwlxBp1a":890297,"DCu8GoPh5pB":1336032,"DCsY2fCh1SA":1217861,"DCp40YIhOV7":537407,"DCnVaTzyFUd":659743,"DCkvcL5BhLx":742038,"DCiM_jsStAC":1191917,"DCfnCM3yrt6":1119037,"DCdD74RS1DG":774399,"DCaazg5Bw_k":1132510,"DCXz-0ThuB7":888725,"DCVOWMPhziV":811615,"DCSsqcwBWbw":685070,"DCQrkxgyeFd":1253528,"DCNmc8xSSie":747662,"DCK9VDjhh3B":1147210,"DCIbjyMSUYv":952827,"DCF2MUSyRkz":664454,"DCDUY0rSG8v":598540,"DCAuMD3yYO5":1099714,"DB-LE3ssQvX":940576,"DB6MO6wsgLe":978318,"DB2ToAeMGxD":970269,"DBzzH_LMtAS":631010,"DBxQo_6sC2k":1024017,"DBuxGCDs6qw":1532704,"DBtM21usXE8":1993181,"DBpiUEBMPZv":2490968,"DBm5fsGMu0d":1290907,"DBkWnkqsINw":1051755,"DBhvwrjspIk":923632,"DBfTLzxMkaw":1277620,"DBcpQpbsAD4":811137,"DBaFSbdslef":3407370,"DBWQgsSsxKm":1862499,"DBXj3rmMoMK":741229,"DBSZi7JsUm-":802646,"DBPxDAVsJdz":1093928,"DBNLwMgsoS_":1203445,"DBLKT2AMMnF":832278,"DBIQET0ssFo":8061131,"DBF_gopsqII":3991401,"DBC568isPHJ":1915841,"DA9yMGJMxQh":1477159,"DA7OlFLM9Ub":685364,"DA4nWjnMefP":1029201,"DA2C_L5MSGl":702912,"DAzZsJsMhfF":922241,"DAx78GmM1gX":1000207,"DAuPQFIMBAS":1000287,"DArwmD_MgSx":4219630,"DApFQ_mMMP1":1005136,"DAmkZ8BMduL":3791277,"DAj-E5eMKzB":1431756,"DAhkj7LMGGI":981755,"DAfZBFWMRnS":746945,"DAdgLA0swVy":924300,"DAckluNMNdp":684424,"DAaP9k-Mowx":1044714,"DAXpjcAsPe_":740996,"DAVEaxqMtih":719407,"DASfmS-sCaU":966556,"DAP6b0RMcho":4052605,"DANV8EcMxNI":919162,"DAKxzy0szlJ":1172992,"DAIPgKwszyx":1033301,"DAFnv4asAfU":1011574,"DADC8aWsUW7":1407905,"C_95veHsn4_":1657966,"C_7UrzcMkgA":1669900,"C_4wFt2sBKY":1762804,"C_1h8fjM2bQ":1507518,"C_y_XQ6sA5A":919649,"C_wc4--MbYO":1264777,"C_t6a5Bs-Vo":681611,"C_rUhYosovg":755459,"C_oumcVs_8I":1676994,"C_mJGi8MvbY":1050501,"C_hAjLtsdgY":813881,"C_eY6gKsop1":763534,"C_bw6FSM-54":7972353,"C_ZUFx6slR6":5609636,"C_WpzBHMjx7":17318463,"C_UGmJiMY1v":4439370,"C_RYL0pMmCt":2902803,"C_O56n1s4CQ":1101858,"C_MZFVDM89I":14346856,"C_J1GcLsx4e":1336885,"C_HO-s1sN4H":4227956,"C_EplTtMk_8":1145399,"C_CDXOhMsK-":714827,"C-_fxJ3M1gF":1248747,"C-86SE2srmp":8037280,"C-6VGyBMVd6":8224449,"C-3wMizsQY3":1808962,"C-1KypIMHA3":1396272,"C-ypvWyMGcx":1188713,"C-wDiwgscCE":8227276,"C-thDtAsPM9":1379535,"C-q2qOrsDL9":6336787,"C-oXZ12MunN":680337,"C-l0VB7MDql":755415,"C-h89gRMiqz":908675,"C-jOxRssdCb":892085,"C-fYN4NMmHN":988977,"C-bcKS9Mz57":862201,"C-Y1bMSswt4":2274316,"C-WRQPysLp9":1803448,"C-TzPh2MI5I":991862,"C-RM3fjMcJ1":768758,"C-OkgyOMIJY":3777590,"C-L_YATMZDb":837489,"C-Jgx8tsxAO":1084540,"C-G1mZDsAPj":1136639,"C-EXCWcMomu":890083,"C-ByqvkMXpT":909777,"C9_MnfjMOgB":1079347,"C98hJD6sWWg":712315,"C95_uknMBuf":754860,"C93dlLtMbXR":816016,"C905KdqMvPB":585715,"C9yVvNFMmk7":1312798,"C9vvnUNsyGI":930192,"C9tKazeshBc":1394120,"C9qg8NqM6sv":1807526,"C9n9yZVMSL2":8092460,"C9lg3ZNMfms":5351572,"C9ixxccslR-":3262793,"C9gXeDqs7S7":817775,"C9bKrS2sNAC":3212978,"C9Yn_o0sQVq":738369,"C9WDxl_ySsX":905840,"C9TelnvMHAh":1326197,"C9Q5qZ_sHq4":963733,"C9OPxuNM9uB":3164712,"C9LxOT9MGWl":660935,"C9JMB74Pvd5":895806,"C9Gh0G3yEz4":712347,"C9EBScrvqxe":989908,"C9BcsBuPAih":529737,"C8-1oV0Srsm":1314302,"C88PxIGyQXI":864256,"C85st-Jykr2":747906,"C84cWsRPzq4":1392291,"C83JG0ov70_":446773,"C813JV1PBWL":367419,"C80glfRSnxL":2376165,"C8x_7H7POkd":898067,"C8vaWDip82C":768950,"C8s2ibCPWJm":1186232,"C8qQiHMvhXK":723887,"C8nsKenP4UQ":623469,"C8lHtyBPGfC":704954,"C8ii7ErPIst":953193,"C8f_ug5PYNO":1037685,"C8dZumoP-in":584883,"C8a0wJSP5Hc":1112859,"C8YPkY3vmk8":884425,"C8VrQ6lvZAx":943032,"C8TIqt2vlS4":2480359,"C8QgEXOPW_F":1781414,"C8N8leAvnk9":1157802,"C8LYGR9vFeV":1396876,"C8IzXxbPgq2":1466112,"C8GOjTxv85z":1356154,"C8DphdlvHBI":886063,"C8BHUj_PtBy":1109660,"C7-fzIWv4YP":999083,"C773QcFSX17":1029250,"C75WprVyhM8":752498,"C70M8tGPtoa":678013,"C7xn37CP4O7":1088307,"C7vDe6OPv-N":1894863,"C7seSqbvm4R":754055,"C7p5CEtPoSz":1021137,"C7nVKLyPQB5":1988978,"C7kwpW_PeqT":683393,"C7iHTUtvjnl":897984,"C7fmmOzPfLS":785936,"C7dB4Q0POdw":1200383,"C7adrOvvkI1":918214,"C7X3vKBPzoK":586930,"C7VT3RrvDsS":809845,"C7SuKepPiv8":605192,"C7QLEb_P33g":1150197,"C7NlKOPPRHn":1027183,"C7LB_NrvWik":1096578,"C7IY-hKPkCJ":1261201,"C7F32scvaJp":2450342,"C7DSs_IvhnW":593382,"C7AxKOYP8B5":931513,"C6-CSDYvi3G":1485261,"C67iD3AvlJ4":1005356,"C65AR82P0U8":772260,"C62Yn4PPf_9":2768943,"C6zxEMLPAcI":713591,"C6xRJz0PvV6":576522,"C6usLRsvv1Q":884463,"C6sHnNsve_3":1246644,"C6phHlPvy0T":1497999,"C6m84T0vKfd":1279925,"C6kXUXOPR1T":672645,"C6hxThvPr7S":808212,"C6fPxXev1Li":1412944,"C6csBBXPtLu":784070,"C6aImAevpEL":1349544,"C6XgjhHvPx_":720765,"C6U9RPePbql":1527089,"C6STWNxvx47":1000036,"C6Pt-Tbv6xR":7747044,"C6NN7hnPZB3":4112189,"C6KpiYsPosL":624526,"C6IEg4mP4KF":776381,"C6Ff6FjvZwv":833540,"C6C7U2LvpkA":619064,"C6AV95Vvscx":744242,"C59xXyoPby2":1238418,"C57Lpoav3cj":725370,"C54nQ2Avvk8":1719030,"C52D0YyP9qU":793505,"C5zeaT1vTve":794291,"C5w3FBYvugL":660644,"C5uVrzivfEf":855861,"C5rqqBMvoUu":437632,"C5pL1smPQuB":523048,"C5mmnnivxfn":574449,"C5kBov6v3dF":996150,"C5hc_WhPSNw":388262,"C5e5H3QvKSn":615291,"C5cTj58vULl":398728,"C5ZuiEPP4fK":511264,"C5XKcXyvnRH":591728,"C5UlDwGPdoi":760506,"C5SAgpuvPlc":554329,"C5PbqMlvbKI":621841,"C5M2J-GvvXU":434896,"C5KTIl1vS6Q":341201,"C5Hs9qwv0yR":4411910,"C5FIZ0Evjrd":405155,"C5ClWsdvKmX":752140,"C4_-_SDPhC1":452063,"C49aGm-PxPk":1817734,"C461dCDPNv-":958458,"C44QqV1vfmL":842424,"C41rfjzPknX":1117766,"C4zG2LdPZ6j":370916,"C4wiGZFPA9F":508191,"C4t9W-1PIc-":3195021,"C4rYUgvPfyk":1208661,"C4oz5ZqPiaI":3101129,"C4mPO7BPQ4F":943209,"C4jqNXpvvc5":741775,"C4hFvNYPytU":879739,"C4egxxDPQzR":567088,"C4b7oTFPnZC":419660,"C4ZWPFfvXF4":508163,"C4WxaayPfzH":1607435,"C4UNeadvpq9":360357,"C4RosWivpi-":902171,"C4PD2fWP46f":549271,"C4Md6kuPuQA":1565741,"C4J48bjvqqX":470822,"C4HWGjjPUlo":6693067,"C4ExgUNPJ_Y":3016327,"C4CMNeBSc9S":1611392,"C3_mRzpv97Y":700607,"C39AUr7vThB":526165,"C36dj-rPj0I":630988,"C34_5Z7vKqI":234369,"C3349JhvXd_":1283936,"C31TzvJPL2C":445180,"C3yvV7FPFpz":354148,"C3wKl3SvKNK":2649670,"C3tls6ePvd5":718111,"C3sD0yHvW8V":316717,"C3rBFmKPtvH":4726136,"C3ob-24P611":471926,"C3kXgf9vVyx":254884,"C3lxxIDP2kN":160890,"C3jUXTNPD0e":230605,"C3gvQAjPePA":459364,"C3eJBcuPZ7P":297281,"C3aHRZKPmYl":180155,"C3ZApzjvAZC":370387,"C3WcUjLvx1Q":310752,"C3T1ue0vGaN":222787,"C3Py0Hvvyis":526908,"C3RQsybvNDF":1538453,"C3OsWNOv6eN":196787,"C3NT9XzPsvw":437757,"C3MGUIuvr-b":547425,"C3Kbcf1v4yK":417095,"C3EaEZ_v1dm":819324,"C3AV5t1PGtP":175260,"C3B06i9PSKm":192218,"C2_Nxh1v4mz":148185,"C28slmqP0l-":872190,"C27NvsvvMEE":868001,"C24pvTsP-Hv":150943,"C22BpD6vkmf":111029,"C23ZRCXvjIH":813688,"C203Uc7PBwf":159059,"C2w4RFLPVdI":283778,"C2yYZQCvFnx":125580,"C2vi9Payua6":224424,"C2rxWOOvzyp":121889,"C2tqp18PsWv":237358,"C2pORhDvvtj":112766,"C2qqJeJP8hI":114237,"C2oDPacPyH3":107444,"C2lZn88vV-i":89867,"C2i7fZOP-cO":93158,"C2gWzncPZ6w":101227,"C2dyHAwPdIo":110498,"C2cWWiuv-9V":96333,"C2bNldhvF2p":74665,"C2YpOImvCbI":77379,"C2WCYwgvs7b":157087,"C2SAKZlv9ql":128009,"C2Tf1ELPQcW":82028,"C2Q6vxAvkFW":99462,"C2OVYFjPzwI":125432,"C2KUB23P8Uz":541726,"C2LxuSIvY_-":82196,"C2HsgQlvnjm":446349,"C2Jnd6XPO-D":104549,"C2D-Sr8P_eu":87233,"C1_-6idv0JI":170043,"C2BeAAJv2pP":111566,"C1-4prsvSJl":100476,"C18TJymvRNi":75804,"C15wNKbPjmf":91820,"C13KORHPRtC":157559,"C10l2QxPWVr":94029,"C1zJ4XDvHr5":212797,"C1yBmRbvJZf":146578,"C1t1iHQvQW8":203633,"C1vcjmXP3HV":89944,"C1s4M-cPeca":212574,"C1qTjSdPNWE":136325,"C1ntR1EPqPG":82845,"C1mH64bvXa_":119410,"C1joTWdvOCI":229281,"C1lKBGRPaV1":68153,"C1ijuK4Pskm":109197,"C1gMTVOvsXc":93634,"C1dbLtbvoOt":81163,"C1b58amvWQE":129020,"C1a2sM2PGJ7":194673,"C1YRTG6Punk":63129,"C1Vy88uvSiY":77733,"C1ULgg9PM4o":246920,"C1TJPpQvKt4":62752,"C1Rp_DRPjFj":136104,"C1QihBXP1zt":121561,"C1N9H_Sv1Z0":56783,"C1LY9F8vQSy":64908,"C1I1nFdP_2I":79178,"C1HVHhovKcQ":107904,"C1GQ9Tbvtj6":58125,"C1Dq9XzPEmz":77162,"C1BL-ulPQ_X":67558,"C0-h0YxPmUU":252137,"C08faCavJL2":86661,"C06cufRPfJ5":398580,"C03xd3EPRMM":84008,"C05QSEpPtLB":54097,"C02ysh-PP96":58797,"C01MpusPyWC":118583,"C00NIegvBTU":145133,"C0xqWYOPEGw":86900,"C0wBs-YP3qh":336280,"C0vE3_ZPUq0":52784,"C0tfcxhvFyK":75199,"C0sgwD2P4tF":152339,"C0p8fNuPZEJ":75510,"C0nSu58PJSJ":64544,"C0lu1MiPBaf":71802,"C0kxJD_PoZR":65567,"C0jKDnqvBNf":473980,"C0iM5T-PGzB":45479,"C0glTi3vVlv":151821,"C0d_3MLvuEr":119920,"C0fno12P_Aj":66109,"C0dO8s-vxhJ":47404,"C0afvFGvkz-":744390,"C0WTAixvt54":87390,"C0YJ4AOv7JR":186241,"C0T1saFvSRj":36284,"C0VL2cIvAm-":82903,"C0RKIcbveyc":42427,"C0SxpTaPqcH":39751,"C0QQqwWPFjL":3012972,"C0NmBpzP5ZX":104107,"C0JdJQvPzDM":183306,"C0Ib0ikP44R":102840,"C0A9IZWPltP":532637};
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
  if(/^\(?\s*(?:for|based on|para|pour|für|untuk|cho|สำหรับ)?\s*\d+\s*(?:인분\s*기준|인분|人分|servings?|portions?|porciones|porções|porsi|份|เสิร์ฟ|khẩu phần)\s*\)?$/i.test(String(text).trim()))return text;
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
  var m=String((r&&r.servings)||'').match(/(\d+)\s*(?:servings?|인분)/);
  if(m)return parseInt(m[1],10);
  var items=[];
  ((r&&r.groups)||[]).forEach(function(g){items=items.concat(g.items||[]);});
  for(var i=0;i<items.length;i++){
    var t=String(items[i].text||items[i]).trim();
    var mm=t.match(/^\(?\s*(?:for|based on|para|pour|für|untuk|cho|สำหรับ)?\s*(\d+)\s*(?:인분\s*기준|인분|人分|servings?|portions?|porciones|porções|porsi|份|เสิร์ฟ|khẩu phần)\s*\)?$/i);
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
      copyText(r.name+' ('+S.serv+' portions'+(S.serv===baseServ(r)?', original':', divisé de l’original de 6 portions à titre indicatif. 1 cuillère = 15 ml')+')\n'+r.groups.map(function(g){return '['+g.label+']\n'+g.items.map(function(t){return scaleItem(t,S.serv,baseServ(r));}).join('\n');}).join('\n'),'Ingrédients');
    }else{
      var st2=splitTips(r.steps);
      var tipTxt=st2.tips.length?('\n\n💡 TIP\n'+st2.tips.join('\n')):'';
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
var YT={"latest":[{"id":"ANwO-LwMu8k","title":"오남매 월동 준비 완료! 귀여운 겨울옷 가득 쇼핑했어요🤗🛒","views":"2.3만","date":"3일 전"},{"id":"tJi8kj7QAs4","title":"아내에게 사랑받는 법? 생각보다 간단합니다😉 | 남편용 초간단 레시피","views":"3.5만","date":"10일 전"}],"popular":[{"id":"iHnWRk0D-HI","title":"벽난로에 다락방까지! 오남매 육아에 최적화 된 단독 주택🏡 | 수연이네 집들이","views":"79만","date":"1개월 전"},{"id":"4tPhsF3Dewo","title":"아들 셋, 딸 하나 엄마의 마지막 젠더리빌 파티🎊 과연 다섯째의 성별은…?!","views":"22만","date":"6개월 전"}],"educational":[{"id":"rkcAzkFFvLc","title":"1살 아기에게도 필요한 성교육? 영유아 성고민 전부 물어보고 왔습니다!👶🏻","views":"8.3만","date":"9개월 전"},{"id":"dDVX9exhgGg","title":"아이를 위한 필수 영상‼️ 소아질병 예방부터 대처법까지! | 유치 관리•포경수술•성조숙증•응급실 가는 기준","views":"3.8만","date":"6개월 전"}]};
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

