/* 追加問題（第5弾）：DATA5 に60問を追加し、W に誤答解説を登録する。正解は常に c[0]。 */
(()=>{
const XA=[
[['F|Does your brother play the piano?'],["Yes, he does.","Yes, I do.","No, he isn't."],'Does he ～? には does / doesn\'t で答える。',["「私は(弾きます)」の意味。he の話をきかれているので I do は合いません。","be動詞の答え方です。Does ～? には does / doesn't で答えます。"]],
[['M|What color is your bike?'],["It's blue.","It's a bike.","I like it."],'What color は色をたずねる。',["物の名前の答えです。色をきかれています。","「それが好きです」の意味。色の答えになっていません。"]],
[['F|Who is your English teacher?'],["Ms. Brown is.","It's English.","Yes, she is."],'Who は「だれ」。人の名前で答える。',["教科の答えです。「だれ」をきかれています。","Yes / No で答える文ではありません。Who には人で答えます。"]],
[['M|Are you hungry?'],["Yes, I am.","Yes, I do.","I'm Tom."],'Are you ～? には am / am not で答える。',["do は一般動詞の答え方です。Are you ～? には am で答えます。","名前の答えです。おなかがすいているかをきかれています。"]],
[['F|How many students are in your class?'],["There are thirty.","It's Class 3.","Yes, there are."],'How many は数をたずねる。',["クラスの名前の答えです。人数をきかれています。","Yes / No で答える文ではありません。数をきかれています。"]],
[['M|Which do you like, dogs or cats?'],["I like cats.","No, I don't.","It's a dog."],'Which ～, A or B? は「どちら」。どちらかを選んで答える。',["Yes / No では答えません。A か B を選びます。","「それは犬です」の意味。好きなほうを答えていません。"]],
[['F|Happy birthday, Ken!'],["Thank you!","You're welcome.","See you."],'お祝いのことばには Thank you. で返す。',["「どういたしまして」の意味。お礼を言われたときの返事です。","「またね」の意味。別れのあいさつです。"]],
[['M|Can I use your pen?'],["Sure. Here you are.","It's a pen.","I'm fine."],'「～してもいい？」には Sure. などで答える。',["「それはペンです」の意味。許可への返事ではありません。","「元気です」の意味。調子をたずねられたときの答えです。"]],
[['F|What sport do you play?'],["I play tennis.","I'm a student.","Yes, I do."],'What sport は「何のスポーツ」。',["「私は生徒です」の意味。身分の答えです。","Yes / No の答えです。What には物の名前で答えます。"]],
[['M|Where is my cap?'],["It's on the chair.","It's black.","It's Sunday."],'Where は場所をたずねる。',["色の答えです。場所をきかれています。","曜日の答えです。場所をきかれています。"]],
];
const XB=[
[['F|Dad, can I have some juice?','M|Sorry. We don\'t have any. We have milk.','F|OK. Milk, please.'],'What will the girl drink?',['Milk.','Juice.','Tea.','Water.'],'ジュースはない(don\'t have any)ので milk になった。',["ジュースはないと言われました。","紅茶の話は出てきません。","水の話は出てきません。"]],
[['M|Is that your bag, Yumi?','F|No. It\'s Aya\'s. Mine is red.'],'What color is Yumi\'s bag?',['Red.','Blue.','Black.','Yellow.'],'Mine is red. の Mine は「私のもの」。',["青の話は出てきません。","黒の話は出てきません。","黄色の話は出てきません。"]],
[['F|Do you walk to school?','M|No. I take a bus. My sister walks.'],'How does the boy go to school?',['By bus.','On foot.','By bike.','By train.'],'No のあとの I take a bus. が答え。歩くのは妹。',["歩いて行くのは妹です。男の子ではありません。","自転車の話は出てきません。","電車の話は出てきません。"]],
[['M|What are you doing this afternoon?','F|I\'m going to the library to study.','M|Can I come?','F|Sure.'],'Where will the girl go?',['To the library.','To the park.','To the store.','To the station.'],'library は「図書館」。',["公園の話は出てきません。","店の話は出てきません。","駅の話は出てきません。"]],
[['F|Tom, how many pens do you have?','M|I have five.','F|Can you give me two?','M|Sure.'],'How many pens will Tom have after that?',['Three.','Two.','Five.','Seven.'],'5本から2本あげるので3本になる。',["2本は女の子がもらう数です。","5本は最初に持っていた数です。","7本という数は出てきません。"]],
[['M|Mom, I\'m home. I\'m hungry.','F|There are some cookies on the table.','M|Great!'],'What will the boy eat?',['Cookies.','Cake.','Bread.','Apples.'],'cookies は「クッキー」。',["ケーキの話は出てきません。","パンの話は出てきません。","りんごの話は出てきません。"]],
[['F|What time does the movie start?','M|At two thirty.','F|Let\'s meet at two.'],'What time will they meet?',['At two.','At two thirty.','At three.','At one thirty.'],'映画の開始時刻と会う時刻は別。',["2時30分は映画が始まる時刻です。","3時という時刻は出てきません。","1時30分という時刻は出てきません。"]],
[['M|Do you have any pets, Lisa?','F|I have two cats.','M|I have a rabbit.'],'What does the boy have?',['A rabbit.','Two cats.','A dog.','A bird.'],'男の子の発言 I have a rabbit. に注目。',["ねこを飼っているのは女の子です。","犬の話は出てきません。","鳥の話は出てきません。"]],
[['F|It\'s cold today.','M|Yes. Let\'s wear coats.','F|I have a hat, too.'],'How is the weather today?',['It is cold.','It is hot.','It is rainy.','It is sunny.'],'cold は「寒い」。',["「暑い」の意味。話の内容と反対です。","雨の話は出てきません。","晴れの話は出てきません。"]],
[['M|Excuse me, Ms. Green. Where is the post office?','F|It\'s next to the bank. Go straight.'],'Where is the post office?',['Next to the bank.','Next to the school.','Behind the park.','In front of the station.'],'next to ～ は「～のとなり」。',["学校のとなりとは言っていません。","公園のうしろとは言っていません。","駅の前とは言っていません。"]],
[['F|Ken, is your father a teacher?','M|No. He\'s a doctor. My mother is a teacher.'],'What is Ken\'s father?',['A doctor.','A teacher.','A cook.','A student.'],'No のあとに He\'s a doctor. と答えている。',["先生なのはケンのお母さんです。","料理人の話は出てきません。","学生の話は出てきません。"]],
[['M|What do you do on Sundays?','F|I play the piano in the morning. I watch TV in the afternoon.'],'What does the girl do in the afternoon?',['She watches TV.','She plays the piano.','She studies.','She plays tennis.'],'in the afternoon は「午後に」。',["ピアノをひくのは午前中です。","勉強するとは言っていません。","テニスの話は出てきません。"]],
[['F|How much is this notebook?','M|It\'s two hundred yen.','F|I\'ll take two.'],'How many notebooks will the girl buy?',['Two.','One.','Three.','Four.'],'I\'ll take two. は「2つください」。',["1冊ではなく2冊買います。","3冊とは言っていません。","4冊とは言っていません。"]],
[['M|When is your school trip?','F|It\'s in October.','M|Where will you go?','F|To Kyoto.'],'Where will the girl go on the school trip?',['To Kyoto.','To Osaka.','To Tokyo.','To Nara.'],'Where に対する最後の答えを聞く。',["大阪の話は出てきません。","東京の話は出てきません。","奈良の話は出てきません。"]],
];
const XI=[
['👨🚗',["A man is driving a car.","A man is riding a bike.","A man is cooking dinner."],'drive a car は「車を運転する」。',["自転車ではなく車に乗っています。","料理ではなく運転している絵です。"]],
['👧🎹',["A girl is playing the piano.","A girl is playing the guitar.","A girl is drinking milk."],'piano は「ピアノ」。',["ギターではなくピアノです。","牛乳を飲んでいる絵ではありません。"]],
['🐶🏃',["A dog is running.","A dog is sleeping.","A cat is running."],'動物と動作の両方を確かめる。',["犬は寝ていません。走っています。","走っているのは猫ではなく犬です。"]],
['👦🚲',["A boy is riding a bike.","A boy is walking to school.","A boy is playing baseball."],'ride a bike は「自転車に乗る」。',["歩いているのではなく自転車に乗っています。","野球をしている絵ではありません。"]],
['🌞🏖️',["It is a sunny day.","It is a rainy day.","It is a snowy day."],'sunny は「晴れた」。',["雨ではなく晴れです。","雪ではなく晴れです。"]],
['👩🛒🍎',["A woman is buying apples.","A woman is eating bananas.","A woman is cooking fish."],'buy は「買う」。',["食べているのではなく買っています。バナナでもありません。","料理をしている絵ではありません。"]],
['👨👧🍰',["A man and a girl are eating cake.","A man and a girl are playing soccer.","A man and a girl are reading books."],'cake は「ケーキ」。',["サッカーをしている絵ではありません。","本を読んでいる絵ではありません。"]],
['🐟🌊',["A fish is swimming in the water.","A bird is flying in the sky.","A dog is running in the park."],'fish は「魚」。',["鳥ではなく魚の絵です。","犬ではなく魚の絵です。"]],
['🎂🕯️',["There is a birthday cake.","There is a hamburger.","There is a pizza."],'birthday cake は「誕生日ケーキ」。',["ハンバーガーの絵ではありません。","ピザの絵ではありません。"]],
['👦📺',["A boy is watching TV.","A boy is listening to music.","A boy is writing a letter."],'watch TV は「テレビを見る」。',["音楽を聞いている絵ではありません。","手紙を書いている絵ではありません。"]],
['👩📞',["A woman is using a phone.","A woman is taking a photo.","A woman is reading a newspaper."],'phone は「電話」。',["写真をとっている絵ではありません。","新聞を読んでいる絵ではありません。"]],
['🐦🌳',["A bird is in the tree.","A bird is on the table.","A cat is in the tree."],'tree は「木」。',["テーブルの上ではなく木の中にいます。","木の中にいるのは猫ではなく鳥です。"]],
['👦🏊',["A boy is swimming.","A boy is dancing.","A boy is running."],'swim は「泳ぐ」。',["おどっている絵ではありません。","走っている絵ではありません。"]],
['👧🎨',["A girl is drawing a picture.","A girl is washing her hands.","A girl is brushing her teeth."],'draw a picture は「絵をかく」。',["手を洗っている絵ではありません。","歯をみがいている絵ではありません。"]],
['👧🚆',["A girl is on the train.","A girl is on the bus.","A girl is in the car."],'train は「電車」。',["バスではなく電車です。","車ではなく電車です。"]],
['👨🎸',["A man is playing the guitar.","A man is eating lunch.","A man is washing a car."],'guitar は「ギター」。',["昼食を食べている絵ではありません。","車を洗っている絵ではありません。"]],
];
const XD=[
['My birthday is in April.',['April','August','October','July'],'月の名前を聞き分ける。',['8月','10月','7月']],
['The train leaves at ten forty.',['forty','fourteen','four','fifty'],'forty と fourteen の聞き分け。',['14','4','50']],
['We have English on Tuesday.',['Tuesday','Thursday','Saturday','Sunday'],'曜日の名前。',['木曜日','土曜日','日曜日']],
['She has long hair.',['long','short','black','brown'],'hair は「髪」。',['短い','黒い','茶色の']],
['I eat rice for breakfast.',['rice','bread','salad','eggs'],'食べ物の名前。',['パン','サラダ','卵']],
['My father works at a bank.',['bank','hospital','school','store'],'場所の名前。',['病院','学校','店']],
['It is very hot today.',['hot','cold','cool','warm'],'天気・気温を表す語。',['寒い','涼しい','暖かい']],
['He plays the guitar well.',['guitar','piano','violin','drum'],'楽器の名前。',['ピアノ','バイオリン','ドラム']],
['There are seven days in a week.',['seven','eleven','seventeen','seventy'],'seven / seventeen / seventy の聞き分け。',['11','17','70']],
['I go to bed at ten.',['bed','bus','bag','beach'],'b で始まる語の聞き分け。',['バス','かばん','浜辺']],
['Please close the window.',['window','door','book','box'],'close は「閉める」。',['ドア','本','箱']],
['My cousin lives in Italy.',['Italy','India','Japan','France'],'国の名前。',['インド','日本','フランス']],
['There is a big tree in the park.',['tree','three','flower','house'],'tree と three の聞き分け。',['3','花','家']],
['I want some water, please.',['water','winter','window','wall'],'w で始まる語の聞き分け。',['冬','窓','かべ']],
["Tom's brother is a singer.",['singer','teacher','doctor','player'],'職業の名前。',['先生','医者','選手']],
['She is reading a comic book.',['reading','writing','buying','making'],'-ing の動作を聞き分ける。',['書いている','買っている','作っている']],
['The bag is twelve dollars.',['twelve','twenty','two','ten'],'値段の数字。',['20','2','10']],
['My mother makes good soup.',['soup','salad','pizza','cake'],'料理の名前。',['サラダ','ピザ','ケーキ']],
['We go swimming in summer.',['summer','winter','spring','fall'],'季節の名前。',['冬','春','秋']],
['He is my best friend.',['best','busy','big','bad'],'b で始まる形容詞の聞き分け。',['忙しい','大きい','悪い']],
];
XA.forEach((x,i)=>{const id='5a'+(25+i);DATA5.push({id,t:'a',s:L(x[0]),c:x[1],a:0,e:x[2],ty:'応答'});W[id]=x[3]});
XB.forEach((x,i)=>{const id='5b'+(17+i);DATA5.push({id,t:'b',s:L(x[0]),q:x[1],c:x[2],a:0,e:x[3],ty:'内容一致'});W[id]=x[4]});
XI.forEach((x,i)=>{const id='5i'+(21+i);DATA5.push({id,t:'i',pic:x[0],c:x[1],a:0,e:x[2],ty:'イラスト'});W[id]=x[3]});
XD.forEach((x,i)=>{const id='5d'+(31+i);DATA5.push({id,t:'d',s:x[0],c:x[1],a:0,e:x[2],ty:'聞き取り'});W[id]=x[3].map(m=>'「'+m+'」の意味。この文には合いません。')});
})();
