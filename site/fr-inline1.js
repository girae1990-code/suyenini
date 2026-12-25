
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
var IG_VIEWS={"DhWeKQpsJ8Q":393603,"DhT5kvNIrKA":957234,"DhRVZNTsgc1":875701,"DhOwTCiSuK0":958859,"DhMLsHkoLFT":1097773,"DhHBPs9IiMq":2628137,"DhB2rB7ow2F":1020175,"Dg_S5opoNGl":1997029,"Dg8ufibo5M7":1136236,"Dg1A6ppopUU":1778050,"Dgyb3HkophS":1622794,"DgtQvQbspfA":3909813,"Dgqs0b-IyAz":1733794,"Dgi_cdHsYyn":1691111,"DggZbCasoPP":2428660,"Dgd1XIRMJJy":1995632,"DgbQ3WxMrzd":1234443,"DgJNZNdoRML":2180895,"DgGoLozyhAn":3170042,"DgBhmOBoRhs":3898909,"DflKXe0BzrG":2196031,"DfgB9FRBNPU":1505579,"Dfa5fnDBcm9":2578071,"DfVt6Ashy2D":1392679,"DfTIuffhO2i":2709058,"DfDr_67Bz4p":1642363,"DfBHWcLBkIU":1578443,"De-iiD9BIyt":2863520,"De5ZJ_shhiM":9767282,"DexrYdFhJd7":7344577,"Dep8bVzh8I2":1812122,"DenXmpghMzv":3046494,"DeiNXB3hy2-":1962724,"Defp5lYBmKG":3524557,"DeX6UMRBUJN":1492439,"DeVVXRiB5Oj":1479907,"DeSw-KEBpY9":2343634,"DeQNI0thFWz":1881593,"DeLDmDEhQt0":2058766,"DeF7i0XhRDe":1427731,"DeAyYljhXix":1350769,"Dd-MeHSBCT7":1590658,"Dd7nr0JBj8p":3251135,"Ddz4gKpBEB1":1977034,"Ddpld02BtXC":1174354,"DdnBDkMBcun":1408772,"Ddh4RakhsSL":2223517,"DdfRkxWBxTu":1115691,"DdcuSVuheFk":1874887,"DdXlP7ohlKs":1268213,"DdSZsrgBOC9":2650604,"DdKtspQBx2C":2522231,"DdIIhebhT4K":1265660,"DdC-x0KB9Rf":1376398,"DdAYM8mhNSM":2316009,"Dc9z1jSh_pj":2260306,"Dc4qnvgBU48":1599733,"Dc2FHS9hnJd":3468871,"DczhK6phASE":1483359,"DcuW0aNhYOr":2979633,"Dcrzs1DypxC":1218288,"DcmpizQBHnb":1597526,"DckD1XHh-dJ":3386709,"DchfSzDBSQ_":2192375,"DccVVN3BVVz":1121674,"DcZxgscB4Uq":4017490,"DcUnxEChTmj":1617396,"DcSBjXwBMKI":4086636,"DcPdQzNhMa9":1020427,"DcAA8qgBYf0":2198790,"Db636tthF9B":1521811,"Db4Tkryhxpd":1471763,"Db1sqQThsi4":1495392,"DbzH7GkBa5F":1287325,"DbwmLozBJAy":1063561,"Dbra7xjhtZX":1807646,"Dbo2yNChTly":728346,"DbmQud2BJTm":3159411,"DbURsOVBsJJ":2086315,"DbPGuXjhs7A":2274991,"DbJ8IUxBmhe":1686230,"DbHXVQ8BeTp":1468116,"DbEzmQDhHob":1986830,"DbCN_lLB8Bx":1398653,"Da_qDKdhN8_":1837635,"Da6f8xIBKnB":2301232,"Da37xzUh4sA":2035991,"Da1XZ-RBfky":1390993,"DawMWfqBGt-":1249182,"DatogAXBdKs":1410322,"DarEKRMhtI2":2411804,"Daoc_dtBTQY":1004758,"DajVZUsB2SB":1135396,"Dagwp7ABukI":1247693,"DaeKwXBhy61":1031648,"DaZAp_uBRHW":1684309,"DaWdiRUBHNT":1186302,"DaRTtFuBDRB":4903250,"DaOtdhqhi8X":1028413,"DaMIgBSBCl1":1263552,"DaJjD3iBTAZ":2472345,"DaHAQTUhWL0":2360909,"DaB6gTJBsvg":1882074,"DZ_SH6JB08K":1231680,"DZ6IDk4Br26":1345801,"DZ3ixfthuRx":1607093,"DZyaDHnBM4X":2575213,"DZtPA1rhCVB":2170262,"DZqqaGRhH5b":1436415,"DZlgEbJh4QI":1213009,"DZdy0-ghn5u":1719669,"DZYn6aiBu5m":1482267,"DZWEGb8BIcB":1774821,"DZTe16LhWi_":1767713,"DZQ7spuBr4z":2711873,"DZOVcMkBLG0":1875984,"DZJLWeWBw0G":1450115,"DZGnVUfB3U6":3217327,"DY8UXfphqSQ":1557142,"DY3IrPJhr1R":1261563,"DY0mRAYBUCq":3428167,"DYyCjpbh_Fc":1543148,"DYs3n7Nh-h1":4578487,"DYqTmXHBuW4":1317046,"DYgBXtHhGhB":2509658,"DYa2IQ6Bu00":2157921,"DYTITzRhGSd":2029845,"DYN9s_XhL_E":1985251,"DYLaWu2B0rw":1744241,"DYI1SxnhMCQ":1023993,"DYDrz67BaFm":1006812,"DYBGw5Kyvum":1346472,"DX-hf9ZB42S":1508347,"DX5ZrrIhTFB":1517830,"DX2zrOvBzqG":1204797,"DXxovYMBpvU":1531070,"DXsgYpVAYb-":2336673,"DXp8EfYgVen":1943855,"DXkyPLmAWz3":925425,"DXfmj5yAcJd":1765655,"DXdD2ZDgRHC":1758360,"DXaeV9rASlQ":3381190,"DXVUbCRgSN6":1848675,"DXQL6niAfbU":2889618,"DXLB5qOgVI3":11013328,"DXIdEpAAW9U":1151221,"DXDTRLpgdQ7":1730421,"DXAwVHKgTzX":2031392,"DW7lfG_AUys":9531453,"DW5AQxhgb9p":3748025,"DW2apGQgUD4":1643530,"DWz2nJlAR1L":1938573,"DWuvEzYgdUv":1885877,"DWpjviqgTwv":1637195,"DWh1zPgAZpU":1448303,"DWfPl5WksiU":1566051,"DWcquHMgSE2":2473064,"DWXhR70gWAl":1360459,"DWU81cVAT0F":2760524,"DWSW-zGgawV":2640352,"DWNOdoXAT9G":2254979,"DWDvszHDIuz":1547914,"DWFgMvRgWSM":1704408,"DWAWNmiAdNP":1476748,"DV9w6H6gXoc":1955580,"DV7NYnTgYJI":1624042,"DV2DWKqgcvI":2402761,"DVzd3ppgRPv":2489787,"DVuUXddAV29":1572783,"DVqdmPdDOiI":1157004,"DVrvcn9gRZJ":8688195,"DVmnIQ1gZ20":13891799,"DVhbwg-gWj9":1328948,"DVe4owmgToM":1897321,"DVcSY0ZksE5":1379758,"DVPdiJrEsxB":1525607,"DVKTqJjEpJm":1232198,"DVHtTL0Em03":2294948,"DVFILOOEue3":1582642,"DU_8pVHEjRU":1305792,"DU9a7SuksMD":972881,"DU62C3FEt0n":1611066,"DU4RWVpEpI9":1678323,"DUwlMx6EpiV":2649075,"DUrY7aykvyV":6431985,"DUozo2vEsa6":1664345,"DUmP-bDkm5b":2655866,"DUhGRtNkkBc":1192658,"DUb8v3SkmKo":2350872,"DUZXXdvEgEN":1314434,"DUWyXbskiHH":1466268,"DURpqLDEgDI":1149536,"DUJ7HXYkt9p":1703959,"DUEyOYvkgrt":1404298,"DUCMWmNEiFF":3761538,"DT_nZNLkhNu":1907334,"DT9Cm2BEgQi":1514083,"DT1Ux5OEhee":1635994,"DTywRoCkn-m":1320173,"DTtl8sBkpOh":3190847,"DTrBKIyksBK":1097386,"DTl3dFNkv-x":2352054,"DTguPXUEq8C":5264593,"DTbkSn3kn3T":1984518,"DTZAEb8Eutn":1301480,"DTT3oeykuDg":1289303,"DTOsxwWEuAQ":2014182,"DTMH_IcEmbH":2071096,"DTJjj0HEpwR":1438430,"DTG-hXMkkBk":1561095,"DTEZ1YGko1E":7100841,"DS_QwpcEjeL":1799028,"DS6FZGlEpKU":1622633,"DS3ikr3Err7":1631481,"DS08J9UElnV":3617134,"DStOIwOkutS":4874728,"DSoGS-6kp7A":1590171,"DSlgQ2SkltM":2756734,"DSi77YIkvL1":2140229,"DSbNIX8EuVp":1889604,"DSYnn3tEgwO":2446809,"DSWDidVEmT-":2281119,"DSTds_lkpZm":3122908,"DSQ3-PGkh4W":1299342,"DSOXIAqEjkc":1492344,"DSJKMAHEvEH":1735970,"DSGmaS1kp-v":6222625,"DSBbzoPkuQO":1583155,"DR-28_PEhuR":13129170,"DR3Js3Rkrxz":1623407,"DR0mSx4koyn":1112030,"DRvcrk4kmsU":2305622,"DRs38ggkl8P":1386019,"DRns_h7kjVU":1728088,"DRioyjSAYg1":1959082,"DRdaEQVEoy_":1757880,"DRa0vuCEs3W":1721818,"DRYQFfvkhAJ":1588786,"DRTG0s7EgZb":1878504,"DRN89AiElYa":2416716,"DRLYx5kkrO8":1389538,"DRIz0-KEnqt":2901125,"DRBFcZjEvgP":1732322,"DQ-gQB9EnWS":1837352,"DQ5YBMhkv34":3250010,"DQvDVTREq5Z":1126369,"DQseqQaErwX":1288604,"DQp5xxEEtL6":3413487,"DQnVHINEk7c":1463075,"DQiLYq_Eoc_":2227922,"DQadLNrkkUQ":1291053,"DQX4_nrEmPW":1161796,"DQVTYiUEqXG":8888665,"DQQJONEEnYL":1679943,"DQLAgPZkr3q":1373480,"DQF2oWvEkaC":1822841,"DQDSBSqErbJ":2545983,"DQAsyDuEvPa":1248609,"DP7iHhiEgNO":6043935,"DP494WTkofK":1531648,"DP2Za3hkpOr":5535804,"DPxPcHVkp0V":2767561,"DPup1xDko6I":2499518,"DPm9q_sAbX-":2555227,"DPkYX_bgZfr":6041069,"DPhxPJugX5U":2493388,"DPSWBlxjI_0":3061711,"DPNL19Sktdh":1764478,"DPKmmbDkojL":4622944,"DPC3l_GEiCA":1780235,"DPAUNn8kr6r":7422751,"DO9vQGmEthE":3012925,"DO7LczUEqyx":3321395,"DO4nuPrkr_G":3812331,"DO2CNRhEqrv":5450325,"DOuTTZdki2a":5957730,"DOpJo2BkgPj":45633870,"DOmrH-tgdWe":1936708,"DOe23cWktwl":4516117,"DOcP_-rElIf":5049112,"DOZqwSzEgVd":4058851,"DOXG0BIEraf":2593792,"DOUihCcEiKg":3265045,"DOR7uebkgcQ":5550468,"DOKP1gAEqFd":1925121,"DOHp5k-ErWQ":1686947,"DOFEPYGEria":1334470,"DOCgamdEkhi":987705,"DN_8d3yEg2i":2340811,"DN6yUrvkgun":2099510,"DN4NZkWEh7n":3166845,"DN1oXhX5Db3":7637140,"DNzDeR-5OsA":4628965,"DNjorjHygHR":1850615,"DNedSlJy-qO":1502348,"DNb54jLSlUs":3512932,"DNWuvwiycHH":2966715,"DNUJ9VWyzyc":1847226,"DNEtkRxBLQ-":6412552,"DM9ATEnBNb1":2789583,"DM33jN1haKc":2335763,"DMys3WdhSbE":2364739,"DMthlTsBVJ4":1562177,"DMq9jo4h2Fz":3842468,"DMocfLTBhec":3181739,"DMgqcQLBQAh":4287099,"DMbhyVtBCVG":6729444,"DMY8oaYScfN":4004254,"DMWWUOYBrkV":2194511,"DMOoxeThauN":2622270,"DMMFHSshg8n":2307121,"DMJeH6whs7F":2324514,"DMEWIFihCwn":2329820,"DMByk9kBJqa":2736684,"DL8ntuRBELu":2568118,"DL6B9pwhH9Y":1867312,"DL04ycyBXHz":2634787,"DLvu_LHBufz":2041353,"DLtKp_3hY1S":1433276,"DLn_2m8hqXc":1769349,"DLi27ZDBXA0":2286674,"DLgQ3JlB42a":2957636,"DLdvnD8BQrW":2928724,"DLbIUtyB1dS":1792798,"DLYjKHNB0gF":2731287,"DLTYsCfhnHQ":2274175,"DLQ2clvh3gT":3198507,"DLORceCBbcg":1022759,"DLLtfVThlLg":2314516,"DLGi3YYBUL9":2855320,"DLD_UDohGZN":11976578,"DLBZXILhNB1":4172150,"DK-0bP4BgFS":2834781,"DK8PNQphIFc":2208393,"DK3Eovgha0n":1573454,"DK0gkJRhxhD":1877665,"DKx7TmxBJBR":2773062,"DKvX6LGhFRr":3748969,"DKsyCr4h0xL":2285368,"DKnpdydB8Hl":4166109,"DKlCG1gBlsI":2604761,"DKf57pjBgK6":2109123,"DKawhwdhei8":3672467,"DKYLXYvBP2B":3674923,"DKTBs8mhVVZ":3970532,"DKQc8TYBGhG":2080934,"DKN48PWhzV5":6288590,"DKLTOZ_hQzI":3063313,"DKIusBxBdVX":2537040,"DKGJkIRBhPy":2486827,"DJ-coLqhQO9":1432936,"DJ72pUyBX-p":6543139,"DJ5SUEnB8oG":5388143,"DJ2uNkUhOZV":7287731,"DJ0ImUbBzBw":2826137,"DJvAZvcSj5p":3113104,"DJp2zBThOJM":1514968,"DJnRTd5BXaA":2586404,"DJkt6BrB0ID":3342146,"DJiJn3Qh_kr":3767409,"DJfiZO0hNrh":4260005,"DJc9DKyBZkk":4162876,"DJaajsDhA_p":5843234,"DJX0JtPBJ6Y":4496294,"DJSr19yBR9T":15428538,"DJQFcI1BQwu":1670863,"DJNhCViBRFn":4365004,"DJIW5wah-43":7021547,"DJDNMnohCMW":2393021,"DJApHwVhZKz":2007932,"DI-EnGEBh2w":3812345,"DI7gxwahXeS":2761971,"DI2Vj4_hgsY":2972802,"DIzxi-ihIgp":2015497,"DIsCA2qhw1Z":1454837,"DIpem6jhir0":8655237,"DIm7I6uhJtg":958102,"DIhu1X7BDE4":1965031,"DIfJu6YBLOk":1472993,"DIclkawhBt2":2012459,"DIaAeafhzSu":8915843,"DIXZV4EhtAq":1487749,"DISSLLPB9k8":948236,"DINH_brh-Z6":1104337,"DIKj3ASBA_R":901279,"DIH_HrqBvbq":1553796,"DIFaVU8BtvS":729339,"DIAQPPPhHNj":1055722,"DH9sUSYhlmL":825161,"DH7F65XBZnd":1131667,"DH4iNI6BYNt":3733538,"DHuQIM5B7bp":3753292,"DHrq-lshSwK":1070643,"DHmfgJ2B52y":1270050,"DHj-XRbhkvu":1294005,"DHheLWNhnor":1140525,"DHezi9xhiNl":1963028,"DHZohdMhEJv":1402109,"DHXGSeXhiAz":2445799,"DHUgdbrhZEb":951894,"DHR63eiBI5F":998601,"DHPUGX7h0zZ":1011020,"DHKLs-dh87c":1245694,"DHHm-z6hmKk":1745488,"DHCdfrzBa_3":1940481,"DG_6bumhbI4":1558732,"DG9UnA2hlNL":1555648,"DG1k_Snh_Zv":1405020,"DGzAjqQhQUG":1309559,"DGwb5UlBdaz":1702318,"DGt4XVTBAxe":1053081,"DGmJBJ1hZem":3924788,"DGjkUWQB6JR":1485184,"DGg-iCbhaf-":2063817,"DGedK-Vh0dV":1159766,"DGZQ6XahWLy":2408100,"DGWs-jHBUKx":1450202,"DGUIAvsBdmX":2979212,"DGRjZ1QBPMP":1005098,"DGO9Pd-hENF":760353,"DGJ0M0QSUuW":768814,"DGHOlEchC3h":5631037,"DGEqAUIB5mf":1282634,"DGCEmqiBhAX":2689170,"DF87QhQBI2W":844795,"DF6X8xnBmAV":752162,"DF3yIFrBdA_":1687787,"DFyohOjhivA":1047199,"DFwC8vuB5Io":1112810,"DFtfN-jBYOK":1822632,"DFq5-TOBnMK":4893728,"DFoU7JxhoKP":6938131,"DFlxLZQBI3H":2154001,"DFgmasfBR9I":1926279,"DFeFUWmBRWX":831445,"DFWTuwdhe_8":1119041,"DFTvS6nBZcJ":1289111,"DFRKsi0BaUH":1741086,"DFMApTvh9sA":1404473,"DFJcxLKhilg":8296255,"DFG5bDABidA":875181,"DFER9DIBTu1":881283,"DFBtn5_hHnu":1423406,"DE_IUluhfpi":946255,"DE8k976h6k0":1156912,"DE6DdAsBk_K":899937,"DE3fDaqB4-l":1384843,"DE049FYBeA0":1446587,"DEyRPD2hLf7":2167892,"DEvtLCsByxX":3605094,"DEtIx4gB4-M":1085163,"DEqjQyThbQ2":15325877,"DEn-OZNhQ0K":1157685,"DElZHWtBJk9":926203,"DEi4JDABTiV":1082828,"DEgS8czh9Wr":668993,"DEdq5jYB5N6":1591786,"DEbFvx5BqJ7":1090138,"DEYgWpWhNsH":2798081,"DEWA_K1BmL5":1000449,"DETV_kuBtOC":3001087,"DEQwqSLB7eR":1858432,"DEJGZ3vh7V5":1157371,"DEGeoEPBifR":939993,"DEBZsFYh1St":997055,"DD-25ZnBIR0":905787,"DD8T-piS0Rm":1009018,"DD5tBEYhLEK":1109037,"DD0fmQ1hbor":796269,"DDyBuc4y8_I":729121,"DDvbtRnywvp":1549533,"DDs9kq2yaHf":783482,"DDqTo4jS1_d":909355,"DDnwteUy5WE":1043727,"DDjsy1CS25_":920576,"DDlJLrcyBQf":1115961,"DDgCyafPJJF":1649783,"DDdbXbKyXqr":871286,"DDawpkXhJZ3":889046,"DDYNOTMh-Wr":817452,"DDVmModhEJ1":951045,"DDTGp7wy9Ac":1168606,"DDN9mijSsf1":1927807,"DDLVSfLhuxz":1328751,"DDIxnJbhxB6":1038386,"DDGMYiahwGs":1212857,"DDDsXMOyeFT":1639406,"DDBAICGBhoO":699684,"DC-aexfSc0-":626634,"DC75R-oh126":825743,"DC5WMDhyjQM":874469,"DC2xmLmSEi9":652479,"DC0M01lBZvr":4451691,"DCxlwlxBp1a":890304,"DCu8GoPh5pB":1336078,"DCsY2fCh1SA":1217872,"DCp40YIhOV7":537420,"DCnVaTzyFUd":659753,"DCkvcL5BhLx":742085,"DCiM_jsStAC":1191964,"DCfnCM3yrt6":1119209,"DCdD74RS1DG":774411,"DCaazg5Bw_k":1132517,"DCXz-0ThuB7":888744,"DCVOWMPhziV":811627,"DCSsqcwBWbw":685082,"DCQrkxgyeFd":1253553,"DCNmc8xSSie":747670,"DCK9VDjhh3B":1147232,"DCIbjyMSUYv":952840,"DCF2MUSyRkz":664459,"DCDUY0rSG8v":598548,"DCAuMD3yYO5":1099720,"DB-LE3ssQvX":940584,"DB6MO6wsgLe":978330,"DB2ToAeMGxD":970289,"DBzzH_LMtAS":631062,"DBxQo_6sC2k":1024030,"DBuxGCDs6qw":1532714,"DBtM21usXE8":1993188,"DBpiUEBMPZv":2490976,"DBm5fsGMu0d":1290933,"DBkWnkqsINw":1051769,"DBhvwrjspIk":923638,"DBfTLzxMkaw":1277630,"DBcpQpbsAD4":811141,"DBaFSbdslef":3407407,"DBWQgsSsxKm":1862505,"DBXj3rmMoMK":741247,"DBSZi7JsUm-":802730,"DBPxDAVsJdz":1093940,"DBNLwMgsoS_":1203482,"DBLKT2AMMnF":832317,"DBIQET0ssFo":8061147,"DBF_gopsqII":3991433,"DBC568isPHJ":1915859,"DA9yMGJMxQh":1477168,"DA7OlFLM9Ub":685374,"DA4nWjnMefP":1029214,"DA2C_L5MSGl":702923,"DAzZsJsMhfF":922262,"DAx78GmM1gX":1000213,"DAuPQFIMBAS":1000295,"DArwmD_MgSx":4219666,"DApFQ_mMMP1":1005143,"DAmkZ8BMduL":3791321,"DAj-E5eMKzB":1431793,"DAhkj7LMGGI":981771,"DAfZBFWMRnS":746959,"DAdgLA0swVy":924314,"DAckluNMNdp":684433,"DAaP9k-Mowx":1044732,"DAXpjcAsPe_":741008,"DAVEaxqMtih":719419,"DASfmS-sCaU":966573,"DAP6b0RMcho":4052653,"DANV8EcMxNI":919166,"DAKxzy0szlJ":1172995,"DAIPgKwszyx":1033305,"DAFnv4asAfU":1011580,"DADC8aWsUW7":1407909,"C_95veHsn4_":1657969,"C_7UrzcMkgA":1669918,"C_4wFt2sBKY":1762812,"C_1h8fjM2bQ":1507541,"C_y_XQ6sA5A":919661,"C_wc4--MbYO":1264800,"C_t6a5Bs-Vo":681619,"C_rUhYosovg":755462,"C_oumcVs_8I":1677075,"C_mJGi8MvbY":1050517,"C_hAjLtsdgY":813886,"C_eY6gKsop1":763539,"C_bw6FSM-54":7972357,"C_ZUFx6slR6":5609639,"C_WpzBHMjx7":17318551,"C_UGmJiMY1v":4439376,"C_RYL0pMmCt":2902814,"C_O56n1s4CQ":1101861,"C_MZFVDM89I":14346861,"C_J1GcLsx4e":1336895,"C_HO-s1sN4H":4227969,"C_EplTtMk_8":1145416,"C_CDXOhMsK-":714828,"C-_fxJ3M1gF":1248767,"C-86SE2srmp":8037354,"C-6VGyBMVd6":8224462,"C-3wMizsQY3":1808967,"C-1KypIMHA3":1396275,"C-ypvWyMGcx":1188715,"C-wDiwgscCE":8227285,"C-thDtAsPM9":1379542,"C-q2qOrsDL9":6336893,"C-oXZ12MunN":680347,"C-l0VB7MDql":755426,"C-h89gRMiqz":908693,"C-jOxRssdCb":892117,"C-fYN4NMmHN":988984,"C-bcKS9Mz57":862213,"C-Y1bMSswt4":2274328,"C-WRQPysLp9":1803451,"C-TzPh2MI5I":991889,"C-RM3fjMcJ1":768763,"C-OkgyOMIJY":3777593,"C-L_YATMZDb":837493,"C-Jgx8tsxAO":1084543,"C-G1mZDsAPj":1136647,"C-EXCWcMomu":890094,"C-ByqvkMXpT":909788,"C9_MnfjMOgB":1079361,"C98hJD6sWWg":712330,"C95_uknMBuf":754861,"C93dlLtMbXR":816030,"C905KdqMvPB":585717,"C9yVvNFMmk7":1312812,"C9vvnUNsyGI":930197,"C9tKazeshBc":1394170,"C9qg8NqM6sv":1807559,"C9n9yZVMSL2":8092552,"C9lg3ZNMfms":5351573,"C9ixxccslR-":3262819,"C9gXeDqs7S7":817777,"C9bKrS2sNAC":3213045,"C9Yn_o0sQVq":738372,"C9WDxl_ySsX":905843,"C9TelnvMHAh":1326205,"C9Q5qZ_sHq4":963746,"C9OPxuNM9uB":3164744,"C9LxOT9MGWl":660940,"C9JMB74Pvd5":895809,"C9Gh0G3yEz4":712350,"C9EBScrvqxe":989913,"C9BcsBuPAih":529740,"C8-1oV0Srsm":1314327,"C88PxIGyQXI":864279,"C85st-Jykr2":747940,"C84cWsRPzq4":1392293,"C83JG0ov70_":446775,"C813JV1PBWL":367421,"C80glfRSnxL":2376169,"C8x_7H7POkd":898071,"C8vaWDip82C":768965,"C8s2ibCPWJm":1186248,"C8qQiHMvhXK":723891,"C8nsKenP4UQ":623479,"C8lHtyBPGfC":704963,"C8ii7ErPIst":953200,"C8f_ug5PYNO":1037699,"C8dZumoP-in":584884,"C8a0wJSP5Hc":1112870,"C8YPkY3vmk8":884434,"C8VrQ6lvZAx":943035,"C8TIqt2vlS4":2480365,"C8QgEXOPW_F":1781449,"C8N8leAvnk9":1157805,"C8LYGR9vFeV":1396882,"C8IzXxbPgq2":1466152,"C8GOjTxv85z":1356155,"C8DphdlvHBI":886069,"C8BHUj_PtBy":1109677,"C7-fzIWv4YP":999086,"C773QcFSX17":1029253,"C75WprVyhM8":752507,"C70M8tGPtoa":678015,"C7xn37CP4O7":1088321,"C7vDe6OPv-N":1894870,"C7seSqbvm4R":754056,"C7p5CEtPoSz":1021140,"C7nVKLyPQB5":1988982,"C7kwpW_PeqT":683403,"C7iHTUtvjnl":897999,"C7fmmOzPfLS":785961,"C7dB4Q0POdw":1200389,"C7adrOvvkI1":918225,"C7X3vKBPzoK":586933,"C7VT3RrvDsS":809854,"C7SuKepPiv8":605215,"C7QLEb_P33g":1150206,"C7NlKOPPRHn":1027188,"C7LB_NrvWik":1096585,"C7IY-hKPkCJ":1261211,"C7F32scvaJp":2450356,"C7DSs_IvhnW":593386,"C7AxKOYP8B5":931529,"C6-CSDYvi3G":1485284,"C67iD3AvlJ4":1005361,"C65AR82P0U8":772266,"C62Yn4PPf_9":2768952,"C6zxEMLPAcI":713609,"C6xRJz0PvV6":576524,"C6usLRsvv1Q":884470,"C6sHnNsve_3":1246659,"C6phHlPvy0T":1498027,"C6m84T0vKfd":1279934,"C6kXUXOPR1T":672650,"C6hxThvPr7S":808215,"C6fPxXev1Li":1412976,"C6csBBXPtLu":784079,"C6aImAevpEL":1349554,"C6XgjhHvPx_":720787,"C6U9RPePbql":1527118,"C6STWNxvx47":1000043,"C6Pt-Tbv6xR":7747086,"C6NN7hnPZB3":4112540,"C6KpiYsPosL":624539,"C6IEg4mP4KF":776400,"C6Ff6FjvZwv":833551,"C6C7U2LvpkA":619073,"C6AV95Vvscx":744251,"C59xXyoPby2":1238442,"C57Lpoav3cj":725376,"C54nQ2Avvk8":1719039,"C52D0YyP9qU":793519,"C5zeaT1vTve":794313,"C5w3FBYvugL":660664,"C5uVrzivfEf":855891,"C5rqqBMvoUu":437635,"C5pL1smPQuB":523052,"C5mmnnivxfn":574460,"C5kBov6v3dF":996172,"C5hc_WhPSNw":388265,"C5e5H3QvKSn":615335,"C5cTj58vULl":398732,"C5ZuiEPP4fK":511270,"C5XKcXyvnRH":591739,"C5UlDwGPdoi":760514,"C5SAgpuvPlc":554335,"C5PbqMlvbKI":621849,"C5M2J-GvvXU":434905,"C5KTIl1vS6Q":341206,"C5Hs9qwv0yR":4419417,"C5FIZ0Evjrd":405158,"C5ClWsdvKmX":752200,"C4_-_SDPhC1":452066,"C49aGm-PxPk":1817738,"C461dCDPNv-":958475,"C44QqV1vfmL":842425,"C41rfjzPknX":1117770,"C4zG2LdPZ6j":370931,"C4wiGZFPA9F":508207,"C4t9W-1PIc-":3195037,"C4rYUgvPfyk":1208678,"C4oz5ZqPiaI":3101134,"C4mPO7BPQ4F":943219,"C4jqNXpvvc5":741777,"C4hFvNYPytU":879743,"C4egxxDPQzR":567090,"C4b7oTFPnZC":419663,"C4ZWPFfvXF4":508168,"C4WxaayPfzH":1607439,"C4UNeadvpq9":360359,"C4RosWivpi-":902174,"C4PD2fWP46f":549295,"C4Md6kuPuQA":1565756,"C4J48bjvqqX":470829,"C4HWGjjPUlo":6693093,"C4ExgUNPJ_Y":3016346,"C4CMNeBSc9S":1611397,"C3_mRzpv97Y":700611,"C39AUr7vThB":526171,"C36dj-rPj0I":630992,"C34_5Z7vKqI":234379,"C3349JhvXd_":1283944,"C31TzvJPL2C":445189,"C3yvV7FPFpz":354154,"C3wKl3SvKNK":2649697,"C3tls6ePvd5":718122,"C3sD0yHvW8V":316721,"C3rBFmKPtvH":4726186,"C3ob-24P611":471940,"C3kXgf9vVyx":254891,"C3lxxIDP2kN":160895,"C3jUXTNPD0e":230615,"C3gvQAjPePA":459368,"C3eJBcuPZ7P":297283,"C3aHRZKPmYl":180158,"C3ZApzjvAZC":370409,"C3WcUjLvx1Q":310754,"C3T1ue0vGaN":222791,"C3Py0Hvvyis":526939,"C3RQsybvNDF":1538463,"C3OsWNOv6eN":196791,"C3NT9XzPsvw":437872,"C3MGUIuvr-b":547434,"C3Kbcf1v4yK":417101,"C3EaEZ_v1dm":819328,"C3AV5t1PGtP":175264,"C3B06i9PSKm":192221,"C2_Nxh1v4mz":148191,"C28slmqP0l-":872208,"C27NvsvvMEE":868016,"C24pvTsP-Hv":150949,"C22BpD6vkmf":111036,"C23ZRCXvjIH":813694,"C203Uc7PBwf":159072,"C2w4RFLPVdI":283795,"C2yYZQCvFnx":125585,"C2vi9Payua6":224480,"C2rxWOOvzyp":121895,"C2tqp18PsWv":237548,"C2pORhDvvtj":112769,"C2qqJeJP8hI":114246,"C2oDPacPyH3":107451,"C2lZn88vV-i":89872,"C2i7fZOP-cO":93165,"C2gWzncPZ6w":101230,"C2dyHAwPdIo":110502,"C2cWWiuv-9V":96338,"C2bNldhvF2p":74669,"C2YpOImvCbI":77392,"C2WCYwgvs7b":157099,"C2SAKZlv9ql":128017,"C2Tf1ELPQcW":82036,"C2Q6vxAvkFW":99468,"C2OVYFjPzwI":125438,"C2KUB23P8Uz":541738,"C2LxuSIvY_-":82201,"C2HsgQlvnjm":446354,"C2Jnd6XPO-D":104552,"C2D-Sr8P_eu":87235,"C1_-6idv0JI":170059,"C2BeAAJv2pP":111571,"C1-4prsvSJl":100489,"C18TJymvRNi":75812,"C15wNKbPjmf":91825,"C13KORHPRtC":157562,"C10l2QxPWVr":94033,"C1zJ4XDvHr5":212801,"C1yBmRbvJZf":146580,"C1t1iHQvQW8":203637,"C1vcjmXP3HV":89945,"C1s4M-cPeca":212578,"C1qTjSdPNWE":136327,"C1ntR1EPqPG":82850,"C1mH64bvXa_":119413,"C1joTWdvOCI":229292,"C1lKBGRPaV1":68155,"C1ijuK4Pskm":109201,"C1gMTVOvsXc":93636,"C1dbLtbvoOt":81167,"C1b58amvWQE":129033,"C1a2sM2PGJ7":194679,"C1YRTG6Punk":63132,"C1Vy88uvSiY":77739,"C1ULgg9PM4o":246983,"C1TJPpQvKt4":62757,"C1Rp_DRPjFj":136110,"C1QihBXP1zt":121564,"C1N9H_Sv1Z0":56788,"C1LY9F8vQSy":64911,"C1I1nFdP_2I":79182,"C1HVHhovKcQ":107957,"C1GQ9Tbvtj6":58135,"C1Dq9XzPEmz":77164,"C1BL-ulPQ_X":67566,"C0-h0YxPmUU":252151,"C08faCavJL2":86669,"C06cufRPfJ5":398605,"C03xd3EPRMM":84017,"C05QSEpPtLB":54107,"C02ysh-PP96":58805,"C01MpusPyWC":118591,"C00NIegvBTU":145142,"C0xqWYOPEGw":86907,"C0wBs-YP3qh":336288,"C0vE3_ZPUq0":52788,"C0tfcxhvFyK":75208,"C0sgwD2P4tF":152348,"C0p8fNuPZEJ":75515,"C0nSu58PJSJ":64555,"C0lu1MiPBaf":71807,"C0kxJD_PoZR":65572,"C0jKDnqvBNf":473987,"C0iM5T-PGzB":45483,"C0glTi3vVlv":151829,"C0d_3MLvuEr":119926,"C0fno12P_Aj":66115,"C0dO8s-vxhJ":47412,"C0afvFGvkz-":744399,"C0WTAixvt54":87401,"C0YJ4AOv7JR":186256,"C0T1saFvSRj":36296,"C0VL2cIvAm-":82912,"C0RKIcbveyc":42464,"C0SxpTaPqcH":39761,"C0QQqwWPFjL":3012991,"C0NmBpzP5ZX":104134,"C0JdJQvPzDM":183314,"C0Ib0ikP44R":102854,"C0A9IZWPltP":532816};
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

