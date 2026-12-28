// Curriculum key 1–15: microbiology. 24–29: biochemistry.
const chapterComparisons = (() => {
  const cases = {
  "1": {
    "title": "報告陽性，到底證明了什麼？",
    "p1": "有位病人咳嗽一週，報告列出一個微生物名稱。先把判讀拆成三層。第一層是儀器辨認的物質，可能是核酸、蛋白或病人自己的抗體。第二層是該物質能支持的事，例如過去接觸或目前檢體中有病原成分。第三層才是這個發現能否解釋病人現在的症狀。",
    "p2": "例如同樣寫「抗體陽性」，可能來自過去感染、接種或目前免疫反應。要把時間拉進來，得看該病原特有的血清學組合與病程。若題幹換成高特異性的檢驗，也要注意低盛行率族群內，沒有病的人很多，少數偽陽性仍可能占去相當比例。",
    "intro": "三份報告都有微生物名稱。請選出儀器或檢驗真正量到的東西。",
    "rows": [
      [
        "以 MALDI-TOF 的特徵質譜與參考資料比對，報告可能的菌種。",
        "蛋白圖譜",
        "質荷比的組合",
        "常規微生物鑑定主要利用豐富蛋白的特徵訊號。它回答身分，單靠這張報告不能認定是致病原因。"
      ],
      [
        "報告標示「病毒 RNA detected」，病人症狀已經改善。",
        "病原核酸",
        "存在可辨認的序列",
        "可檢出的 RNA 不保證存在完整、有感染力的顆粒。持續時間與臨床意義需依病原及檢體判讀。"
      ],
      [
        "報告顯示病人血清中有針對某抗原的特異性 IgG。",
        "宿主免疫反應",
        "病人製造的抗體",
        "觀察的是宿主留下的辨識紀錄。單次 IgG 陽性通常無法精確定出感染日期，也不必然代表當下有症狀。"
      ]
    ],
    "links": "<a href=\"https://www.cdc.gov/c-diff/hcp/diagnosis-testing/\" target=\"_blank\" rel=\"noopener\">CDC · 困難梭菌檢驗</a>　<a href=\"https://www.ncbi.nlm.nih.gov/books/NBK7627/toc/\" target=\"_blank\" rel=\"noopener\">NCBI · 醫學微生物學</a>"
  },
  "2": {
    "title": "把細菌表面和宿主反應畫在同一張圖",
    "p1": "先由內往外看。典型革蘭氏陰性菌的薄肽聚醣外還有外膜，其外層可見 LPS。Lipid A 是膜上的脂質錨，外接核心醣與向外延伸的 O 抗原。三者位在同一分子，考題卻常分別問發炎訊號、結構連接與抗原差異。",
    "p2": "宿主的先天免疫系統能藉包括 CD14、MD-2 與 TLR4 在內的分子辨識 LPS，促進發炎訊息。相對地，莢膜常牽涉吞噬清除，肽聚醣則支撐細胞形狀。背「外層有一個東西」不夠，先問它會改變宿主哪一步。",
    "intro": "同一個細菌示意圖有三個箭頭。請把題幹功能配到最直接的結構。",
    "rows": [
      [
        "箭頭指向外膜上和 TLR4／MD-2 辨識最相關的 LPS 脂質區。",
        "Lipid A",
        "內毒素活性",
        "核心醣負責銜接，O 抗原變化常用來區別血清型。典型內毒素誘發發炎的重點落在脂質區。"
      ],
      [
        "箭頭指向菌體外圍的一層物質。脾臟功能欠佳時，這一群菌引起的侵襲性感染特別值得注意。",
        "莢膜",
        "調理與吞噬",
        "有莢膜的細菌清除較依賴調理與脾臟吞噬功能。革蘭氏陽性與陰性菌都可能有莢膜。"
      ],
      [
        "箭頭指向由 NAG、NAM 交替排列，再透過短肽交聯的網。",
        "肽聚醣",
        "細胞壁力學支撐",
        "醣鏈形成骨架，肽鏈將骨架連起來。其功能與 LPS 的發炎訊號、莢膜的吞噬問題分開。"
      ]
    ],
    "links": "<a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC3117407/\" target=\"_blank\" rel=\"noopener\">NCBI · 先天免疫辨識</a>　<a href=\"https://www.cdc.gov/pneumococcal/about/\" target=\"_blank\" rel=\"noopener\">CDC · 肺炎鏈球菌</a>"
  },
  "3": {
    "title": "同樣寫著「抑制合成」，消失的是哪個成品？",
    "p1": "先分清楚三個層級。核糖體把胺基酸接成蛋白，細胞壁則需要將肽聚醣的材料接成網，分枝桿菌外層又有特殊的脂質與醣結構。題目出現 peptide 時，很容易誤把含短肽的細胞壁當成正在轉譯的蛋白。",
    "p2": "以兩個常見的考題敘述比較。「結合末端 D-Ala-D-Ala」是在說細胞壁前驅物。「結合 50S 並影響起始複合體」則指向蛋白合成。這些都是靶點分類，不能從同類別直接推出臨床適用性，更不能拿兩個藥物的濃度數字直接比較效果。",
    "intro": "把藥名遮住，只根據題目描述的直接作用位置辨識。",
    "rows": [
      [
        "題目描述藥物與大次單元相關，妨礙正常轉譯起始複合體形成。",
        "Linezolid",
        "核糖體 50S",
        "關鍵字是轉譯起始。即使最終細胞壁相關蛋白也會變少，直接作用對象仍是蛋白合成機器。"
      ],
      [
        "題目寫的是結合細胞壁前驅物末端的 D-Ala-D-Ala。",
        "Vancomycin",
        "結合材料末端",
        "與直接結合 PBP 的 β-內醯胺類分開記。兩者都干擾細胞壁，但直接結合對象不同。"
      ],
      [
        "題目描述的是分枝桿菌細胞壁中的 mycolic acid 合成受影響。",
        "Isoniazid",
        "分枝菌酸",
        "若考的是 arabinogalactan 的相關步驟，則要改想 ethambutol。先看產物名稱再決定類別。"
      ]
    ],
    "links": "<a href=\"https://ncbi.nlm.nih.gov/books/NBK539793/\" target=\"_blank\" rel=\"noopener\">NCBI · Linezolid</a>　<a href=\"https://www.ncbi.nlm.nih.gov/books/NBK7627/toc/\" target=\"_blank\" rel=\"noopener\">NCBI · 醫學微生物學</a>"
  },
  "4": {
    "title": "上呼吸道症狀結束後，為什麼會出現新的病？",
    "p1": "把時間線分成當下的局部感染、短期的全身效應與數週後的免疫反應。喉嚨痛後有移動性大關節炎和心臟炎，重點是交叉免疫反應。反之，出現茶色尿、水腫與低 C3，則把線索放在腎小球的免疫性發炎。",
    "p2": "若仍在急性肺炎階段，題目卻給 α 溶血、catalase 陰性、莢膜，應先辨認當下的致病菌。這和數週後才發病的免疫併發症是兩種問法。特別注意咽炎和皮膚感染在經典考題中的差別，以及現在發作的器官。",
    "intro": "都提到鏈球菌。選出最符合整組線索的情境。",
    "rows": [
      [
        "學童咽炎數週後，膝痛改善又換成踝關節痛，同時出現新心雜音。",
        "急性風濕熱",
        "移動性關節炎與心臟炎",
        "先前感染引發的交叉免疫反應可傷及心臟。這組線索的核心是感染後的時間差和器官組合。"
      ],
      [
        "膿痂疹好轉後出現眼皮水腫、茶色尿、紅血球圓柱與低 C3。",
        "鏈球菌感染後腎炎",
        "腎小球與補體",
        "皮膚或咽部感染後均可出現。若血尿與咽炎幾乎同步、補體正常，還要考慮 IgA 腎病變。"
      ],
      [
        "發燒、咳嗽與肺葉實變同時存在，題目給有莢膜、α 溶血的革蘭氏陽性雙球菌。",
        "肺炎鏈球菌肺炎",
        "當下的器官感染",
        "雙球菌外觀加上莢膜與肺炎支持此選項。不能只憑 α 溶血就排除其他鏈球菌，仍要合併部位與疾病型態。"
      ]
    ],
    "links": "<a href=\"https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/post-streptococcal-glomerulonephritis.html\" target=\"_blank\" rel=\"noopener\">CDC · 鏈球菌感染後腎炎</a>　<a href=\"https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/diagnosing-acute-rheumatic-fever.html\" target=\"_blank\" rel=\"noopener\">CDC · 風濕熱</a>　<a href=\"https://www.cdc.gov/pneumococcal/about/\" target=\"_blank\" rel=\"noopener\">CDC · 肺炎鏈球菌</a>"
  },
  "5": {
    "title": "無力與痙攣，哪一種訊號消失了？",
    "p1": "正常神經肌肉接點需要運動神經釋出乙醯膽鹼，讓肌肉去極化並收縮。中樞與脊髓內的抑制性神經元則限制運動神經活動。兩個位置若各自減少傳遞物釋放，結果恰好相反。先畫出訊號原本是興奮還是抑制，便能解釋為什麼一個鬆、一個緊。",
    "p2": "若題目談的是腹瀉，還要重新確認受影響的器官。抗生素使用後的結腸發炎與神經接點異常沒有同一套定位。這一章最有用的記法是把症狀先翻譯成「運動輸出不足、失去抑制、腸黏膜受傷」三類，再選疾病。",
    "intro": "三名病人的關鍵都是功能喪失。先判斷喪失的是哪一種功能。",
    "rows": [
      [
        "嬰兒先有便祕，接著吸吮無力、哭聲微弱、全身鬆軟。",
        "嬰兒肉毒桿菌症",
        "周邊膽鹼性傳遞減少",
        "顱神經相關表現合併低張力提示周邊運動傳遞受影響。蜂蜜暴露可作為線索，但沒有該病史仍不能排除。"
      ],
      [
        "病人牙關緊閉，輕微刺激就誘發疼痛性全身痙攣。",
        "破傷風",
        "抑制性訊號減少",
        "失去抑制後，運動神經元較容易過度放電，因此表現為僵硬與痙攣。把抑制性神經元和肌肉末梢分開就能推到答案。"
      ],
      [
        "住院期間使用抗生素後頻繁水瀉，伴下腹痛，題目另給偽膜性結腸炎。",
        "困難梭菌感染",
        "腸黏膜發炎",
        "病程和器官都指向結腸。若只給無症狀者的核酸陽性，需要再區別定殖，不能直接套用這個病例。"
      ]
    ],
    "links": "<a href=\"https://www.cdc.gov/botulism/hcp/clinical-overview/infant-botulism.html\" target=\"_blank\" rel=\"noopener\">CDC · 嬰兒肉毒桿菌症</a>　<a href=\"https://www.cdc.gov/tetanus/hcp/clinical-overview/\" target=\"_blank\" rel=\"noopener\">CDC · 破傷風</a>　<a href=\"https://www.cdc.gov/c-diff/hcp/diagnosis-testing/\" target=\"_blank\" rel=\"noopener\">CDC · 困難梭菌檢驗</a>"
  },
  "6": {
    "title": "「喘」這個字無法告訴你病灶在哪裡",
    "p1": "若狹窄發生在胸腔外上呼吸道，吸氣時局部腔內壓下降，可使原有狹窄更明顯，產生吸氣性喉鳴（stridor）。這和小支氣管狹窄常見的呼氣性咻咻聲（wheeze）不同。先把症狀翻譯成解剖位置，再去配病原。",
    "p2": "Hib 的經典會厭炎題幹會把吸氣聲、吞嚥困難與流口水放在一起。Hib 也能引起腦膜炎，與肺炎鏈球菌、腦膜炎雙球菌都可見莢膜。疫苗接種已改變實際流行病學，考題的典型組合無法單獨確定臨床病原。",
    "intro": "三人都有急性症狀，哪個解剖部位最能解釋題幹？",
    "rows": [
      [
        "小孩高燒、不肯吞口水，吸氣時出現高音，影像描述會厭腫脹。",
        "聲門上方",
        "吸氣性阻塞",
        "吞嚥困難與吸氣性喉鳴指向上呼吸道。此題有直接的會厭影像線索，經典細菌性病原包括 Hib。"
      ],
      [
        "發燒合併胸膜性胸痛，局部支氣管呼吸音，影像有肺葉實變與 air bronchogram。",
        "肺泡腔",
        "空氣被滲出物取代",
        "周圍肺泡變白，仍含氣的支氣管形成對比。它支持實質病灶，尚無法靠影像指定是哪一種細菌。"
      ],
      [
        "高燒、頭痛、頸部僵硬，另有紫斑，曾有反覆奈瑟氏菌感染。",
        "腦膜及全身循環",
        "腦膜刺激與侵襲性病程",
        "這組表現需考慮侵襲性腦膜炎雙球菌疾病。反覆感染的宿主線索也可連回免疫學第 4 章的終末補體。"
      ]
    ],
    "links": "<a href=\"https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-8-haemophilus-influenzae.html\" target=\"_blank\" rel=\"noopener\">CDC · Hib</a>　<a href=\"https://www.cdc.gov/meningococcal/risk-factors/\" target=\"_blank\" rel=\"noopener\">CDC · 腦膜炎雙球菌風險</a>"
  },
  "7": {
    "title": "同一個消化道，哪一段生理功能出了問題？",
    "p1": "胃部症狀若伴隨尿素呼氣試驗，先追的是尿素裡的碳。胃內尿素酶反應可產生二氧化碳，經吸收後由肺呼出。若主訴換成急性腹瀉，就要分清腸腔中是水和電解質分泌增加，還是黏膜已受損、紅血球和發炎細胞進入腸腔。",
    "p2": "血便後若腹部症狀緩解，病人反而蒼白、尿少，不應只用脫水解釋。微小血管內皮受傷後，紅血球通過受影響血管而破裂，血小板被消耗，腎臟功能也可能惡化。把三個變化放在同一個病理過程，比拆開背三個數字更有用。",
    "intro": "症狀都從腹部開始。根據後續線索選最直接的機轉。",
    "rows": [
      [
        "上腹痛病人接受標記尿素呼氣試驗，吐氣中標記的二氧化碳增加。",
        "胃內尿素分解",
        "追蹤的是尿素中的碳",
        "本題將酵素活性連到幽門螺旋桿菌。分解時也會形成氨，但呼氣讀的是標記 CO₂。"
      ],
      [
        "大量無血水瀉、糞便滲透間隙低，禁食後仍持續，沒有顯著腸黏膜發炎線索。",
        "腸道淨分泌增加",
        "水分跟隨電解質",
        "分泌型腹瀉可在沒有大量未吸收溶質時持續。這是在判讀生理型態，單靠水瀉還無法指定細菌或病毒。"
      ],
      [
        "血便後出現碎裂紅血球、血小板低與 creatinine 上升。",
        "血栓性微血管病變",
        "溶血性尿毒症候群",
        "腸道病程後的微血管性溶血、血小板減少與急性腎損傷，支持典型 HUS 的考題方向。單純低血容量難以解釋碎裂紅血球。"
      ]
    ],
    "links": "<a href=\"https://www.msdmanuals.com/professional/gastrointestinal-disorders/gastritis-and-peptic-ulcer-disease/helicobacter-pylori-infection\" target=\"_blank\" rel=\"noopener\">MSD · 幽門螺旋桿菌</a>　<a href=\"https://www.cdc.gov/ecoli/signs-symptoms/hus.html\" target=\"_blank\" rel=\"noopener\">CDC · HUS</a>"
  },
  "8": {
    "title": "把免疫記憶和器官疾病分成兩欄",
    "p1": "TST 看到的是已致敏 T 細胞引起的延遲型反應，BCG 接種史會讓某些結果較難歸因。IGRA 也看 T 細胞反應，但使用的抗原在 BCG 中缺如，因此較不受 BCG 影響。這是抗原選擇帶來的差別，兩者都在觀察宿主。",
    "p2": "一個人可以對結核相關抗原有免疫記憶，卻沒有當下活動性疾病。反過來，免疫抑制者的免疫反應可能不足。若題幹問有沒有活動性肺病，就需要病史、影像與病原學等不同層次的資料。檢驗名稱中有「陽性」，也要先問陽性的是誰的訊號。",
    "intro": "同一名有 BCG 接種史的受試者，醫師可能依序面對三個不同問題。",
    "rows": [
      [
        "皮內抗原引起局部延遲反應，題目問應關注硬結而非單看紅斑的是哪種檢查。",
        "TST",
        "皮膚中的細胞免疫",
        "硬結反映局部細胞募集及發炎。BCG 與部分非結核分枝桿菌可影響特異性。"
      ],
      [
        "希望以較不受 BCG 影響的方式評估對結核相關抗原的免疫反應。",
        "IGRA",
        "特定抗原與 IFN-γ",
        "讀出的是宿主細胞釋放的 IFN-γ，不能據此估計病人肺部當下有多少病原。"
      ],
      [
        "已有免疫反應陽性，現在要判斷持續咳嗽、體重下降是否代表活動性肺結核。",
        "活動性疾病評估",
        "症狀、影像與病原學",
        "再做一次相似的免疫記憶測試仍無法解開活動性問題。疾病判斷還需要其他層次的證據。"
      ]
    ],
    "links": "<a href=\"https://www.cdc.gov/tb/testing/blood-test.html\" target=\"_blank\" rel=\"noopener\">CDC · IGRA</a>"
  },
  "9": {
    "title": "先分辨三種任務：接觸細胞、讀取訊息、包裝基因體",
    "p1": "看病毒圖時，先從最外面往裡讀。有套膜病毒外層可見醣蛋白，無套膜病毒直接暴露蛋白殼。只有露在外面的部分容易在完整顆粒接觸細胞時被宿主受體或抗體辨識。基質蛋白常在套膜內側，核心蛋白則與基因體更接近。",
    "p2": "進入細胞後問題就變了。核糖體需要能讀的 mRNA，並不直接認得所有形式的病毒基因體。因此題目若從「附著」換成「蛋白質從何而來」，先把答案從外層結構移到訊息分子。若問「哪個結構包住核酸」，再回到顆粒本身。",
    "intro": "請根據問題所在的層次選答案。每一個選項都是真實存在的分子或結構。",
    "rows": [
      [
        "有套膜病毒示意圖中，抗體結合顆粒最外側突起，影響它與細胞表面接觸。",
        "表面醣蛋白",
        "顆粒外側的辨識",
        "外露的醣蛋白常參與受體辨識。這個位置可以被抗體直接接觸，不能推廣成所有無套膜病毒也有膜上突起。"
      ],
      [
        "題目問所有病毒製造蛋白質時，宿主核糖體直接讀取的訊息形式。",
        "mRNA",
        "轉譯的直接模板",
        "基因體可以是不同形式的核酸，但核糖體讀取的是 mRNA。問直接讀取時，不要停在基因體分類。"
      ],
      [
        "示意圖去掉脂質套膜後，仍可辨認出由重複蛋白次單元構成、包裹核酸的外殼。",
        "Capsid",
        "蛋白殼",
        "蛋白殼和核酸合稱 nucleocapsid。脂質套膜是另一層，缺少套膜仍可有蛋白殼。"
      ]
    ],
    "links": "<a href=\"https://www.ncbi.nlm.nih.gov/sites/books/NBK8174/\" target=\"_blank\" rel=\"noopener\">NCBI · 病毒結構</a>"
  },
  "10": {
    "title": "都像單核球增多症，怎麼解釋不同的抗體組合？",
    "p1": "一位大學生發燒、咽痛、後頸淋巴結腫大，血抹片見異型淋巴球。EBV 經典上涉及 B 細胞，但抹片上許多顯眼的異型淋巴球其實是反應性 T 細胞。問「病毒相關細胞」與問「病人動員哪些效應細胞」時，答案可以不同。",
    "p2": "血清學再增加時間資訊。VCA IgM 偏早，VCA IgG 可長期存在，EBNA 抗體一般較晚出現。既往感染者可能在另一個疾病發作時仍有陽性 IgG。因此要先判斷這組標記是否支持近期初次感染，再問症狀能不能歸因給它。",
    "intro": "將年齡和抗體出現順序一起讀，不靠一個陽性作答。",
    "rows": [
      [
        "近期發燒咽痛，VCA IgM 與 IgG 陽性，EBNA 抗體尚未出現。",
        "近期初次 EBV 感染",
        "早期標記先出現",
        "IgM 已可檢出、較晚的 EBNA 仍陰性，搭配症狀最符合此選項。孤立的 VCA IgG 沒有這麼好的時間定位能力。"
      ],
      [
        "健康成人 VCA IgG、EBNA IgG 陽性，VCA IgM 陰性。",
        "既往 EBV 感染",
        "長期保留的抗體",
        "這組標記可在多年後留下。即使今天剛好喉嚨痛，也無法單靠它證明這次症狀由急性 EBV 造成。"
      ],
      [
        "新生兒有小頭、腦室周圍鈣化與感音性聽損，題目希望區分疱疹病毒。",
        "先天性 CMV 感染",
        "胎兒期受影響",
        "先天 CMV 與聽損的關聯是關鍵。若只有聽損，仍有遺傳與其他感染可能，不能靠單一症狀確診。"
      ]
    ],
    "links": "<a href=\"https://www.cdc.gov/epstein-barr/php/laboratories/\" target=\"_blank\" rel=\"noopener\">CDC · EBV 血清學</a>　<a href=\"https://www.cdc.gov/cytomegalovirus/congenital-infection/hearing-loss.html\" target=\"_blank\" rel=\"noopener\">CDC · 先天性 CMV</a>"
  },
  "11": {
    "title": "同樣是病毒性腸胃炎，先找群聚型態和年齡",
    "p1": "題幹先給嘔吐、水瀉，能排除的其實不多。加入「同船多位成人幾乎同時不舒服，兩三天內改善」才讓諾羅病毒的解釋力增加。若換成嬰幼兒發燒後連續數天水瀉且脫水明顯，就要重新評估輪狀病毒等病因。",
    "p2": "病人年齡只能改變可能性，不能當成絕對條件。再看題目是否給了分節、雙股或有無套膜等結構線索。分節不只出現在流感病毒，輪狀病毒也有分節基因體。真正拉開兩者的是核酸形式與主要臨床表現。",
    "intro": "每題先選病原，再想出最能排除另一個選項的條件。",
    "rows": [
      [
        "郵輪上多名旅客突然嘔吐、水瀉，多數兩三天恢復，題幹補充無套膜正股 RNA。",
        "諾羅病毒",
        "短病程群聚",
        "群聚、各年齡可發病、短病程和正股 RNA 能彼此支持。單一幼兒腹瀉也可能由它造成。"
      ],
      [
        "未接種相關疫苗的幼兒發燒、嚴重水瀉與脫水。題目給分節雙股 RNA。",
        "輪狀病毒",
        "分節且雙股",
        "嚴重幼兒胃腸炎提供情境，雙股 RNA 才是此處最強的分類線索。不能只看分節就選流感。"
      ],
      [
        "冬季多人急性發燒、肌痛、乾咳，題幹給有套膜、分節負股 RNA。",
        "流感病毒",
        "呼吸道與負股 RNA",
        "分節和負股必須一起看。三個選項中，這組結構最符合流感。肌痛和發燒本身都不具有單一病原特異性。"
      ]
    ],
    "links": "<a href=\"https://www.cdc.gov/norovirus/about/index.html\" target=\"_blank\" rel=\"noopener\">CDC · 諾羅病毒</a>　<a href=\"https://www.cdc.gov/rotavirus/about/index.html\" target=\"_blank\" rel=\"noopener\">CDC · 輪狀病毒</a>"
  },
  "12": {
    "title": "遇到發燒與皮疹，改問發生在病程哪一天",
    "p1": "旅遊地與蚊蟲接觸只是第一層。若發燒逐漸緩解後反而腹痛、持續嘔吐，血比容上升且血小板下降，必須把血漿滲漏列入考慮。血比容描述紅血球占血液的比例，血漿離開血管時，即使紅血球總量沒有增加，比值也能升高。",
    "p2": "若題目把發燒皮疹放在孕期，要把母體症狀與胎兒影響分開。母體很輕微的感染也可能影響發育。讀新生兒資料時，先找腦部、眼、耳和心臟的組合，再回推病原。單有小頭或聽損會遇到不只一個答案。",
    "intro": "以下都是典型教學情境。依照病程或受影響器官，挑選最吻合的選項。",
    "rows": [
      [
        "高燒數日後退燒，卻出現持續腹痛、嘔吐、血比容上升與血小板快速下降。",
        "登革熱伴警示徵象",
        "退燒附近的血漿滲漏",
        "退燒附近可能進入危險期。單次血比容偏高也可能是脫水，需結合趨勢、症狀與循環狀態判斷。"
      ],
      [
        "孕期有相關流行區暴露，新生兒嚴重小頭、腦皮質發育異常及皮質下鈣化，伴關節攣縮。",
        "先天性茲卡病毒症候群",
        "腦部發育受損",
        "這一組發育異常較支持先天茲卡。先天 CMV 也可有小頭和鈣化，實際鑑別仍需額外資料。"
      ],
      [
        "孕期曾出現皮疹，新生兒有白內障、開放性動脈導管及感音性聽損。",
        "先天性德國麻疹症候群",
        "眼、心、耳的組合",
        "先天性德國麻疹常考眼部病灶、先天性心臟病與聽損。這是先天感染的對照，無須假設母體曾被蚊蟲叮咬。"
      ]
    ],
    "links": "<a href=\"https://www.cdc.gov/dengue/hcp/clinical-signs/\" target=\"_blank\" rel=\"noopener\">CDC · 登革熱病程</a>　<a href=\"https://www.cdc.gov/surv-manual/php/table-of-contents/chapter-15-congenital-rubella-syndrome.html\" target=\"_blank\" rel=\"noopener\">CDC · 先天性德國麻疹</a>"
  },
  "13": {
    "title": "先畫出抗原，再判斷抗體來源",
    "p1": "HBsAg 是表面抗原，anti-HBs 針對表面抗原，total anti-HBc 則反映對核心抗原的抗體。常規 B 肝疫苗提供表面抗原，因此單靠接種可以出現 anti-HBs，卻不能解釋核心抗體。先問「有沒有接觸核心」，比把所有抗體陽性都讀成有保護力更可靠。",
    "p2": "如果只看到 anti-HBc 陽性，可能性包括遠期感染後表面抗體下降、偽陽性或隱匿感染等。若題幹提到近期黃疸和 IgM anti-HBc，再考慮急性感染空窗期。IgM 也可在慢性感染急性發作時出現，病史和時間仍很重要。",
    "intro": "三項標記均按 HBsAg、total anti-HBc、anti-HBs 排列。假設沒有近期被動抗體干擾。",
    "rows": [
      [
        "三項依序為陰性、陰性、陽性，有完整疫苗接種紀錄。",
        "疫苗後免疫",
        "只有表面抗體",
        "表面抗體可以由疫苗引起。核心抗體陰性使既往自然感染的解釋較弱。"
      ],
      [
        "三項依序為陰性、陽性、陽性，無目前肝炎症狀。",
        "既往感染後恢復",
        "有核心和表面抗體",
        "表面抗原已陰性，核心抗體留下自然感染的線索。這類病史在未來接受強免疫抑制時仍有意義。"
      ],
      [
        "三項依序為陽性、陽性、陰性，七個月前亦記錄到 HBsAg 陽性。",
        "慢性 HBV 感染",
        "表面抗原持續存在",
        "關鍵是持續超過六個月。若只有今天這一次報告，還要區分急性與慢性，病毒量與肝臟發炎程度也需另外評估。"
      ]
    ],
    "links": "<a href=\"https://www.cdc.gov/hepatitis-b/hcp/diagnosis-testing/\" target=\"_blank\" rel=\"noopener\">CDC · B 肝檢驗</a>"
  },
  "14": {
    "title": "先找皮膚病灶所在的組織層次",
    "p1": "皮癬菌常侵犯富含角蛋白的角質層、毛髮或指甲。因此從足趾縫脫屑、頭皮斷髮到指甲增厚，雖然外觀差很多，可能共享組織偏好。若病灶位在潮濕皺褶、周圍有衛星丘疹或膿疱，則要把念珠菌放入比較。",
    "p2": "軀幹多發深淺色斑和細小糠狀鱗屑則常連到 Malassezia。中文都可能有「癬」字，但變色糠疹與皮癬菌感染分屬不同類群。最後把位置、分布與題目所給形態合併，避免只靠病名中的一個字選答案。",
    "intro": "同樣是皮膚的真菌相關病變，哪個類群最符合？",
    "rows": [
      [
        "軀幹有多發色素變淡與變深的斑，輕刮可見細屑，題圖描述短菌絲和圓形酵母群。",
        "Malassezia",
        "變色糠疹",
        "短菌絲與成群酵母加上軀幹色斑，比單憑色素減少更有鑑別力。色素恢復也可能晚於其他症狀改善。"
      ],
      [
        "小孩頭皮局部脫屑、斷髮和斑片性落髮，題幹指出病灶與毛幹角蛋白相關。",
        "皮癬菌",
        "頭癬與毛髮",
        "角蛋白組織受侵犯是核心。若病灶光滑、沒有脫屑，需重新考慮圓形禿等其他原因。"
      ],
      [
        "皮膚皺褶大片潮紅，邊緣散見衛星膿疱，題幹描述出芽酵母與假菌絲。",
        "Candida",
        "皺褶與衛星病灶",
        "潮濕皺褶加上衛星病灶有助於區分。念珠菌也可能是常在菌，單純發現其存在仍要與症狀對照。"
      ]
    ],
    "links": "<a href=\"https://www.cdc.gov/ringworm/hcp/clinical-overview/index.html\" target=\"_blank\" rel=\"noopener\">CDC · 皮癬菌</a>　<a href=\"https://www.ncbi.nlm.nih.gov/sites/books/NBK537323/\" target=\"_blank\" rel=\"noopener\">NCBI · Griseofulvin</a>"
  },
  "15": {
    "title": "同樣是免疫低下，哪一種防線最弱？",
    "p1": "長期嗜中性球低下使清除侵入性黴菌的能力下降，題幹若再給肺結節、血管侵犯或組織壞死，可先往侵襲性黴菌病想。若主要是 T 細胞免疫缺損，逐漸加重的乾咳、活動喘與瀰漫性肺部變化，肺囊蟲肺炎就值得比較。",
    "p2": "組織形態是另一條證據。較細且常見中隔的菌絲和寬大、帶狀、少中隔的菌絲可幫助區分類群，但切片方向、組織破壞和其他黴菌都會干擾判讀。不要讓一個分枝角度取代整份病史，也不能用它直接指定菌種。",
    "intro": "把宿主、器官和形態當成三條相互核對的證據。",
    "rows": [
      [
        "長期嗜中性球低下，肺部結節附近有出血，組織描述較細、有中隔、常呈銳角分枝的菌絲。",
        "侵襲性麴菌病",
        "肺部血管侵犯",
        "宿主風險、病灶和典型形態一致。其他透明菌絲真菌也可能相似，病理外觀只能支持優先方向。"
      ],
      [
        "糖尿病酮酸中毒病人有鼻竇與眼眶病灶、局部壞死，題圖為寬大不規則且少中隔的菌絲。",
        "毛黴菌病",
        "鼻竇眼眶與壞死",
        "寬而帶狀、少中隔是較穩定的教學線索。血管侵犯與缺血可連起黑色壞死和快速的局部組織破壞。"
      ],
      [
        "嚴重 CD4 T 細胞缺損，數週逐漸加重乾咳與呼吸困難，影像兩側瀰漫性毛玻璃狀陰影。",
        "肺囊蟲肺炎",
        "細胞免疫與瀰漫病灶",
        "這組線索較符合 Pneumocystis jirovecii 肺炎。毛玻璃影本身並不專一，需和宿主風險及病程合併解讀。"
      ]
    ],
    "links": "<a href=\"https://www.cdc.gov/mucormycosis/hcp/clinical-overview/\" target=\"_blank\" rel=\"noopener\">CDC · 毛黴菌病</a>　<a href=\"https://www.cdc.gov/aspergillosis/hcp/clinical-overview/index.html\" target=\"_blank\" rel=\"noopener\">CDC · 麴菌病</a>　<a href=\"https://www.cdc.gov/pneumocystis-pneumonia/about/\" target=\"_blank\" rel=\"noopener\">CDC · 肺囊蟲肺炎</a>"
  },
  "24": {
    "intro": "三份報告都顯示正常蛋白減少。請根據最早出現異常的層次，選出最符合的原因。",
    "rows": [
      [
        "新生 RNA 總量正常，成熟 RNA 多了一段原本位於兩個外顯子中間的序列。",
        "剪接異常",
        "保留內含子",
        "若保留下來的是原本應被移除的內含子，先找供體、受體或分支點的辨識問題。是否造成讀框位移要另外看長度與位置。"
      ],
      [
        "各外顯子的接合點正常，編碼序列未變，RNA 在 3′ UTR 較遠處才接上 A 尾。",
        "切割位置改變",
        "下游切點被使用",
        "接合點已經正確，差別在最後一段。先分辨 3′ UTR 變長與 poly(A) 尾本身變長，前者仍有基因組編碼的序列。"
      ],
      [
        "新生與成熟 RNA 量均正常，5′ 帽存在，胞質內能結合帽並招募核糖體的因子活性卻很低。",
        "轉譯起始受阻",
        "讀取帽的機器不足",
        "帽已加好，缺的是後來利用它的蛋白。核糖體上不去可以讓蛋白減量，無須假設 DNA 或 RNA 本身較短。"
      ]
    ]
  },
  "25": {
    "intro": "三個病例都涉及分泌路徑。依序想像貨物進入內質網、通過品質檢查、被送到指定位置。",
    "rows": [
      [
        "胞質中偵測到仍帶訊號肽的前驅蛋白，沒有典型的腔內加工，分泌量低。",
        "進入 ER 受阻",
        "尚未進入加工區室",
        "疏水訊號肽的辨識與轉位是較早的共同需求。單純高基氏體分選異常通常不會抹去所有 ER 加工痕跡。"
      ],
      [
        "蛋白有初步 N 型醣鏈，與內質網伴護蛋白長時間結合，最後進入蛋白酶體。",
        "折疊品管滯留",
        "先進入再移出",
        "初步醣基化表示鏈已接觸腔內機器。持續折疊失敗可經 ERAD 返回胞質降解，因此終點在胞質不能反推它從未進入 ER。"
      ],
      [
        "多種水解酶在血漿活性高，細胞內卻有難以降解的物質堆積。",
        "高基氏體分選失誤",
        "多種酵素走錯路",
        "多個獨立酵素一起被送出細胞，指向共享的 M6P 標記或分選步驟。單一酵素的催化位點變異很難解釋整群改變。"
      ]
    ]
  },
  "26": {
    "intro": "每例左到右依序比較新生 RNA、成熟 RNA、蛋白量及總活性。數字均為正常對照的百分比，假設量測可比且已達穩態。",
    "rows": [
      [
        "甲為 30%、30%、30%、30%。基因拷貝數正常。",
        "轉錄輸入減少",
        "新生 RNA 已低",
        "最早的差異在新生 RNA，往後等比例下降。單看蛋白低不能推論轉譯有缺陷，這組資料也尚不能區分順式與反式原因。"
      ],
      [
        "乙為 100%、25%、25%、25%。",
        "成熟或穩定性異常",
        "新生正常、成熟減少",
        "合成輸入存在，但成熟產物變少。兩者之間有加工和降解，仍需更多證據才能判定是哪一步。"
      ],
      [
        "丙為 100%、100%、100%、20%。",
        "單位蛋白活性低",
        "量夠、功能低",
        "相同蛋白量只能提供五分之一的總活性。催化位點、必要修飾與輔因子都值得考慮，不能直接把特定基因變異當成唯一原因。"
      ]
    ]
  },
  "27": {
    "intro": "假設刺激位置明確、只有一處主要缺陷，最終都量同一種受質的磷酸化。請找出最靠近故障的區段。",
    "rows": [
      [
        "配體刺激無效。直接啟動 adenylyl cyclase 能恢復 cAMP 與受質磷酸化。",
        "受體或 Gs 偶聯",
        "繞過受體後恢復",
        "cyclase 仍能工作，下游也能回應。只靠這一組結果無法在受體數量、結合與 Gs 偶聯之間再細分。"
      ],
      [
        "配體及直接刺激 cyclase 都無法累積 cAMP。直接啟動 PKA 則有效。",
        "cAMP 生成或清除",
        "PKA 以下可運作",
        "看到 cAMP 低，要同時想合成太少或清除太快。能直接救回 PKA 反應，表示至少有可用的受質與催化能力。"
      ],
      [
        "配體讓 cAMP 正常上升，PKA 活性也正常，指定受質仍不帶磷酸。",
        "受質或其去磷酸化",
        "上游訊號完整",
        "量到的磷酸化是加上與移除的淨結果。受質缺少辨識位置或相關磷酸酶過強都可使終點偏低。"
      ]
    ]
  },
  "28": {
    "intro": "先用器官位置推測缺乏，再看哪一條反應能獨立支持。假設腎功能正常且每例只有一項主要缺乏。",
    "rows": [
      [
        "大球性貧血，末端迴腸病史，homocysteine 與 MMA 都升高。",
        "維生素 B12",
        "兩條反應同時受影響",
        "甲基轉移與粒線體重排都需要 B12。迴腸線索再提供獨立支持，單純葉酸缺乏通常無法解釋第二條受阻。"
      ],
      [
        "大球性貧血，飲食中長期缺少新鮮蔬菜，homocysteine 高而 MMA 正常，血中葉酸低。",
        "葉酸",
        "一碳單位供應受限",
        "葉酸不足可影響 dTMP 與嘌呤供應，卻不直接參與 methylmalonyl-CoA 的重排。沒有神經症狀本身不足以排除 B12 缺乏。"
      ],
      [
        "小球性貧血，轉鐵蛋白飽和度偏低、ferritin 明顯低且總鐵結合能力上升。",
        "鐵",
        "血基質原料不足",
        "先辨認細胞較小，再看儲存和運輸。鐵庫減少、可結合位置增多，使飽和度下降，這與核酸合成變慢造成的大球性改變不同。"
      ]
    ]
  },
  "29": {
    "intro": "三例都在空腹時低血糖。把脂肪組織視為供應端，肝臟視為轉換端，觀察替代燃料能否增加。",
    "rows": [
      [
        "游離脂肪酸低，酮體低，胰島素在低血糖時仍偏高。",
        "脂肪動員受抑制",
        "可送往肝的原料很少",
        "胰島素抑制脂解，也抑制肝臟出糖。酮體不足可能是上游供應少造成，尚不能把它定位為粒線體酵素缺陷。"
      ],
      [
        "游離脂肪酸高，酮體卻不成比例地低，胰島素已降低。",
        "氧化或生酮受限",
        "原料多、產物少",
        "不能只看脂肪酸已釋出。肝細胞仍要送入粒線體、產生 acetyl-CoA，再經生酮路徑輸出，這三步都可能受限。"
      ],
      [
        "脂肪酸和酮體均升高，尿氮較禁食早期下降，腦利用酮體增加。",
        "已出現燃料適應",
        "替代燃料可用",
        "酮體供應增加可減少腦對葡萄糖的需求，降低肌蛋白提供生糖原料的壓力。這能描述燃料流向，仍不能單憑此判斷低血糖的確切病因。"
      ]
    ]
  }
};
  const session = new WeakMap();
  const escape = value => String(value).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  function shuffle(ids) {
    const out = ids.slice();
    for(let i=out.length-1; i>0; i--){
      const j=Math.floor(Math.random()*(i+1));
      [out[i],out[j]]=[out[j],out[i]];
    }
    return out;
  }
  function question(rows, order, index) {
    const choices=shuffle(rows.map((_,i)=>i));
    return '<div class="cc-prompt" tabindex="-1"><strong>第 '+(index+1)+' / '+order.length+' 題</strong><p>'+escape(rows[order[index]][0])+'</p></div>'+
      '<div class="cc-choices">'+choices.map(i=>'<button type="button" data-cc-pick="'+i+'">'+escape(rows[i][1])+'</button>').join('')+
      '</div><div class="cc-result" role="status"></div>';
  }
  function render(key) {
    const c=cases[key];
    const intro=c.title?'<h2 id="micro-compare" tabindex="-1" style="scroll-margin-top:85px">鑑別推理練習</h2><h3>'+escape(c.title)+'</h3><p>'+escape(c.p1)+'</p><p>'+escape(c.p2)+'</p>':'';
    return intro+'<div class="cc-panel" data-cc="'+key+'"><h3>三題情境辨析 · 自編</h3><p>'+escape(c.intro)+'</p>'+
      '<div class="cc-body">'+question(c.rows,[0,1,2],0)+'</div><small>本輪結果只留在這一頁，不列入考古快寫。</small></div>'+
      (c.links?'<details><summary>這組病例的延伸閱讀</summary><p>'+c.links+'</p></details>':'');
  }
  function review(rows, state) {
    return '<div class="cc-prompt" tabindex="-1"><strong>本輪答對 '+(state.order.length-state.missed.length)+' / '+state.order.length+' 題</strong></div>'+
      '<div class="cc-summary">'+rows.map((r,i)=>'<div><strong>'+escape(r[1])+'</strong><br>'+escape(r[2])+
      (state.missed.includes(i)?' · 本輪需再練':'')+'</div>').join('')+'</div>'+
      (state.missed.length?'<button type="button" data-cc-action="retry">只重練錯題</button>':'')+
      '<button type="button" data-cc-action="reset">三題重新練習</button>';
  }
  function handleClick(event) {
    if(event.target.closest('button[data-jump-compare]')){
      const target=document.getElementById('micro-compare');
      if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'start'});}
      return;
    }
    const b=event.target.closest('button[data-cc-pick],button[data-cc-action]');
    if(!b || b.disabled)return;
    const panel=b.closest('[data-cc]');
    if(!panel)return;
    const rows=cases[panel.dataset.cc].rows;
    const body=panel.querySelector('.cc-body');
    let s=session.get(panel) || {order:[0,1,2],index:0,missed:[],answered:false};
    session.set(panel,s);
    if(b.dataset.ccPick !== undefined){
      if(s.answered)return;
      s.answered=true;
      const correct=s.order[s.index], pick=Number(b.dataset.ccPick);
      const ok=pick===correct;
      if(!ok)s.missed.push(correct);
      body.querySelectorAll('[data-cc-pick]').forEach(btn=>{
        btn.disabled=true;
        if(+btn.dataset.ccPick===correct)btn.classList.add('cc-right');
        else if(btn===b)btn.classList.add('cc-wrong');
      });
      const info=body.querySelector('.cc-result');
      info.innerHTML='<strong>'+(ok?'答對了':'再想一下，答案是')+' · '+escape(rows[correct][1])+'</strong><p>'+escape(rows[correct][3])+'</p>'+
        (ok?'':'<p>你選的「'+escape(rows[pick][1])+'」更符合「'+escape(rows[pick][2])+'」。</p>');
      const next=document.createElement('button');
      next.type='button'; next.dataset.ccAction='next';
      next.textContent=s.index+1===s.order.length?'看本輪整理':'下一題';
      body.append(next);
      next.focus({preventScroll:true});
      return;
    }
    const act=b.dataset.ccAction;
    if(act==='next'){ s.index++; s.answered=false; }
    else { s={order:shuffle(act==='retry'?s.missed:[0,1,2]),index:0,missed:[],answered:false}; session.set(panel,s); }
    body.innerHTML=s.index===s.order.length ? review(rows,s) : question(rows,s.order,s.index);
    body.querySelector('.cc-prompt').focus();
  }
  if(typeof document!=='undefined' && document.addEventListener)document.addEventListener('click',handleClick);
  return {render,search:key=>JSON.stringify(cases[key]||{})};
})();
