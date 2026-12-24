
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
/* Instagram reel views as of 2026-12-24 (888/889 recipes) */
var IG_VIEWS={"DhRVZNTsgc1":690158,"DhOwTCiSuK0":874575,"DhMLsHkoLFT":1023925,"DhHBPs9IiMq":2519197,"DhB2rB7ow2F":992481,"Dg_S5opoNGl":1954375,"Dg8ufibo5M7":1114043,"Dg1A6ppopUU":1751349,"Dgyb3HkophS":1602288,"DgtQvQbspfA":3890233,"Dgqs0b-IyAz":1725961,"Dgi_cdHsYyn":1681056,"DggZbCasoPP":2412630,"Dgd1XIRMJJy":1985837,"DgbQ3WxMrzd":1228271,"DgJNZNdoRML":2174669,"DgGoLozyhAn":3156893,"DgBhmOBoRhs":3887799,"DflKXe0BzrG":2187277,"DfgB9FRBNPU":1500444,"Dfa5fnDBcm9":2564947,"DfVt6Ashy2D":1390916,"DfTIuffhO2i":2691884,"DfDr_67Bz4p":1639888,"DfBHWcLBkIU":1568484,"De-iiD9BIyt":2846847,"De5ZJ_shhiM":9732956,"DexrYdFhJd7":7333516,"Dep8bVzh8I2":1809273,"DenXmpghMzv":3031815,"DeiNXB3hy2-":1954559,"Defp5lYBmKG":3506545,"DeX6UMRBUJN":1489125,"DeVVXRiB5Oj":1475537,"DeSw-KEBpY9":2333547,"DeQNI0thFWz":1880550,"DeLDmDEhQt0":2050811,"DeF7i0XhRDe":1426156,"DeAyYljhXix":1345377,"Dd-MeHSBCT7":1584692,"Dd7nr0JBj8p":3237755,"Ddz4gKpBEB1":1970307,"Ddpld02BtXC":1174115,"DdnBDkMBcun":1408282,"Ddh4RakhsSL":2222899,"DdfRkxWBxTu":1115470,"DdcuSVuheFk":1874375,"DdXlP7ohlKs":1268016,"DdSZsrgBOC9":2650120,"DdKtspQBx2C":2517764,"DdIIhebhT4K":1265490,"DdC-x0KB9Rf":1376201,"DdAYM8mhNSM":2313847,"Dc9z1jSh_pj":2259783,"Dc4qnvgBU48":1599557,"Dc2FHS9hnJd":3468380,"DczhK6phASE":1483212,"DcuW0aNhYOr":2979483,"Dcrzs1DypxC":1217593,"DcmpizQBHnb":1597348,"DckD1XHh-dJ":3386424,"DchfSzDBSQ_":2192223,"DccVVN3BVVz":1121513,"DcZxgscB4Uq":4016763,"DcUnxEChTmj":1617265,"DcSBjXwBMKI":4086477,"DcPdQzNhMa9":1020333,"DcAA8qgBYf0":2198667,"Db636tthF9B":1521720,"Db4Tkryhxpd":1471327,"Db1sqQThsi4":1495298,"DbzH7GkBa5F":1287253,"DbwmLozBJAy":1063470,"Dbra7xjhtZX":1806928,"Dbo2yNChTly":728268,"DbmQud2BJTm":3158004,"DbURsOVBsJJ":2085637,"DbPGuXjhs7A":2270547,"DbJ8IUxBmhe":1686107,"DbHXVQ8BeTp":1468036,"DbEzmQDhHob":1986785,"DbCN_lLB8Bx":1398589,"Da_qDKdhN8_":1837565,"Da6f8xIBKnB":2301176,"Da37xzUh4sA":2035906,"Da1XZ-RBfky":1390953,"DawMWfqBGt-":1249120,"DatogAXBdKs":1410240,"DarEKRMhtI2":2411695,"Daoc_dtBTQY":1004715,"DajVZUsB2SB":1135356,"Dagwp7ABukI":1247635,"DaeKwXBhy61":1031600,"DaZAp_uBRHW":1684263,"DaWdiRUBHNT":1186263,"DaRTtFuBDRB":4903101,"DaOtdhqhi8X":1028354,"DaMIgBSBCl1":1263507,"DaJjD3iBTAZ":2472267,"DaHAQTUhWL0":2360806,"DaB6gTJBsvg":1882036,"DZ_SH6JB08K":1231619,"DZ6IDk4Br26":1345741,"DZ3ixfthuRx":1607062,"DZyaDHnBM4X":2575171,"DZtPA1rhCVB":2170181,"DZqqaGRhH5b":1436373,"DZlgEbJh4QI":1212976,"DZdy0-ghn5u":1719619,"DZYn6aiBu5m":1482215,"DZWEGb8BIcB":1774781,"DZTe16LhWi_":1767681,"DZQ7spuBr4z":2711836,"DZOVcMkBLG0":1875942,"DZJLWeWBw0G":1450091,"DZGnVUfB3U6":3217295,"DY8UXfphqSQ":1557112,"DY3IrPJhr1R":1261535,"DY0mRAYBUCq":3428136,"DYyCjpbh_Fc":1543121,"DYs3n7Nh-h1":4578439,"DYqTmXHBuW4":1317006,"DYgBXtHhGhB":2509611,"DYa2IQ6Bu00":2157888,"DYTITzRhGSd":2029812,"DYN9s_XhL_E":1985215,"DYLaWu2B0rw":1744216,"DYI1SxnhMCQ":1023973,"DYDrz67BaFm":1006791,"DYBGw5Kyvum":1346446,"DX-hf9ZB42S":1508324,"DX5ZrrIhTFB":1517810,"DX2zrOvBzqG":1204765,"DXxovYMBpvU":1531029,"DXsgYpVAYb-":2336652,"DXp8EfYgVen":1943825,"DXkyPLmAWz3":925397,"DXfmj5yAcJd":1765631,"DXdD2ZDgRHC":1758325,"DXaeV9rASlQ":3378477,"DXVUbCRgSN6":1848644,"DXQL6niAfbU":2889583,"DXLB5qOgVI3":11013285,"DXIdEpAAW9U":1151198,"DXDTRLpgdQ7":1730396,"DXAwVHKgTzX":2031375,"DW7lfG_AUys":9525288,"DW5AQxhgb9p":3748009,"DW2apGQgUD4":1643508,"DWz2nJlAR1L":1938535,"DWuvEzYgdUv":1885833,"DWpjviqgTwv":1637165,"DWh1zPgAZpU":1448288,"DWfPl5WksiU":1566035,"DWcquHMgSE2":2473048,"DWXhR70gWAl":1360440,"DWU81cVAT0F":2760509,"DWSW-zGgawV":2636547,"DWNOdoXAT9G":2254958,"DWDvszHDIuz":1547906,"DWFgMvRgWSM":1704391,"DWAWNmiAdNP":1476714,"DV9w6H6gXoc":1955564,"DV7NYnTgYJI":1624012,"DV2DWKqgcvI":2402722,"DVzd3ppgRPv":2489758,"DVuUXddAV29":1572771,"DVqdmPdDOiI":1156982,"DVrvcn9gRZJ":8688171,"DVmnIQ1gZ20":13891782,"DVhbwg-gWj9":1328932,"DVe4owmgToM":1897310,"DVcSY0ZksE5":1379742,"DVPdiJrEsxB":1525586,"DVKTqJjEpJm":1232181,"DVHtTL0Em03":2294931,"DVFILOOEue3":1582630,"DU_8pVHEjRU":1305781,"DU9a7SuksMD":972875,"DU62C3FEt0n":1611060,"DU4RWVpEpI9":1674630,"DUwlMx6EpiV":2649055,"DUrY7aykvyV":6431960,"DUozo2vEsa6":1664329,"DUmP-bDkm5b":2655841,"DUhGRtNkkBc":1192642,"DUb8v3SkmKo":2350851,"DUZXXdvEgEN":1314422,"DUWyXbskiHH":1466254,"DURpqLDEgDI":1149508,"DUJ7HXYkt9p":1703946,"DUEyOYvkgrt":1404273,"DUCMWmNEiFF":3758134,"DT_nZNLkhNu":1907322,"DT9Cm2BEgQi":1514054,"DT1Ux5OEhee":1635964,"DTywRoCkn-m":1320155,"DTtl8sBkpOh":3190829,"DTrBKIyksBK":1097366,"DTl3dFNkv-x":2352041,"DTguPXUEq8C":5264569,"DTbkSn3kn3T":1984505,"DTZAEb8Eutn":1301472,"DTT3oeykuDg":1289291,"DTOsxwWEuAQ":2014173,"DTMH_IcEmbH":2071064,"DTJjj0HEpwR":1438415,"DTG-hXMkkBk":1559600,"DTEZ1YGko1E":7097705,"DS_QwpcEjeL":1799014,"DS6FZGlEpKU":1622618,"DS3ikr3Err7":1630747,"DS08J9UElnV":3613664,"DStOIwOkutS":4874696,"DSoGS-6kp7A":1590087,"DSlgQ2SkltM":2756692,"DSi77YIkvL1":2140204,"DSbNIX8EuVp":1888783,"DSYnn3tEgwO":2446555,"DSWDidVEmT-":2279765,"DSTds_lkpZm":3118167,"DSQ3-PGkh4W":1299320,"DSOXIAqEjkc":1492332,"DSJKMAHEvEH":1735805,"DSGmaS1kp-v":6222595,"DSBbzoPkuQO":1583097,"DR-28_PEhuR":13115680,"DR3Js3Rkrxz":1623387,"DR0mSx4koyn":1112017,"DRvcrk4kmsU":2305610,"DRs38ggkl8P":1386000,"DRns_h7kjVU":1728054,"DRioyjSAYg1":1959068,"DRdaEQVEoy_":1757855,"DRa0vuCEs3W":1721786,"DRYQFfvkhAJ":1588773,"DRTG0s7EgZb":1878481,"DRN89AiElYa":2416697,"DRLYx5kkrO8":1389520,"DRIz0-KEnqt":2900136,"DRBFcZjEvgP":1732309,"DQ-gQB9EnWS":1837334,"DQ5YBMhkv34":3249987,"DQvDVTREq5Z":1126347,"DQseqQaErwX":1288591,"DQp5xxEEtL6":3412032,"DQnVHINEk7c":1463056,"DQiLYq_Eoc_":2227076,"DQadLNrkkUQ":1291041,"DQX4_nrEmPW":1161782,"DQVTYiUEqXG":8882679,"DQQJONEEnYL":1678798,"DQLAgPZkr3q":1373223,"DQF2oWvEkaC":1822825,"DQDSBSqErbJ":2544280,"DQAsyDuEvPa":1248594,"DP7iHhiEgNO":6039993,"DP494WTkofK":1531632,"DP2Za3hkpOr":5532562,"DPxPcHVkp0V":2766037,"DPup1xDko6I":2499501,"DPm9q_sAbX-":2555218,"DPkYX_bgZfr":6037980,"DPhxPJugX5U":2493378,"DPSWBlxjI_0":3060111,"DPNL19Sktdh":1764473,"DPKmmbDkojL":4618681,"DPC3l_GEiCA":1780213,"DPAUNn8kr6r":7416651,"DO9vQGmEthE":3012917,"DO7LczUEqyx":3321013,"DO4nuPrkr_G":3811770,"DO2CNRhEqrv":5447144,"DOuTTZdki2a":5955015,"DOpJo2BkgPj":45615500,"DOmrH-tgdWe":1933511,"DOe23cWktwl":4516083,"DOcP_-rElIf":5049101,"DOZqwSzEgVd":4055025,"DOXG0BIEraf":2593784,"DOUihCcEiKg":3263243,"DOR7uebkgcQ":5549245,"DOKP1gAEqFd":1923661,"DOHp5k-ErWQ":1686940,"DOFEPYGEria":1334459,"DOCgamdEkhi":987696,"DN_8d3yEg2i":2338524,"DN6yUrvkgun":2099491,"DN4NZkWEh7n":3166833,"DN1oXhX5Db3":7637124,"DNzDeR-5OsA":4628956,"DNjorjHygHR":1850606,"DNedSlJy-qO":1502343,"DNb54jLSlUs":3512880,"DNWuvwiycHH":2966707,"DNUJ9VWyzyc":1847218,"DNEtkRxBLQ-":6412535,"DM9ATEnBNb1":2789565,"DM33jN1haKc":2335738,"DMys3WdhSbE":2364725,"DMthlTsBVJ4":1562167,"DMq9jo4h2Fz":3842456,"DMocfLTBhec":3181730,"DMgqcQLBQAh":4287089,"DMbhyVtBCVG":6729431,"DMY8oaYScfN":4004220,"DMWWUOYBrkV":2194505,"DMOoxeThauN":2622244,"DMMFHSshg8n":2307116,"DMJeH6whs7F":2324505,"DMEWIFihCwn":2329813,"DMByk9kBJqa":2736677,"DL8ntuRBELu":2568111,"DL6B9pwhH9Y":1867306,"DL04ycyBXHz":2634757,"DLvu_LHBufz":2041343,"DLtKp_3hY1S":1433269,"DLn_2m8hqXc":1769345,"DLi27ZDBXA0":2286669,"DLgQ3JlB42a":2957633,"DLdvnD8BQrW":2928719,"DLbIUtyB1dS":1792794,"DLYjKHNB0gF":2731282,"DLTYsCfhnHQ":2274168,"DLQ2clvh3gT":3198503,"DLORceCBbcg":1022744,"DLLtfVThlLg":2314510,"DLGi3YYBUL9":2855315,"DLD_UDohGZN":11976561,"DLBZXILhNB1":4172146,"DK-0bP4BgFS":2834772,"DK8PNQphIFc":2208385,"DK3Eovgha0n":1573445,"DK0gkJRhxhD":1877653,"DKx7TmxBJBR":2773053,"DKvX6LGhFRr":3748966,"DKsyCr4h0xL":2285354,"DKnpdydB8Hl":4166082,"DKlCG1gBlsI":2604753,"DKf57pjBgK6":2109120,"DKawhwdhei8":3672466,"DKYLXYvBP2B":3674920,"DKTBs8mhVVZ":3970479,"DKQc8TYBGhG":2080929,"DKN48PWhzV5":6288583,"DKLTOZ_hQzI":3063306,"DKIusBxBdVX":2537034,"DKGJkIRBhPy":2486819,"DJ-coLqhQO9":1432921,"DJ72pUyBX-p":6543126,"DJ5SUEnB8oG":5388139,"DJ2uNkUhOZV":7287693,"DJ0ImUbBzBw":2826018,"DJvAZvcSj5p":3113096,"DJp2zBThOJM":1514966,"DJnRTd5BXaA":2586392,"DJkt6BrB0ID":3342134,"DJiJn3Qh_kr":3767404,"DJfiZO0hNrh":4259993,"DJc9DKyBZkk":4162868,"DJaajsDhA_p":5843214,"DJX0JtPBJ6Y":4496288,"DJSr19yBR9T":15428515,"DJQFcI1BQwu":1670855,"DJNhCViBRFn":4365002,"DJIW5wah-43":7021539,"DJDNMnohCMW":2393015,"DJApHwVhZKz":2007929,"DI-EnGEBh2w":3812343,"DI7gxwahXeS":2761864,"DI2Vj4_hgsY":2972799,"DIzxi-ihIgp":2015479,"DIsCA2qhw1Z":1454835,"DIpem6jhir0":8647148,"DIm7I6uhJtg":958101,"DIhu1X7BDE4":1965024,"DIfJu6YBLOk":1472987,"DIclkawhBt2":2012453,"DIaAeafhzSu":8915833,"DIXZV4EhtAq":1487744,"DISSLLPB9k8":948206,"DINH_brh-Z6":1104335,"DIKj3ASBA_R":901271,"DIH_HrqBvbq":1553795,"DIFaVU8BtvS":729337,"DIAQPPPhHNj":1055713,"DH9sUSYhlmL":825160,"DH7F65XBZnd":1131660,"DH4iNI6BYNt":3730957,"DHuQIM5B7bp":3751844,"DHrq-lshSwK":1070637,"DHmfgJ2B52y":1270047,"DHj-XRbhkvu":1293997,"DHheLWNhnor":1140524,"DHezi9xhiNl":1959872,"DHZohdMhEJv":1402107,"DHXGSeXhiAz":2445789,"DHUgdbrhZEb":951893,"DHR63eiBI5F":998589,"DHPUGX7h0zZ":1011017,"DHKLs-dh87c":1245614,"DHHm-z6hmKk":1745470,"DHCdfrzBa_3":1940469,"DG_6bumhbI4":1558731,"DG9UnA2hlNL":1555646,"DG1k_Snh_Zv":1405017,"DGzAjqQhQUG":1309557,"DGwb5UlBdaz":1702278,"DGt4XVTBAxe":1053064,"DGmJBJ1hZem":3924783,"DGjkUWQB6JR":1485140,"DGg-iCbhaf-":2063812,"DGedK-Vh0dV":1159754,"DGZQ6XahWLy":2408078,"DGWs-jHBUKx":1450195,"DGUIAvsBdmX":2979194,"DGRjZ1QBPMP":1005095,"DGO9Pd-hENF":760347,"DGJ0M0QSUuW":768811,"DGHOlEchC3h":5631032,"DGEqAUIB5mf":1282628,"DGCEmqiBhAX":2689149,"DF87QhQBI2W":844781,"DF6X8xnBmAV":752159,"DF3yIFrBdA_":1687760,"DFyohOjhivA":1047197,"DFwC8vuB5Io":1112802,"DFtfN-jBYOK":1822626,"DFq5-TOBnMK":4893646,"DFoU7JxhoKP":6938107,"DFlxLZQBI3H":2153994,"DFgmasfBR9I":1926263,"DFeFUWmBRWX":831441,"DFWTuwdhe_8":1119034,"DFTvS6nBZcJ":1289104,"DFRKsi0BaUH":1741081,"DFMApTvh9sA":1404471,"DFJcxLKhilg":8296250,"DFG5bDABidA":875170,"DFER9DIBTu1":881279,"DFBtn5_hHnu":1423401,"DE_IUluhfpi":946252,"DE8k976h6k0":1156909,"DE6DdAsBk_K":899931,"DE3fDaqB4-l":1384833,"DE049FYBeA0":1446578,"DEyRPD2hLf7":2167887,"DEvtLCsByxX":3605082,"DEtIx4gB4-M":1085155,"DEqjQyThbQ2":15325861,"DEn-OZNhQ0K":1157682,"DElZHWtBJk9":926193,"DEi4JDABTiV":1082826,"DEgS8czh9Wr":668992,"DEdq5jYB5N6":1591747,"DEbFvx5BqJ7":1090132,"DEYgWpWhNsH":2798058,"DEWA_K1BmL5":1000448,"DETV_kuBtOC":3001083,"DEQwqSLB7eR":1858419,"DEJGZ3vh7V5":1157369,"DEGeoEPBifR":939991,"DEBZsFYh1St":997052,"DD-25ZnBIR0":905782,"DD8T-piS0Rm":1009012,"DD5tBEYhLEK":1109031,"DD0fmQ1hbor":796264,"DDyBuc4y8_I":729112,"DDvbtRnywvp":1549515,"DDs9kq2yaHf":783467,"DDqTo4jS1_d":909349,"DDnwteUy5WE":1043719,"DDjsy1CS25_":920572,"DDlJLrcyBQf":1115957,"DDgCyafPJJF":1649767,"DDdbXbKyXqr":871280,"DDawpkXhJZ3":889032,"DDYNOTMh-Wr":817446,"DDVmModhEJ1":951038,"DDTGp7wy9Ac":1168600,"DDN9mijSsf1":1927801,"DDLVSfLhuxz":1328740,"DDIxnJbhxB6":1038369,"DDGMYiahwGs":1212852,"DDDsXMOyeFT":1639388,"DDBAICGBhoO":699681,"DC-aexfSc0-":626630,"DC75R-oh126":825738,"DC5WMDhyjQM":874463,"DC2xmLmSEi9":652473,"DC0M01lBZvr":4451687,"DCxlwlxBp1a":890297,"DCu8GoPh5pB":1336060,"DCsY2fCh1SA":1217863,"DCp40YIhOV7":537413,"DCnVaTzyFUd":659745,"DCkvcL5BhLx":742064,"DCiM_jsStAC":1191941,"DCfnCM3yrt6":1119124,"DCdD74RS1DG":774406,"DCaazg5Bw_k":1132513,"DCXz-0ThuB7":888738,"DCVOWMPhziV":811623,"DCSsqcwBWbw":685076,"DCQrkxgyeFd":1253545,"DCNmc8xSSie":747667,"DCK9VDjhh3B":1147220,"DCIbjyMSUYv":952832,"DCF2MUSyRkz":664455,"DCDUY0rSG8v":598542,"DCAuMD3yYO5":1099715,"DB-LE3ssQvX":940579,"DB6MO6wsgLe":978320,"DB2ToAeMGxD":970277,"DBzzH_LMtAS":631046,"DBxQo_6sC2k":1024022,"DBuxGCDs6qw":1532706,"DBtM21usXE8":1993183,"DBpiUEBMPZv":2490971,"DBm5fsGMu0d":1290919,"DBkWnkqsINw":1051757,"DBhvwrjspIk":923633,"DBfTLzxMkaw":1277623,"DBcpQpbsAD4":811137,"DBaFSbdslef":3407384,"DBWQgsSsxKm":1862500,"DBXj3rmMoMK":741237,"DBSZi7JsUm-":802700,"DBPxDAVsJdz":1093934,"DBNLwMgsoS_":1203463,"DBLKT2AMMnF":832291,"DBIQET0ssFo":8061136,"DBF_gopsqII":3991409,"DBC568isPHJ":1915851,"DA9yMGJMxQh":1477163,"DA7OlFLM9Ub":685370,"DA4nWjnMefP":1029210,"DA2C_L5MSGl":702919,"DAzZsJsMhfF":922249,"DAx78GmM1gX":1000210,"DAuPQFIMBAS":1000291,"DArwmD_MgSx":4219657,"DApFQ_mMMP1":1005139,"DAmkZ8BMduL":3791307,"DAj-E5eMKzB":1431763,"DAhkj7LMGGI":981758,"DAfZBFWMRnS":746946,"DAdgLA0swVy":924305,"DAckluNMNdp":684428,"DAaP9k-Mowx":1044722,"DAXpjcAsPe_":740999,"DAVEaxqMtih":719411,"DASfmS-sCaU":966567,"DAP6b0RMcho":4052635,"DANV8EcMxNI":919163,"DAKxzy0szlJ":1172993,"DAIPgKwszyx":1033303,"DAFnv4asAfU":1011578,"DADC8aWsUW7":1407907,"C_95veHsn4_":1657968,"C_7UrzcMkgA":1669910,"C_4wFt2sBKY":1762808,"C_1h8fjM2bQ":1507529,"C_y_XQ6sA5A":919654,"C_wc4--MbYO":1264789,"C_t6a5Bs-Vo":681615,"C_rUhYosovg":755460,"C_oumcVs_8I":1677031,"C_mJGi8MvbY":1050506,"C_hAjLtsdgY":813884,"C_eY6gKsop1":763536,"C_bw6FSM-54":7972355,"C_ZUFx6slR6":5609639,"C_WpzBHMjx7":17318524,"C_UGmJiMY1v":4439372,"C_RYL0pMmCt":2902807,"C_O56n1s4CQ":1101859,"C_MZFVDM89I":14346861,"C_J1GcLsx4e":1336893,"C_HO-s1sN4H":4227960,"C_EplTtMk_8":1145407,"C_CDXOhMsK-":714827,"C-_fxJ3M1gF":1248755,"C-86SE2srmp":8037323,"C-6VGyBMVd6":8224455,"C-3wMizsQY3":1808965,"C-1KypIMHA3":1396273,"C-ypvWyMGcx":1188714,"C-wDiwgscCE":8227281,"C-thDtAsPM9":1379538,"C-q2qOrsDL9":6336847,"C-oXZ12MunN":680344,"C-l0VB7MDql":755418,"C-h89gRMiqz":908685,"C-jOxRssdCb":892102,"C-fYN4NMmHN":988981,"C-bcKS9Mz57":862206,"C-Y1bMSswt4":2274321,"C-WRQPysLp9":1803450,"C-TzPh2MI5I":991879,"C-RM3fjMcJ1":768760,"C-OkgyOMIJY":3777591,"C-L_YATMZDb":837493,"C-Jgx8tsxAO":1084543,"C-G1mZDsAPj":1136645,"C-EXCWcMomu":890089,"C-ByqvkMXpT":909781,"C9_MnfjMOgB":1079359,"C98hJD6sWWg":712322,"C95_uknMBuf":754861,"C93dlLtMbXR":816026,"C905KdqMvPB":585717,"C9yVvNFMmk7":1312803,"C9vvnUNsyGI":930197,"C9tKazeshBc":1394147,"C9qg8NqM6sv":1807549,"C9n9yZVMSL2":8092527,"C9lg3ZNMfms":5351573,"C9ixxccslR-":3262809,"C9gXeDqs7S7":817777,"C9bKrS2sNAC":3213007,"C9Yn_o0sQVq":738372,"C9WDxl_ySsX":905843,"C9TelnvMHAh":1326200,"C9Q5qZ_sHq4":963744,"C9OPxuNM9uB":3164729,"C9LxOT9MGWl":660940,"C9JMB74Pvd5":895809,"C9Gh0G3yEz4":712349,"C9EBScrvqxe":989909,"C9BcsBuPAih":529739,"C8-1oV0Srsm":1314325,"C88PxIGyQXI":864272,"C85st-Jykr2":747928,"C84cWsRPzq4":1392292,"C83JG0ov70_":446775,"C813JV1PBWL":367420,"C80glfRSnxL":2376167,"C8x_7H7POkd":898071,"C8vaWDip82C":768958,"C8s2ibCPWJm":1186234,"C8qQiHMvhXK":723890,"C8nsKenP4UQ":623472,"C8lHtyBPGfC":704957,"C8ii7ErPIst":953197,"C8f_ug5PYNO":1037690,"C8dZumoP-in":584884,"C8a0wJSP5Hc":1112866,"C8YPkY3vmk8":884428,"C8VrQ6lvZAx":943034,"C8TIqt2vlS4":2480364,"C8QgEXOPW_F":1781432,"C8N8leAvnk9":1157805,"C8LYGR9vFeV":1396881,"C8IzXxbPgq2":1466132,"C8GOjTxv85z":1356154,"C8DphdlvHBI":886069,"C8BHUj_PtBy":1109669,"C7-fzIWv4YP":999085,"C773QcFSX17":1029252,"C75WprVyhM8":752502,"C70M8tGPtoa":678014,"C7xn37CP4O7":1088312,"C7vDe6OPv-N":1894869,"C7seSqbvm4R":754056,"C7p5CEtPoSz":1021138,"C7nVKLyPQB5":1988980,"C7kwpW_PeqT":683401,"C7iHTUtvjnl":897992,"C7fmmOzPfLS":785958,"C7dB4Q0POdw":1200388,"C7adrOvvkI1":918223,"C7X3vKBPzoK":586933,"C7VT3RrvDsS":809848,"C7SuKepPiv8":605201,"C7QLEb_P33g":1150200,"C7NlKOPPRHn":1027187,"C7LB_NrvWik":1096581,"C7IY-hKPkCJ":1261206,"C7F32scvaJp":2450353,"C7DSs_IvhnW":593385,"C7AxKOYP8B5":931520,"C6-CSDYvi3G":1485279,"C67iD3AvlJ4":1005359,"C65AR82P0U8":772264,"C62Yn4PPf_9":2768947,"C6zxEMLPAcI":713597,"C6xRJz0PvV6":576524,"C6usLRsvv1Q":884469,"C6sHnNsve_3":1246652,"C6phHlPvy0T":1498007,"C6m84T0vKfd":1279931,"C6kXUXOPR1T":672649,"C6hxThvPr7S":808214,"C6fPxXev1Li":1412973,"C6csBBXPtLu":784073,"C6aImAevpEL":1349551,"C6XgjhHvPx_":720779,"C6U9RPePbql":1527105,"C6STWNxvx47":1000040,"C6Pt-Tbv6xR":7747069,"C6NN7hnPZB3":4112390,"C6KpiYsPosL":624537,"C6IEg4mP4KF":776387,"C6Ff6FjvZwv":833548,"C6C7U2LvpkA":619073,"C6AV95Vvscx":744247,"C59xXyoPby2":1238427,"C57Lpoav3cj":725373,"C54nQ2Avvk8":1719038,"C52D0YyP9qU":793513,"C5zeaT1vTve":794301,"C5w3FBYvugL":660652,"C5uVrzivfEf":855876,"C5rqqBMvoUu":437633,"C5pL1smPQuB":523050,"C5mmnnivxfn":574455,"C5kBov6v3dF":996162,"C5hc_WhPSNw":388265,"C5e5H3QvKSn":615305,"C5cTj58vULl":398732,"C5ZuiEPP4fK":511269,"C5XKcXyvnRH":591739,"C5UlDwGPdoi":760510,"C5SAgpuvPlc":554332,"C5PbqMlvbKI":621847,"C5M2J-GvvXU":434901,"C5KTIl1vS6Q":341205,"C5Hs9qwv0yR":4416015,"C5FIZ0Evjrd":405158,"C5ClWsdvKmX":752167,"C4_-_SDPhC1":452066,"C49aGm-PxPk":1817737,"C461dCDPNv-":958471,"C44QqV1vfmL":842425,"C41rfjzPknX":1117769,"C4zG2LdPZ6j":370930,"C4wiGZFPA9F":508206,"C4t9W-1PIc-":3195030,"C4rYUgvPfyk":1208666,"C4oz5ZqPiaI":3101131,"C4mPO7BPQ4F":943212,"C4jqNXpvvc5":741776,"C4hFvNYPytU":879741,"C4egxxDPQzR":567089,"C4b7oTFPnZC":419662,"C4ZWPFfvXF4":508167,"C4WxaayPfzH":1607437,"C4UNeadvpq9":360358,"C4RosWivpi-":902173,"C4PD2fWP46f":549291,"C4Md6kuPuQA":1565753,"C4J48bjvqqX":470825,"C4HWGjjPUlo":6693081,"C4ExgUNPJ_Y":3016342,"C4CMNeBSc9S":1611394,"C3_mRzpv97Y":700609,"C39AUr7vThB":526166,"C36dj-rPj0I":630989,"C34_5Z7vKqI":234371,"C3349JhvXd_":1283938,"C31TzvJPL2C":445186,"C3yvV7FPFpz":354151,"C3wKl3SvKNK":2649691,"C3tls6ePvd5":718118,"C3sD0yHvW8V":316720,"C3rBFmKPtvH":4726174,"C3ob-24P611":471935,"C3kXgf9vVyx":254886,"C3lxxIDP2kN":160893,"C3jUXTNPD0e":230611,"C3gvQAjPePA":459365,"C3eJBcuPZ7P":297281,"C3aHRZKPmYl":180155,"C3ZApzjvAZC":370404,"C3WcUjLvx1Q":310752,"C3T1ue0vGaN":222788,"C3Py0Hvvyis":526922,"C3RQsybvNDF":1538455,"C3OsWNOv6eN":196788,"C3NT9XzPsvw":437800,"C3MGUIuvr-b":547426,"C3Kbcf1v4yK":417098,"C3EaEZ_v1dm":819326,"C3AV5t1PGtP":175262,"C3B06i9PSKm":192220,"C2_Nxh1v4mz":148189,"C28slmqP0l-":872203,"C27NvsvvMEE":868013,"C24pvTsP-Hv":150947,"C22BpD6vkmf":111034,"C23ZRCXvjIH":813692,"C203Uc7PBwf":159068,"C2w4RFLPVdI":283790,"C2yYZQCvFnx":125583,"C2vi9Payua6":224451,"C2rxWOOvzyp":121893,"C2tqp18PsWv":237472,"C2pORhDvvtj":112768,"C2qqJeJP8hI":114241,"C2oDPacPyH3":107446,"C2lZn88vV-i":89872,"C2i7fZOP-cO":93163,"C2gWzncPZ6w":101230,"C2dyHAwPdIo":110500,"C2cWWiuv-9V":96337,"C2bNldhvF2p":74668,"C2YpOImvCbI":77389,"C2WCYwgvs7b":157097,"C2SAKZlv9ql":128014,"C2Tf1ELPQcW":82033,"C2Q6vxAvkFW":99464,"C2OVYFjPzwI":125435,"C2KUB23P8Uz":541735,"C2LxuSIvY_-":82199,"C2HsgQlvnjm":446351,"C2Jnd6XPO-D":104551,"C2D-Sr8P_eu":87234,"C1_-6idv0JI":170052,"C2BeAAJv2pP":111568,"C1-4prsvSJl":100477,"C18TJymvRNi":75808,"C15wNKbPjmf":91822,"C13KORHPRtC":157560,"C10l2QxPWVr":94033,"C1zJ4XDvHr5":212800,"C1yBmRbvJZf":146580,"C1t1iHQvQW8":203636,"C1vcjmXP3HV":89945,"C1s4M-cPeca":212576,"C1qTjSdPNWE":136327,"C1ntR1EPqPG":82847,"C1mH64bvXa_":119412,"C1joTWdvOCI":229286,"C1lKBGRPaV1":68155,"C1ijuK4Pskm":109201,"C1gMTVOvsXc":93636,"C1dbLtbvoOt":81166,"C1b58amvWQE":129025,"C1a2sM2PGJ7":194678,"C1YRTG6Punk":63131,"C1Vy88uvSiY":77736,"C1ULgg9PM4o":246956,"C1TJPpQvKt4":62756,"C1Rp_DRPjFj":136109,"C1QihBXP1zt":121563,"C1N9H_Sv1Z0":56787,"C1LY9F8vQSy":64910,"C1I1nFdP_2I":79181,"C1HVHhovKcQ":107955,"C1GQ9Tbvtj6":58132,"C1Dq9XzPEmz":77163,"C1BL-ulPQ_X":67562,"C0-h0YxPmUU":252148,"C08faCavJL2":86667,"C06cufRPfJ5":398600,"C03xd3EPRMM":84016,"C05QSEpPtLB":54104,"C02ysh-PP96":58804,"C01MpusPyWC":118589,"C00NIegvBTU":145138,"C0xqWYOPEGw":86906,"C0wBs-YP3qh":336284,"C0vE3_ZPUq0":52787,"C0tfcxhvFyK":75207,"C0sgwD2P4tF":152346,"C0p8fNuPZEJ":75514,"C0nSu58PJSJ":64554,"C0lu1MiPBaf":71806,"C0kxJD_PoZR":65571,"C0jKDnqvBNf":473986,"C0iM5T-PGzB":45482,"C0glTi3vVlv":151826,"C0d_3MLvuEr":119924,"C0fno12P_Aj":66114,"C0dO8s-vxhJ":47410,"C0afvFGvkz-":744396,"C0WTAixvt54":87398,"C0YJ4AOv7JR":186254,"C0T1saFvSRj":36293,"C0VL2cIvAm-":82909,"C0RKIcbveyc":42460,"C0SxpTaPqcH":39759,"C0QQqwWPFjL":3012985,"C0NmBpzP5ZX":104124,"C0JdJQvPzDM":183312,"C0Ib0ikP44R":102850,"C0A9IZWPltP":532741};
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
var XMAS_CODES=["DbPGuXjhs7A", "Dfa5fnDBcm9", "De5ZJ_shhiM", "DDgCyafPJJF", "DHHm-z6hmKk", "C4WxaayPfzH", "DaeKwXBhy61", "DdSZsrgBOC9", "DIFaVU8BtvS", "DatogAXBdKs"];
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

