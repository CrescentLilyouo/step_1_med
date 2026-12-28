window.immunologyLessons ||= {};
window.immunologyLessons[7] = [
 "受體重排與淋巴球發育",
 "7–8、15、21",
 "如果每個淋巴球的祖先拿到相同的基因，為什麼最後做出的抗體各不相同？又為什麼同一顆 B 細胞通常只保留一種主要特異性？",
 "##先分清楚三個時間點\n一名嬰兒第一次接觸某種蛋白前，體內就可能有極少數能抓住這個蛋白的 B 細胞。第一次接觸後，這些細胞才擴增。數週後再取樣，有些抗體已經能更牢固地抓住同一蛋白。三次觀察分別對應受體建立、克隆選擇與親和力成熟。若把順序倒過來，就會誤以為抗原先進來，身體才按照它的形狀設計受體。\n初始淋巴球是已經成熟、尚未遇到相應抗原的細胞。未成熟淋巴球則仍在組裝或接受篩選。初始 B 細胞有完整受體，前 B 細胞還在測試其中一條鏈。考題若只換掉一個英文前綴，所需的分子就會改變。\n|時期|主要場所|這一關要回答什麼\n|發育期|B 在骨髓，T 在胸腺|能否做出可用的受體？是否過度辨識自己？\n|成熟初始期|血液與次級淋巴器官|有沒有相符抗原和足夠活化訊號？\n|抗原刺激後|例如淋巴結生發中心|哪些 B 細胞競爭到更多抗原與協助？\n##一條抗體重鏈從哪裡來？\n第 5 章的 Y 形抗體有兩條相同重鏈和兩條相同輕鏈。每一臂的尖端由一個重鏈可變區和一個輕鏈可變區共同抓抗原。這裡要追的是每一條鏈的可變區如何形成。基因組裡預先保存許多短片段，發育中的淋巴球從中選擇並連接，形成可以轉錄的可變區編碼序列。\nV 代表 variable，D 代表 diversity，J 代表 joining。C 是 constant，編碼恆定區。大家把過程寫成 V(D)J，是因為只有部分鏈帶 D。V、D、J 都是基因片段，一個完整的 V 區常要由幾個片段合成。不要把片段 V 當成已經完成的整個可變區。\n|受體鏈|選用的片段|先後順序\n|Ig 重鏈、TCR β 鏈|V、D、J|先 D 接 J，再 V 接 DJ\n|Ig κ 或 λ 輕鏈、TCR α 鏈|V、J|直接接 V 與 J\n|TCR γ 鏈、δ 鏈|γ 用 VJ，δ 用 VDJ|屬另一條 T 細胞發育路線\n重鏈重排之後，VDJ 和下游恆定區仍有間隔。初期透過轉錄與 RNA 加工，把重排好的 VDJ 接到 μ 恆定區的訊息上。第一次重排本身沒有把整段 Cμ 剪掉。日後若改用另一重鏈恆定區，才要討論類別轉換。\n##基因怎麼接｜認位置、切開、修端、封口\n重排訊號序列（RSS）位於編碼片段旁，有保守的七核苷酸區和九核苷酸區，中間常隔 12 或 23 個鹼基對。RAG1、RAG2 組成的複合體通常把一個 12 與一個 23 的 RSS 配對，稱 12／23 規則。它限制哪些片段可以相連，還要配合基因座的排列、可接近性和其他限制，才能解釋實際順序。\n切割後要分兩種端。帶有 RSS 的訊號端較平整，通常較精確地連接。將來真正編碼受體的兩端則暫時形成髮夾狀結構。當題目問「受體多樣性增加在哪裡」，先追編碼端的命運。\n|工作|分子|如果題目交換動詞\n|辨認 RSS，啟動 DNA 切割|RAG1／2|不是最後把兩端封起來的酵素\n|結合斷端、招募修復機制|Ku70／80、DNA-PKcs|負責非同源末端接合的一部分\n|打開髮夾|Artemis 核酸酶配合 DNA-PKcs|不對稱切開後可產生突出端\n|不依模板加核苷酸|末端去氧核苷酸轉移酶 TdT|增加 N 核苷酸\n|封合處理後的斷端|DNA ligase IV 與 XRCC4 等|完成編碼接合\nP 核苷酸的 P 是 palindromic。髮夾偏一側打開，突出端按互補關係補齊，可能留下短的迴文序列。N 核苷酸則是 TdT 不靠模板加入。末端也可能先被修掉幾個鹼基。所以就算兩個細胞挑中一樣的 V、D、J，交界仍可以不同。\n##從多樣性算到 CDR3\n假想重鏈有 4 種 V、2 種 D、3 種 J 可選，輕鏈有 3 種 V、2 種 J。先忽略重排失敗和接合處變化。重鏈有 4×2×3＝24 種，輕鏈有 3×2＝6 種。若能自由配對，整個抗體有 24×6＝144 種基本組合。這是教學數字，不代表人類基因片段的實際總數。\n若輕鏈可選 κ 或 λ，先算完各自的 VJ 組合再相加，因一個典型 B 細胞通常採其中一型。重鏈與輕鏈必須合作，兩者再相乘。接合時的增刪又增加變化，這一層不能只靠片段數相乘得到。\n組成抗原結合面的 CDR1、CDR2 主要由 V 片段編碼，CDR3 跨過接合處，受選片段及末端增刪共同影響，通常最多變。增刪也可能改變閱讀框或造成提早終止。因此做出多樣性之後還必須檢查受體是否真的能被製造。\n##前 B 細胞受體｜先做出 μ 鏈，為何還不算 IgM？\n前驅 B 細胞（pro-B）在骨髓重排重鏈基因。若得到可用的 μ 重鏈，真正的 κ、λ 輕鏈此時通常尚未完成。細胞先用 VpreB 和 λ5 組成替代輕鏈。λ5 的名字有 λ，卻不能直接當成成熟 λ 輕鏈。μ 加替代輕鏈，再配上傳訊的 Igα、Igβ，形成 pre-BCR。\n這個受體測試重鏈能否組裝與傳訊。成功後，細胞取得存活和增殖訊號，抑制繼續重排重鏈。大前 B 細胞先擴增，接著小前 B 細胞重新啟用重排機制，嘗試輕鏈 VJ 接合。真正輕鏈配對後，未成熟 B 細胞表面才有完整 IgM。\n>pro-B 做重鏈 → 大 pre-B 測 μ 鏈並增殖 → 小 pre-B 做輕鏈 → 未成熟 B 表現 IgM → 過渡期 → 成熟初始 B 同時有 IgM、IgD\n若問題只說「有 μ」，可能是細胞內剛製造、也可能搭配替代鏈。若明示「表面完整 IgM、尚無明顯 IgD」，則優先選未成熟 B。能否區分 μ 重鏈與完整 IgM 是這段最常見的陷阱。\n##單一特異性與雙重類別怎麼同時成立？\n每條常染色體有父母來源的版本。一個重鏈等位基因產生可用蛋白後，成功訊號會減少另一等位基因繼續完成重排的機會，稱等位基因排除。輕鏈也有相應選擇，典型細胞只表現一種主要重、輕鏈組合。這是一個受到嚴格調控的傾向，少數雙受體細胞可例外。\n成熟 B 細胞能在同一份重排好的 VDJ 後選用 Cμ 或 Cδ，經 RNA 選擇性加工表現 IgM 和 IgD。兩者的抗原結合部位可相同，尾端類別不同。與第 6 章連起來看，HLA 倒是父母兩方共同顯性表現，讓同一細胞能展示多種胜肽。\n|題幹|先選什麼機制\n|同一細胞有 IgM、IgD|同一重排產物的 RNA 加工\n|一群細胞各有不同受體|片段選擇、接合多樣性與鏈配對\n|單一細胞通常只有一種主要特異性|等位基因排除及輕鏈選擇\n|遇抗原後從 IgM 轉為 IgG|重鏈類別轉換，另看第 10 章\n##T 細胞走一條平行路線\n從骨髓來的前驅細胞進入胸腺，Notch 訊號有助建立 T 細胞命運。一般 αβ T 細胞先在 CD4、CD8 雙陰性期嘗試 β 鏈重排。成功的 β 鏈先與替代的 pre-Tα 配對，再靠 CD3 等傳訊。β 選擇通過後會存活、增殖、減少繼續重排 β 鏈，並進入雙陽性階段。\n雙陽性胸腺細胞重排 α 鏈，表現完整 αβ TCR。皮質正向選擇測試能否適度辨識自身胜肽與 MHC。沒有足夠訊號者缺乏存活支持。能辨識 I 類者通常走向 CD8，辨識 II 類者走向 CD4。自身反應過強者可被刪除，部分則走向調節性 T 細胞。α 鏈可多次嘗試，等位基因排除不像 β 鏈那麼嚴格。\n@path\n##發育途中抓到自己怎麼辦？\n在骨髓，如果未成熟 B 細胞強烈結合多價自身抗原，可再次重排輕鏈，稱受體編輯。換掉輕鏈可以連帶改變抗原結合面。若仍有危險，可能被刪除。部分細胞持續接觸可溶性自身抗原後進入無反應狀態。這些過程是降低自身反應，不是讓對病原的抗體越抓越緊。\n對照三個字。編輯改受體，排除限制同時表現的版本，刪除則讓細胞本身死亡。若題目明確寫「仍是同一細胞、重鏈保留、重新安排輕鏈」，就不用再猜是胸腺負向選擇或生發中心突變。\n##病例定位｜只有 B 少，還是 T、B 一起少？\n嬰兒甲的成熟 B 細胞很少，T 細胞保留，數種免疫球蛋白都低。若是男嬰，母體 IgG 下降後反覆出現化膿性感染，要考慮 BTK 相關 X 聯鎖無丙種球蛋白血症。重鏈可能已經做出，但前 B 細胞往下游傳訊及發育受阻。\n嬰兒乙的 T 和 B 都極少，NK 仍在。一般 BCR 和 TCR 都要經過 RAG 介導的基因重排，NK 的典型辨識受體不靠這套機制。因此完整 RAG 功能缺失可造成 T−B−NK+ 的重度複合免疫缺陷。若再加上異常放射敏感性，應往 Artemis 等同時參與一般 DNA 修復的分子想。免疫表型只會縮小選項，無法單靠正負號斷定基因。\n?Ig 重鏈與 TCR α 鏈各需哪些片段？~重鏈先 DJ 再 VDJ，α 鏈直接 VJ。\n?兩顆細胞挑到相同片段，為什麼 CDR3 仍不同？~接合端有修短、不對稱開啟髮夾後的補齊，以及 TdT 不依模板加入的核苷酸。\n?pre-BCR 有 λ5 就表示成熟 λ 輕鏈重排成功了嗎？~沒有。λ5 與 VpreB 是替代輕鏈，先測已完成的 μ 鏈。\n?IgM、IgD 共存是否違反等位基因排除？~不違反。兩者可用相同重排的 VDJ，經 RNA 加工接到不同恆定區。\n?T 細胞在哪個階段先測 β 鏈？~雙陰性階段藉 pre-Tα 配對測試，之後進入雙陽性階段再完成 α 鏈。\n?為什麼完整 RAG 缺失時 NK 可以保留？~典型 NK 受體不需 V(D)J 重排，B 與 T 的抗原受體則共同依賴這一步。",
 [
  [
   {
    "number": 20,
    "text": "20.V(D)J重組的過程有許多蛋白參與,下列有關這些蛋白和其功能的敘述何者錯誤?\n A.RAG-1 和RAG-2:辨識recombination signal sequences(RSS)之後產生DNA斷裂\n\nB.DNA ligase IV 和XRCC4:連結DNA的斷裂點\nC.Artemis:具有nuclease activity可以打開DNA hairpin結構,產生P-nucleotide\nD.TdT:和Ku蛋白結合後,可以標記DNA的斷裂點或異常的結構\n",
    "regions": [
     {
      "page": 3,
      "rect": [
       30,
       752.86,
       569.96,
       806.92
      ]
     },
     {
      "page": 4,
      "rect": [
       30,
       28,
       569.96,
       90.71
      ]
     }
    ],
    "id": "110-2-2-20",
    "year": 110,
    "session": 2,
    "paper": 2,
    "subject": "immunology",
    "pdf": "exams/110/2/medicine-2-Q.pdf",
    "source": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=Q&code=110101&c=301&s=22&q=1&verify=step1-20261013-110101-301-22-Q",
    "query": "https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx?e=110101&y=2021",
    "answers": [
     "D"
    ],
    "answerPdf": "exams/110/2/medicine-2-M.pdf",
    "answerSource": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=M&code=110101&c=301&s=22&q=1&verify=step1-20261013-110101-301-22-M",
    "corrected": false,
    "answerVersion": "M",
    "originalAnswers": [
     "D"
    ]
   },
   "D 把斷端辨認誤安在 TdT 身上，它的招牌功能是無模板添加核苷酸。A 的 RAG 辨認 RSS 並切割。B 的 ligase IV 與 XRCC4 負責接合。C 指 Artemis 開髮夾，嚴格說 P 核苷酸還需要後續補齊。",
   2,
   "若問哪個分子增加 N 核苷酸，直接找 TdT。"
  ],
  [
   {
    "number": 21,
    "text": "21.下列有關pre-B 細胞受體(pre-B cell receptor)的敘述,何者最不適當? \n \nA.具有免疫球蛋白輕鏈之κ鏈(κ chain) \nB.可以傳遞存活訊號使pre-B 細胞繼續發育 \nC 具有Igα和Igβ兩個訊號傳遞蛋白\n\nD.可以傳遞訊號抑制免疫球蛋白重鏈(heavy chain)基因進行重組(rearrangement) \n",
    "regions": [
     {
      "page": 4,
      "rect": [
       30,
       714.86,
       570.32,
       807.04
      ]
     },
     {
      "page": 5,
      "rect": [
       30,
       28,
       570.32,
       60.76
      ]
     }
    ],
    "id": "114-2-2-21",
    "year": 114,
    "session": 2,
    "paper": 2,
    "subject": "immunology",
    "pdf": "exams/114/2/medicine-2-Q.pdf",
    "source": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=Q&code=114090&c=301&s=0102&q=1&verify=step1-20261013-114090-301-0102-Q",
    "query": "https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx?e=114090&y=2025",
    "answers": [
     "A"
    ],
    "answerPdf": "exams/114/2/medicine-2-M.pdf",
    "answerSource": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=M&code=114090&c=301&s=0102&q=1&verify=step1-20261013-114090-301-0102-M",
    "corrected": false,
    "answerVersion": "M",
    "originalAnswers": [
     "A"
    ]
   },
   "A 是不適當項。此時配的是 VpreB、λ5。B 是成功訊號提供的生存優勢。C 是 Igα、Igβ 傳訊模組。D 是重鏈已成功後的回饋抑制。",
   4,
   "若把受體換成未成熟 B 細胞表面的完整 IgM，真正 κ 鏈就有可能出現。"
  ],
  [
   {
    "number": 23,
    "text": "23.每一顆B 細胞只表現一種專一性(specificity)抗原受體,其最主要的機制為: \nA.RNA 選擇性剪接(alternative splicing) \nB.DNA 重組(rearrangement) \nC.等位基因排除(allelic exclusion) \nD.類型轉換重組(class switch recombination) \n",
    "regions": [
     {
      "page": 5,
      "rect": [
       30,
       268.43,
       587,
       374.63
      ]
     }
    ],
    "id": "115-1-2-23",
    "year": 115,
    "session": 1,
    "paper": 2,
    "subject": "immunology",
    "pdf": "exams/115/1/medicine-2-Q.pdf",
    "source": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=Q&code=115020&c=301&s=0102&q=1&verify=step1-20261013-115020-301-0102-Q",
    "query": "https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx?e=115020&y=2026",
    "answers": [
     "C"
    ],
    "answerPdf": "exams/115/1/medicine-2-S.pdf",
    "answerSource": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=S&code=115020&c=301&s=0102&q=1&verify=step1-20261013-115020-301-0102-S",
    "corrected": false,
    "answerVersion": "S",
    "originalAnswers": [
     "C"
    ]
   },
   "C 對應「每一顆只表現一種」的限制。A 可解釋相同特異性同時有 IgM 與 IgD。B 說明如何製造受體，單靠重組無法保證只表現一個版本。D 改變下游恆定區。",
   5,
   "把主詞改為整群 B 細胞為何能辨認眾多目標，就要回到重組與多樣性。"
  ]
 ],
 "567–585（重排與接合）、587–593（前 B 細胞）、607–617（胸腺發育與選擇）",
 "三題依序問接合酵素、前 B 細胞受體、單一特異性。先在題幹旁標出它在問「如何做出」「如何測試」或「何時停止」。",
 "https://www.ncbi.nlm.nih.gov/books/NBK27113/",
 "延伸閱讀 · The rearrangement of antigen-receptor gene segments controls lymphocyte development - Immunobiology - NCBI Bookshelf",
 {
  "title": "把發育卡點推回分子",
  "prompt": "先不看下方解釋，預測改變條件後的結果，再點選比較。",
  "axes": [
   [
    "受損步驟",
    "RAG 完全缺失",
    "BTK 缺陷",
    "TdT 缺失",
    "MHC II 缺失"
   ]
  ],
  "labels": [
   "最先受影響",
   "後續結果",
   "保留線索"
  ],
  "rows": [
   [
    "無法啟動重排",
    "T、B 明顯減少",
    "NK 可保留",
    "先找共用步驟",
    "重、輕鏈與 TCR 都需要重排。兩條發育線都卡在完整受體形成前。"
   ],
   [
    "前 B 訊號",
    "成熟 B 明顯減少",
    "T 可保留",
    "重鏈後的訊號",
    "組裝出部分受體與成功傳遞存活訊號是兩個不同關卡。"
   ],
   [
    "N 核苷酸減少",
    "接合多樣性下降",
    "仍可選擇片段",
    "變化減少仍能重排",
    "RAG 與末端接合仍可運作，不能直接推成 T、B 完全消失。"
   ],
   [
    "CD4 正向選擇",
    "CD4 減少",
    "重排仍可進行",
    "受體已形成後的篩選",
    "TCR 即使做得出來，也需要適當的胸腺 MHC 訊號。"
   ]
  ],
  "caption": "兩條發育線都先測一條鏈，再完成另一條。",
  "paths": [
   [
    "骨髓 B 細胞",
    "重鏈 VDJ",
    "μ＋替代輕鏈",
    "輕鏈 VJ",
    "完整 IgM",
    "成熟 IgM、IgD"
   ],
   [
    "胸腺 αβ T 細胞",
    "β 鏈 VDJ",
    "β＋pre-Tα",
    "α 鏈 VJ",
    "雙陽性與篩選",
    "單陽性 CD4 或 CD8"
   ]
  ]
 }
];
window.immunologyLessons[8] = [
 "T 細胞活化與共刺激",
 "7、9、15–17",
 "一顆初始 T 細胞遇見完全吻合的胜肽，為什麼有時會大量分裂，有時卻沉默？把受體辨識、共刺激和生長訊號分開，就能解釋。",
 "##先從淋巴結的一次相遇開始\n皮膚屏障破損後，局部樹突細胞攝取抗原。先天受體辨識發炎相關訊號，促使樹突細胞成熟，增加 B7 等共刺激分子並移往引流淋巴結。初始 T 細胞從血液穿過高內皮微靜脈，在 T 區短暫接觸許多樹突細胞。相符的胜肽與 MHC 讓接觸延長，形成可持續傳訊的介面。\n若是第一次遇到某種抗原，能辨識它的初始細胞極少。即使每個細胞都立即具備殺傷力，數量仍不足以處理大範圍威脅。因此初始細胞的首要任務是取得生存訊號、增殖和分化。幾天後抵達組織的效應細胞才會快速分泌細胞激素或殺傷靶細胞。\n這就是「感染的上皮有 MHC I，何必還要樹突細胞」的答案。上皮能讓已經活化的 CD8 找到目標，專業樹突細胞則比較能把數量稀少的初始 CD8 帶入反應，兩次辨識發生在不同地點。\n##三個訊號各自改變什麼？\n|訊號|從哪裡傳到哪裡|若此步不足\n|一，選擇克隆|胜肽–MHC → TCR，CD4 或 CD8 協助|無法讓特定克隆取得抗原訊號\n|二，共刺激|APC 的 CD80／86 → T 細胞 CD28|初始 T 細胞擴增差，也可能變得無反應或被刪除\n|三，決定分化環境|樹突細胞與鄰近細胞的細胞激素 → T 細胞受體系統|仍可能活化，但分化的效應型態改變\n三個訊號是整理功能的模型。細胞激素不只在最後一刻才出現，黏附也會影響訊號能維持多久。題幹若寫「TCR 可以結合，卻不能充分產生 IL-2」，先區分是缺少第二訊號，還是第一訊號雖然結合卻無法傳進細胞。\nLFA-1 是 T 細胞的整合素，可抓住 APC 的 ICAM-1。TCR 訊號讓 LFA-1 更容易穩定黏附，兩個細胞因而有時間交換訊息。若題幹指定「黏附」，就先看這一對。若指定「與 B7 競爭」，則要往下看 CD28 和 CTLA-4。\n##訊號一｜辨識分子為什麼還要帶著 CD3？\nTCR 的 α、β 鏈在膜外辨識胜肽–MHC，膜內尾巴很短，沒有足夠的傳訊結構。它們與 CD3 γε、δε 及一對 ζ 鏈等組成受體複合體。CD3 和 ζ 的細胞內區含有 ITAM，即免疫受體酪胺酸活化基序。把 ITAM 想成可以被磷酸化、形成下一個蛋白停靠位置的一段胺基酸序列。\nCD4 或 CD8 同時接觸 MHC，讓與它們相連的 Src 家族激酶 Lck 靠近受體。Lck 磷酸化 ITAM 上的酪胺酸，ZAP-70 再透過 SH2 結構域結合並被活化。接著 LAT、SLP-76 等接頭蛋白被磷酸化，將多種下游分子集結在一起。\n>胜肽–MHC 配對 → Lck 使 ITAM 磷酸化 → 招募 ZAP-70 → 組裝 LAT／SLP-76 訊號複合體 → 活化 PLC-γ1 等分子\n若 CD3 失去重要傳訊功能，即使外側 TCR 能認出正確胜肽，也無法保證細胞內產生正常反應。ITIM 的 I 代表 inhibitory，常見於抑制性受體，會招募能降低活化訊號的分子。考題常把 ITAM 的 A 換成 I。\n##從膜到核｜把三條支路各記成一個動詞\n磷脂酶 PLC-γ1 把細胞膜上的 PIP₂ 切成 IP₃ 和 DAG。IP₃ 可進入細胞質，DAG 留在膜裡。這個位置差異解釋了為何同一個切割反應能同時啟動數條不同支路。\n第一條讓 NFAT 入核。IP₃ 促使內質網釋放鈣離子，內質網鈣量下降又可經 STIM、ORAI 系統促進細胞外鈣進入。鈣與 calmodulin 結合後活化 calcineurin。這是一個磷酸酶，會移除 NFAT 上的磷酸基，讓 NFAT 進入細胞核。若題目說 calcineurin「磷酸化 NFAT 使其入核」，動詞就顛倒了。\n第二條解除對 NF-κB 的抑制。DAG 活化 PKC-θ，透過一連串接頭蛋白促進 IKK 活性。抑制蛋白 IκB 經磷酸化與降解後，NF-κB 得以進核。這裡活化的是轉錄因子，先被移除的卻是扣住它的蛋白。\n第三條建立 AP-1。Ras、MAP kinase 等訊號促進 Fos、Jun 的表現或活化，這些蛋白組成 AP-1。NFAT 與 AP-1 等在 IL2 等基因調控區合作。只留下部分訊號時，細胞產生的基因表現組合可能偏向無反應。\n@path\n##第二訊號｜同一組 B7 能推動反應，也能限制反應\nB7-1 是 CD80，B7-2 是 CD86，典型位置在抗原呈現細胞表面。初始 T 細胞常已表現 CD28。CD28 受刺激可增加 IL-2 生成、支持存活蛋白表現，並透過 PI3K、Akt 等促進代謝。正在分裂的細胞要製造新膜、蛋白質和核酸，這些改變能協助它滿足需求。\nCTLA-4（CD152）對 B7 有很強的結合能力。一般 T 細胞活化後可增加 CTLA-4，調節型 T 細胞則常有較高表現。CTLA-4 可競爭 B7，也能使 APC 表面可用的 B7 減少。第二訊號下降，新的 T 細胞反應較難被持續放大。\n|配對|生理角色|看到藥物先判斷方向\n|CD28 與 CD80／86|促進初始 T 活化|若 B7 被可溶性 CTLA-4–Ig 占住，共刺激下降\n|CTLA-4 與 CD80／86|限制共刺激|用阻斷性抗 CTLA-4 抗體，能解除部分抑制\n|PD-1 與 PD-L1／PD-L2|降低受體下游活化訊號|阻斷 PD-1 或 PD-L1 可恢復部分受抑制功能\nCTLA-4–Ig 是帶有受體外部結構的融合蛋白，能先結合 B7。抗 CTLA-4 抗體則去阻斷抑制性受體。兩個名稱都含 CTLA-4，最後對免疫的方向可以相反。考藥理時先寫下藥物實際碰到的分子。\n##IL-2｜自己分泌，又讓自己更容易聽見\n初始 T 細胞活化後很快表現 CD69，短時間減少 S1P 受體介導的外移，有助留在淋巴結。接著增加 CD25，也就是 IL-2 受體的 α 鏈。β 鏈稱 CD122，共同 γ 鏈稱 CD132。β 與 γ 可以傳訊，加入 α 後形成高親和力的三鏈受體，較能在低濃度時接住 IL-2。\n活化 T 細胞增加 IL-2 產量，也增加高親和力受體。IL-2 可作用於分泌它的細胞，叫自分泌，也會影響鄰近細胞，叫旁分泌。受體帶動 JAK1、JAK3 與 STAT5 等路徑，另透過 PI3K–Akt–mTOR 支持細胞生長。IL-2 因此把最初的辨識轉成數量上的擴增。\n調節型 T 細胞長期高度表現 CD25，又依賴外來 IL-2 維持。若題幹說 IL-2 只會增強攻擊，會漏掉它對免疫耐受的作用。只看見 CD25 也不能斷定是調節型 T 細胞，剛活化的一般 T 細胞也會增加它。\n##把藥理題拆成「製造」和「接收」\n|藥物|先結合誰|最常考的下游結果\n|Cyclosporine|cyclophilin|抑制 calcineurin，NFAT 入核減少\n|Tacrolimus，FK506|FKBP12|同樣抑制 calcineurin，IL-2 轉錄受抑\n|Sirolimus，rapamycin|FKBP12|以抑制 mTORC1 為主，減少生長和增殖\n|Basiliximab|CD25|干擾高親和力 IL-2 受體介導的反應\n用兩次比較記住。Cyclosporine 與 tacrolimus 結合的蛋白不同，下游卻匯到同一酵素。Tacrolimus 與 sirolimus 結合相同蛋白，下游卻分開。若題幹說已存在 IL-2，但細胞接下來的生長訊號受阻，優先找受體或 mTOR。若明確說 NFAT 留在細胞質，就回到 calcineurin。\n不能把抑制效應 T 細胞增殖直接換成「所有 T 細胞都等量減少」。不同細胞對 mTOR 的依賴程度不同。某些情境下 rapamycin 相對保留或有利於調節型 T 細胞，這正是國考選項容易誤判的地方。\n##抗原消失後，數量為什麼縮回來？\n抗原逐漸清除，刺激和生長訊號下降，多數擴增過的效應 T 細胞進入凋亡，稱反應收縮。少部分細胞成為長期存活的記憶族群。IL-7 與 IL-15 等支持不同記憶族群的存活和穩態增殖，保留記憶並不需要病原一直大量存在。\n|記憶族群|常見定位與線索|再遇抗原時的優勢\n|中央記憶 TCM|CCR7、CD62L 較高，巡行次級淋巴器官|能再度大量擴增\n|效應記憶 TEM|常降低 CCR7，在血與周邊組織巡行|較快表現效應功能\n|組織駐留記憶 TRM|長留屏障組織，常見 CD69，部分有 CD103|在原部位迅速回應\n##三個病人都反應差，問題出在哪一層？\n甲的樹突細胞能展示抗原，卻很少表現 B7。先定位為初始共刺激不足。乙的 B7 正常，受體也能結合，但 ITAM 磷酸化後下游訊號接不上。應找 ZAP-70 或更下游的傳訊問題。丙已有 IL-2，卻沒有正常增殖，則要往受體、STAT 訊號和生長調控看。\n最後把無反應與耗竭拆開。無反應常用於描述初次遇見抗原卻缺乏適當共同訊號所造成的低反應。耗竭常出現在持續抗原刺激的慢性感染或腫瘤，效應功能逐漸受限。單獨看到 PD-1 上升不夠診斷耗竭，正常活化也會短暫增加 PD-1。\n?TCR α、β 為何需要 CD3 與 ζ 鏈？~辨識鏈胞內段短，傳訊主要依靠 CD3 與 ζ 的 ITAM。\n?Lck 與 ZAP-70 誰先作用？~Lck 先促進 ITAM 磷酸化，ZAP-70 才能停靠並向下傳訊。\n?Calcineurin 是激酶還是磷酸酶？~磷酸酶。它讓 NFAT 去磷酸化後進核。\n?為什麼 CTLA-4–Ig 和阻斷 CTLA-4 的抗體方向不同？~前者占住 B7，減少 CD28 共刺激。後者解除 CTLA-4 的抑制作用。\n?CD25 上升代表何種受體改變？~增加 IL-2Rα，能與 β、γ 組成高親和力受體。CD25 本身不負責主要胞內傳訊。\n?Tacrolimus 與 sirolimus 都結合 FKBP12，如何區分？~前者阻斷 calcineurin–NFAT，後者抑制 mTORC1 相關的生長與增殖。",
 [
  [
   {
    "number": 20,
    "text": "20.TCR為T細胞辨識外來抗原之主要分子,但TCR本身並不足以執行訊息傳遞的功能。TCR必須與CD3 complex\n組合為TCR complex以達到專一辨識抗原及訊息傳遞作用。下列原因何者錯誤?\nA.TCR的α-chain及β-chain的cytoplasmic domain非常短,無法進行signal transduction\nB.TCR與CD3 complex結合而表現在細胞表面\nC.CD3 complex的膜蛋白分子具有immunoreceptor tyrosine-based activation motifs(ITAMs),故能促進胞內訊\n息傳遞\nD.CD3 complex的膜蛋白分子具有immunoreceptor tyrosine-based inhibition motifs(ITIMs),故能促進胞內訊息\n傳遞\n",
    "regions": [
     {
      "page": 4,
      "rect": [
       30,
       71.11,
       570,
       238.99
      ]
     }
    ],
    "id": "109-1-2-20",
    "year": 109,
    "session": 1,
    "paper": 2,
    "subject": "immunology",
    "pdf": "exams/109/1/medicine-2-Q.pdf",
    "source": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=Q&code=109020&c=301&s=22&q=1&verify=step1-20261013-109020-301-22-Q",
    "query": "https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx?e=109020&y=2020",
    "answers": [
     "D"
    ],
    "answerPdf": "exams/109/1/medicine-2-M.pdf",
    "answerSource": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=M&code=109020&c=301&s=22&q=1&verify=step1-20261013-109020-301-22-M",
    "corrected": false,
    "answerVersion": "M",
    "originalAnswers": [
     "D"
    ]
   },
   "D 把活化基序換成抑制基序。A 的 α、β 胞內尾端短，B 的膜上表現需要完整受體複合體，C 的 CD3 帶 ITAM，三者可連成同一條推理。",
   2,
   "把 CD3 換成 BCR 的 Igα、Igβ，仍以 ITAM 傳訊。"
  ],
  [
   {
    "number": 21,
    "text": "21.利用免疫檢查點,細胞毒素的T淋巴細胞關聯蛋白質4(CTLA-4, CD152)可藉由競爭何種T淋巴細胞活化路\n徑,達到免疫抑制,而有助腫瘤細胞免疫逃脫?\n \nA.CD28 - B7.1\nB.OX40 - OX40 ligand\nC.CD8 - MHC class I\nD.LFA-1- ICAM-1\n",
    "regions": [
     {
      "page": 4,
      "rect": [
       30,
       90.71,
       569.96,
       214.86
      ]
     }
    ],
    "id": "110-2-2-21",
    "year": 110,
    "session": 2,
    "paper": 2,
    "subject": "immunology",
    "pdf": "exams/110/2/medicine-2-Q.pdf",
    "source": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=Q&code=110101&c=301&s=22&q=1&verify=step1-20261013-110101-301-22-Q",
    "query": "https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx?e=110101&y=2021",
    "answers": [
     "A"
    ],
    "answerPdf": "exams/110/2/medicine-2-M.pdf",
    "answerSource": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=M&code=110101&c=301&s=22&q=1&verify=step1-20261013-110101-301-22-M",
    "corrected": false,
    "answerVersion": "M",
    "originalAnswers": [
     "A"
    ]
   },
   "A 的 CD28 和 CTLA-4 共用 B7-1，也共用 B7-2。B 是另一組共刺激。C 協助辨識 I 類 MHC。D 是黏附。這題問直接競爭哪組配體。",
   4,
   "若問維持細胞接觸的黏附分子，改選 D。"
  ],
  [
   {
    "number": 27,
    "text": "27.有關雷帕黴素(rapamycin)之作用,下列何者錯誤?\n \nA.與FK結合蛋白(FK-binding protein)結合\nB.促進白血球凋亡(apoptosis)\nC.抑制白血球增生(proliferation)\nD.降低調節性T細胞(regulatory T cell)數目\n",
    "regions": [
     {
      "page": 6,
      "rect": [
       30,
       49.32,
       569.96,
       176.43
      ]
     }
    ],
    "id": "112-1-2-27",
    "year": 112,
    "session": 1,
    "paper": 2,
    "subject": "immunology",
    "pdf": "exams/112/1/medicine-2-Q.pdf",
    "source": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=Q&code=112020&c=301&s=22&q=1&verify=step1-20261013-112020-301-22-Q",
    "query": "https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx?e=112020&y=2023",
    "answers": [
     "D"
    ],
    "answerPdf": "exams/112/1/medicine-2-M.pdf",
    "answerSource": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=M&code=112020&c=301&s=22&q=1&verify=step1-20261013-112020-301-22-M",
    "corrected": false,
    "answerVersion": "M",
    "originalAnswers": [
     "D"
    ]
   },
   "D 為採計的錯誤項。A 的 FKBP12 與 C 的抑制增殖是核心。B 的促凋亡可見於特定活化細胞與條件，不宜當成所有白血球的固定結局。Rapamycin 在部分情境可相對保留 Treg，不能一概說會降低其數目。",
   6,
   "若題目保留 FKBP12 卻改成 NFAT 無法入核，改想 tacrolimus。"
  ]
 ],
 "466、481–496（ITAM 到 NFAT）、634–640（共刺激）、644–650（活化後變化）、1144（免疫抑制）",
 "第一題找辨識和傳訊的分工。第二題比較誰共用 B7。藥理題則先圈出 FKBP，再找被抑制的下游酵素。",
 "https://pmc.ncbi.nlm.nih.gov/articles/PMC2886808/",
 "延伸閱讀 · Interleukin-2 receptor downstream events in regulatory T cells: Implications for the choice of immunosuppressive drug therapy - PMC",
 {
  "title": "從藥物追到受阻步驟",
  "prompt": "先不看下方解釋，預測改變條件後的結果，再點選比較。",
  "axes": [
   [
    "選擇分子",
    "Cyclosporine",
    "Tacrolimus",
    "Sirolimus",
    "CTLA-4–Ig"
   ]
  ],
  "labels": [
   "結合對象",
   "阻斷位置",
   "預測結果"
  ],
  "rows": [
   [
    "Cyclophilin",
    "Calcineurin",
    "NFAT 入核少",
    "IL-2 生成下降",
    "與 tacrolimus 的上游結合蛋白不同，兩者下游目標相同。"
   ],
   [
    "FKBP12",
    "Calcineurin",
    "NFAT 入核少",
    "先找轉錄",
    "鈣訊號可存在，但 NFAT 去磷酸化這一步受阻。"
   ],
   [
    "FKBP12",
    "mTORC1",
    "增殖受限",
    "先找生長",
    "題目若只告訴你 FKBP12，還需分清抑制的是哪一個下游目標。"
   ],
   [
    "B7",
    "CD28 共刺激",
    "初始活化下降",
    "從 APC 端阻斷",
    "融合蛋白先結合 CD80、CD86，與解除免疫檢查點抑制的方向不同。"
   ]
  ],
  "caption": "追蹤三條通往細胞核的典型支路。各路還有交互作用。",
  "paths": [
   [
    "鈣離子支路",
    "IP₃ 與 Ca²⁺",
    "Calcineurin",
    "NFAT"
   ],
   [
    "蛋白激酶支路",
    "DAG、PKC-θ",
    "IκB 被移除",
    "NF-κB"
   ],
   [
    "MAPK 支路",
    "Ras 等",
    "Fos、Jun",
    "AP-1"
   ]
  ]
 }
];
window.immunologyLessons[9] = [
 "CD4 分化與 CD8 殺傷",
 "10–11、15",
 "同樣是細胞內的威脅，何時該讓巨噬細胞加強殺菌，何時該讓整顆感染細胞走向凋亡？",
 "##先畫兩個細胞，再放進病原的位置\n畫一顆已吞入細菌的巨噬細胞，細菌仍被囊泡包住。再畫一顆正在細胞質內製造病毒蛋白的上皮細胞。兩者都可以叫「細胞內感染」，但前者本身就是能殺菌的吞噬細胞，後者卻正在提供病毒複製的環境。第一個場景可以讓巨噬細胞提高殺菌能力，第二個則常要移除感染細胞。\n這裡的分工來自第 6 章。吞噬囊泡中的蛋白通常經 MHC II 呈現給 CD4。細胞質蛋白則常經 MHC I 呈現給 CD8。先看抗原所在區室，再問有什麼工具可用。抗體仍可在病毒尚未進入細胞前中和它，同一感染不同階段可動用多套反應。\nCD4 是一群細胞的共同標記。Th1、Th2、Th17、濾泡輔助 T 細胞（Tfh）與調節型 T 細胞（Treg）都可能表現 CD4。要區分它們，追三件事就好。哪一種細胞激素促進分化，哪一個轉錄因子穩定其基因表現，最後這群細胞又分泌什麼去影響誰？\n##把訊號的方向讀對\n|細胞|典型誘導或維持訊號|代表轉錄因子|效應分子與對象\n|Th1|IL-12、IFN-γ|T-bet|IFN-γ 活化巨噬細胞\n|Th2|IL-4|GATA-3|IL-4、5、13 影響 B 細胞、嗜酸性球與上皮\n|Th17|IL-1、IL-6、TGF-β 等，IL-23 支持維持與致病性|RORγt|IL-17A／F、IL-22 作用於基質與上皮\n|Tfh|ICOS 訊號、IL-6、IL-21 等，依環境而異|Bcl-6|CD40L、IL-21 等協助濾泡 B 細胞\n|Treg|IL-2 支援存活，TGF-β 可促周邊誘導|FOXP3|CTLA-4、IL-10 等限制反應\n上表是典型配對。IL-4 可以幫助初始細胞分化，也可以是分化後的 Th2 所分泌。IL-12 則常由樹突細胞、巨噬細胞提供，促成 Th1，接下來由 Th1 送回 IFN-γ。考試時先把動詞「誘導」或「分泌」圈起來。\n##Th1｜讓吞入與殺死之間的落差縮小\n吞噬細胞把微生物包進吞噬體，不表示一定能徹底消滅。感染部位的樹突細胞和巨噬細胞可產生 IL-12，先刺激 NK 等細胞分泌 IFN-γ。初始 CD4 在抗原、共刺激和這些細胞激素作用下，經 STAT4、STAT1 及 T-bet 等建立 Th1 程式。\n效應 Th1 再看到巨噬細胞表面的相符胜肽–MHC II，會分泌 IFN-γ，並用 CD40L 接觸巨噬細胞的 CD40。這些訊號可加強吞噬溶小體功能、活性氧等殺菌機制與抗原呈現。把兩個方向寫開，能立刻區分 IL-12 受體異常和 IFN-γ 受體異常。\n>吞噬細胞送出 IL-12 → NK／Th1 送回 IFN-γ → 巨噬細胞取得活化訊號 → 已吞入的目標更容易被清除\n若病灶難以清除，持續募集及活化的巨噬細胞可形成類上皮細胞、巨細胞和肉芽腫。TNF 參與維持這種組織結構。這樣的反應有助限制病灶，也可能傷害正常組織。後面讀第四型過敏時，會再看到相同的 T 細胞與巨噬細胞合作。\n##Th2｜為何嗜酸性球、IgE、黏液會一起出現？\n遇到大型寄生蟲時，單一吞噬細胞不容易把整個目標吞下。屏障上皮可釋放 IL-25、IL-33、TSLP 等警報訊號，帶動第二型先天淋巴球（ILC2）和樹突細胞相關反應。ILC2 可很早就分泌 IL-5、IL-13，即使尚未完成抗原特異性 Th2 擴增，也可能先出現第二型反應。\nIL-4 經 STAT6 支援 GATA-3 與 Th2 分化。後續三種細胞激素常被放在同一題，先把工作分配給不同器官，再背數字。\n|分子|主要作用對象|結果如何出現在題幹\n|IL-4|B 細胞、初始 CD4|配合 CD40 訊號促 IgE 類別轉換，也增強 Th2 分化\n|IL-5|嗜酸性球及其前驅細胞|生成、存活和活化增加\n|IL-13|黏膜上皮、平滑肌等|黏液增加、氣道過度反應\n|IL-4 與 IL-13|巨噬細胞|參與替代型活化、組織修復，持續反應可伴隨纖維化\n同一位氣喘病人可能同時有 IgE 上升與嗜酸性球增加。若只阻斷 IL-5，最直接預測是影響嗜酸性球，不能因此推論已結合肥大細胞的 IgE 立即被清除。若問題是 IgE 交聯後幾分鐘內出現症狀，則先想肥大細胞與預存的組織胺。\n##Th17｜抽血有嗜中性球，為什麼黏膜還守不住？\nIL-17 的重要受體分布在上皮、纖維母細胞等組織細胞。收到訊號後，它們可增加趨化激素與 G-CSF 等，促進嗜中性球供應與募集。IL-22 則促進屏障修復和抗菌蛋白表現。因此 Th17 不必親自吞噬細菌，就能改變局部防禦。\n若題幹提到反覆口腔或皮膚黏膜念珠菌感染，應把 IL-17 相關防禦列入思考。若是缺乏 STAT3 功能並伴反覆葡萄球菌感染、濕疹、血清 IgE 很高與某些牙骨異常，可聯想到典型 STAT3 相關高 IgE 症候群。IgE 是線索，基礎缺陷還牽涉 Th17 分化等多種功能。\nTh17 的分化條件會隨物種與發炎背景改變。基礎題常把 TGF-β 配 IL-6 等促炎訊號指向 Th17，把 TGF-β 配 IL-2 且缺乏強烈促炎訊號指向周邊 Treg。IL-23 對已形成族群的維持和擴增尤其重要，不宜把它當作所有初始細胞唯一的啟動鍵。\n@path\n##同為 CD4，一群在濾泡幫忙，一群在限制反應\nTfh 增加 CXCR5 表現，朝富含 CXCL13 的濾泡移動。它用 TCR 讀取 B 細胞的胜肽–MHC II，再透過 CD40L 及 IL-21 等提供協助。若題目說濾泡中缺乏有效的 T 細胞幫助，要預測生發中心選擇、抗體親和力和類別轉換的問題。轉錄因子叫 Bcl-6，和下方保護粒線體的 Bcl-2 不同。\nTreg 常高度表現 CD25 與 CTLA-4，依賴 FOXP3 維持重要功能。它可減少可用共刺激，並透過 IL-10 等限制發炎。IL-10 可降低許多巨噬細胞與樹突細胞的促炎訊號，亦能由其他細胞產生。看到「免疫抑制性細胞激素」可選 IL-10，看到「專一鑑定 Treg 的轉錄因子」應換成 FOXP3。\n##CD8 從取得資格到真正下手\n初始 CD8 常靠樹突細胞提供胜肽–MHC I 與共刺激。樹突細胞可經交叉呈現取得其他細胞的抗原。CD4 也能用 CD40L 刺激樹突細胞的 CD40，使其更能提供共刺激和細胞激素。不同感染對這種協助的依賴程度不同，長期記憶的建立尤其可能受到影響。\n分化完成的細胞毒性 T 淋巴球（CTL）抵達周邊後，TCR 辨識相符的胜肽–MHC I，LFA-1 等穩定兩者接觸，細胞內骨架讓毒殺顆粒朝接觸面移動。定向釋放能把作用集中在一顆靶細胞。CTL 可以離開，再尋找下一個目標。\n穿孔素（perforin）協助顆粒酶進入靶細胞質。顆粒酶 B（granzyme B）是蛋白酶，能啟動執行型 caspase，也能切割 Bid，連到粒線體路徑。另一條路是 CTL 表面的 FasL 接觸靶細胞 Fas，經 FADD、caspase-8 引發外在凋亡。兩條都可導向凋亡，但上游不同。\n##凋亡考題｜先判斷題目在問誰的細胞內\nCTL 放出顆粒時，穿孔素與顆粒酶來自攻擊者。接下來出現 cytochrome c、caspase 或粒線體通透性時，考的是靶細胞內部。內在凋亡的關鍵是粒線體外膜是否通透化。Bax、Bak 可促進此步，Bcl-2、Bcl-xL 則能對抗。它們同屬廣義 Bcl-2 蛋白家族，功能相反。\n|路線|上游事件|啟動與執行\n|粒線體內在路徑|Bax／Bak 促外膜通透，cytochrome c 釋放|Apaf-1 與 caspase-9，接到 caspase-3／7\n|死亡受體外在路徑|Fas 與 FasL 接觸，招募 FADD|caspase-8，接到執行型酵素\n|顆粒酶途徑|Perforin 協助遞送 granzyme B|可直接活化執行酵素，也可經 Bid 放大\n考題若只問穿孔素缺陷，先預測顆粒遞送殺傷下降，不能直接說 Fas 也消失。若只問 Bcl-2 過度表現，優先預測粒線體通路較難啟動。不同路線可以互相放大，不能假設下游完全彼此隔離。\n##把三個病例放在一起\n甲的巨噬細胞能吞入目標，卻無法正確接收 IFN-γ。先定位 Th1 與巨噬細胞之間的訊號。乙有反覆黏膜念珠菌感染，先看 IL-17 和上皮防禦。丙的細胞毒顆粒可移到接觸面，但靶細胞內顆粒酶遞送失敗，先想穿孔素相關功能。\n最後比較 NK 和 CTL。兩者都可以使用穿孔素與顆粒酶。若題目只給工具還不能區分。必須知道是否經重排後的 TCR 讀取特定胜肽–MHC I、是否經 CD16 辨識抗體尾端，或是否因缺失自身 MHC I 而解除抑制。\n?IL-12 與 IFN-γ 在巨噬細胞和淋巴球間的方向？~前者常由吞噬細胞或 DC 提供，刺激 NK、Th1 等。後者由 NK、Th1 等送回巨噬細胞。\n?三個第二型細胞激素怎麼分工？~IL-4 幫 IgE 轉換，IL-5 支持嗜酸性球，IL-13 促黏液和氣道反應。\n?IL-17 如何增加嗜中性球募集？~刺激組織細胞分泌趨化激素與生長因子，增加供應並吸引細胞到場。\n?Bcl-6、FOXP3 分別指向誰？~Bcl-6 支持 Tfh，FOXP3 支持 Treg。勿把 Bcl-6 當抗凋亡 Bcl-2。\n?靶細胞的 Fas 缺失，CTL 是否一定完全無法殺傷？~仍可能透過穿孔素與顆粒酶殺傷。\n?Bax、Bcl-2 與 caspase-3 分別在做什麼？~Bax 促粒線體外膜通透，Bcl-2 可抑制此步，caspase-3 在較下游執行凋亡。",
 [
  [
   {
    "number": 21,
    "text": "21 有關T 細胞次群生成及其轉錄因子的配對,下列何者最適當?\n\n \nA.TH1:Tbet \nB.TH2:RORγt \nC.TFH:GATA3 \nD.Treg:Bcl-6 \n \n",
    "regions": [
     {
      "page": 4,
      "rect": [
       30,
       795.78,
       570.22,
       807
      ]
     },
     {
      "page": 5,
      "rect": [
       30,
       28,
       570.22,
       141.78
      ]
     }
    ],
    "id": "115-2-2-21",
    "year": 115,
    "session": 2,
    "paper": 2,
    "subject": "immunology",
    "pdf": "exams/115/2/medicine-2-Q.pdf",
    "source": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=Q&code=115090&c=301&s=0102&q=1&verify=step1-20261013-115090-301-0102-Q",
    "query": "https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx?e=115090&y=2026",
    "answers": [
     "A"
    ],
    "answerPdf": "exams/115/2/medicine-2-M.pdf",
    "answerSource": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=M&code=115090&c=301&s=0102&q=1&verify=step1-20261013-115090-301-0102-M",
    "corrected": false,
    "answerVersion": "M",
    "originalAnswers": [
     "A"
    ]
   },
   "A 的 Th1 配 T-bet。B 把 Th17 的 RORγt 移給 Th2，Th2 應配 GATA-3。C 的 Tfh 應配 Bcl-6。D 的 Treg 應配 FOXP3。",
   1,
   "先把五群和轉錄因子遮一欄重寫，再補每群最主要的作用對象。"
  ],
  [
   {
    "number": 21,
    "text": "21.下列何種CD4 效應T 細胞(effector CD4 T cells)分泌的細胞激素(cytokines),扮演最重要的免疫抑制\n功能? \nA.IL-4 \nB.IL-10 \nC.IL-12 \nD.TNF-α \n",
    "regions": [
     {
      "page": 5,
      "rect": [
       30,
       28.19,
       587,
       146.63
      ]
     }
    ],
    "id": "115-1-2-21",
    "year": 115,
    "session": 1,
    "paper": 2,
    "subject": "immunology",
    "pdf": "exams/115/1/medicine-2-Q.pdf",
    "source": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=Q&code=115020&c=301&s=0102&q=1&verify=step1-20261013-115020-301-0102-Q",
    "query": "https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx?e=115020&y=2026",
    "answers": [
     "B"
    ],
    "answerPdf": "exams/115/1/medicine-2-S.pdf",
    "answerSource": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=S&code=115020&c=301&s=0102&q=1&verify=step1-20261013-115020-301-0102-S",
    "corrected": false,
    "answerVersion": "S",
    "originalAnswers": [
     "B"
    ]
   },
   "B 的 IL-10 可抑制抗原呈現細胞多項促炎功能。A 的 IL-4 促第二型反應。C 的 IL-12 常由 APC 產生並推動 Th1。D 的 TNF 是促炎代表。",
   5,
   "若改問高度表現在 Treg 上的 IL-2 受體鏈，應答 CD25。"
  ],
  [
   {
    "number": 21,
    "text": "21.毒殺性CD8 T 細胞(cytotoxic CD8 T cells)所執行細胞凋亡之內在徑路(intrinsic pathway),下列何者為主要\n調節抑制的分子? \nA.Bcl-2 family \n\nB.Bax family \nC.caspase-3 \nD.p53 \n",
    "regions": [
     {
      "page": 4,
      "rect": [
       30,
       735.76,
       570.32,
       806.92
      ]
     },
     {
      "page": 5,
      "rect": [
       30,
       28,
       570.32,
       114.76
      ]
     }
    ],
    "id": "111-2-2-21",
    "year": 111,
    "session": 2,
    "paper": 2,
    "subject": "immunology",
    "pdf": "exams/111/2/medicine-2-Q.pdf",
    "source": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=Q&code=111100&c=301&s=22&q=1&verify=step1-20261013-111100-301-22-Q",
    "query": "https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx?e=111100&y=2022",
    "answers": [
     "A"
    ],
    "answerPdf": "exams/111/2/medicine-2-M.pdf",
    "answerSource": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=M&code=111100&c=301&s=22&q=1&verify=step1-20261013-111100-301-22-M",
    "corrected": false,
    "answerVersion": "M",
    "originalAnswers": [
     "A"
    ]
   },
   "A 是採計答案，指抗凋亡的 Bcl-2、Bcl-xL 等成員。廣義家族也包括促凋亡者。B 的 Bax 促進外膜通透。C 是執行者。D 的 p53 在損傷時能促進停滯或凋亡，不是此題的主要抗凋亡分子。",
   7,
   "若題幹改成促進粒線體外膜通透化，就找 Bax 或 Bak。"
  ]
 ],
 "686–691（Th1）、696–707（第二型反應）、713–714（Th17）、738–743（毒殺顆粒）",
 "先從轉錄因子認出細胞，再預測細胞激素的方向。最後一題進到靶細胞內，問的是誰阻止凋亡。",
 "https://pmc.ncbi.nlm.nih.gov/articles/PMC7663252/",
 "延伸閱讀 · CD4 T Helper Cell Subsets and Related Human Immunological Disorders",
 {
  "title": "從效應現象回推細胞",
  "prompt": "先不看下方解釋，預測改變條件後的結果，再點選比較。",
  "axes": [
   [
    "觀察到的現象",
    "吞入後殺菌不足",
    "嗜酸性球增加",
    "上皮募集嗜中性球",
    "胜肽限定的靶細胞殺傷"
   ]
  ],
  "labels": [
   "優先細胞",
   "核心因子",
   "作用位置"
  ],
  "rows": [
   [
    "Th1",
    "IFN-γ",
    "巨噬細胞",
    "檢查活化訊號",
    "先確認微生物確實已進入吞噬囊泡，再分辨活化訊號不足與殺菌酵素缺陷。"
   ],
   [
    "Th2／ILC2",
    "IL-5",
    "嗜酸性球",
    "分清兩個來源",
    "先天的 ILC2 也能供應 IL-5，不可僅從這個分子斷定唯一細胞。"
   ],
   [
    "Th17 等",
    "IL-17",
    "組織細胞",
    "間接動員",
    "IL-17 促使組織細胞再發出趨化訊號。"
   ],
   [
    "CTL",
    "穿孔素與顆粒酶",
    "相符靶細胞",
    "認人與執行要分開",
    "辨識靠 TCR 與胜肽–MHC I。殺傷工具也可見於 NK。"
   ]
  ],
  "caption": "從分化訊號一路讀到執行細胞，別把上下游細胞激素對調。",
  "paths": [
   [
    "IL-12 等",
    "Th1／T-bet",
    "IFN-γ",
    "巨噬細胞"
   ],
   [
    "IL-4",
    "Th2／GATA-3",
    "IL-5",
    "嗜酸性球"
   ],
   [
    "IL-6 等",
    "Th17／RORγt",
    "IL-17",
    "上皮再募集嗜中性球"
   ]
  ]
 }
];
