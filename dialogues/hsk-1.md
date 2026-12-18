# HSK 1 dialogues

Written dialogues for the lessons' audio, before recording (guide: docs/guia-conteudo.md). One
`## id | scene` heading per dialogue, the id being level-lesson plus a letter (1-7a, 1-7b, 1-7c); `Q: question |
expected answer` lines (in English; the tutor asks them in the learner's language, the learner answers in Chinese);
then one line per spoken line, `speaker | Hanzi | pinyin`, as in listening/hsk-1.md: A is the woman's voice, B the
man's; Hanzi with its blocks of meaning in brackets and the punctuation outside; pinyin one entry per block, as said.
`python3 tools/check_dialogues.py 1` checks them. Not yet read by a native speaker; nothing recorded.

## 1-1a | In the hallway she bumps into someone, and it's her teacher
Q: What does A say first? | 对不起
Q: Who did she bump into? | 王老师
Q: The second time she says sorry, what does he answer? | 没关系
A | [哦]！[对不起]，[对不起]！ | ò / duìbuqǐ / duìbuqǐ
B | [没事]，[没事]。 | méishì / méishì
A | [王老师]？[您好]！ | Wáng lǎoshī / nín hǎo
B | [哦]，[你好]，[你好]！ | ò / nǐ hǎo / nǐ hǎo
A | [对不起]，[王老师]！ | duìbuqǐ / Wáng lǎoshī
B | [没关系]！[再见]！ | méi guānxi / zàijiàn
A | [再见]！ | zàijiàn

## 1-1b | She arrives late at Uncle Gao's and thanks him for waiting
Q: Whose place is she at? | 高叔叔
Q: What does she say right after hello? | 对不起
Q: What does Uncle Gao answer to the thanks? | 不客气
A | [高叔叔]，[您好]！ | Gāo shūshu / nín hǎo
B | [哦]，[你好]！ | ò / nǐ hǎo
A | [对不起]，[对不起]！ | duìbuqǐ / duìbuqǐ
B | [没关系]，[没关系]。 | méi guānxi / méi guānxi
A | [谢谢][高叔叔]！ | xièxie / Gāo shūshu
B | [不客气]！ | bú kèqi

## 1-1c | On the stairs, neighbor Aunt Li hands him something he forgot
Q: Who is A? | 李阿姨
Q: How does he greet her? | 您好
Q: What does she say to his thanks? | 没事，不客气
A | [你好]！ | nǐ hǎo
B | [李阿姨]，[您好]！ | Lǐ āyí / nín hǎo
A | [嗯]…… | ǹg
B | [哦]！[谢谢李阿姨]！[谢谢]，[谢谢]！ | ò / xièxie Lǐ āyí / xièxie / xièxie
A | [没事]，[不客气]！ | méishì / bú kèqi
B | [再见]！ | zàijiàn
A | [再见]！ | zàijiàn

## 1-2a | A friend comes over: she offers tea, he'd rather have water
Q: What does she offer first? | 茶
Q: Does he want it? | 不要
Q: What does he drink in the end? | 水
A | [你好]！[请]，[请]！ | nǐ hǎo / qǐng / qǐng
B | [谢谢]！ | xièxie
A | [你要喝茶吗]？ | nǐ yào hē chá ma
B | [嗯]…[不要]，[谢谢]。 | ǹg / bú yào / xièxie
A | [不喝茶]？[喝水吗]？ | bù hē chá / hē shuǐ ma
B | [好啊]！[我想喝水]。 | hǎo a / wǒ xiǎng hē shuǐ
A | [好的]，[请喝水]。 | hǎo de / qǐng hē shuǐ
B | [谢谢]！ | xièxie

## 1-2b | Two coworkers are hungry; who is going to cook?
Q: Does A like to cook? | 不喜欢
Q: Who cooks in the end? | B做饭
Q: What does A like? | 喜欢吃
A | [你想吃饭吗]？ | nǐ xiǎng chī fàn ma
B | [想]！[我想吃饭]。 | xiǎng / wǒ xiǎng chī fàn
A | [你喜欢做饭吗]？ | nǐ xǐhuan zuò fàn ma
B | [喜欢]！[你喜欢吗]？ | xǐhuan / nǐ xǐhuan ma
A | [我不喜欢做饭]。 | wǒ bù xǐhuan zuò fàn
B | [哦]…[好吧]。[我做饭]。 | ò / hǎo ba / wǒ zuò fàn
A | [谢谢]！[我喜欢吃]！ | xièxie / wǒ xǐhuan chī

## 1-2c | Mom wants him to eat; he says no, then changes his mind
Q: What does she offer to do? | 做饭
Q: What does he want at first? | 喝茶
Q: Does he eat in the end? | 吃
A | [你吃饭吗]？[我做饭]。 | nǐ chī fàn ma / wǒ zuò fàn
B | [不吃]，[不吃]，[谢谢]。 | bù chī / bù chī / xièxie
A | [不吃饭]？[你不想吃吗]？ | bù chī fàn / nǐ bù xiǎng chī ma
B | [不想]。[我想喝茶]。 | bù xiǎng / wǒ xiǎng hē chá
A | [好吧]，[请喝茶]。 | hǎo ba / qǐng hē chá
B | [嗯]……[我要吃饭]！ | ǹg / wǒ yào chī fàn
A | [哦]？[好啊]！ | ò / hǎo a

## 1-3a | At a café the barista asks her name for the cup, and gets it wrong
Q: What does she order? | 茶
Q: What name does he say by mistake? | Hana
Q: What is her name? | 她叫Ana
B | [你好]！[你要什么]？ | nǐ hǎo / nǐ yào shénme
A | [我要茶]，[谢谢]。 | wǒ yào chá / xièxie
B | [好的]。[请问]，[你叫什么名字]？ | hǎo de / qǐngwèn / nǐ jiào shénme míngzi
A | [我叫Ana]。 | wǒ jiào Ana
B | [Hana]？ | Hana
A | [不是]，[不是]。[Ana]！ | bú shì / bú shì / Ana
B | [哦]，[对不起]！[Ana]，[请喝茶]！ | ò / duìbuqǐ / Ana / qǐng hē chá
A | [没关系]，[谢谢]！ | méi guānxi / xièxie

## 1-3b | At the school door she asks a man if he is Professor Wang; he isn't
Q: Is B Professor Wang? | 不是
Q: Who does she want to see? | 王老师
Q: Who does she thank at the end? | 老张
A | [请问]，[您是王老师吗]？ | qǐngwèn / nín shì Wáng lǎoshī ma
B | [不是]，[我是老张]。 | bú shì / wǒ shì Lǎo Zhāng
A | [哦]，[对不起]！ | ò / duìbuqǐ
B | [没事]。[王老师]？[他是王老师]。 | méishì / Wáng lǎoshī / tā shì Wáng lǎoshī
A | [他]？[哦]，[谢谢]！[谢谢老张]！ | tā / ò / xièxie / xièxie Lǎo Zhāng
B | [不客气]！ | bú kèqi

## 1-3c | Making tea for friends: who wants what
Q: Does B like tea? | 喜欢
Q: Who else likes tea? | Ana
Q: What does Ana want today? | 她要喝水
A | [你喜欢喝茶吗]？ | nǐ xǐhuan hē chá ma
B | [喜欢]！[Ana也喜欢]。 | xǐhuan / Ana yě xǐhuan
A | [Ana]？[她是谁]？ | Ana / tā shì shéi
B | [她]？[她叫Ana]，[我]…… | tā / tā jiào Ana / wǒ
A | [哦]！[她也要喝茶吗]？ | ò / tā yě yào hē chá ma
B | [不]，[不]。[她要喝水]。 | bù / bù / tā yào hē shuǐ
A | [好的]。[我也喝茶]！ | hǎo de / wǒ yě hē chá

## 1-7a | Looking at his family photo: the "older brother" is his younger one
Q: Who is the young man in the photo? | 他弟弟
Q: How old is he this year? | 十八岁
Q: How many people are in B's family? | 六口人
Q: Who is in A's family? | 爸爸、妈妈和她
A | [这是你家人吗]？ | zhè shì nǐ jiārén ma
B | [是]。[这是我爸爸]，[这是我妈妈]。 | shì / zhè shì wǒ bàba / zhè shì wǒ māma
A | [他呢]？[是你哥哥吗]？ | tā ne / shì nǐ gēge ma
B | [不是]，[他是我弟弟]。[他今年十八岁]。 | bú shì / tā shì wǒ dìdi / tā jīnnián shíbā suì
A | [哦]！[你有姐姐吗]？ | ò / nǐ yǒu jiějie ma
B | [没有]。[我有两个妹妹]。 | méiyǒu / wǒ yǒu liǎng ge mèimei
A | [你家有几口人]？ | nǐ jiā yǒu jǐ kǒu rén
B | [六口人]！[你们家呢]？ | liù kǒu rén / nǐmen jiā ne
A | [我家三口人]：[爸爸]、[妈妈和我]。 | wǒ jiā sān kǒu rén / bàba / māma hé wǒ

## 1-7b | She asks if he went to his mom's yesterday; he couldn't
Q: Did he go to his mom's yesterday? | 没有
Q: Why not? Where is his mom? | 她去北京了
Q: Who lives in Beijing? | 他姐姐
Q: When is he going? | 明天
A | [你昨天去你妈妈家了吗]？ | nǐ zuótiān qù nǐ māma jiā le ma
B | [没有]。[我妈妈昨天不在家]。 | méiyǒu / wǒ māma zuótiān bú zài jiā
A | [哦]？[她在哪儿]？ | ò / tā zài nǎr
B | [她去北京了]。[我姐姐在北京]。 | tā qù Běijīng le / wǒ jiějie zài Běijīng
A | [那你今天去吗]？ | nà nǐ jīntiān qù ma
B | [今天不去]，[明天去]。[我很想她]！ | jīntiān bú qù / míngtiān qù / wǒ hěn xiǎng tā
A | [你很爱你妈妈]！ | nǐ hěn ài nǐ māma
B | [是啊]！[我爱我家人]。 | shì a / wǒ ài wǒ jiārén

## 1-7c | Neighbor Aunt Li meets him at the building door on a busy day
Q: What is his apartment number? | 三零二
Q: And Aunt Li's? | 四零二
Q: Who is at his place today? | 爸爸妈妈、哥哥姐姐
Q: How many people are there in all? | 九个人
A | [你好]！[你家在几零几]？ | nǐ hǎo / nǐ jiā zài jǐ líng jǐ
B | [三零二]。[李阿姨]，[您呢]？ | sān líng èr / Lǐ āyí / nín ne
A | [四零二]！[今天你家人很多啊]！ | sì líng èr / jīntiān nǐ jiā rén hěn duō a
B | [是啊]！[我爸爸妈妈]、[哥哥姐姐都在]。 | shì a / wǒ bàba māma / gēge jiějie dōu zài
A | [你们家有多少人]？ | nǐmen jiā yǒu duōshao rén
B | [九个人]！[我妈妈很高兴]！ | jiǔ ge rén / wǒ māma hěn gāoxìng
A | [很好]！[你妈妈很爱你们]！ | hěn hǎo / nǐ māma hěn ài nǐmen
B | [谢谢李阿姨]！[再见]！ | xièxie Lǐ āyí / zàijiàn

## 1-4a | Voice messages: she thinks he goes to Beijing today, but he's in Shanghai until tomorrow
Q: Is he going to Beijing today? | 今天不去，明天去
Q: Where is he today? | 上海
Q: Where is she? | 北京
Q: What will she do tomorrow? | 请他喝茶
A | [你在哪儿]？[你今天去北京吗]？ | nǐ zài nǎr / nǐ jīntiān qù Běijīng ma
B | [今天不去]，[明天去]。 | jīntiān bú qù / míngtiān qù
A | [哦]，[你今天在哪儿]？ | ò / nǐ jīntiān zài nǎr
B | [我在上海]。[你也在上海吗]？ | wǒ zài Shànghǎi / nǐ yě zài Shànghǎi ma
A | [不是]，[我在北京]！[明天我请你喝茶]！ | bú shì / wǒ zài Běijīng / míngtiān wǒ qǐng nǐ hē chá
B | [好啊]！[谢谢]！ | hǎo a / xièxie

## 1-4b | At a party he is sure she is Chinese; she isn't, but she speaks Chinese
Q: Is she Chinese? | 不是
Q: What language does she speak? | 汉语
Q: What is her name? | Ana
Q: When is she going to China? | 明天
B | [你好]！[你是中国人吗]？ | nǐ hǎo / nǐ shì Zhōngguó rén ma
A | [不是]，[我不是中国人]。 | bú shì / wǒ bú shì Zhōngguó rén
B | [哦]？[你会说汉语]！ | ò / nǐ huì shuō Hànyǔ
A | [会]！[我喜欢说中文]。 | huì / wǒ xǐhuan shuō Zhōngwén
B | [你叫什么名字]？[你是哪国人]？ | nǐ jiào shénme míngzi / nǐ shì nǎ guó rén
A | [我叫Ana]。[你说什么]？[哪国人]？ | wǒ jiào Ana / nǐ shuō shénme / nǎ guó rén
B | [嗯]，[你想去中国吗]？ | ǹg / nǐ xiǎng qù Zhōngguó ma
A | [想]！[我明天去中国]！ | xiǎng / wǒ míngtiān qù Zhōngguó
B | [明天]？[哇]！ | míngtiān / wā

## 1-4c | A student looks for Teacher Wang; he isn't in today, he went to Shanghai
Q: Is Teacher Wang here today? | 不在
Q: Where did he go? | 上海
Q: When did he go? | 昨天
Q: Will he be here tomorrow? | 明天在
A | [请问]，[王老师在哪儿]？ | qǐngwèn / Wáng lǎoshī zài nǎr
B | [王老师]？[他今天不在]。 | Wáng lǎoshī / tā jīntiān bú zài
A | [哦]？[他去哪儿]？ | ò / tā qù nǎr
B | [他去上海]。[昨天去]。 | tā qù Shànghǎi / zuótiān qù
A | [你说什么]？[上海]？ | nǐ shuō shénme / Shànghǎi
B | [是]，[上海]。 | shì / Shànghǎi
A | [他明天在吗]？ | tā míngtiān zài ma
B | [明天在]！ | míngtiān zài
A | [好的]，[谢谢]！ | hǎo de / xièxie

## 1-5a | She introduces her friend Leo to Lao Zhang, but the two already know each other
Q: Does Lao Zhang know Leo? | 认识
Q: How does he know him? | 他是他朋友的朋友
Q: Where is Lao Zhang from? | 上海
Q: Who pays for the tea? | 老张
A | [老张]，[这是我朋友]，[Leo]。 | Lǎo Zhāng / zhè shì wǒ péngyou / Leo
B | [Leo]？[哦]！[我认识他]！ | Leo / ò / wǒ rènshi tā
A | [你们认识]？ | nǐmen rènshi
B | [认识]！[他是我朋友的朋友]。 | rènshi / tā shì wǒ péngyou de péngyou
A | [那你们都是北京人]？ | nà nǐmen dōu shì Běijīng rén
B | [不]，[我是上海人]，[他是北京人]。 | bù / wǒ shì Shànghǎi rén / tā shì Běijīng rén
A | [哦]！[那我们都是朋友]！ | ò / nà wǒmen dōu shì péngyou
B | [是啊]！[我请你们喝茶]！ | shì a / wǒ qǐng nǐmen hē chá

## 1-5b | At a hotel bar the waiter takes her for Ms Chen; Ms Chen is the other lady
Q: What does she want to drink? | 水
Q: What do her friends drink? | 茶
Q: Is she Ms Chen? | 不是
B | [女士]，[您好]！[您要喝茶吗]？ | nǚshì / nín hǎo / nín yào hē chá ma
A | [我不喝茶]，[谢谢]。[我要水]。 | wǒ bù hē chá / xièxie / wǒ yào shuǐ
B | [好的]。[您的朋友呢]？[他们也要水吗]？ | hǎo de / nín de péngyou ne / tāmen yě yào shuǐ ma
A | [他们]？[他们都喜欢喝茶]。 | tāmen / tāmen dōu xǐhuan hē chá
B | [好的]。[请问]，[您是陈女士吗]？ | hǎo de / qǐngwèn / nín shì Chén nǚshì ma
A | [不是]。[那是陈女士]。 | bú shì / nà shì Chén nǚshì
B | [哦]，[对不起]！ | ò / duìbuqǐ
A | [没事]！ | méishì

## 1-5c | At a party she says "nice to meet you", but they met yesterday
Q: Do they know each other? | 认识
Q: Where did they meet? | 北京大学
Q: When? | 昨天
Q: Who are the women? | 她的朋友
A | [你好]！[我叫Ana]。[认识你很高兴]！ | nǐ hǎo / wǒ jiào Ana / rènshi nǐ hěn gāoxìng
B | [Ana]，[我们认识]！ | Ana / wǒmen rènshi
A | [哦]？[我们认识吗]？ | ò / wǒmen rènshi ma
B | [认识]！[昨天]，[在北京大学]！ | rènshi / zuótiān / zài Běijīng Dàxué
A | [哎呀]！[对不起]，[对不起]！[你是陈先生]！ | āiyā / duìbuqǐ / duìbuqǐ / nǐ shì Chén xiānsheng
B | [是]！[没关系]。[她们呢]？[她们是你的朋友吗]？ | shì / méi guānxi / tāmen ne / tāmen shì nǐ de péngyou ma
A | [是]，[她们都是我的朋友]。[她们都很想认识你]！ | shì / tāmen dōu shì wǒ de péngyou / tāmen dōu hěn xiǎng rènshi nǐ
B | [是吗]？[我也很高兴]！ | shì ma / wǒ yě hěn gāoxìng

## 1-6a | She tries to guess his age and gets it wrong; then she lies about hers
Q: What age did she guess? | 二十五
Q: How old is he? | 三十二
Q: How old does she say she is first? | 十八
Q: And her real age? | 二十九
A | [你今年多大了]？ | nǐ jīnnián duō dà le
B | [你想想]！ | nǐ xiǎngxiang
A | [嗯]……[二十五]？ | ǹg / èrshíwǔ
B | [不是]！[我今年三十二了]。 | bú shì / wǒ jīnnián sānshí'èr le
A | [三十二]？[哦]，[对不起]！ | sānshí'èr / ò / duìbuqǐ
B | [没事]！[你呢]？[你几岁]？ | méishì / nǐ ne / nǐ jǐ suì
A | [我]？[我十八岁]！ | wǒ / wǒ shíbā suì
B | [十八]？[哈哈]！ | shíbā / hāha
A | [好吧]……[二十九]。 | hǎo ba / èrshíjiǔ

## 1-6b | Talking about Teacher Wang: older than she thought
Q: How old is Teacher Wang? | 七十一
Q: How old did she think he was? | 六十
Q: Who else is the same age? | 陈先生
A | [王老师今年多大了]？ | Wáng lǎoshī jīnnián duō dà le
B | [王老师]？[他今年七十一了]。 | Wáng lǎoshī / tā jīnnián qīshíyī le
A | [七十一]？[不是六十吗]？ | qīshíyī / bú shì liùshí ma
B | [不是]，[他七十一岁了]！ | bú shì / tā qīshíyī suì le
A | [哇]！[他很好]！ | wā / tā hěn hǎo
B | [是啊]。[陈先生也七十一]。[他们都七十一岁]！ | shì a / Chén xiānsheng yě qīshíyī / tāmen dōu qīshíyī suì
A | [哦]！[他们是朋友]？ | ò / tāmen shì péngyou
B | [是]！ | shì

## 1-6c | Fourteen or forty? The classic mix-up of 十 and 四
Q: How old is he? | 十四
Q: What did she hear? | 四十
Q: How old is she? | 四十
Q: What did he hear? | 十四
A | [你今年多大了]？ | nǐ jīnnián duō dà le
B | [我十四岁]。 | wǒ shísì suì
A | [四十]？ | sìshí
B | [不是]，[不是]！[十四]！[十]，[四]！ | bú shì / bú shì / shísì / shí / sì
A | [哦]！[十四]！[对不起]！ | ò / shísì / duìbuqǐ
B | [您呢]？[您今年多大了]？ | nín ne / nín jīnnián duō dà le
A | [我]？[我四十八了]！ | wǒ / wǒ sìshíbā le
B | [十四]？ | shísì
A | [哈哈]，[不是]！[四十八]！ | hāha / bú shì / sìshíbā

## 1-8a | Mom calls: he didn't call her yesterday, but he's coming over tomorrow
Q: Did he call his mom yesterday? | 没有
Q: Where was he yesterday? | 上海
Q: When is he going to her place? | 明天
Q: What will his mom do? | 做饭
A | [喂]？ | wèi
B | [喂]，[妈妈]！[是我]。 | wèi / māma / shì wǒ
A | [哦]！[你昨天没给我打电话]！ | ò / nǐ zuótiān méi gěi wǒ dǎ diànhuà
B | [对不起]，[妈妈]。[我昨天在上海]。 | duìbuqǐ / māma / wǒ zuótiān zài Shànghǎi
A | [今天呢]？[你在哪儿]？ | jīntiān ne / nǐ zài nǎr
B | [今天在北京]。[明天我去你家]！ | jīntiān zài Běijīng / míngtiān wǒ qù nǐ jiā
A | [好啊]！[我给你做饭]！ | hǎo a / wǒ gěi nǐ zuò fàn
B | [好的]！[我很想吃妈妈做的饭]！ | hǎo de / wǒ hěn xiǎng chī māma zuò de fàn

## 1-8b | She can't find her phone; he calls it, and it rings in his hand
Q: What is she looking for? | 手机
Q: What does he do to help? | 给她打电话
Q: Who has her phone? | 他
Q: And where is his own phone? | 在家
A | [哎呀]，[我的手机]！[我的手机在哪儿]？ | āiyā / wǒ de shǒujī / wǒ de shǒujī zài nǎr
B | [你的手机]？[我给你打电话]。 | nǐ de shǒujī / wǒ gěi nǐ dǎ diànhuà
A | [好]，[谢谢]！ | hǎo / xièxie
B | [嗯]……[哦]？[这是你的手机吗]？ | ǹg / ò / zhè shì nǐ de shǒujī ma
A | [是]！[哈哈]，[我的手机]！ | shì / hāha / wǒ de shǒujī
B | [对不起]，[对不起]！[我也有这个手机]！ | duìbuqǐ / duìbuqǐ / wǒ yě yǒu zhège shǒujī
A | [没关系]！[那你的电话呢]？ | méi guānxi / nà nǐ de diànhuà ne
B | [我的]？[哦]……[在家]！ | wǒ de / ò / zài jiā

## 1-8c | Wrong number: she wants Mr Chen, but it's Lao Zhang's phone, and he knows Chen
Q: Who does she want to talk to? | 陈先生
Q: Whose phone is it? | 老张的
Q: Does Lao Zhang know Mr Chen? | 认识，他们是朋友
Q: What does Lao Zhang offer? | 陈先生的手机
A | [喂]，[你好]！[请问]，[你是陈先生吗]？ | wèi / nǐ hǎo / qǐngwèn / nǐ shì Chén xiānsheng ma
B | [不是]。[这是老张的电话]。 | bú shì / zhè shì Lǎo Zhāng de diànhuà
A | [哦]？[这不是陈先生的电话吗]？ | ò / zhè bú shì Chén xiānsheng de diànhuà ma
B | [不是]。[对不起]。 | bú shì / duìbuqǐ
A | [没关系]。[再见]！ | méi guānxi / zàijiàn
B | [哦]，[你要陈先生的手机吗]？[我有]！ | ò / nǐ yào Chén xiānsheng de shǒujī ma / wǒ yǒu
A | [你认识他]？ | nǐ rènshi tā
B | [认识]！[我们是朋友]。 | rènshi / wǒmen shì péngyou
A | [哇]，[谢谢你]！ | wā / xièxie nǐ

## 1-9a | In the park she calls his dog "he"; it's a girl
Q: What is the dog's name? | Leo
Q: Is the dog a boy? | 不是，是女的
Q: What pets does she have? | 两只猫
A | [哦]！[你的狗很小]！ | ò / nǐ de gǒu hěn xiǎo
B | [是啊]，[它很小]。 | shì a / tā hěn xiǎo
A | [它叫什么名字]？ | tā jiào shénme míngzi
B | [它叫Leo]。 | tā jiào Leo
A | [Leo]？[它是男的吗]？ | Leo / tā shì nán de ma
B | [不是]，[它是女的]！ | bú shì / tā shì nǚ de
A | [哈哈]，[对不起]，[Leo]！ | hāha / duìbuqǐ / Leo
B | [没关系]！[你家有狗吗]？ | méi guānxi / nǐ jiā yǒu gǒu ma
A | [没有]。[我家有两只猫]。 | méiyǒu / wǒ jiā yǒu liǎng zhī māo

## 1-9b | Two old friends catch up on their kids; her daughter has a boyfriend she has never met
Q: How many kids does he have? | 两个
Q: How old is his son? | 十岁
Q: How old is her daughter? | 十八岁
Q: Does she know the boyfriend? | 不认识
A | [你有孩子吗]？ | nǐ yǒu háizi ma
B | [有]！[我有两个孩子]，[一个儿子]，[一个女儿]。 | yǒu / wǒ yǒu liǎng ge háizi / yí ge érzi / yí ge nǚ'ér
A | [他们多大了]？ | tāmen duō dà le
B | [儿子十岁]，[女儿七岁]。[你呢]？ | érzi shí suì / nǚ'ér qī suì / nǐ ne
A | [我有一个女儿]。[她今年十八岁]。 | wǒ yǒu yí ge nǚ'ér / tā jīnnián shíbā suì
B | [十八]！[她有男朋友吗]？ | shíbā / tā yǒu nánpéngyou ma
A | [有]……[我不认识他]！ | yǒu / wǒ bú rènshi tā
B | [哦]……[哈哈]！ | ò / hāha

## 1-9c | Mom asks about his girlfriend: two cats, a dog, and she wants three kids
Q: What is his girlfriend's name? | Ana
Q: What pets does she have? | 一只狗，两只猫
Q: Does she like kids? | 喜欢
Q: How many kids does she want? | 三个
A | [你有女朋友吗]？ | nǐ yǒu nǚpéngyou ma
B | [有]！[她叫Ana]。 | yǒu / tā jiào Ana
A | [她多大了]？ | tā duō dà le
B | [二十五]。[她有一只狗]，[两只猫]。 | èrshíwǔ / tā yǒu yì zhī gǒu / liǎng zhī māo
A | [它们都在她家]？ | tāmen dōu zài tā jiā
B | [是]。[她很爱它们]。 | shì / tā hěn ài tāmen
A | [她喜欢小朋友吗]？ | tā xǐhuan xiǎopéngyǒu ma
B | [喜欢]！[她想要三个孩子]！ | xǐhuan / tā xiǎng yào sān ge háizi
A | [三个]？[好]，[好]！[很好]！ | sān ge / hǎo / hǎo / hěn hǎo

## 1-10a | She thinks today is Sunday; it's Saturday, and he's invited to her mom's tomorrow too
Q: What day is today? | 星期六
Q: Where is she going tomorrow? | 她妈妈家
Q: Who else is going? | 他
Q: Why is he going? | 她妈妈请他吃饭
A | [今天星期几]？[星期天]？ | jīntiān xīngqī jǐ / xīngqītiān
B | [不是]，[今天星期六]。 | bú shì / jīntiān xīngqīliù
A | [星期六]？[哦]，[那明天是星期天]。 | xīngqīliù / ò / nà míngtiān shì xīngqītiān
B | [是啊]。[今天十月二十号]。 | shì a / jīntiān shí yuè èrshí hào
A | [好]，[明天我去我妈妈家]。 | hǎo / míngtiān wǒ qù wǒ māma jiā
B | [我也去]！ | wǒ yě qù
A | [你也去我妈妈家]？ | nǐ yě qù wǒ māma jiā
B | [是啊]！[你妈妈请我吃饭]。 | shì a / nǐ māma qǐng wǒ chī fàn
A | [哦]？[她没说]！ | ò / tā méi shuō

## 1-10b | Last year Shanghai, next year Nanjing, where her family lives
Q: Where was he last year? | 上海
Q: Where does he want to go next year? | 南京
Q: Whose family lives in Nanjing? | 她家
Q: When will she treat him to tea? | 一月一号
A | [你去年在哪儿]？ | nǐ qùnián zài nǎr
B | [去年]？[我在上海]。 | qùnián / wǒ zài Shànghǎi
A | [今年在北京]，[明年呢]？ | jīnnián zài Běijīng / míngnián ne
B | [明年]……[我想去南京]。 | míngnián / wǒ xiǎng qù Nánjīng
A | [南京]？[我家在南京]！ | Nánjīng / wǒ jiā zài Nánjīng
B | [是吗]？[那明年你请我喝茶]！ | shì ma / nà míngnián nǐ qǐng wǒ hē chá
A | [好啊]！[一月一号]，[我请你]！ | hǎo a / yī yuè yī hào / wǒ qǐng nǐ
B | [一月一号]？[好的]！ | yī yuè yī hào / hǎo de

## 1-10c | Her first day in Beijing; he has lived there two years and she invites him on Sunday
Q: How long has he been in Beijing? | 两年
Q: Which day is today for her? | 第一天
Q: When does she invite him? | 星期日
Q: Is he home on Sunday? | 在
A | [你在北京几年了]？ | nǐ zài Běijīng jǐ nián le
B | [两年了]。[你呢]？ | liǎng nián le / nǐ ne
A | [我]？[今天是我的第一天]！ | wǒ / jīntiān shì wǒ de dì yī tiān
B | [第一天]？[哇]！[你好]，[你好]！ | dì yī tiān / wā / nǐ hǎo / nǐ hǎo
A | [哈哈]，[你好]！[你星期日在家吗]？ | hāha / nǐ hǎo / nǐ xīngqīrì zài jiā ma
B | [星期日]？[在]。 | xīngqīrì / zài
A | [我请你喝茶]，[好吗]？ | wǒ qǐng nǐ hē chá / hǎo ma
B | [好啊]！[九月一日]，[星期日]！ | hǎo a / jiǔ yuè yī rì / xīngqīrì

## 1-11a | She wakes him at eight; he went to bed at two and wants ten more minutes
Q: What time is it? | 八点
Q: When did he go to sleep? | 两点
Q: How many hours did he sleep? | 六个小时
Q: How much longer does he want to rest? | 十分钟
A | [起床]，[起床]！[现在八点了]！ | qǐchuáng / qǐchuáng / xiànzài bā diǎn le
B | [八点]？[嗯]……[我昨天晚上两点睡觉]。 | bā diǎn / ǹg / wǒ zuótiān wǎnshang liǎng diǎn shuìjiào
A | [两点]？[很晚]！ | liǎng diǎn / hěn wǎn
B | [是啊]……[我睡了六个小时]。 | shì a / wǒ shuì le liù ge xiǎoshí
A | [你上午有时间吗]？ | nǐ shàngwǔ yǒu shíjiān ma
B | [有]……[我想休息]……[十分钟]！ | yǒu / wǒ xiǎng xiūxi / shí fēnzhōng
A | [十分钟]？[好吧]。[我做饭]。 | shí fēnzhōng / hǎo ba / wǒ zuò fàn
B | [谢谢]……[八点十分起床]！ | xièxie / bā diǎn shí fēn qǐchuáng

## 1-11b | Finding a time to meet tomorrow: not the morning, not three, so lunch, and then she changes the time
Q: Is he free tomorrow morning? | 没有时间
Q: Why not three o'clock? | 她三点不在
Q: When do they meet? | 中午
Q: What time in the end? | 十二点四十分
A | [你明天什么时候有时间]？ | nǐ míngtiān shénme shíhou yǒu shíjiān
B | [上午没有时间]。[下午三点]？ | shàngwǔ méiyǒu shíjiān / xiàwǔ sān diǎn
A | [三点我不在]。[中午呢]？ | sān diǎn wǒ bú zài / zhōngwǔ ne
B | [中午]？[好啊]！[我们中午吃饭]。 | zhōngwǔ / hǎo a / wǒmen zhōngwǔ chī fàn
A | [十二点半]？ | shí'èr diǎn bàn
B | [好的]，[十二点半]。 | hǎo de / shí'èr diǎn bàn
A | [哦]，[不]，[不]……[十二点四十分]！ | ò / bù / bù / shí'èr diǎn sìshí fēn
B | [好吧]，[四十分]！ | hǎo ba / sìshí fēn

## 1-11c | Early bird and night owl: he gets up at five thirty, she goes to bed at one
Q: When does he get up? | 早上五点半
Q: When does she go to bed? | 一点
Q: When does she get up? | 十点
Q: What does he do at noon? | 睡二十分钟
A | [你什么时候起床]？ | nǐ shénme shíhou qǐchuáng
B | [早上五点半]。 | zǎoshang wǔ diǎn bàn
A | [五点半]？[很早]！ | wǔ diǎn bàn / hěn zǎo
B | [是啊]。[白天我不休息]，[中午睡二十分钟]。 | shì a / báitiān wǒ bù xiūxi / zhōngwǔ shuì èrshí fēnzhōng
A | [你晚上几点睡觉]？ | nǐ wǎnshang jǐ diǎn shuìjiào
B | [晚上九点]。[你呢]？ | wǎnshang jiǔ diǎn / nǐ ne
A | [我]？[晚上一点睡]，[早上十点起床]！ | wǒ / wǎnshang yī diǎn shuì / zǎoshang shí diǎn qǐchuáng
B | [十点]？[哇]，[很晚]！ | shí diǎn / wā / hěn wǎn
A | [嗯]，[我喜欢晚上]！ | ǹg / wǒ xǐhuan wǎnshang

## 1-12a | Mom insists on breakfast; he only wants milk, then gives in to an egg
Q: What does he want for breakfast? | 牛奶
Q: What does he eat in the end? | 一个鸡蛋
Q: Where will he have lunch? | 饭店
Q: What's for dinner? | 饺子
A | [你早饭吃什么]？[面包]？[鸡蛋]？ | nǐ zǎofàn chī shénme / miànbāo / jīdàn
B | [不吃]，[不吃]。[我喝牛奶]。 | bù chī / bù chī / wǒ hē niúnǎi
A | [不吃早饭]？[吃一个鸡蛋]！ | bù chī zǎofàn / chī yí ge jīdàn
B | [好吧]……[一个鸡蛋]。 | hǎo ba / yí ge jīdàn
A | [你午饭吃什么]？ | nǐ wǔfàn chī shénme
B | [面条儿]。[我去饭店吃]。 | miàntiáor / wǒ qù fàndiàn chī
A | [晚饭在家吃]！[我做饭]。 | wǎnfàn zài jiā chī / wǒ zuò fàn
B | [好]，[好]！[晚饭吃什么]？ | hǎo / hǎo / wǎnfàn chī shénme
A | [饺子]！ | jiǎozi
B | [哦]！[好啊]！ | ò / hǎo a

## 1-12b | At a restaurant: no dumplings today, so steamed buns, and no milk either
Q: What did she want? | 饺子
Q: What does she order instead? | 四个包子
Q: What does she ask to drink? | 牛奶
Q: What does she drink in the end? | 茶
B | [你好]！[您要什么]？ | nǐ hǎo / nín yào shénme
A | [我要饺子]。 | wǒ yào jiǎozi
B | [对不起]，[今天没有饺子]。[有包子]。 | duìbuqǐ / jīntiān méiyǒu jiǎozi / yǒu bāozi
A | [包子]？[好吧]，[我要四个包子]。 | bāozi / hǎo ba / wǒ yào sì ge bāozi
B | [好的]。[您喝什么]？ | hǎo de / nín hē shénme
A | [请问]，[有牛奶吗]？ | qǐngwèn / yǒu niúnǎi ma
B | [没有牛奶]，[有茶]。 | méiyǒu niúnǎi / yǒu chá
A | [好]，[我要茶]。 | hǎo / wǒ yào chá
B | [好的]！[我们的包子很好吃]！ | hǎo de / wǒmen de bāozi hěn hǎochī

## 1-12c | Dinner at her place: rice and dishes, a cup that isn't hers, and apples
Q: What does he want for dinner? | 米饭和菜
Q: Whose cup is it? | 她妹妹的
Q: What fruit is there? | 苹果
Q: Did he have lunch? | 没吃
A | [晚饭我做]！[你想吃什么]？ | wǎnfàn wǒ zuò / nǐ xiǎng chī shénme
B | [米饭和菜]。[你做的菜很好吃]！ | mǐfàn hé cài / nǐ zuò de cài hěn hǎochī
A | [好的]！[你喝什么]？[水]？ | hǎo de / nǐ hē shénme / shuǐ
B | [好]！[这是你的杯子吗]？ | hǎo / zhè shì nǐ de bēizi ma
A | [不是]，[那是我妹妹的杯子]。 | bú shì / nà shì wǒ mèimei de bēizi
B | [哦]，[对不起]！ | ò / duìbuqǐ
A | [没事]。[你想吃水果吗]？[有苹果]。 | méishì / nǐ xiǎng chī shuǐguǒ ma / yǒu píngguǒ
B | [好啊]！[我午饭没吃]！ | hǎo a / wǒ wǔfàn méi chī
