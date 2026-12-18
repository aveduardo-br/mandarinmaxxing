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
Q: How many people are there in all? | 五个人
A | [你好]！[你家在几零几]？ | nǐ hǎo / nǐ jiā zài jǐ líng jǐ
B | [三零二]。[李阿姨]，[您呢]？ | sān líng èr / Lǐ āyí / nín ne
A | [四零二]！[今天你家人很多啊]！ | sì líng èr / jīntiān nǐ jiā rén hěn duō a
B | [是啊]！[我爸爸妈妈]、[哥哥姐姐都在]。 | shì a / wǒ bàba māma / gēge jiějie dōu zài
A | [你们家有多少人]？ | nǐmen jiā yǒu duōshao rén
B | [五个人]！[我妈妈很高兴]！ | wǔ ge rén / wǒ māma hěn gāoxìng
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

## 1-4c | He says he speaks Chinese; she tests him, and all he has is "hello" and "thanks"
Q: Does he say he can speak Chinese? | 会
Q: What can he really say? | 你好，谢谢
Q: Where is he going tomorrow? | 中国
Q: What could he say yesterday? | 你好
A | [你会说中文吗]？ | nǐ huì shuō Zhōngwén ma
B | [会]！[我会说汉语]！ | huì / wǒ huì shuō Hànyǔ
A | [哦]？[你说]！ | ò / nǐ shuō
B | [你好]！[谢谢]！ | nǐ hǎo / xièxie
A | [哈哈]！[你今天去哪儿]？ | hāha / nǐ jīntiān qù nǎr
B | [嗯]……[你说什么]？ | ǹg / nǐ shuō shénme
A | [你今天][去哪儿]？ | nǐ jīntiān / qù nǎr
B | [哦]！[今天不去]，[明天去中国]！ | ò / jīntiān bú qù / míngtiān qù Zhōngguó
A | [明天]？[你会说汉语吗]？ | míngtiān / nǐ huì shuō Hànyǔ ma
B | [昨天会说你好]，[今天会说谢谢]！ | zuótiān huì shuō nǐ hǎo / jīntiān huì shuō xièxie

## 1-5a | She introduces her friend Leo to Lao Zhang, but the two already know each other
Q: Does Lao Zhang know Leo? | 认识
Q: How does he know him? | 他是他朋友的朋友
Q: What does Lao Zhang suggest? | 我们去吃饭
A | [老张]，[这是我朋友]，[Leo]。 | Lǎo Zhāng / zhè shì wǒ péngyou / Leo
B | [Leo]？[哦]！[我认识他]！ | Leo / ò / wǒ rènshi tā
A | [你们认识]？ | nǐmen rènshi
B | [认识]！[他是我朋友的朋友]。 | rènshi / tā shì wǒ péngyou de péngyou
A | [哦]！[那我们都是朋友]！ | ò / nà wǒmen dōu shì péngyou
B | [是啊]！[我们去吃饭]？[我很高兴]！ | shì a / wǒmen qù chī fàn / wǒ hěn gāoxìng
A | [好啊]！ | hǎo a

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
B | [没事]！[你呢]？[你多大了]？ | méishì / nǐ ne / nǐ duō dà le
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
A | [哇]！ | wā
B | [是啊]。[陈先生也七十一]。[他们都七十一岁]！ | shì a / Chén xiānsheng yě qīshíyī / tāmen dōu qīshíyī suì
A | [哦]！[他们是朋友]？ | ò / tāmen shì péngyou
B | [是]！ | shì

## 1-6c | Fourteen or forty? The classic mix-up of 十 and 四
Q: How old is he? | 十四
Q: What did she hear? | 四十
Q: How old is she? | 四十八
Q: What did he hear? | 十四
A | [你今年几岁了]？ | nǐ jīnnián jǐ suì le
B | [我十四岁]。 | wǒ shísì suì
A | [四十]？ | sìshí
B | [不是]，[不是]！[十四]！[十]，[四]！ | bú shì / bú shì / shísì / shí / sì
A | [哦]！[十四]！[对不起]！ | ò / shísì / duìbuqǐ
B | [您呢]？[您今年多大了]？ | nín ne / nín jīnnián duō dà le
A | [我]？[我四十八了]！ | wǒ / wǒ sìshíbā le
B | [十四]？ | shísì
A | [哈哈]，[不是]！[四十八]！ | hāha / bú shì / sìshíbā

## 1-8a | He calls mom: he didn't call her yesterday, but he's coming over tomorrow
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

## 1-8b | She can't find her phone; he takes out "his" to call it, and it's hers, so now his is missing
Q: What is she looking for? | 手机
Q: What does he want to do to help? | 给她打电话
Q: Whose phone is he holding? | 她的
Q: Whose phone is missing at the end? | 他的
A | [哎呀]，[我的手机]！[我的手机在哪儿]？ | āiyā / wǒ de shǒujī / wǒ de shǒujī zài nǎr
B | [你的手机]？[我给你打电话]。 | nǐ de shǒujī / wǒ gěi nǐ dǎ diànhuà
A | [好]，[谢谢]！ | hǎo / xièxie
B | [嗯]……[哦]？[这是你的手机吗]？ | ǹg / ò / zhè shì nǐ de shǒujī ma
A | [是]！[哈哈]，[我的手机]！ | shì / hāha / wǒ de shǒujī
B | [对不起]，[对不起]！[我也有这个手机]！ | duìbuqǐ / duìbuqǐ / wǒ yě yǒu zhège shǒujī
A | [没关系]！[那你的手机呢]？ | méi guānxi / nà nǐ de shǒujī ne
B | [我的]？[哦]……[我的手机在哪儿]？ | wǒ de / ò / wǒ de shǒujī zài nǎr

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
Q: When is he going to her family's? | 一月一号
Q: Who will cook? | 她妈妈
A | [你去年在哪儿]？ | nǐ qùnián zài nǎr
B | [去年]？[我在上海]。 | qùnián / wǒ zài Shànghǎi
A | [今年在北京]，[明年呢]？ | jīnnián zài Běijīng / míngnián ne
B | [明年]……[我想去南京]。 | míngnián / wǒ xiǎng qù Nánjīng
A | [南京]？[我家在南京]！ | Nánjīng / wǒ jiā zài Nánjīng
B | [是吗]？[那明年我去你家]！ | shì ma / nà míngnián wǒ qù nǐ jiā
A | [好啊]！[一月一号]，[我妈妈做饭]！ | hǎo a / yī yuè yī hào / wǒ māma zuò fàn
B | [一月一号]？[好的]！ | yī yuè yī hào / hǎo de

## 1-10c | Her first day in Beijing; he has lived there two years and she invites him to eat on Sunday
Q: How long has he been in Beijing? | 两年
Q: Which day is today for her? | 第一天
Q: When does she invite him? | 星期天
Q: Is he home on Sunday? | 在
A | [你在北京几年了]？ | nǐ zài Běijīng jǐ nián le
B | [两年了]。[你呢]？ | liǎng nián le / nǐ ne
A | [我]？[今天是我的第一天]！ | wǒ / jīntiān shì wǒ de dì yī tiān
B | [第一天]？[哇]！[你好]，[你好]！ | dì yī tiān / wā / nǐ hǎo / nǐ hǎo
A | [哈哈]，[你好]！[你星期日在家吗]？ | hāha / nǐ hǎo / nǐ xīngqīrì zài jiā ma
B | [星期天]？[在]。 | xīngqītiān / zài
A | [我们去吃饭]，[好吗]？ | wǒmen qù chī fàn / hǎo ma
B | [好啊]！[九月一号]，[星期天]！ | hǎo a / jiǔ yuè yī hào / xīngqītiān

## 1-11a | She wakes him at eight; he went to bed at two and wants ten more minutes
Q: What time is it? | 八点
Q: When did he go to sleep? | 两点
Q: How many hours did he sleep? | 六个小时
Q: How much longer does he want to rest? | 十分钟
A | [起床]，[起床]！[现在八点了]！ | qǐchuáng / qǐchuáng / xiànzài bā diǎn le
B | [八点]？[嗯]……[我昨天晚上两点睡的]。 | bā diǎn / ǹg / wǒ zuótiān wǎnshang liǎng diǎn shuì de
A | [两点]？[很晚了]！ | liǎng diǎn / hěn wǎn le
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

## 1-13a | At a market stall she haggles: 120 asked, 80 offered, 90 in the end
Q: How much did he ask at first? | 一百二十块
Q: How much did she offer? | 八十
Q: What is the final price? | 九十块
Q: Does she buy anything else? | 不要了
A | [这个多少钱]？ | zhège duōshao qián
B | [一百二十块]。 | yìbǎi èrshí kuài
A | [一百二十]？[太贵了]！[可以便宜一点儿吗]？ | yìbǎi èrshí / tài guì le / kěyǐ piányi yìdiǎnr ma
B | [一百块]，[可以吗]？ | yìbǎi kuài / kěyǐ ma
A | [八十]！ | bāshí
B | [八十]？[不]，[不]……[九十]！ | bāshí / bù / bù / jiǔshí
A | [好吧]，[九十块]。 | hǎo ba / jiǔshí kuài
B | [好的]！[你还要什么]？ | hǎo de / nǐ hái yào shénme
A | [不要了]，[谢谢]！ | bú yào le / xièxie

## 1-13b | She's off to the supermarket; the tea there is too pricey, so he sends her to Lao Zhang's shop
Q: What does he want to buy? | 茶
Q: Why not at the supermarket? | 超市的茶有点儿贵
Q: How much is the supermarket's tea? | 一百五十块
Q: Where does she go in the end? | 老张的店
A | [我去超市]，[还去书店]。[你想买什么]？ | wǒ qù chāoshì / hái qù shūdiàn / nǐ xiǎng mǎi shénme
B | [我想买茶]。 | wǒ xiǎng mǎi chá
A | [超市的茶有点儿贵]。 | chāoshì de chá yǒudiǎnr guì
B | [贵]？[多少钱]？ | guì / duōshao qián
A | [一百五十块]！ | yìbǎi wǔshí kuài
B | [太贵了]！[老张的店也卖茶]，[很便宜]。 | tài guì le / Lǎo Zhāng de diàn yě mài chá / hěn piányi
A | [老张的店]？[好]，[我去那个店]。 | Lǎo Zhāng de diàn / hǎo / wǒ qù nàge diàn
B | [谢谢]！[这是钱]。 | xièxie / zhè shì qián
A | [好的]！ | hǎo de

## 1-13c | Something for their mom costs two thousand; they go halves, then go to the supermarket instead
Q: How much is the thing in the shop? | 两千元
Q: What does she suggest? | 一人一半
Q: Why can't he pay? | 他没有一千块
Q: Where do they go? | 超市
A | [那个商店的东西很好]。 | nàge shāngdiàn de dōngxi hěn hǎo
B | [是]，[也很贵]。[这个]……[两千元]！ | shì / yě hěn guì / zhège / liǎngqiān yuán
A | [两千块]？[我们一人一半]？ | liǎngqiān kuài / wǒmen yì rén yíbàn
B | [一半]？[一千块]……[我没有一千块]。 | yíbàn / yìqiān kuài / wǒ méiyǒu yìqiān kuài
A | [哈哈]，[我也没有]。[我的钱也很少]。 | hāha / wǒ yě méiyǒu / wǒ de qián yě hěn shǎo
B | [我们去超市]？[超市的东西便宜]。 | wǒmen qù chāoshì / chāoshì de dōngxi piányi
A | [好啊]！[妈妈也喜欢超市的东西]！ | hǎo a / māma yě xǐhuan chāoshì de dōngxi

## 1-14a | Getting dressed: she picks a shirt, but he wore it yesterday, so the new one
Q: Which one does she like first? | 那件
Q: Why not that one? | 他昨天穿了
Q: Is the other one new? | 是新的
Q: Which one does he wear? | 这件
B | [我今天穿哪件]？[这件]？[那件]？ | wǒ jīntiān chuān nǎ jiàn / zhè jiàn / nà jiàn
A | [那件很好看]！ | nà jiàn hěn hǎokàn
B | [那件]？[我昨天穿了]。 | nà jiàn / wǒ zuótiān chuān le
A | [哦]……[那这件呢]？[是新的吗]？ | ò / nà zhè jiàn ne / shì xīn de ma
B | [是新的]！[漂亮吗]？ | shì xīn de / piàoliang ma
A | [很漂亮]！[穿这件]！ | hěn piàoliang / chuān zhè jiàn
B | [好的]！[你今天也很漂亮]！ | hǎo de / nǐ jīntiān yě hěn piàoliang
A | [哈哈]，[谢谢]！ | hāha / xièxie

## 1-14b | In a shop: all new clothes, but she likes the one that isn't new, and takes two
Q: Are these clothes new? | 都是新的
Q: Is the one she likes new? | 不是
Q: How many does she take? | 两件
B | [你好]！[你要哪个]？ | nǐ hǎo / nǐ yào nǎge
A | [这些衣服都很漂亮]！ | zhèxiē yīfu dōu hěn piàoliang
B | [是啊]，[这些都是新的]。 | shì a / zhèxiē dōu shì xīn de
A | [那个呢]？[那个很好看]。 | nàge ne / nàge hěn hǎokàn
B | [那个]？[那个不是新的]。 | nàge / nàge bú shì xīn de
A | [没关系]，[我喜欢那个]。[我要那件]，[也要这件]。 | méi guānxi / wǒ xǐhuan nàge / wǒ yào nà jiàn / yě yào zhè jiàn
B | [好的]，[两件]！ | hǎo de / liǎng jiàn

## 1-14c | Packing for Beijing: those clothes aren't his, they're his brother's
Q: Where is he going tomorrow? | 北京
Q: Which clothes is he taking? | 这些，一些新的
Q: Whose are those clothes? | 他哥哥的
Q: Why are they at his place? | 他哥哥穿他的，他穿他哥哥的
A | [你明天去北京]，[穿哪些衣服]？ | nǐ míngtiān qù Běijīng / chuān nǎxiē yīfu
B | [这些]。[一些新的]，[一些不是新的]。 | zhèxiē / yìxiē xīn de / yìxiē bú shì xīn de
A | [那些呢]？[那些你不要吗]？ | nàxiē ne / nàxiē nǐ bú yào ma
B | [那些]？[那些是我哥哥的]！ | nàxiē / nàxiē shì wǒ gēge de
A | [哦]？[你哥哥的衣服在你家]？ | ò / nǐ gēge de yīfu zài nǐ jiā
B | [是啊]！[他穿我的]，[我穿他的]！ | shì a / tā chuān wǒ de / wǒ chuān tā de
A | [哈哈]！[那件好看]，[你穿那件]！ | hāha / nà jiàn hǎokàn / nǐ chuān nà jiàn
B | [这个]？[哪个]？[哦]，[那个]！[好]！ | zhège / nǎge / ò / nàge / hǎo

## 1-15a | Meeting at a café: he's outside looking for her table, and she's right behind him
Q: Where is he? | 外边
Q: Where does she say she is? | 前边
Q: Where does he look for her? | 那边
Q: Where is she really? | 在他后边
A | [你在哪里]？ | nǐ zài nǎlǐ
B | [我在外边]。[你呢]？ | wǒ zài wàibian / nǐ ne
A | [我在这儿]，[在前边]！ | wǒ zài zhèr / zài qiánbian
B | [前边]？[我找一找]……[在那边吗]？ | qiánbian / wǒ zhǎo yi zhǎo / zài nàbiān ma
A | [不在那边]！[我在你后边]！ | bú zài nàbiān / wǒ zài nǐ hòubian
B | [后边]？[哦]！[哈哈]，[你在这里]！ | hòubian / ò / hāha / nǐ zài zhèlǐ

## 1-15b | She can't find her tea; it's not on the table, it's under her chair
Q: What is she looking for? | 她的茶
Q: Where does he say it is first? | 在桌子上
Q: Where is it really? | 在椅子下边
A | [我的茶在哪里]？ | wǒ de chá zài nǎlǐ
B | [你的茶]？[在桌子上]。 | nǐ de chá / zài zhuōzi shang
A | [桌子上]？[桌子上没有]！ | zhuōzi shang / zhuōzi shang méiyǒu
B | [你找一找]。[在你房间里吗]？ | nǐ zhǎo yi zhǎo / zài nǐ fángjiān li ma
A | [不在]。[这里没有]，[那里也没有]…… | bú zài / zhèlǐ méiyǒu / nàlǐ yě méiyǒu
B | [哦]！[在这儿]！[在你的椅子下边]！ | ò / zài zhèr / zài nǐ de yǐzi xiàbian
A | [椅子下边]？[哈哈]，[谢谢]！ | yǐzi xiàbian / hāha / xièxie

## 1-15c | Showing her his new place: his room on this side, his brother's on that side, mom out back
Q: Whose room is on this side? | 他的
Q: Who lives on that side? | 他哥哥
Q: Where does his mom live? | 后边
Q: Is his mom home now? | 不在，在外边
Q: What does she want to do? | 认识他妈妈
B | [这边请]！[这是我的房间]。 | zhèbiān qǐng / zhè shì wǒ de fángjiān
A | [哇]，[很大]！[那边呢]？ | wā / hěn dà / nàbiān ne
B | [那边是我哥哥的房间]。 | nàbiān shì wǒ gēge de fángjiān
A | [你们都住这里]？ | nǐmen dōu zhù zhèlǐ
B | [是]。[我妈妈住后边]。 | shì / wǒ māma zhù hòubian
A | [后边]？[她在家吗]？ | hòubian / tā zài jiā ma
B | [不在]，[她在外边]，[在前边]。 | bú zài / tā zài wàibian / zài qiánbian
A | [我们去那儿]？[我想认识你妈妈]！ | wǒmen qù nàr / wǒ xiǎng rènshi nǐ māma
B | [好啊]！ | hǎo a

## 1-16a | Going to Shanghai: plane or train? He picks the train, then they take a taxi to the station
Q: Where is he going tomorrow? | 上海
Q: How does she think he should go? | 坐飞机
Q: How is he going? | 坐火车
Q: Why? | 他喜欢坐火车
Q: How do they get to the station? | 坐出租车
A | [你明天去上海]？[怎么去]？ | nǐ míngtiān qù Shànghǎi / zěnme qù
B | [坐火车]。 | zuò huǒchē
A | [火车]？[坐飞机吧]！ | huǒchē / zuò fēijī ba
B | [不]，[我喜欢坐火车]。 | bù / wǒ xǐhuan zuò huǒchē
A | [好吧]。[你开车去北京西站吗]？ | hǎo ba / nǐ kāichē qù Běijīng Xīzhàn ma
B | [我没有车]！[我们坐出租车吧]。 | wǒ méiyǒu chē / wǒmen zuò chūzūchē ba
A | [我们]？[我也去]？ | wǒmen / wǒ yě qù
B | [是啊]，[你也来吧]！ | shì a / nǐ yě lái ba

## 1-16b | She has landed and calls him; he thought she was arriving tomorrow
Q: Has she arrived? | 到了
Q: When did he think she was arriving? | 明天
Q: How did she come? | 坐飞机
Q: How will she get to his place? | 坐出租车
A | [我到了]！[你在哪儿]？ | wǒ dào le / nǐ zài nǎr
B | [你到了]？[你不是明天到吗]？ | nǐ dào le / nǐ bú shì míngtiān dào ma
A | [不是]！[今天]！[我坐飞机来的]。 | bú shì / jīntiān / wǒ zuò fēijī lái de
B | [哎呀]，[对不起]！[我开车去]！ | āiyā / duìbuqǐ / wǒ kāichē qù
A | [不要开车了]，[我坐出租车吧]。 | bú yào kāichē le / wǒ zuò chūzūchē ba
B | [好吧]。[你来我家]，[我做饭]！ | hǎo ba / nǐ lái wǒ jiā / wǒ zuò fàn
A | [哈哈]，[好的]！ | hāha / hǎo de

## 1-16c | Mom wants him home for dinner; he says no, then gives in, and won't let dad drive to get him
Q: Where was he going to eat? | 朋友家
Q: Why does he change his mind? | 妈妈做饭了
Q: Who offers to drive? | 他爸爸
Q: How does he go home? | 坐出租车
A | [你今天回家吃饭吗]？ | nǐ jīntiān huí jiā chī fàn ma
B | [不回]，[我在朋友家吃]。 | bù huí / wǒ zài péngyou jiā chī
A | [哦]……[我做饭了]。 | ò / wǒ zuò fàn le
B | [妈妈]……[好吧]，[我回家]！ | māma / hǎo ba / wǒ huí jiā
A | [好啊]！[你怎么回来]？[你爸爸开车去]？ | hǎo a / nǐ zěnme huílai / nǐ bàba kāichē qù
B | [不要]，[不要]！[我坐出租车]。 | bú yào / bú yào / wǒ zuò chūzūchē
A | [好的]！[你爸爸也很想你]！ | hǎo de / nǐ bàba yě hěn xiǎng nǐ

## 1-17a | He's watching TV; she wants to go to the movies with everyone, but the film is on TV right now
Q: What is he doing? | 正在看电视
Q: Where does she want to go? | 电影院
Q: Who else is going? | 大家
Q: Why don't they go out in the end? | 电视也有这个电影
A | [你在做什么]？ | nǐ zài zuò shénme
B | [我正在看电视]。 | wǒ zhèngzài kàn diànshì
A | [不要看电视了]！[我们去电影院]！ | bú yào kàn diànshì le / wǒmen qù diànyǐngyuàn
B | [电影院]？[看什么电影]？ | diànyǐngyuàn / kàn shénme diànyǐng
A | [一个中国电影]！[大家都去]。 | yí ge Zhōngguó diànyǐng / dàjiā dōu qù
B | [哈哈]，[我正在看]！[电视也有]。 | hāha / wǒ zhèngzài kàn / diànshì yě yǒu
A | [哦]？[那]……[我们在家看]！ | ò / nà / wǒmen zài jiā kàn

## 1-17b | Karaoke night: he loves the song, she sings, he didn't hear because he was talking
Q: Does he like the song? | 喜欢，很好听
Q: Who sings? | 她
Q: Did he hear her sing? | 没听见
Q: Why not? | 他在说话
A | [你喜欢听歌吗]？ | nǐ xǐhuan tīng gē ma
B | [喜欢]！[这个歌很好听]。 | xǐhuan / zhège gē hěn hǎotīng
A | [我唱这个]！ | wǒ chàng zhège
B | [好啊]！[大家听]！ | hǎo a / dàjiā tīng
A | [好听吗]？ | hǎotīng ma
B | [对不起]，[我没听见]。[我在说话]。 | duìbuqǐ / wǒ méi tīngjiàn / wǒ zài shuōhuà
A | [你]……[不要说话了]！[听我唱]！ | nǐ / bú yào shuōhuà le / tīng wǒ chàng

## 1-17c | He had fun at Beihai Park and saw Lao Zhang, who was supposed to be in Shanghai
Q: Where did he go yesterday? | 北海公园
Q: Was it fun? | 很好玩儿
Q: Who did he see? | 老张
Q: Where did she think Lao Zhang was? | 上海
A | [你昨天去哪儿玩了]？ | nǐ zuótiān qù nǎr wán le
B | [我去北海公园了]。 | wǒ qù Běihǎi Gōngyuán le
A | [好玩儿吗]？ | hǎowánr ma
B | [很好玩儿]！[我看见老张了]。 | hěn hǎowánr / wǒ kànjiàn Lǎo Zhāng le
A | [老张]？[他昨天不是在上海吗]？ | Lǎo Zhāng / tā zuótiān bú shì zài Shànghǎi ma
B | [不是]！[我看见他了]，[他也看见我了]！ | bú shì / wǒ kànjiàn tā le / tā yě kànjiàn wǒ le
A | [哈哈]！[老张]……[很好玩儿]！ | hāha / Lǎo Zhāng / hěn hǎowánr

## 1-18a | He's freezing in snowy Beijing; she's in Hainan, where it's very hot
Q: How is the weather in Beijing? | 非常冷
Q: What is there in Beijing today? | 雪
Q: Where is she? | 海南
Q: How is the weather there? | 非常热
A | [北京天气怎么样]？ | Běijīng tiānqì zěnmeyàng
B | [非常冷]！[今天有雪]。 | fēicháng lěng / jīntiān yǒu xuě
A | [雪]？[真好]！ | xuě / zhēn hǎo
B | [真好]？[真冷]！[你呢]？[天气怎么样]？ | zhēn hǎo / zhēn lěng / nǐ ne / tiānqì zěnmeyàng
A | [我在海南]，[非常热]！[哈哈]！ | wǒ zài Hǎinán / fēicháng rè / hāha
B | [哎呀]……[我也想去海南]！ | āiyā / wǒ yě xiǎng qù Hǎinán

## 1-18b | A trip to the Great Wall tomorrow; she says the weather is fine, but Lao Zhang says heavy rain
Q: Where do they want to go? | 长城
Q: What does she say about tomorrow's weather? | 很好，不冷，不热
Q: Who says it will rain? | 老张
Q: When do they go in the end? | 今天
A | [明天我们去长城]，[好吗]？ | míngtiān wǒmen qù Chángchéng / hǎo ma
B | [明天天气怎么样]？ | míngtiān tiānqì zěnmeyàng
A | [很好]！[不冷]，[不热]。 | hěn hǎo / bù lěng / bú rè
B | [不下雨吗]？ | bú xià yǔ ma
A | [不下雨]。 | bú xià yǔ
B | [嗯]……[老张说明天有大雨]。 | ǹg / Lǎo Zhāng shuō míngtiān yǒu dà yǔ
A | [大雨]？[哎呀]……[那我们今天去]！ | dà yǔ / āiyā / nà wǒmen jīntiān qù
B | [今天]？[好啊]！ | jīntiān / hǎo a

## 1-18c | A cold day: mom asks if he's cold; he's hot, because of all the hot tea
Q: Is he cold? | 不冷
Q: How is the weather today? | 非常冷
Q: Why is he hot? | 他喝了很多热茶
Q: What does mom want? | 热茶
A | [你冷吗]？ | nǐ lěng ma
B | [不冷]，[不冷]。 | bù lěng / bù lěng
A | [真的]？[今天非常冷]。 | zhēn de / jīntiān fēicháng lěng
B | [我不冷]！[我很热]！ | wǒ bù lěng / wǒ hěn rè
A | [热]？[你喝了什么]？ | rè / nǐ hē le shénme
B | [我喝了很多热茶]！ | wǒ hē le hěn duō rè chá
A | [哈哈]，[好]！[我也要热茶]！ | hāha / hǎo / wǒ yě yào rè chá

## 1-19a | He asks how to write a character; she writes it, but he wanted a different one
Q: What does he want to know? | 她会写这个字吗
Q: Which character does she write? | 你好的你
Q: Which one did he mean? | 您
Q: Does she know how to write it? | 知道
B | [我问你一个问题]，[好吗]？ | wǒ wèn nǐ yí ge wèntí / hǎo ma
A | [好啊]！[什么问题]？ | hǎo a / shénme wèntí
B | [这个字]……[你会写吗]？ | zhège zì / nǐ huì xiě ma
A | [会]！[你]，[你好的你]。 | huì / nǐ / nǐ hǎo de nǐ
B | [不对]，[不对]。[您好的您]！ | bú duì / bú duì / nín hǎo de nín
A | [哦]！[您]！[我知道]。[我写一下]。 | ò / nín / wǒ zhīdào / wǒ xiě yíxià
B | [对]！[谢谢]！[我再写一下]。 | duì / xièxie / wǒ zài xiě yíxià

## 1-19b | Reading aloud from a book: he reads 汉语 instead of 汉字, she corrects him, and he reads it again
Q: What is he reading? | 一本中文书
Q: Did he read the character right? | 不对
Q: What does she ask him to do? | 再读一下
B | [这本书很好]！[我读一下]。 | zhè běn shū hěn hǎo / wǒ dú yíxià
A | [好]。 | hǎo
B | [我]……[喜欢]……[学习]……[汉语]！ | wǒ / xǐhuan / xuéxí / Hànyǔ
A | [哈哈]，[不对]！[汉字]！[你再读一下]。 | hāha / bú duì / Hànzì / nǐ zài dú yíxià
B | [我喜欢学习汉字]！ | wǒ xǐhuan xuéxí Hànzì
A | [对了]！[很好]！ | duì le / hěn hǎo
B | [哈哈]，[我再读一下]！ | hāha / wǒ zài dú yíxià

## 1-19c | His brother studies at Peking University; he has to ask what he studies, and it's Chinese
Q: Where does his brother study? | 北京大学
Q: Does B know what his brother studies? | 不知道
Q: What does his brother study? | 中文
Q: Why is A surprised? | 他是中国人，也学中文
A | [你弟弟在哪儿读书]？ | nǐ dìdi zài nǎr dúshū
B | [在北京大学]。 | zài Běijīng Dàxué
A | [哇]！[他学什么]？ | wā / tā xué shénme
B | [嗯]……[我不知道]。[我问一下]。 | ǹg / wǒ bù zhīdào / wǒ wèn yíxià
A | [你不知道]？[哈哈]！ | nǐ bù zhīdào / hāha
B | [我问了]：[他学中文]！ | wǒ wèn le / tā xué Zhōngwén
A | [中文]？[他是中国人]，[也学中文]？ | Zhōngwén / tā shì Zhōngguó rén / yě xué Zhōngwén
B | [是啊]！[中国人也要学习中文]！ | shì a / Zhōngguó rén yě yào xuéxí Zhōngwén

## 1-20a | First day: she thinks he's a teacher; he's a student, a classmate
Q: What does she think he is? | 老师
Q: What is he really? | 学生，她的同学
Q: Is there class today? | 有课
A | [老师好]！ | lǎoshī hǎo
B | [老师]？[我不是老师]，[我是学生]！ | lǎoshī / wǒ bú shì lǎoshī / wǒ shì xuésheng
A | [哦]！[对不起]！[你也是这个学校的学生]？ | ò / duìbuqǐ / nǐ yě shì zhège xuéxiào de xuésheng
B | [是啊]，[我们是同学]！ | shì a / wǒmen shì tóngxué
A | [哈哈]，[同学好]！[今天上课吗]？ | hāha / tóngxué hǎo / jīntiān shàngkè ma
B | [上课]。[王老师的课]。 | shàngkè / Wáng lǎoshī de kè
A | [王老师]？[哪个是王老师]？ | Wáng lǎoshī / nǎge shì Wáng lǎoshī
B | [嗯]……[我也不认识]！ | ǹg / wǒ yě bú rènshi

## 1-20b | Catching up on younger siblings: his brother is already in college, her sister is in primary school
Q: Is his brother a high school student? | 不是，是大学生
Q: Which university? | 清华大学
Q: What is her sister? | 小学生
Q: Does her sister like school? | 喜欢
A | [你弟弟是中学生吗]？ | nǐ dìdi shì zhōngxuéshēng ma
B | [不是]，[他是大学生了]！ | bú shì / tā shì dàxuéshēng le
A | [哇]！[哪个大学]？ | wā / nǎge dàxué
B | [清华大学]。[你妹妹呢]？ | Qīnghuá Dàxué / nǐ mèimei ne
A | [她是小学生]，[今年八岁]。 | tā shì xiǎoxuéshēng / jīnnián bā suì
B | [她喜欢上学吗]？ | tā xǐhuan shàngxué ma
A | [喜欢]！[有些同学不喜欢]，[她很喜欢]！ | xǐhuan / yǒuxiē tóngxué bù xǐhuan / tā hěn xǐhuan
B | [哈哈]，[我弟弟也很喜欢大学]！ | hāha / wǒ dìdi yě hěn xǐhuan dàxué

## 1-20c | Class is over; some classmates are going for tea, and even Teacher Wang is going
Q: Is class over? | 下课了
Q: Where was he going? | 朋友家
Q: Who is going for tea? | 有的同学，王老师
Q: Does he go in the end? | 去
A | [下课了]！[你去哪儿]？ | xiàkè le / nǐ qù nǎr
B | [我去朋友家]。 | wǒ qù péngyou jiā
A | [有的同学去喝茶]，[你也去吗]？ | yǒude tóngxué qù hē chá / nǐ yě qù ma
B | [喝茶]？[谁去]？ | hē chá / shéi qù
A | [我们学校的大学生]，[也有王老师]！ | wǒmen xuéxiào de dàxuéshēng / yě yǒu Wáng lǎoshī
B | [王老师也去]？[好啊]，[我也去]！ | Wáng lǎoshī yě qù / hǎo a / wǒ yě qù

## 1-21a | He works at the Bank of China and works tomorrow too, so tea after work instead
Q: Where does he work? | 中国银行
Q: Is he busy? | 很忙
Q: Can he go for tea tomorrow? | 不能，明天也上班
Q: When will they go? | 下班了
A | [你做什么工作]？ | nǐ zuò shénme gōngzuò
B | [我在公司工作]。 | wǒ zài gōngsī gōngzuò
A | [哪个公司]？ | nǎge gōngsī
B | [中国银行]！ | Zhōngguó Yínháng
A | [哇]！[你忙吗]？ | wā / nǐ máng ma
B | [很忙]。[我今天上班]，[明天也上班]。 | hěn máng / wǒ jīntiān shàngbān / míngtiān yě shàngbān
A | [明天也上班]？[你明天不能去喝茶吗]？ | míngtiān yě shàngbān / nǐ míngtiān bù néng qù hē chá ma
B | [不能]……[对不起]！[下班了]，[我们去喝茶]？ | bù néng / duìbuqǐ / xiàbān le / wǒmen qù hē chá
A | [好啊]！ | hǎo a

## 1-21b | Her brother says he's busy today, though he's off work: his computer is at the office
Q: Is he working today? | 不上班
Q: Why can't he go to mom's today? | 他的电脑在公司
Q: When can he go? | 明天
A | [今天你去妈妈家吗]？ | jīntiān nǐ qù māma jiā ma
B | [今天]？[我有事]。 | jīntiān / wǒ yǒu shì
A | [什么事]？[你今天不上班]！ | shénme shì / nǐ jīntiān bú shàngbān
B | [嗯]……[我的电脑在公司]，[我要去公司]。 | ǹg / wǒ de diànnǎo zài gōngsī / wǒ yào qù gōngsī
A | [哦]……[那明天呢]？[明天能去吗]？ | ò / nà míngtiān ne / míngtiān néng qù ma
B | [能]！[明天没事]。 | néng / míngtiān méishì
A | [好的]！[明天我们都去]！ | hǎo de / míngtiān wǒmen dōu qù

## 1-21c | Late at the office: he hasn't eaten, then she says she's at his company, and suddenly he can leave
Q: Is he off work? | 没有
Q: Has he eaten? | 没吃
Q: Where is she? | 在他的公司
Q: What does he do in the end? | 下班了
A | [你下班了吗]？ | nǐ xiàbān le ma
B | [没有]。[今天很忙]。 | méiyǒu / jīntiān hěn máng
A | [你吃饭了吗]？ | nǐ chī fàn le ma
B | [没吃]。[我在工作]。 | méi chī / wǒ zài gōngzuò
A | [哎呀]！[我在你们公司]！[我们去吃饭]？ | āiyā / wǒ zài nǐmen gōngsī / wǒmen qù chī fàn
B | [你在公司]？[好]，[好]！[我能下班]！[我下班了]！ | nǐ zài gōngsī / hǎo / hǎo / wǒ néng xiàbān / wǒ xiàbān le
A | [哈哈]！[好的]！ | hāha / hǎo de

## 1-22a | He thinks he's sick but won't go to the hospital; his friend is a doctor
Q: Is he sick? | 他觉得他生病了
Q: Does he want to go to the hospital? | 不想
Q: Who is a doctor? | 他朋友
Q: Where does he go in the end? | 他朋友家
A | [你生病了吗]？ | nǐ shēngbìng le ma
B | [嗯]……[我觉得我生病了]。 | ǹg / wǒ juéde wǒ shēngbìng le
A | [我们去医院]，[好吗]？ | wǒmen qù yīyuàn / hǎo ma
B | [不去]，[不去]。[我不想去医院]。 | bú qù / bú qù / wǒ bù xiǎng qù yīyuàn
A | [你要去看病]！ | nǐ yào qù kànbìng
B | [好吧]……[我朋友是医生]。[我去她家]。 | hǎo ba / wǒ péngyou shì yīshēng / wǒ qù tā jiā
A | [她是医生]？[哦]，[好的]！ | tā shì yīshēng / ò / hǎo de

## 1-22b | At the hospital she takes a man for the doctor; he's a patient too, and the doctor isn't in
Q: Is B the doctor? | 不是
Q: Why is he at the hospital? | 他也看病
Q: Is the doctor in today? | 不在
Q: When will she come back? | 明天
A | [请问]，[您是医生吗]？ | qǐngwèn / nín shì yīshēng ma
B | [不是]，[我也看病]。 | bú shì / wǒ yě kànbìng
A | [哦]！[对不起]！[您也生病了]？ | ò / duìbuqǐ / nín yě shēngbìng le
B | [是啊]。[医生今天不在医院]！ | shì a / yīshēng jīntiān bú zài yīyuàn
A | [不在]？[哎呀]…… | bú zài / āiyā
B | [明天在]。[你呢]？[你病了吗]？ | míngtiān zài / nǐ ne / nǐ bìng le ma
A | [嗯]……[我觉得没事]。[我明天去]。 | ǹg / wǒ juéde méishì / wǒ míngtiān qù

## 1-22c | His mom is better: the doctor says she's fine, and she's already cooking
Q: Is his mom better? | 好了
Q: What did the doctor say? | 没事
Q: Where is she now? | 在家
Q: What did she do today? | 做饭了
A | [你妈妈的病好了吗]？ | nǐ māma de bìng hǎo le ma
B | [好了]！[医生说没事]。 | hǎo le / yīshēng shuō méishì
A | [哦]，[很好]！[她在医院吗]？ | ò / hěn hǎo / tā zài yīyuàn ma
B | [不在]，[她在家]。[她今天做饭了]！ | bú zài / tā zài jiā / tā jīntiān zuò fàn le
A | [哈哈]！[她觉得很好]！ | hāha / tā juéde hěn hǎo
B | [是啊]！[她说]：“[我没病]！” | shì a / tā shuō / wǒ méi bìng
