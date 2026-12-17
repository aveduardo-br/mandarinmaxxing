# HSK 1 dialogues

Written dialogues for the lessons' audio, before recording (template: docs/molde-dialogos.md). One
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
Q: What does he call himself? | 老张
A | [请问]，[您是王老师吗]？ | qǐngwèn / nín shì Wáng lǎoshī ma
B | [不是]，[我是老张]。 | bú shì / wǒ shì Lǎo Zhāng
A | [哦]，[对不起]！ | ò / duìbuqǐ
B | [没事]。[王老师]？[他]，[他是王老师]。 | méishì / Wáng lǎoshī / tā / tā shì Wáng lǎoshī
A | [他]？[他是谁]？ | tā / tā shì shéi
B | [嗯]，[他是王老师]。 | ǹg / tā shì Wáng lǎoshī
A | [哦]，[谢谢]！[请问]，[您叫什么名字]？ | ò / xièxie / qǐngwèn / nín jiào shénme míngzi
B | [我]？[老张]！ | wǒ / Lǎo Zhāng
B | [不客气]。 | bú kèqi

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
