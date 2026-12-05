const microUnits=[
 [
  "定殖、感染與檢驗判讀",
  "1 2 3 4 5 6 16",
  "消毒|滅菌|菌叢|正常菌|抗體效價|檢體|核酸檢|PCR|microbiome",
  "檢驗陽性只回答「找到什麼」。要判斷它是否解釋症狀，還要問來自哪個部位、宿主有沒有發炎，以及檢驗在病程哪一天進行。皮膚常在菌可在採檢時污染血液，也可能沿人工導管形成生物膜，造成真正的菌血症。不同時間採得的血液反覆出現相同菌，比單次陽性更支持後者。/定殖是微生物在體表或黏膜持續存在而未造成可辨識疾病。正常菌叢競爭養分與附著位置，形成定殖抵抗。廣效抗生素破壞這層保護後，原本少量的困難梭菌可能增生。感染也可以無症狀，因此「無症狀」本身不足以區分定殖與感染。/檢驗前機率會改變陽性的意義。假設一千人中十人感染，敏感度90%、特異度99%，約有9個真陽性、10個偽陽性。陽性預測值約47%。分母要用全部陽性者，不能用十名感染者。",
  "顯微鏡~形態、排列與宿主細胞~菌量少時陰性無法排除|培養~可生長的病原，可做表型藥敏~先前用藥可能降低檢出率|NAAT~特定核酸~殘留核酸不等於活病原|抗體~宿主曾有免疫反應~早期有空窗，單次 IgG 難定時間|消毒與滅菌~消毒降低物體表面病原，滅菌涵蓋細菌芽孢~活體組織使用 antisepsis 一詞",
  "感染早期核酸陽性、抗體陰性，兩者矛盾嗎？",
  "不矛盾。病原已存在，特異性抗體尚未達可測濃度。反過來，恢復期抗體可在病原清除後持續存在。"
 ],
 [
  "細菌構造、遺傳與致病",
  "12 13 14 15",
  "細胞壁|內毒素|外毒素|莢膜|質體|噬菌體|轉導|轉形|接合|生物膜|peptidoglycan|lipopolysaccharide",
  "從內往外畫。細胞膜負責選擇性運輸與能量轉換。外側肽聚醣由 NAG、NAM 交替成鏈，NAM 上的短肽交聯成網，抵抗滲透壓。溶菌酶切糖鏈，β-lactam 干擾肽鏈交聯。同樣使細胞壁變弱，作用部位不同。/典型革蘭氏陽性菌肽聚醣厚，脫色後仍保留紫色複合物。陰性菌肽聚醣薄，外面多一層外膜。外膜的孔蛋白限制分子進入，周質空間中的酵素可在藥物接近靶點前將它分解。LPS 的 lipid A 引發先天免疫反應，O 抗原則提供血清型差異。/莢膜使吞噬較困難，抗體與 C3b 調理能提高辨識。脾臟協助清除血中被調理的微生物，故無脾患者特別容易發生莢膜菌侵襲性感染。菌毛常負責附著，鞭毛與運動有關。芽孢是耐受狀態，一個細胞形成一個芽孢並未增加個體數。",
  "Transformation 轉形~取得環境中的游離 DNA~看載體是否裸露|Transduction 轉導~噬菌體攜帶細菌 DNA~廣義可涉及不同位置，專一性限鄰近基因|Conjugation 接合~細胞直接接觸傳遞 DNA~質體是遺傳元件，接合是途徑|Transposition 轉位~DNA 片段改變位置~不一定跨越細胞|外毒素~蛋白質，常作用於特定靶點~陽性與陰性菌都可能產生",
  "菌株的 O 抗原不同，是否就失去內毒素活性？",
  "不能這樣推論。O 抗原是外側多醣，主要促發炎部分是 lipid A，可透過 TLR4 複合體引發反應。"
 ],
 [
  "抗菌藥與抗藥性",
  "17",
  "抗生素|抗藥|抗菌藥|penicillin|vancomycin|lactam|MRSA|ribosome",
  "先問藥物是否能到達靶點，再問靶點是否存在、結構是否改變。黴漿菌沒有肽聚醣，因此即使藥物充分到達，也沒有可抑制的細胞壁合成步驟。這是先天不敏感。原本敏感的細菌因突變或取得新基因而變得不敏感，則屬後天抗藥。/β-lactam 結合 PBP，阻礙細胞壁交聯。β-lactamase 水解藥物，MRSA 常見的 PBP2a 則降低靶點對多數 β-lactam 的親和力。因此酵素抑制劑無法直接恢復 PBP2a 的親和力。Vancomycin 結合的是前驅物末端 D-Ala–D-Ala，部分抗藥腸球菌將末端改為 D-Ala–D-Lac。/MIC 是抑制可見生長的最低濃度。生長停止不代表細菌死亡。判讀敏感性需要菌種與藥物相應的斷點，不能因為甲藥的 MIC 數字較小就認定臨床較好。",
  "30S~Aminoglycosides 造成錯讀~依賴氧化代謝相關運輸，對嚴格厭氧菌效果差|30S~Tetracyclines 阻止 aminoacyl-tRNA 進入 A 位~外排與核糖體保護均可造成抗藥|50S~Macrolides 妨礙延長，chloramphenicol 抑制肽鍵形成~同次單元不等於同一步驟|核酸~Fluoroquinolones 抑制 DNA gyrase／topoisomerase IV~Rifampin 抑制 RNA polymerase|葉酸~Sulfonamides 抑制 DHPS，trimethoprim 抑制 DHFR~連續阻斷兩步",
  "為什麼藥物沒有被分解，細菌仍可能抗藥？",
  "孔蛋白減少或外排增加會降低胞內濃度，靶點改變則使相同濃度的藥物較難結合。"
 ],
 [
  "陽性球菌與感染後併發症",
  "18 19",
  "葡萄球|鏈球|腸球|staphylo|strepto|enterococc|pneumococc",
  "陽性球菌先用排列與 catalase 分流。葡萄球菌常成簇、catalase 陽性，再看 coagulase。鏈球菌與腸球菌多為陰性，再看溶血與臨床部位。α 溶血呈綠色，β 溶血形成透明區。溶血描述紅血球變化，不是嚴重度分級。/A 群鏈球菌感染後，風濕熱與交叉反應有關，典型接在咽炎後。感染後腎炎與免疫複合體、補體消耗有關，可接在咽炎或皮膚感染後。若題幹出現時間間隔、血尿與低 C3，應從免疫機轉推理。",
  "S. aureus~Coagulase 陽性、膿瘍~Protein A 結合 IgG 的 Fc|S. epidermidis／saprophyticus~皆 coagulase 陰性~人工物生物膜／年輕女性膀胱炎|S. pneumoniae／viridans~皆可 α 溶血~前者 optochin 敏感且膽汁可溶，後者常見口腔來源心內膜炎|S. pyogenes／agalactiae~A 群／B 群~咽炎與猩紅熱／新生兒敗血症與腦膜炎|Enterococcus~腸道常在菌~泌尿道感染、心內膜炎與 VRE",
  "皮膚膿痂疹消退後茶色尿，為什麼不選風濕熱？",
  "感染部位與腎炎表現都支持感染後腎小球腎炎。風濕熱典型線索是移行性關節炎或心炎。"
 ],
 [
  "陽性桿菌與厭氧菌",
  "20 21 30 31",
  "bacillus|listeria|clostrid|corynebact|bacteroides|梭菌|破傷風|肉毒|白喉|李斯特|厭氧菌",
  "先區分形成芽孢的 Bacillus、Clostridium 與不形成芽孢的 Listeria、Corynebacterium。再問症狀是局部侵犯、遠端毒素作用或菌叢失衡。吃飯後短時間多人嘔吐，提示攝入預形成毒素，並不要求病原先在體內增殖。/神經肌肉題要畫出受影響的突觸。破傷風使抑制性中間神經元無法正常釋放 GABA、glycine，運動神經元失去抑制。肉毒症使周邊膽鹼性末梢無法正常釋放乙醯膽鹼，肌肉收不到收縮訊號。",
  "B. cereus~嘔吐型與腹瀉型~預形成毒素與腸內產毒的時間不同|Listeria~孕婦、新生兒、細胞免疫低下~可在細胞內藉肌動蛋白移動|白喉~咽部偽膜合併心肌炎~EF-2 失活，蛋白合成受阻|C. difficile~抗生素後腹瀉、偽膜性結腸炎~毒素影響 Rho GTPases 與細胞骨架|B. fragilis~腸道屏障破壞後腹腔膿瘍~屬陰性厭氧桿菌",
  "同樣抑制神經傳遞物釋放，為何一個痙攣、一個無力？",
  "關鍵是被阻斷的訊號原本抑制還是促進收縮。失去抑制導致痙攣，失去神經肌肉接點的興奮訊號導致弛緩。"
 ],
 [
  "陰性球菌、呼吸道與機會感染",
  "23 24 27 29",
  "neisseria|haemophilus|bordetella|legionella|pseudomonas|淋病|腦膜炎雙|百日咳|退伍軍|綠膿|嗜血桿",
  "看到陰性雙球菌先分黏膜與血流。淋病雙球菌以黏膜感染常見，播散時可有腱鞘炎、皮疹與關節痛。腦膜炎雙球菌有多醣莢膜，侵入血液可出現紫斑與休克。反覆 Neisseria 感染應連到末端補體 C5–C9 形成膜攻擊複合體的功能。/Hib 的莢膜多醣與載體蛋白結合後，多醣特異性 B 細胞可呈現載體胜肽給輔助 T 細胞，因此嬰幼兒也較能產生類別轉換與記憶。無莢膜型仍可引起中耳炎。",
  "N. gonorrhoeae／meningitidis~典型糖利用差別在麥芽糖~兩者皆用葡萄糖，後者另用麥芽糖|H. influenzae~需要 X 與 V 因子~分別為 hemin 與 NAD|Bordetella pertussis~陣發咳嗽、淋巴球增多~Gi 失活使 cAMP 上升|Legionella~肺炎合併腹瀉或低血鈉~可在巨噬細胞內存活|P. aeruginosa~燒傷、囊性纖維化、嗜中性球低下~Exotoxin A 作用於 EF-2",
  "接種 Hib 疫苗後仍有流感嗜血桿菌中耳炎，矛盾嗎？",
  "疫苗針對 b 型莢膜，不能據此排除無莢膜型菌株。"
 ],
 [
  "腸道陰性桿菌與腹瀉",
  "25 26 28",
  "escherichia|coli\\b|salmonella|shigella|vibrio|campylobacter|helicobacter|大腸桿|沙門|志賀|霍亂|弧菌|幽門|腹瀉",
  "大量水瀉先想離子分泌增加。霍亂毒素與 ETEC 的 LT 使 Gs 持續活化，cAMP 上升，促進氯離子分泌，水隨之進入腸腔。ETEC 的 STa 則活化膜上 guanylyl cyclase，提升 cGMP。記憶時把 LT 和 cholera 放在同一條路徑。/血便表示黏膜受損，但傷害可以來自侵犯或毒素。STEC 的 Shiga toxin 損傷核糖體，微血管內皮受損後可形成微血栓。紅血球通過時破碎、血小板被消耗，加上急性腎損傷構成 HUS。",
  "EPEC／STEC~皆可形成附著與抹除病灶~Shiga toxin 與 HUS 指向 STEC|Shigella／EIEC~侵犯大腸黏膜~發燒、裡急後重與血便|Salmonella~腸炎或全身性感染~傷寒與非傷寒菌的宿主及病程不同|Campylobacter jejuni~發炎性腹瀉~感染後可有 Guillain–Barré syndrome|H. pylori~尿素酶、慢性胃炎~消化性潰瘍、胃腺癌與 MALT lymphoma|V. vulnificus~肝病患者、生食海鮮或海水傷口~敗血症與出血性水疱",
  "血便後腎衰竭還需哪兩項資訊支持 HUS？",
  "微血管病性溶血性貧血與血小板低下。血抹片可見裂紅血球。"
 ],
 [
  "分枝桿菌、螺旋體與非典型菌",
  "22 32 33 34 35",
  "mycobact|tubercul|treponema|borrelia|leptospira|ricketts|chlamydia|mycoplasma|結核|梅毒|披衣|立克次|黴漿|恙蟲|萊姆",
  "一般革蘭氏染色不易辨認，原因可以完全不同。分枝桿菌有富含 mycolic acid 的外層而具抗酸性，黴漿菌缺細胞壁，梅毒螺旋體太細，披衣菌則在宿主細胞內完成生活史。/結核感染時 Th1 產生 IFN-γ 活化巨噬細胞，TNF 有助維持肉芽腫。阻斷 TNF 會增加潛伏結核再活化風險。TST 與 IGRA 都反映免疫致敏，無法單靠陽性區分潛伏與活動性感染。",
  "梅毒~初期無痛硬下疳，二期可累及掌蹠~RPR／VDRL 效價可追蹤，特異性抗體常長期陽性|Borrelia／Leptospira~蜱叮咬後遊走性紅斑／受污染水暴露~後者可見結膜充血、黃疸與腎損傷|Mycoplasma pneumoniae~非典型肺炎、冷凝集素~膜含固醇，無肽聚醣|Chlamydia~Elementary body 負責傳播~Reticulate body 在細胞內增殖|Orientia tsutsugamushi~恙蟎幼蟲傳播~發燒與焦痂，無焦痂也不能排除",
  "BCG 接種者 IGRA 陽性，能直接判定活動性肺結核嗎？",
  "不能。IGRA 較不受 BCG 影響，但仍只反映 T 細胞反應，需結合症狀、影像與病原證據。"
 ],
 [
  "病毒基因體與複製",
  "36 37 38 39 40 56",
  "基因體|套膜|病毒複製|病毒基因|病毒顆粒|抗病毒|prion|capsid|polymerase",
  "所有病毒都必須讓宿主核糖體讀到 mRNA。分類時先問進入細胞的基因體能否直接翻譯。一般正股 RNA 可先翻譯出複製酵素，負股 RNA 必須先製成正股。宿主缺乏所需的 RNA 依賴型 RNA 聚合酶，因此負股 RNA 病毒顆粒需自帶酵素。/套膜取自宿主膜，表面可帶病毒編碼的醣蛋白。脂質被破壞後可能喪失進入細胞能力。無套膜病毒常較耐環境，但不能單靠套膜推定傳染途徑。",
  "DNA 病毒~多在細胞核複製~痘病毒主要在細胞質|RNA 病毒~多在細胞質複製~流感有核內步驟|雙股 RNA~輪狀病毒需自帶聚合酶~分節與雙股是兩個不同特徵|反轉錄~HIV 從 RNA 生成 DNA~HBV 從 DNA 經 RNA 中間體再生成 DNA|Prion~異常蛋白促使正常蛋白改變構形~無核酸，與海綿狀腦病相關",
  "正股 RNA 病毒都直接用進入細胞的 RNA 翻譯嗎？",
  "反轉錄病毒是重要例外。HIV 先建立整合的 DNA 前病毒，再由宿主轉錄。"
 ],
 [
  "DNA 病毒與潛伏部位",
  "41 42 43 44 45",
  "herpes|papilloma|adeno.*virus|parvovirus|poxvirus|HPV|HSV|CMV|EBV|VZV|疱疹|皰疹|乳突|腺病毒|巨細胞|水痘",
  "潛伏是病毒基因體長期留在細胞內，只有有限的基因表現。再活化的位置可由潛伏細胞推理。VZV 初感染造成水痘，之後留在感覺神經節，沿神經再活化形成單側皮節分布的帶狀疱疹。/EBV 感染 B 細胞，傳染性單核球增多症血抹片上的異型淋巴球主要是反應性 CD8 T 細胞。題目問「受感染細胞」與「數量增加的細胞」時，答案不同。",
  "HSV-1／2~感覺神經節潛伏~HSV-1 與顳葉腦炎相關，兩型皆可致生殖器病灶|CMV~髓系細胞潛伏~先天感染可見聽損、腦室周圍鈣化|HHV-6／8~退燒出疹／Kaposi sarcoma~分清幼兒急疹與腫瘤|高風險 HPV~E6 促 p53 降解，E7 抑制 Rb~16、18 與癌相關，6、11 常致疣|Parvovirus B19~單股 DNA，侵犯紅血球前驅細胞~慢性溶血者可發生暫時性再生不良危象|Adenovirus／BK／JC~咽結膜熱／移植腎病／PML~三者皆無套膜",
  "慢性溶血患者感染 B19 後網狀紅血球為何下降？",
  "平時靠骨髓加速補充。前驅細胞受損後產量驟降，既有紅血球又很快被清除。"
 ],
 [
  "呼吸道與腸道 RNA 病毒",
  "46 47 48 49 51",
  "influenza(?!e)|流感病毒|冠狀病毒|麻疹|腸病毒|鼻病毒|輪狀|諾羅|腮腺炎|RSV|rotavirus|polio|SARS|enterovirus",
  "流感 HA 辨識唾液酸並參與融合，NA 切除唾液酸以利新生病毒釋放。抗原漂移是突變逐漸累積，見於 A、B 型。抗原轉變指重大抗原改變，典型見於 A 型，分節基因體重配是重要機制。/同樣有咳嗽，先定位受累部位。嬰兒喘鳴與細支氣管炎考慮 RSV，犬吠咳與吸氣喘鳴考慮副流感造成的哮吼。發燒、咳嗽、鼻炎、結膜炎後出疹則考慮麻疹。",
  "流感 A、B~8 節負股 RNA~Oseltamivir 抑制 NA|冠狀病毒~有套膜正股 RNA~SARS-CoV-2 的 spike 可結合 ACE2|鼻病毒／腸病毒~無套膜正股 RNA~鼻病毒較不耐酸，腸病毒可經腸道傳播|輪狀／諾羅~分節雙股 RNA／單股正股 RNA~幼兒嚴重水瀉／群聚嘔吐腹瀉|麻疹／腮腺炎~Koplik spots／腮腺腫大~晚期 SSPE／睪丸炎",
  "兩株病毒交換整段基因體，與點突變有何不同？",
  "稱為重配 reassortment，需有分節基因體。重配不一定造成重大抗原轉變。"
 ],
 [
  "病媒、動物暴露與先天感染",
  "50 52 53",
  "登革|日本腦炎|茲卡|狂犬|漢他|德國麻疹|黃熱|dengue|zika|rabies|rubella|hanta|ebola|伊波拉",
  "Arbovirus 是依節肢動物傳播命名的生態分類，不能由此判定基因體。登革熱與屈公病都可由斑蚊傳播，前者要辨識血漿滲漏，後者常有明顯且持久的關節痛。/不同血清型登革病毒再次感染時，原有抗體可能結合病毒卻不足以中和，經 Fc 受體促進進入細胞。這是抗體依賴性增強的概念，並非每次再感染都會重症。",
  "登革熱~退燒前後可能進入危險期~血比容上升合併血小板下降提示滲漏|日本腦炎~家蚊傳播，豬為放大宿主~人通常是終末宿主|Zika／Rubella~先天小頭症／白內障、聽損、PDA~德國麻疹經呼吸道傳播|狂犬病~動物唾液暴露，沿神經逆行~恐水、恐風與 Negri bodies|漢他病毒~鼠類排泄物暴露~腎症候群或心肺症候群",
  "血漿滲出血管時，血比容為何上升？",
  "血管內液體減少，紅血球相對濃縮。若同時出血或補液，數值可能受影響。"
 ],
 [
  "肝炎病毒與 HIV",
  "54 55",
  "肝炎|HBV|HCV|HIV|HTLV|愛滋|反轉錄|retrovirus|hepatitis",
  "讀 B 肝三項標記時，先看 HBsAg 是否提示目前感染，再看 total anti-HBc 是否提示自然感染史，最後看 anti-HBs 是否支持免疫。疫苗提供表面抗原，不會單獨誘發核心抗體。HBsAg 持續至少六個月支持慢性感染。/急性感染恢復時，表面抗原可能已消失而表面抗體尚未出現，此時 IgM anti-HBc 是空窗期線索。單獨 total anti-HBc 陽性也可能是遠期感染後表面抗體下降、偽陽性或隱匿感染。慢性肝炎急性發作也可能出現 IgM。/HIV 的 gp120 結合 CD4 與 CCR5 或 CXCR4，gp41 參與融合。反轉錄酶生成 DNA，整合酶將 DNA 插入宿主染色體，蛋白酶切割多蛋白使病毒成熟。第四代篩檢同時測 p24 與抗體，早期仍可能有空窗。",
  "HBsAg −、核心抗體 −、表面抗體 ＋~有接種史時符合疫苗免疫~自然感染康復通常核心抗體也是陽性|HBsAg ＋、核心抗體 ＋~目前感染~結合 IgM 與持續時間分期|HAV／HEV~糞口傳播~HAV 不慢性化，HEV 在免疫低下者可慢性化|HCV／HDV~HCV 抗體陽性需 RNA 判定現症~HDV 依賴 HBsAg 形成套膜|HTLV-1~成人 T 細胞白血病／淋巴瘤~可有熱帶痙攣性下肢癱瘓",
  "兩人都有 anti-HBs，如何分辨疫苗免疫與感染後康復？",
  "在 HBsAg 陰性前提下看 total anti-HBc。自然感染通常留下核心抗體，單純接種者通常沒有。"
 ],
 [
  "真菌構造、藥物與地方性黴菌病",
  "57 58 59 60 61 62 63 64",
  "真菌|黴菌|皮癬|皮黴|孢子絲|histoplas|blastomy|coccidio|sporothrix|dermatophyt|ergosterol|amphotericin",
  "真菌是真核生物，細胞膜含 ergosterol，細胞壁含幾丁質與葡聚糖。先分膜與壁，再分直接結合與抑制合成。Amphotericin B 結合膜固醇，azoles 抑制 14α-demethylase，terbinafine 抑制更上游的 squalene epoxidase。Echinocandins 抑制細胞壁 β-1,3-glucan 合成。/皮癬菌利用角蛋白，常侵犯角質層、毛髮與指甲。皮下感染可沿淋巴管形成結節。地方性全身感染多由吸入開始，組織形態與旅遊史應一起判讀。",
  "Trichophyton~皮膚、毛髮、指甲~Microsporum 常侵犯皮膚與毛髮，Epidermophyton 侵犯皮膚與指甲|Malassezia~汗斑、短菌絲與圓形酵母~與皮癬菌分開|Sporothrix~刺傷後沿淋巴管排列結節~組織可見雪茄形酵母|Histoplasma／Blastomyces~巨噬細胞內小酵母／寬基底出芽~先看細胞位置，再看出芽連接處|Coccidioides~組織內含內孢子的球狀體~不呈典型出芽酵母",
  "「雙形性真菌在人體都呈酵母」錯在哪裡？",
  "Coccidioides 在組織形成 spherule，內有 endospores。這裡的內孢子與細菌耐受性芽孢不同。"
 ],
 [
  "伺機性真菌與宿主缺陷",
  "65 66",
  "candida|aspergill|cryptococc|mucor|pneumocyst|念珠|麴菌|隱球|毛黴|肺囊|黃麴",
  "先從宿主缺陷推理。嗜中性球對控制侵入性菌絲很重要，長期低下者出現肺結節要考慮侵入性麴菌病。T 細胞免疫缺陷者若亞急性呼吸困難、低氧與雙側毛玻璃影，則考慮肺囊蟲肺炎。/同一種麴菌可引起三種疾病。氣喘患者因過敏反應出現嗜酸性球與 IgE 升高，既有肺空洞可被菌球占據而咳血，免疫低下者則可能血管侵犯、血栓與組織壞死。先辨宿主，再辨侵犯深度。",
  "Candida albicans~出芽酵母、假菌絲或真菌絲~黏膜感染與導管相關菌血症|Cryptococcus~莢膜酵母、亞急性腦膜炎~血清或腦脊髓液莢膜抗原|Aspergillus~細、有隔、常銳角分枝~Galactomannan 可輔助判讀|Mucorales~寬、少隔、不規則分枝~酮酸中毒與鼻眼腦侵犯，角度不能單獨定種|Pneumocystis jirovecii~細胞免疫低下、瀰漫肺炎~β-D-glucan 可上升但不具種特異性|Aflatoxin~污染食物中的黴菌毒素~與肝細胞癌相關，不必有組織感染",
  "糖尿病酮酸中毒伴鼻竇壞死，β-D-glucan 陰性能排除毛黴菌病嗎？",
  "不能。此檢驗對 Mucorales 不可靠。宿主、侵犯部位與組織證據比單一陰性指標更有辨識力。"
 ]
],microRefs={"1":["Introduction to Medical Microbiology",16],"2":["Human Microbiome in Health and Disease",20],"3":["Sterilization, Disinfection, and Antisepsis",27],"4":["Microscopy and In Vitro Culture",34],"5":["Molecular Diagnosis",41],"6":["Serologic Diagnosis",48],"7":["Elements of Host Protective Responses",57],"8":["Innate Host Responses",69],"9":["Antigen-Specific Immune Responses",85],"10":["Immune Responses to Infectious Agents",105],"11":["Antimicrobial Vaccines",127],"12":["Bacterial Classification, Structure, and Replication",138],"13":["Bacterial Metabolism and Genetics",152],"14":["Mechanisms of Bacterial Pathogenesis",170],"15":["Role of Bacteria in Disease",179],"16":["Laboratory Diagnosis of Bacterial Diseases",188],"17":["Antibacterial Agents",197],"18":["Staphylococcus and Related Gram-Positive Cocci",207],"19":["Streptococcus and Enterococcus",221],"20":["Bacillus",241],"21":["Listeria and Related Gram-Positive Bacteria",249],"22":["Mycobacterium and Related Acid-Fast Bacteria",259],"23":["Neisseria and Related Genera",275],"24":["Haemophilus and Related Bacteria",285],"25":["Enterobacteriaceae",293],"26":["Vibrio and Related Bacteria",308],"27":["Pseudomonas and Related Bacteria",316],"28":["Campylobacter and Helicobacter",325],"29":["Miscellaneous Gram-Negative Rods",333],"30":["Clostridium",348],"31":["Non–Spore-Forming Anaerobic Bacteria",360],"32":["Treponema, Borrelia, and Leptospira",371],"33":["Mycoplasma",385],"34":["Rickettsia, Ehrlichia, and Related Bacteria",390],"35":["Chlamydia",401],"36":["Viral Classification, Structure, and Replication",411],"37":["Mechanisms of Viral Pathogenesis",428],"38":["Role of Viruses in Disease",439],"39":["Laboratory Diagnosis of Viral Diseases",447],"40":["Antiviral Agents and Infection Control",455],"41":["Papillomaviruses and Polyomaviruses",464],"42":["Adenoviruses",475],"43":["Human Herpesviruses",483],"44":["Poxviruses",506],"45":["Parvoviruses",513],"46":["Picornaviruses",519],"47":["Coronaviruses and Noroviruses",531],"48":["Paramyxoviruses",538],"49":["Orthomyxoviruses",551],"50":["Rhabdoviruses, Filoviruses, and Bornaviruses",562],"51":["Reoviruses",570],"52":["Togaviruses and Flaviviruses",579],"53":["Bunyaviridae and Arenaviridae",592],"54":["Retroviruses",599],"55":["Hepatitis Viruses",617],"56":["Prion Diseases",633],"57":["Fungal Classification, Structure, and Replication",641],"58":["Pathogenesis of Fungal Disease",648],"59":["Role of Fungi in Disease",658],"60":["Laboratory Diagnosis of Fungal Disease",660],"61":["Antifungal Agents",672],"62":["Superficial and Cutaneous Mycoses",685],"63":["Subcutaneous Mycoses",696],"64":["Systemic Mycoses Caused by Dimorphic Fungi",707],"65":["Opportunistic Mycoses",725],"66":["Fungal and Fungal-Like Infections of Unusual or Uncertain Etiology",752],"67":["Parasitic Classification, Structure, and Replication",764],"68":["Pathogenesis of Parasitic Diseases",772],"69":["Role of Parasites in Disease",777],"70":["Laboratory Diagnosis of Parasitic Disease",779],"71":["Antiparasitic Agents",789],"72":["Intestinal and Urogenital Protozoa",798],"73":["Blood and Tissue Protozoa",812],"74":["Nematodes",834],"75":["Trematodes",853],"76":["Cestodes",865],"77":["Arthropods",878]};
const microIDs=["106-2-2-9","114-1-2-2","115-2-2-10","114-2-2-9","115-2-2-8","110-1-2-17","115-1-2-13","115-2-2-9","111-2-2-13","108-2-2-8","114-1-2-11","112-1-2-14","112-1-2-15","110-1-2-14","115-1-2-10"],microWhy=["一般 PCR 擴增 DNA。腺病毒本身是 DNA，其餘三種皆為 RNA 病毒，須先取得互補 DNA。","Protoplast 指失去細胞壁的細胞，膜仍在。與莢膜無關，也不能把常見來源當成唯一來源。","高度抗藥看 vanA 與前驅物末端改變。mecA 對應 PBP2a，細胞壁增厚則常見於中介敏感株。","B 群鏈球菌可造成孕婦泌尿道感染及新生兒肺炎、腦膜炎。壞死性筋膜炎更典型聯想到 A 群，題目問最無關。","被動抗體可中和游離毒素，無法逆轉已進入神經末梢的作用。","無細胞百日咳疫苗含純化抗原，包括去毒化的百日咳毒素。留意各地也有全細胞製劑。","LT-I 與霍亂毒素同樣作用於 Gs，提升 cAMP。STa 提升 cGMP，白喉作用於 EF-2。","題目問錯誤。特異性抗體常持續陽性，療效追蹤通常比較同一種非特異性試驗的效價。","找正股例外。登革為正股 RNA，流感與伊波拉皆為負股。","VCA IgM 早期出現，EBNA 抗體較晚出現。VCA IgG 可長期存在，單看它無法定期。","金剛烷胺阻斷 A 型流感 M2 質子通道，關鍵是脫殼。這是藥理考點，並非現行用藥建議。","長期保護主要針對同型。不能推及所有血清型，異型再感染仍可能發病。","HDV 需要 HBV 表面抗原。預防 HBV 也可間接預防 HDV，疫苗無法清除既有 HBV。","Epidermophyton 有大分生孢子而無小分生孢子，另記皮膚與指甲受累。","C. glabrata 典型為小型出芽酵母，通常無假菌絲。不能把 C. albicans 的形態套用到整個屬。"];
const microDeep=[
 "先把病原、疾病與證據分開\n細菌是一個有細胞膜、核糖體與代謝能力的原核細胞。真菌也有自己的核糖體，但有細胞核，與人同屬真核生物。病毒沒有完整的蛋白質合成設備，必須借用宿主。這個差別解釋為什麼抑制細菌核糖體的藥物，通常不能治療病毒感染。部分細菌也只能在宿主細胞內繁殖，所以「細胞內」不足以判定是病毒。\n病原體具有造成疾病的能力。伺機性病原平常可能與人共存，當屏障破損、免疫防禦下降或進入不同部位才致病。例如大腸桿菌在大腸是常見成員，進入膀胱可能造成膀胱炎，進入血流則有完全不同的意義。菌血症描述血中有細菌，敗血症描述感染引起失調的宿主反應並造成危及生命的器官功能障礙。兩者可以分開出現。\n#抗原、抗體與核酸各代表什麼\n抗原是可被免疫系統辨識的結構，例如病毒殼蛋白。抗原試驗用已知抗體捕捉病原成分。抗體試驗則用已知抗原尋找病人產生的抗體。兩者都有抗原抗體結合，但未知物相反。被動接受免疫球蛋白或母體 IgG，也可能使抗體陽性。\nIgM 常較早出現，IgG 常較晚且維持較久。IgM 會持續、交叉反應或在再活化時出現，因此不能一律判為首次感染。成對血清從陰轉陽叫 seroconversion。若用稀釋效價表示，1:16 到 1:64 是四倍上升，因為稀釋到更低濃度仍可測得。判定近期感染要看該疾病採用的標準。\nPCR 的模板是 DNA。RNA 要先反轉錄成互補 DNA，所以 RT-PCR 的 RT 指 reverse transcription。Real-time 描述反應進行中監測訊號，與反轉錄是兩個維度。不同檢體、平台與採樣時間的 Ct 值不能直接當成相同傳染力。\n#把分母寫在紙上\n敏感度問「真的有病者，有多少驗得出」，特異度問「真的沒病者，有多少驗為陰性」。預測值從報告倒推病人，分母因此改成陽性者或陰性者。低盛行率人群的未感染者非常多，再低的偽陽性率乘上龐大人數，也可能超過真陽性數。\n?新生兒血中測到某病原 IgG，能證明胎內感染嗎？~母體 IgG 能通過胎盤。新生兒特異性 IgM 較支持自身反應，但仍受試驗性能影響，需要相應病原證據。\n?若盛行率從 1% 變成 10%，敏感度與特異度仍為 90%、99%，一千人中陽性預測值多少？~90 個真陽性、9 個偽陽性，90 除以 99 約 91%。比較下文的 47%，改變的是受測族群。",
 "把一個細菌拆成四層\n最內部是細胞質。染色體位在沒有核膜包圍的核區，質體是能獨立複製的額外遺傳元件。核糖體把 mRNA 翻譯成蛋白質。細菌的 70S 由 30S 與 50S 組成，S 是沉降係數，不能直接相加。人類細胞質核糖體為 80S。細菌沒有粒線體，呼吸鏈位於細胞質膜。\n第二層是細胞質膜。第三層是膜外的細胞壁，提供機械強度。第四層是依菌種而異的外部結構。典型陰性菌有外膜，陽性菌壁常有磷壁酸。脂磷壁酸錨定在細胞質膜。莢膜可出現在陽性或陰性菌，不能拿它判斷染色。多數莢膜是多醣，炭疽桿菌莢膜是聚 D-麩胺酸，屬例外。\n#能量與氧氣耐受是兩個問題\n呼吸作用把電子交給電子傳遞鏈，最終接受者可以是氧，也可以是其他分子。發酵把電子交給有機分子以再生 NAD⁺，讓糖解持續。兼性厭氧菌可利用氧，也可在缺氧時改用其他代謝。耐氧厭氧菌可以忍受氧，卻不靠氧獲能。微需氧菌需要較低氧張力。\n氧代謝會產生活性氧。Superoxide dismutase 將超氧陰離子轉成過氧化氫，catalase 再將過氧化氫分解為水與氧。細菌還可能有其他清除系統，所以 catalase 陰性不能直接等同嚴格厭氧。\n#遺傳變化與疾病如何連起來\n垂直傳遞是親代傳給子代，水平傳遞是同代細胞之間交換遺傳資訊。突變可以在接觸抗生素前就存在，用藥使敏感菌減少，留下較有存活優勢的菌群。這叫選擇壓力。抗藥基因若位在可移動元件上，還可能跨菌株傳播。\n噬菌體是感染細菌的病毒。溶菌性感染可造成菌體破裂，溶原性則讓病毒遺傳資訊長期保留。若細菌因表現噬菌體基因而獲得新性狀，稱溶原轉換。轉導強調搬運細菌 DNA，兩者考的是不同事件。\n?兩菌共有相同抗藥質體，能否僅憑這點斷定發生接合？~不能。質體描述 DNA 的存在型態，接合需要細胞接觸的證據。\n?細菌沒有粒線體，能不能進行氧化磷酸化？~可以。細胞質膜兩側能建立質子梯度，ATP synthase 利用梯度合成 ATP。",
 "從選擇性毒性開始\n藥物若打中病原特有的結構，通常較容易避開宿主。人類沒有肽聚醣，所以細胞壁是理想靶點。人和細菌都做蛋白質合成，但核糖體不同也提供選擇性。選擇性是相對的，仍可能有宿主毒性或影響正常菌叢。\n#用細胞壁建造順序記藥\n先在細胞質製造糖與短肽前驅物，再運至膜外接成鏈，最後交聯。Fosfomycin 抑制早期 MurA，cycloserine 影響 D-alanine 的形成與連接。Vancomycin 抓住材料末端，β-lactam 則結合負責交聯的酵素。前者分子大，通常難以通過陰性菌外膜。\nPBP 是 penicillin-binding protein，一群參與細胞壁合成與重塑的蛋白質。Penicillins、cephalosporins、carbapenems 與 monobactams 都有 β-lactam 環，但通透性、靶點親和力和對水解的耐受不同。不能把同族藥當成相同抗菌範圍。\n#把蛋白合成想成四個動作\n先形成起始複合體，再讓帶胺基酸的 tRNA 進入，形成肽鍵，最後移動到下一個密碼子。Linezolid 影響起始，tetracycline 阻擋進入，chloramphenicol 抑制肽基轉移，macrolide 影響延長。Aminoglycoside 干擾解碼，產生錯誤蛋白。若題目說 50S 的 23S rRNA 被甲基化，應想到結合位置改變及可能的交叉抗藥。\n#藥敏報告沒有告訴你的事\n抑菌指抑制增殖，殺菌指降低存活菌數。MBC 是達到指定殺菌程度的最低濃度，典型定義為起始菌數減少 99.9%。藥物在感染部位的游離濃度、暴露時間及宿主免疫都影響結果。β-lactam 常看高於 MIC 的時間比例，aminoglycoside 常看峰值與 MIC 的比，vancomycin 常看曲線下面積與 MIC 的比。\n?同時看到 methicillin 與 vancomycin 抗藥，能用同一個 PBP 變異解釋嗎？~通常不能。先把酵素與前驅物分開，再考慮 van 基因或壁增厚等機轉。\n?藥物抑制 RNA 聚合酶後蛋白質量下降，直接作用是哪一步？~轉錄。mRNA 供應減少才間接降低翻譯，不能因此選核糖體。",
 "同一株金黃色葡萄球菌可以考三種病\n局部膿瘍代表細菌在組織中繁殖，吸引嗜中性球。進入血流後可能播散到骨、關節或心瓣膜。相反地，若多人吃同一餐後數小時以嘔吐為主，可能是食物中預形成的耐熱腸毒素。此時無須細菌先在腸道定殖。\n第三種是遠端毒素作用。剝脫毒素切割表皮細胞間的 desmoglein 1，造成淺層水疱，黏膜通常相對保留。毒性休克症候群的超抗原可在正常胜肽辨識位置以外連接 MHC II 與 T 細胞受體 Vβ，廣泛活化 T 細胞，造成發燒、低血壓與皮疹。超抗原與陰性菌內毒素都能引發全身發炎，辨識受體卻不同。\n#先把三種常見檢驗翻譯成人話\nCatalase 是清除過氧化氫的酵素。Coagulase 與血漿凝固有關。Novobiocin 敏感性是辨識部分凝固酶陰性葡萄球菌的傳統線索，S. saprophyticus 通常抗藥，S. epidermidis 通常敏感。這些是鑑別特徵，不能直接當成治療選藥。\n#從病程分辨鏈球菌\nS. pyogenes 的 M 蛋白有抗吞噬作用。猩紅熱皮疹與致熱外毒素相關，屬感染當下的表現。數週後出現心炎或腎炎，才轉向免疫後遺症。ASO 反映對 streptolysin O 的抗體，皮膚感染後反應可能較弱，anti-DNase B 可補充。抗體上升支持先前感染，不能自行判定是哪一種後遺症。\n肺炎鏈球菌的莢膜有助逃避吞噬，可致肺炎、中耳炎、鼻竇炎與腦膜炎。草綠色鏈球菌群中 S. mutans 與齲齒相關。另把 S. gallolyticus 菌血症或心內膜炎與大腸腫瘤連結，避免將所有鏈球菌都記為咽炎。\n?人工瓣膜患者不同次血液都出現表皮葡萄球菌，為何不能直接當污染？~人工材料容易形成生物膜，反覆分離同菌增加真感染的可能性。\n?金黃色葡萄球菌 Protein A 抓住抗體後，為何反而減弱吞噬？~它結合 Fc，干擾吞噬細胞 Fc 受體辨認正常朝外的 Fc 端。",
 "從「哪裡有菌、哪裡受傷」重建毒素病\n局部有菌、遠端器官受傷，提示可擴散的毒素。白喉的咽部感染可造成局部壞死與偽膜，毒素進入循環後也會損害心肌及神經。EF-2 是真核核糖體延長階段所需的轉位因子，失活後蛋白質合成停止。類毒素 toxoid 保留抗原性而降低毒性，能讓宿主預先產生中和抗體。\n#傳遞物從哪裡釋放\n神經末梢需要囊泡與細胞膜融合，才能把傳遞物釋放到突觸間隙。破傷風與肉毒毒素都干擾這套融合設備。前者典型有牙關緊閉與刺激誘發痙攣，後者可先有複視、吞嚥困難，接著對稱性下行無力。感覺通常相對保留。嬰兒肉毒症與腸內定殖產毒相關，成人食源型多為攝入既有毒素。\n#厭氧不等於形成芽孢\n缺血、壞死組織及深部膿瘍的氧張力低，有利厭氧菌參與。C. perfringens 的 α 毒素具磷脂酶 C 活性，破壞細胞膜，可造成肌壞死與溶血。它引起食物中毒時，主要考腸毒素。看到相同菌名要先看症候群。\nActinomyces 與 Nocardia 都可呈分枝絲狀。前者常來自口腔菌叢，慢性頸顏面病灶可有竇道與硫磺顆粒。後者好氧、弱抗酸，免疫低下者肺感染可播散至腦。兩者都是細菌。Listeria 的細胞內移動可讓它直接擴散到鄰近細胞，這也解釋為何細胞免疫重要。\n?白喉疫苗主要防止什麼？~誘發對毒素的中和抗體，保護免於毒素致病。不能由此推論黏膜絕不帶菌。\n?看到分枝絲狀就選真菌，會漏掉哪兩種細菌？~Actinomyces 與 Nocardia。利用氧需求、弱抗酸性和病灶位置區分。",
 "黏膜防禦與血中防禦\n黏膜分泌的 IgA 可阻止病原附著。淋病雙球菌具有附著構造與 IgA protease，表面抗原變化也讓感染後保護不穩定。尿道化膿分泌物中看到嗜中性球內的陰性雙球菌是典型線索。子宮頸感染可能症狀不明顯，上行後可造成骨盆腔發炎與輸卵管疤痕。\n腦膜炎雙球菌可定殖鼻咽，進入血流後莢膜有助抵抗吞噬，外膜脂寡醣 LOS 可引發強烈發炎。血管通透性增加、凝血活化與微循環障礙，能把發燒、紫斑、低血壓及雙側腎上腺出血串在一起。只看到紫斑不能確診，題目通常還給快速惡化與群居接觸。\n#疫苗為什麼要接蛋白\n單純多醣可交聯 B 細胞受體，但幼兒對這類 T 細胞非依賴抗原反應較弱。結合型疫苗讓 B 細胞連同蛋白一起吞入，取得 T 細胞的幫助。最後產生的保護性抗體仍針對莢膜。把「B 細胞辨認多醣、T 細胞辨認胜肽」分開記。\n#用暴露縮小陰性桿菌範圍\n醫院潮濕環境、燒傷傷口與囊性纖維化常連到綠膿桿菌。肺炎合併建築供水系統氣溶膠暴露，想到退伍軍人菌。貓咬後快速蜂窩性組織炎常見 Pasteurella multocida，貓抓後局部丘疹再有區域淋巴結腫大則想到 Bartonella henselae。台灣豪雨後土水暴露、糖尿病患者合併肺炎或多處膿瘍，應認得類鼻疽 Burkholderia pseudomallei。\n?反覆腦膜炎雙球菌感染，為何優先想末端補體而非 IgE？~C5b–9 能在陰性菌膜形成孔洞。IgE 主要連結即時過敏與蠕蟲防禦。\n?百日咳和霍亂都使 cAMP 上升，機轉相同嗎？~百日咳使抑制性的 Gi 失活，霍亂使刺激性的 Gs 持續活化。",
 "先理解水為何進入腸腔\n腸上皮一邊吸收鈉與養分，一邊分泌離子。當分泌量超過吸收量，水沿滲透梯度留在腸腔。分泌型腹瀉可以非常大量，即使黏膜沒有廣泛潰瘍也會嚴重脫水。霍亂中鈉與葡萄糖共同運輸仍可運作，這是口服補液有效的生理基礎。\n#大腸桿菌縮寫怎麼讀\n字首 E 代表 enteric 相關命名。T 是 toxigenic，常見旅行者水瀉。P 是 pathogenic，典型嬰幼兒腹瀉與微絨毛消失。I 是 invasive，表現類似志賀菌痢疾。A 是 aggregative，以聚集附著及持續性腹瀉為線索。STEC 指產 Shiga toxin 的菌，EHEC 常指其中可致出血性腸炎的一群。\nShiga toxin 破壞真核 60S 次單元的 28S rRNA，與白喉抑制 EF-2 都會降低蛋白質合成。判斷靶點要再問作用在核糖體本身或延長因子。Shigella dysenteriae 第 1 型也與此毒素相關，不能把所有志賀菌症都歸因於它。\n#同屬菌換了部位，考點也換\n泌尿致病性大腸桿菌靠黏附構造抵抗尿流沖刷，P fimbriae 與腎盂腎炎相關。K1 莢膜與新生兒腦膜炎相關。Proteus 的尿素酶將尿素分解並使尿液偏鹼，促進磷酸銨鎂結石。Klebsiella pneumoniae 的厚莢膜與黏液樣外觀相關，侵襲性肝膿瘍可合併眼內炎。\n傷寒沙門菌可在吞噬細胞內存活並造成全身性發燒，膽囊可成為長期帶菌部位。非傷寒沙門菌常見腸炎，在鐮刀型貧血患者要想到骨髓炎。Yersinia enterocolitica 可造成末端迴腸炎與腸繫膜淋巴結炎，模仿闌尾炎。\n?腸炎後對稱上行無力與反射減弱，為何與肉毒症不同？~前者符合 Campylobacter 感染後免疫交叉反應造成的周邊神經病變。肉毒症常先出現腦神經症狀再下行。\n?胃內的幽門桿菌與泌尿道 Proteus 有什麼共同點？~都有尿素酶。前者緩衝局部酸性，後者讓尿液鹼化並促進結石。",
 "結核的病灶有一部分來自宿主\n肺泡巨噬細胞吞入結核菌後，未必能有效清除。抗原呈現引發細胞免疫，活化的巨噬細胞聚集成肉芽腫，中心可呈乾酪性壞死。這種延遲型反應能限制擴散，也會造成組織傷害。嚴重免疫低下時，典型肉芽腫和皮膚試驗反應反而可能不明顯。\n原發感染可能有肺部病灶合併同側肺門淋巴結。再活化常累及上葉，可形成空洞。血行播散造成多處細小病灶稱粟粒性結核。抗酸染色看到抗酸桿菌無法直接定為結核分枝桿菌，非結核分枝桿菌也可能陽性。\n#把結核與痲瘋放在同一條免疫軸\n結核樣型痲瘋細胞免疫較強，病灶少、界線清楚、局部感覺減退而菌量較少。瘤型痲瘋的特異性細胞免疫弱，病灶廣泛且菌量高。抗體很多仍不能有效清除細胞內病原。這解釋為什麼題目給「抗體強」不一定代表保護好。\n#性傳染病用部位與時間推理\n梅毒初期病灶可能自行消退，病原仍可持續存在。二期可有廣泛皮疹與扁平濕疣，潛伏期無明顯症狀，神經梅毒可在不同階段出現。RPR／VDRL 偵測對脂質抗原的反應，可能生物性偽陽性。TPPA 等特異性檢驗支持曾感染。\nC. trachomatis 的 A–C 型與沙眼相關，D–K 型與生殖道感染、新生兒結膜炎及肺炎相關，L1–L3 型可侵犯淋巴組織造成性病性淋巴肉芽腫。鸚鵡暴露合併肺炎則想到 C. psittaci。立克次體常侵犯血管內皮，血管炎能連結皮疹與多器官症狀。\n?梅毒治療後 RPR 從 1:32 降到 1:8，是幾倍變化？~四倍下降。需用同一類檢驗並考慮時間與分期，不能拿 TPPA 是否轉陰取代。\n?為何結核菌素試驗的硬結不在幾分鐘內形成？~依賴記憶 T 細胞釋放細胞激素與細胞募集，屬第四型延遲性過敏。",
 "病毒的三件行李\n基因體保存遺傳資訊，蛋白殼 capsid 保護基因體，兩者合稱 nucleocapsid。部分病毒再包一層脂質套膜。病毒能否感染某細胞，既取決於附著受體，也取決於細胞內是否有支持複製的條件。因此有受體不一定能完成生產性感染。\n#從 mRNA 倒推 Baltimore 七類\nI 類雙股 DNA 可轉錄成 mRNA。II 類單股 DNA 要先補成雙股。III 類雙股 RNA 由病毒聚合酶轉錄正股。IV 類正股 RNA 可先翻譯，之後製造負股中間體作為新正股模板。V 類負股 RNA 先轉錄 mRNA。正負股是相對於可翻譯訊息的方向，與電荷無關。\nVI 類是以 RNA 為基因體的反轉錄病毒，先建立 DNA 前病毒。VII 類以部分雙股 DNA 為基因體，先在核內形成可轉錄的模板，之後從前基因體 RNA 反轉錄回 DNA。問「病毒顆粒裝什麼」與「複製中會出現什麼」應分開作答。\n#把藥物放回生活史\n附著之後依序進入、脫殼、合成核酸與蛋白、組裝、成熟及釋放，部分步驟可重疊。病毒脫殼後到新感染性顆粒形成前稱 eclipse period。此時細胞內可能已有病毒核酸，卻測不到完整感染性顆粒。潛伏感染 latency 跨越更長時間，保留再活化能力。\nAcyclovir 主要靠 HSV 或 VZV 的病毒胸苷激酶先活化，之後抑制病毒 DNA 聚合酶。Ganciclovir 在 CMV 感染細胞主要由 UL97 啟動磷酸化。Foscarnet 可直接抑制聚合酶，不需先磷酸化。抗藥變異若在活化酵素與聚合酶，對其他藥物的影響可能不同。\n?正股 RNA 病毒也需要 RNA 聚合酶，為什麼通常不用自帶？~一般 IV 類可先翻譯酵素。負股 RNA 無法直接翻譯，必須先有酵素製造 mRNA。\n?核酸陽性卻測不到感染性顆粒，有哪兩種解釋？~早期尚未完成組裝，或晚期只剩殘留核酸。單次測量不足以判定階段。",
 "先把 DNA 病毒按套膜分組\n疱疹病毒與痘病毒有套膜。腺病毒、乳突病毒、多瘤病毒與細小病毒無套膜。多數 DNA 病毒為雙股，B19 是單股，HBV 是部分雙股且有反轉錄步驟。分類題可以依序問核酸股數、套膜、複製位置，再對應疾病。\n#疱疹家族看潛伏細胞和免疫狀態\nHSV 初發可有疼痛群聚水疱，經神經回到感覺神經節，復發時再往周邊移動。HSV 與 VZV 都可能出現多核巨細胞，單憑此形態無法區分。感染性腦炎若有行為改變、癲癇與顳葉病灶，HSV 是重要聯想。\nEBV 利用 CD21 感染 B 細胞。急性期常有發燒、咽炎、後頸淋巴結腫大與脾腫大。VCA 是病毒殼抗原，EBNA 是核抗原。VCA IgM 陽性且 EBNA 陰性支持近期初次感染，VCA IgG 與 EBNA 陽性常符合既往感染。CMV 也可造成類單核球症，異嗜性抗體通常陰性。\n#從腫瘤抑制蛋白理解 HPV\nRb 平時限制 E2F，避免細胞過早進入 DNA 合成期。高風險 HPV 的 E7 解除這項限制。p53 平時能在 DNA 損傷時促使週期停滯或凋亡，E6 促其降解。兩條防線同時受損，有利異常細胞累積。持續高風險型感染增加癌症風險，單次陽性不等於已癌化。\nEBV 另與鼻咽癌、部分 Burkitt lymphoma、Hodgkin lymphoma 及移植後淋巴增生疾病相關。JC 病毒侵犯寡突膠細胞造成脫髓鞘，BK 病毒則常考移植腎功能惡化。兩者同屬多瘤病毒，依受累器官區分。\n?為何 HPV 疫苗能預防感染，卻不能靠同一機轉清除已轉化的細胞？~疫苗以 L1 病毒樣顆粒誘發中和抗體，主要阻止進入。已感染細胞內的 E6、E7 不在抗體可直接中和的位置。\n?胎兒 B19 感染為什麼會水腫？~造血受抑導致嚴重貧血，心臟代償負荷增加，可進展成高輸出心衰竭與非免疫性胎兒水腫。",
 "相同呼吸道症狀，先找最有區別力的線索\n鼻炎、咳嗽和發燒可由很多病毒造成。若題目給的是結構，先分有無套膜和是否分節。流感與副流感都是有套膜負股 RNA，但後者不分節。RSV 的融合蛋白使相鄰細胞融合成多核合胞體，英文 syncytial 就來自這個現象。\n#流感從進入到釋放\nHA 幫病毒附著，內吞後的酸性環境促進膜融合，A 型流感 M2 質子通道參與脫殼。病毒的 RNA 複合體進入細胞核，轉錄時利用宿主 RNA 的帽端片段作為起始材料，稱 cap snatching。Baloxavir 作用在這一步的內切酶。最後 NA 協助新顆粒離開細胞表面。\n原本抗體辨識的表面位置隨時間改變，就可能降低保護力。漸進的漂移與季節性流行有關。若出現人群缺乏免疫力的重大變化，還需要有效的人際傳播才可能造成大流行。不要把「有重配」直接等同「必定大流行」。\n#腸病毒可以傷害遠端器官\nEnterovirus 的名稱反映常見初始增殖部位。經血行播散後，小兒麻痺病毒可傷害脊髓前角運動神經元，造成不對稱弛緩性麻痺。Coxsackie B 常與心肌炎、心包膜炎相關。EV-A71 可致手足口病，重症可有腦幹腦炎。疱疹性咽峽炎常由腸病毒引起，名稱中的疱疹描述外觀。\n輪狀病毒傷害小腸成熟絨毛細胞，吸收面積與刷狀緣酵素減少，NSP4 也有腸毒素作用。諾羅病毒常見各年齡群短時間群聚。兩者皆無套膜。小兒麻痺口服活疫苗較能誘發腸道黏膜免疫，注射不活化疫苗以全身抗體保護為主。\n?抑制 NA 為什麼主要影響釋放？~新顆粒 HA 仍可黏在表面唾液酸上，NA 切除唾液酸使顆粒較易離開。\n?手足口病一定是 EV-A71 嗎？~不一定。Coxsackie A16、A6 等也可造成。腦幹併發症增加對 EV-A71 的懷疑。",
 "先畫傳播循環\n病媒 vector 把病原從一個宿主傳給另一個。儲存宿主 reservoir 有助病原在自然界維持。放大宿主會產生足以感染許多病媒的高病毒血症。終末宿主即使嚴重發病，也通常無法有效把病毒傳回病媒。這些名稱說明傳播角色，與疾病嚴重程度分開。\n#同樣蚊媒，器官與時間不同\n登革熱可有高燒、後眼窩痛、肌痛與皮疹。早期可測病毒核酸或 NS1 抗原，稍後才有較明顯抗體反應。與其他黃病毒的抗體交叉反應可能影響判讀。退燒時若腹痛、持續嘔吐或血比容上升，不能只因體溫下降就認為已恢復。\n日本腦炎大多感染者無症狀，少數發展為腦炎。黃熱病可有黃疸與出血。西尼羅病毒可造成腦炎或急性弛緩性麻痺。茲卡可經蚊媒、性接觸與母胎傳播，同一病原能有多種途徑。\n#把先天感染放在同一張心智圖\n胎兒受損取決於感染時間與被侵犯組織。德國麻疹的典型組合是白內障、感音性聽損與先天心臟病，尤其開放性動脈導管。CMV 可有聽損與腦室周圍鈣化。茲卡可有嚴重小頭症。B19 的主要路徑是胎兒貧血。單獨聽損不足以區分，要找第二個器官線索。\n狂犬病的神經侵犯可造成吞嚥刺激引發痙攣，形成恐水表現，也有麻痺型。漢他病毒主要與受感染鼠類排泄物的氣溶膠暴露相關。伊波拉病毒主要透過直接接觸感染者體液等途徑傳播。動物相關病毒不能一律歸為蚊媒。\n?人感染日本腦炎可以很嚴重，為何仍是終末宿主？~人類病毒血症通常不足以有效感染下一隻蚊。神經傷害與血中病毒量是不同問題。\n?登革熱退燒後血壓尚可、脈壓變窄，可能代表什麼？~血漿滲漏使循環量下降，代償性血管收縮可暫時維持收縮壓。要連同灌流與血比容趨勢判讀。",
 "先讀懂標記的名字\nAg 是抗原，anti- 是對該抗原的抗體。HBs 的 s 是 surface 表面，HBc 的 c 是 core 核心。HBsAg 和 anti-HBs 看似只差幾個字，前者測病毒成分，後者測宿主反應。Total anti-HBc 包含 IgM 與 IgG。HBeAg 常與活躍複製相關，陰性仍可能有高病毒量，HBV DNA 更直接反映複製程度。\n#用時間線讀 B 肝\n初次感染後可先測到 HBV DNA，接著 HBsAg，急性期出現 IgM anti-HBc。康復時 HBsAg 清除，之後可產生 anti-HBs，核心抗體通常長期保留。若三項全陰性且無完整接種紀錄，典型解讀為易感。完整接種且曾產生反應者，抗體隨時間下降仍可能保留記憶。\nHBV 肝損傷主要由宿主免疫反應造成。圍產期感染較成人初次感染更易慢性化。HBV 與 HCV 都可增加肝細胞癌風險，HBV 相關癌也可發生在尚無肝硬化者。HDV 同時感染 HBV 稱 coinfection，慢性 HBV 帶原後再感染 HDV 稱 superinfection，後者較易形成慢性 D 肝。\n#HIV 的檢驗、病程與藥物\n急性感染病毒量高，可能有類單核球症。一般可偵測的順序是 RNA、p24 抗原、抗體。慢性無症狀期仍有病毒複製及免疫耗損。病毒量主要看複製與治療反應，CD4 數量主要看免疫功能及伺機性感染風險。\nNRTI 是核苷或核苷酸類似物，活化後可使 DNA 鏈延長終止。NNRTI 結合反轉錄酶的異位位置。整合酶抑制劑阻止病毒 DNA 整合，蛋白酶抑制劑使新顆粒成熟受阻。整合後的潛伏病毒庫可長期存在，所以血中病毒量測不到不代表病毒庫消失。\n?HBsAg 陽性、anti-HBs 陰性、total anti-HBc 陽性，還缺什麼才能分急慢性？~IgM anti-HBc、過往檢驗與持續時間。單次三項結果只支持目前感染。\n?HCV 抗體陽性、RNA 陰性，能稱為具有保護性免疫嗎？~不能。可能已清除或治癒，也可能抗體偽陽性。HCV 抗體不代表不會再感染。",
 "先學會描述顯微鏡看到的形狀\n酵母 yeast 是單細胞型態，常以出芽繁殖。黴菌 mold 形成管狀菌絲 hyphae，許多菌絲構成菌絲體。真菌絲側壁較平行，假菌絲由延長的出芽細胞相連，接點常有收窄。有隔指菌絲內有橫隔。孢子與出芽方式有助辨識，但組織切面會扭曲形態。\n#表淺、皮膚、皮下與全身\n表淺感染常侷限角質最外層或毛幹。皮癬菌侵犯角化組織，依部位稱頭癬、體癬、股癬或足癬。Tinea pedis 說的是足部，無法直接知道菌種。汗斑也叫 tinea versicolor，病原卻是親脂性的 Malassezia。KOH 可清除角質背景，留下較易觀察的真菌構造。\n植物刺傷後沿淋巴管出現一串結節，典型為孢子絲菌病。這種分布也可見於海洋分枝桿菌等感染，水族箱暴露會改變鑑別。慢性疣狀病灶合併棕色厚壁分隔細胞提示著色芽生菌病。足部腫脹、竇道與顆粒構成足菌腫，病原可以是真菌或細菌。\n#地方性真菌的地理與組織形態\nHistoplasma 常連到美國 Ohio、Mississippi 河谷與鳥蝙蝠排泄物污染的環境。小型酵母可位在巨噬細胞內，細胞免疫低下時易播散。Blastomyces 可從肺播散到皮膚或骨。美國西南乾燥地區暴露與 Coccidioides 相關。拉丁美洲 Paracoccidioides 的多重出芽可呈船舵狀。\n藥物另記 flucytosine 在真菌內轉成 5-FU 相關代謝物，干擾核酸合成。Griseofulvin 影響微管與有絲分裂，可分布到新形成的角化組織。兩者均不同於作用在膜固醇或細胞壁的藥物。\n?抗黴菌藥與人類細胞的選擇性從哪裡來？~人類膜主要含 cholesterol，真菌膜多含 ergosterol，而且人沒有真菌細胞壁。真核共同靶點較可能伴隨宿主毒性。\n?環形有鱗屑的病灶能直接確定是 Trichophyton 嗎？~不能。皮癬的部位與形態可縮小範圍，仍可能有不同皮癬菌或非感染性疾病。",
 "從屏障、吞噬細胞與 T 細胞分三路\n皮膚與腸黏膜把常在菌隔在血流之外。導管或黏膜受損時，念珠菌可進入血液。口腔白斑能擦除並留下紅底，常提示鵝口瘡。痰中有念珠菌常反映定殖，血液中分離念珠菌的臨床意義則大得多。這與第一章的「相同菌、不同部位」相呼應。\n嗜中性球能攻擊菌絲。長期低下或吞噬細胞氧化爆發缺陷時，侵入性麴菌病風險提高。菌絲侵犯血管使局部缺血壞死，肺結節周圍出血可形成影像暈圈，但暈圈並非麴菌專屬。\n#同一個免疫低下宿主如何分流\n晚期 HIV 合併頭痛、顱內壓上升、亞急性腦膜炎，先想到隱球菌。其莢膜可造成負染色透明暈，陰性仍不能排除。莢膜抗原可提供較敏感的證據。C. gattii 也可感染沒有明顯免疫缺陷的人。\n晚期 HIV 合併乾咳、活動後喘、低氧與瀰漫肺影，考慮 Pneumocystis jirovecii。它屬真菌，膜固醇組成特殊，不能把一般抗黴菌藥的靶點直接套用。經典藥理連結為 trimethoprim–sulfamethoxazole 與葉酸代謝。東南亞免疫低下者發燒、貧血、中央凹陷皮疹，另想到 Talaromyces marneffei，組織中可見橫隔分裂。\n#檢驗的範圍與盲點\nGMS 銀染與 PAS 可凸顯真菌構造。β-D-glucan 是多種真菌共有的壁成分，可提供廣泛線索，但對隱球菌及毛黴菌目不可靠。Galactomannan 常用於輔助判斷麴菌，也可能交叉反應。組織看到侵犯能區別侵入性疾病與表面定殖，形態仍要結合其他證據。\n?舊結核空洞內可移動團塊合併咳血，必須有嗜中性球低下嗎？~不必。這符合既有空腔內的麴菌球，與血管侵犯型的宿主背景不同。\n?發燒與肺結節患者 β-D-glucan 陽性，能否直接選麴菌？~不能。多種真菌可陽性，要結合宿主、影像、較特異的抗原與組織證據。"
];
function renderMicro(parts){
const base='#/subject/microbiology', i=Number(parts[2])-1,u=microUnits[i],e=quizEscape;
document.querySelectorAll('.side-nav a').forEach(a=>{a.classList.toggle('active',a.hash===base);if(a.hash===base)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
document.title=(u?u[0]+'｜':'')+'微生物學｜一階國考';
document.getElementById('top-title').textContent='醫學（二） / 微生物學';
const group=j=>j<3?'基礎與抗菌藥':j<8?'細菌學':j<13?'病毒學':'真菌學';
const link=j=>'<a href="'+base+'/'+(j+1)+'">'+String(j+1).padStart(2,'0')+'　'+microUnits[j][0]+' →</a>';
const refs=nums=>nums.split(' ').map(n=>'<li>Ch. '+n+' · '+e(microRefs[n][0])+' · PDF 第 '+microRefs[n][1]+' 頁</li>').join('');
const detail=(q,a)=>'<details><summary>'+q+'</summary>'+a+'</details>';
const done=j=>{try{return localStorage.getItem('micro-read'+j)==='1'}catch{return false}};
content.innerHTML='<style>.mic{max-width:850px;line-height:1.95;font-size:17px;overflow-wrap:anywhere}.mic h2{margin:2em 0 .65em;color:#135953;font-size:1.35em}.mic p{margin:1em 0;max-width:43em}.mic a{color:#08655c;text-decoration:underline;text-underline-offset:4px}.mic details,.mic .unit{background:white;border:1px solid #c8dedb;padding:13px 17px;margin:9px 0;border-radius:12px}.mic summary,.mic button{cursor:pointer;font-weight:650}.mic table{border-collapse:collapse;width:100%;table-layout:fixed;font-size:.94em}.mic th,.mic td{padding:10px;border:1px solid #ccdfdc;text-align:left;vertical-align:top}.mic th,.mic .flow{background:#dff2ed;color:#124f49}.mic .flow{padding:16px;border-radius:10px}.mic input[type=search]{padding:12px;width:100%;font:inherit}.mic small{display:block;color:#516868}.mic button,.mic label{display:inline-block;padding:8px 12px;margin:4px;background:#e6f4ef;color:#124f49;border:1px solid #b4cfc9;border-radius:8px;font:inherit}.mic canvas{max-width:100%;height:auto!important}.mic .raw{white-space:pre-line}.mic h1{font-size:clamp(1.7rem,4vw,2.6rem)}</style><article class="mic"><a href="'+base+'">微生物學目錄</a>　<a href="'+base+'/quiz">全科五題快寫</a><div class="detail-heading"><p class="eyebrow">'+(u?group(i)+' · '+(i+1)+' / 15':'MEDICAL MICROBIOLOGY')+'</p><h1 tabindex="-1">'+(u?u[0]:'微生物學')+'</h1></div><div id="microBody"></div></article>';
const root=document.getElementById('microBody');window.scrollTo(0,0);
const book='Murray、Rosenthal、Pfaller · Medical Microbiology 第 9 版。頁碼從 PDF 封面起算。';
if(!u){
root.innerHTML='<h2>從頭重學 · 已讀 '+microUnits.filter((_,j)=>done(j)).length+' / 15</h2><p class="flow">第一輪依序讀 01–03，理解檢驗、構造與藥物，再讀細菌 04–08。讀病毒前先讀 09，真菌從 14 開始。每章先遮住解析，口述三題的原因，再做精選題。隔天重答卡住的題，一週後做全科混合題。</p><p>'+book+' 本站以國考核心概念重組，表格列典型特徵，並非逐頁翻譯。原書 7–11 章可搭配<a href="#/subject/immunology">免疫學</a>，67–77 章另見<a href="#/subject/parasitology">寄生蟲學</a>。</p>'+detail('跨科原書索引','<ul>'+refs('7 8 9 10 11 67 68 69 70 71 72 73 74 75 76 77')+'</ul>')+'<input type="search" aria-label="搜尋章節與正文" placeholder="搜尋正文，例如 抗酸、HBV、IgG"><div id="microList"></div>';
const list=t=>{let last='';root.querySelector('#microList').innerHTML=microUnits.map((x,j)=>{if(!(x.join(' ')+microDeep[j]).toLowerCase().includes(t))return '';let g=group(j),h=g===last?'':'<h2>'+g+'</h2>';last=g;return h+'<div class="unit">'+link(j)+(done(j)?' ✓':'')+'<small>原書 Ch. '+x[1].split(' ').join('、')+' · '+microIDs[j].split('-')[0]+' 年精選題</small></div>'}).join('')||'找不到符合的章節'};list('');root.querySelector('input').oninput=ev=>list(ev.target.value.trim().toLowerCase());return}
const lines=('#'+microDeep[i]).split('\n'),p=s=>'<p>'+s+'</p>';
const flow=['部位 → 檢驗對象 → 時間 → 預測值','膜與壁 → 染色 → 藥物通透性 → 遺傳變化','靶點 → 藥物 → 抗藥機轉 → 藥敏','排列 → catalase → 凝固酶或溶血 → 併發症','局部感染 → 毒素靶點 → 遠端症狀','黏膜 → 入血 → 補體與莢膜','水瀉或血便 → 分泌或損傷 → 腸外併發症','染色限制 → 細胞免疫 → 病程與檢驗','基因體 → mRNA → 蛋白 → 新顆粒','套膜 → 潛伏細胞 → 再活化或腫瘤','分節 → 表面蛋白 → 藥物與抗原變化','宿主 → 病媒 → 器官 → 重症時間點','抗原 → 抗體 → 核酸 → 病程','形態 → 深度 → 地理 → 藥物靶點','免疫缺陷 → 器官 → 組織形態 → 檢驗盲點'];
root.innerHTML='<div class="flow">'+flow[i]+'</div>'+detail('原文書對照',book+'<ul>'+refs(u[1])+'</ul>'+(i===12?'<a href="https://www.cdc.gov/hepatitis-b/hcp/diagnosis-testing/">CDC · B 肝標記判讀</a>':''))+lines.filter(s=>s[0]!=='?').map(s=>s[0]==='#'?'<h2>'+s.slice(1)+'</h2>':p(s)).join('')+'<h2>把機轉用在題幹</h2>'+u[3].split('/').map(p).join('')+'<h2>鑑別與記憶</h2><table><tr><th>對象</th><th>辨認線索</th><th>延伸或例外</th></tr>'+u[4].split('|').map(row=>'<tr><td>'+row.split('~').join('</td><td>')+'</td></tr>').join('')+'</table><h2>閉書自測 · 自編</h2>'+lines.filter(s=>s[0]==='?').map(s=>detail(...s.slice(1).split('~'))).join('')+detail(u[5],u[6])+'<h2>歷屆試題</h2><div class="bank">載入題庫中…</div><p><label><input type="checkbox" id="microDone"> 已讀完本章（此瀏覽器）</label></p>'+(i?link(i-1)+'<br>':'')+(i<14?link(i+1):'<a href="'+base+'">回目錄</a>');
const check=root.querySelector('#microDone');check.checked=done(i);check.onchange=()=>{try{localStorage.setItem('micro-read'+i,+check.checked)}catch{check.parentNode.append(' 無法儲存')}};
const bank=root.querySelector('.bank');
quizLoadBank('microbiology').then(all=>{
if(!root.isConnected)return;
const pick=all.find(q=>q.id===microIDs[i]),re=new RegExp(u[2],'i'),related=all.filter(q=>q!==pick&&re.test(q.text)).reverse();
function item(q,selected){
const d=document.createElement('details');
d.innerHTML='<summary>'+(selected?'精選 · ':'')+q.year+' 年第 '+q.session+' 次 · 醫學 '+q.paper+' · 第 '+q.number+' 題'+(selected?'':' · '+e(q.text.match(re)[0]))+'</summary>';
d.ontoggle=()=>{if(!d.open)return;d.ontoggle=null;
const multi=q.answers.some(a=>a.length>1);
d.insertAdjacentHTML('beforeend','<div class="raw">'+e(q.text)+'</div><a target="_blank" rel="noopener" href="'+q.pdf+'#page='+q.regions[0].page+'">原卷與圖（轉錄有缺字時以此為準）</a><div>'+Array.from('ABCD',a=>'<label><input type="'+(multi?'checkbox':'radio')+'" name="m'+q.id+'" value="'+a+'"> '+a+'</label>').join('')+'</div><button>核對答案</button><div role="status"></div>');
d.querySelector('button').onclick=()=>{const v=[...d.querySelectorAll('input:checked')].map(x=>x.value),out=d.querySelector('[role=status]');
if(!v.length){out.textContent='請先選擇答案';return}
out.innerHTML=(QuizCore.grade(q,v)?'答對':'再想想')+' · '+q.answers.join(' 或 ').replace('*','一律給分').replace('+','作答即給分')+' · <a target="_blank" rel="noopener" href="'+q.answerPdf+'">'+(q.corrected?'更正':'官方')+'答案</a>'+(selected?p('解題關鍵　'+microWhy[i]):'');YMExplanations.attach(q,out)}};
return d}
bank.textContent='';if(pick)bank.append(item(pick,true));
const more=document.createElement('details');more.innerHTML='<summary>其他相關題 · '+related.length+' 題</summary><small>從本科 '+all.length+' 題比對題幹與選項關鍵字，可跨章重複或漏列，不代表出題頻率。詳解依原題庫收錄情況顯示。</small>';related.forEach(q=>more.append(item(q,false)));bank.append(more)
}).catch(()=>bank.textContent='題庫載入失敗，請重新整理。')
}
