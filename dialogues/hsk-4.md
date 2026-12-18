# HSK 4 dialogues

Written dialogues for the lessons' audio, before recording (guide: docs/guia-conteudo.md). One
`## id | scene` heading per dialogue, the id being level-lesson plus a letter (1-7a, 1-7b, 1-7c); `Q: question |
expected answer` lines (in English; the tutor asks them in the learner's language, the learner answers in Chinese);
then one line per spoken line, `speaker | Hanzi | pinyin`, as in listening/hsk-N.md: A is the woman's voice, B the
man's; Hanzi with its blocks of meaning in brackets and the punctuation outside; pinyin one entry per block, as said.
`python3 tools/check_dialogues.py 4` checks them. Not yet read by a native speaker; nothing recorded.


## 4-1a | They wait for Leo at the restaurant, sure he forgot; he has been sitting inside all along
Q: Who are they waiting for? | Leo
Q: Where does B guess Leo is? | 还在路上
Q: How far is Leo's home? | 大约半个小时
Q: Where was Leo in the end? | 在里面
A | [Leo][怎么还没来]？ | Leo / zěnme hái méi lái
B | [恐怕][他忘了]。 | kǒngpà / tā wàng le
A | [不会吧]？[他说他肯定来]。 | bú huì ba / tā shuō tā kěndìng lái
B | [嗯]……[我估计][他还在路上]。 | ǹg / wǒ gūjì / tā hái zài lù shang
A | [他家离这儿][大约多远]？ | tā jiā lí zhèr / dàyuē duō yuǎn
B | [大约][半个小时]。[不过][现在车多]。 | dàyuē / bàn ge xiǎoshí / búguò / xiànzài chē duō
A | [啊]，[你看]！[那个人][是不是他]？ | à / nǐ kàn / nàge rén / shì bu shì tā
B | [就是他]！[他早就到了]，[却][一直坐在里面]！ | jiù shì tā / tā zǎo jiù dào le / què / yìzhí zuò zài lǐmiàn
A | [哈哈]，[实在][太有意思了]！ | hāha / shízài / tài yǒu yìsi le

## 4-1b | He swears by a restaurant, especially its fish; when they get there, it's closed today
Q: What is especially good there? | 鱼
Q: How often does B go there? | 每个星期
Q: Why can't they eat there? | 今天休息
A | [这家饭馆][怎么样]？ | zhè jiā fànguǎn / zěnmeyàng
B | [确实不错]。[尤其是][鱼]，[十分好吃]。 | quèshí bú cuò / yóuqí shì / yú / shífēn hǎochī
A | [你肯定吗]？[上次][你也这么说]。 | nǐ kěndìng ma / shàng cì / nǐ yě zhème shuō
B | [这次][完全肯定]！[我基本上][每个星期都来]。 | zhè cì / wánquán kěndìng / wǒ jīběnshàng / měi ge xīngqī dōu lái
A | [好吧]。[也许][人很多]？ | hǎo ba / yěxǔ / rén hěn duō
B | [嗯]，[估计][要等一会儿]。 | ǹg / gūjì / yào děng yíhuìr
A | [等等]，[门上写着]：[今天休息]。 | děngdeng / mén shang xiě zhe / jīntiān xiūxi
B | [啊]？[今天休息]？[哎呀]！ | á / jīntiān xiūxi / āiyā

## 4-1c | They plan a mountain climb, but rain may come in the afternoon and the climb is long; the park instead
Q: What does the phone say about the afternoon? | 也许有雨
Q: How long does it take to go up the mountain? | 大约三个小时
Q: Where do they go in the end? | 公园
A | [明天][我们还去爬山吗]？ | míngtiān / wǒmen hái qù pá shān ma
B | [去啊]！[天气][基本没问题]。 | qù a / tiānqì / jīběn méi wèntí
A | [你看]，[手机上说]：[上午晴]，[然而][下午][也许有雨]。 | nǐ kàn / shǒujī shang shuō / shàngwǔ qíng / rán'ér / xiàwǔ / yěxǔ yǒu yǔ
B | [那我们][早一点儿去]，[中午就回来]。 | nà wǒmen / zǎo yìdiǎnr qù / zhōngwǔ jiù huílai
A | [恐怕][不行]。[那儿的山][十分高]，[上去][大约要三个小时]。 | kǒngpà / bù xíng / nàr de shān / shífēn gāo / shàngqu / dàyuē yào sān ge xiǎoshí
B | [三个小时]？[我实在][走不了那么久]。 | sān ge xiǎoshí / wǒ shízài / zǒu bu liǎo nàme jiǔ
A | [就是啊]。[那][去公园吧]？ | jiùshì a / nà / qù gōngyuán ba
B | [好]，[公园][完全没问题]！ | hǎo / gōngyuán / wánquán méi wèntí

## 4-2a | He arrives late and blames the subway; the real reason is he went to the wrong restaurant first
Q: Why did he have to walk? | 地铁出了问题
Q: How long did he walk? | 四十分钟
Q: What was the other reason he was late? | 他去错了饭馆
A | [你怎么才来]？[都七点半了]。 | nǐ zěnme cái lái / dōu qī diǎn bàn le
B | [对不起]！[由于][地铁出了问题]，[我只好][走过来]。 | duìbuqǐ / yóuyú / dìtiě chū le wèntí / wǒ zhǐhǎo / zǒu guòlai
A | [走过来]？[那][你为什么][不打车]？ | zǒu guòlai / nà / nǐ wèishénme / bù dǎ chē
B | [打不到车]。[结果][走了四十分钟]。 | dǎ bu dào chē / jiéguǒ / zǒu le sìshí fēnzhōng
A | [哎呀]。[既然][来了]，[就][快吃吧]。 | āiyā / jìrán / lái le / jiù / kuài chī ba
B | [嗯]……[其实][还有一个原因]。 | ǹg / qíshí / hái yǒu yí ge yuányīn
A | [什么原因]？ | shénme yuányīn
B | [我先去错了饭馆]。 | wǒ xiān qù cuò le fànguǎn
A | [哈哈]！[因此][你才这么晚]！ | hāha / yīncǐ / nǐ cái zhème wǎn

## 4-2b | He wants the park even in the rain; the park closes in heavy rain, so a movie at home
Q: What does he want to do even if it rains? | 去公园
Q: When does the park not open? | 下大雨的时候
Q: What do they do in the end? | 在家看电影
A | [明天][要是下雨]，[我们][还去公园吗]？ | míngtiān / yàoshi xià yǔ / wǒmen / hái qù gōngyuán ma
B | [即使下雨]，[我也想去]。 | jíshǐ xià yǔ / wǒ yě xiǎng qù
A | [不管][下不下雨]？ | bùguǎn / xià bu xià yǔ
B | [对]，[无论][天气怎么样]，[我都去]。 | duì / wúlùn / tiānqì zěnmeyàng / wǒ dōu qù
A | [好吧]。[不过][你问一下]，[公园][是否开门]。 | hǎo ba / búguò / nǐ wèn yíxià / gōngyuán / shìfǒu kāi mén
B | [我问了]。[他们说][下大雨的时候][不开门]。 | wǒ wèn le / tāmen shuō / xià dà yǔ de shíhou / bù kāi mén
A | [那]……[我们只好][在家看电影了]。 | nà / wǒmen zhǐhǎo / zài jiā kàn diànyǐng le
B | [也行]。[既然][不开门]，[就看电影吧]。 | yě xíng / jìrán / bù kāi mén / jiù kàn diànyǐng ba

## 4-2c | Lao Zhang won't answer her; his phone is broken, and B is the one to ask
Q: How many times did she message Lao Zhang? | 五次
Q: Why can't anyone reach him today? | 他的手机坏了
Q: Who should she ask her questions to? | 问他
A | [老张][仍然][没回我]。 | Lǎo Zhāng / réngrán / méi huí wǒ
B | [你给他发了几次]？ | nǐ gěi tā fā le jǐ cì
A | [五次]！[他没回]，[于是][我又打了电话]。[尽管][我说很重要]，[他仍][没接]。 | wǔ cì / tā méi huí / yúshì / wǒ yòu dǎ le diànhuà / jǐnguǎn / wǒ shuō hěn zhòngyào / tā réng / méi jiē
B | [嗯]，[不论][谁找他]，[今天][都找不到]。 | ǹg / búlùn / shéi zhǎo tā / jīntiān / dōu zhǎo bu dào
A | [为什么]？[你知道][原因]？ | wèishénme / nǐ zhīdào / yuányīn
B | [他的手机][坏了]。[他让我告诉你]：[有任何问题]，[就问我]。 | tā de shǒujī / huài le / tā ràng wǒ gàosu nǐ / yǒu rènhé wèntí / jiù wèn wǒ
A | [哦]！[那][他是否][明天来上班]？ | ò / nà / tā shìfǒu / míngtiān lái shàngbān
B | [来]。[要是][很急]，[你现在][给他家里打电话]，[否则][只好等明天了]。 | lái / yàoshi / hěn jí / nǐ xiànzài / gěi tā jiā li dǎ diànhuà / fǒuzé / zhǐhǎo děng míngtiān le

## 4-3a | She makes the case for the train to Shanghai and wins; then the train tickets are sold out
Q: Where are they going? | 上海
Q: What is her first reason for the train? | 火车便宜
Q: What can you do on the train, according to her? | 工作，甚至睡觉
Q: Why do they take the plane in the end? | 火车票卖完了
A | [去上海][我们坐火车吧]。 | qù Shànghǎi / wǒmen zuò huǒchē ba
B | [为什么]？[飞机][不是更快吗]？ | wèishénme / fēijī / bú shì gèng kuài ma
A | [首先][火车便宜]。[其次][火车站][离我们家很近]。 | shǒuxiān / huǒchē piányi / qícì / huǒchēzhàn / lí wǒmen jiā hěn jìn
B | [嗯]，[还有呢]？ | ǹg / hái yǒu ne
A | [此外]，[在火车上][可以工作]，[甚至][可以睡觉]。 | cǐwài / zài huǒchē shang / kěyǐ gōngzuò / shènzhì / kěyǐ shuì jiào
B | [不光是你]，[我也][喜欢坐火车]。[再说][机场][太远了]。 | bùguāng shì nǐ / wǒ yě / xǐhuan zuò huǒchē / zàishuō / jīchǎng / tài yuǎn le
A | [那就这么办]！[我现在买票]。 | nà jiù zhème bàn / wǒ xiànzài mǎi piào
A | [哎呀]……[明天的火车票][都卖完了]。 | āiyā / míngtiān de huǒchē piào / dōu mài wán le
B | [哈哈]，[那][只好坐飞机了]。 | hāha / nà / zhǐhǎo zuò fēijī le

## 4-3b | They plan his friend's Saturday in town; the friend now comes on Sunday, when the park is packed
Q: Name one place he wants to take his friend. | 公园
Q: What is next to the park? | 商店
Q: When is the friend coming now? | 星期天
Q: What is the new problem? | 星期天公园人很多
A | [你朋友来了][想去哪儿]？ | nǐ péngyou lái le / xiǎng qù nǎr
B | [很多地方]！ | hěn duō dìfang
A | [比如说]？[给我一个例子]。 | bǐrú shuō / gěi wǒ yí ge lìzi
B | [例如][公园]、[动物园][等]。 | lìrú / gōngyuán / dòngwùyuán / děng
A | [嗯]，[先去公园]，[接着][去吃饭]，[怎么样]？ | ǹg / xiān qù gōngyuán / jiēzhe / qù chī fàn / zěnmeyàng
B | [好]。[另外]，[他想][买一些东西]。 | hǎo / lìngwài / tā xiǎng / mǎi yìxiē dōngxi
A | [公园旁边][就有商店]，[不仅便宜]，[并且][东西不错]。 | gōngyuán pángbiān / jiù yǒu shāngdiàn / bùjǐn piányi / bìngqiě / dōngxi bú cuò
B | [太好了]！[那][星期六][就这么办]。 | tài hǎo le / nà / xīngqīliù / jiù zhème bàn
A | [等等]，[你看手机]。 | děngdeng / nǐ kàn shǒujī
B | [哦]……[他说][星期六不来了]，[而][是星期天来]。 | ò / tā shuō / xīngqīliù bù lái le / ér / shì xīngqītiān lái
A | [那][另一个问题]：[星期天][公园][人很多]！ | nà / lìng yí ge wèntí / xīngqītiān / gōngyuán / rén hěn duō

## 4-3c | He asks her for help with a task; she argues she can't, and it turns out Xiao Liu already did it
Q: How long does he say the task takes? | 五分钟
Q: What else does she have to do tonight? | 工作
Q: Who already did the task? | 小刘
B | [你能][帮我][做一下这个吗]？ | nǐ néng / bāng wǒ / zuò yíxià zhège ma
A | [现在]？[我不能][同时][做两件事]。 | xiànzài / wǒ bù néng / tóngshí / zuò liǎng jiàn shì
B | [这个][并不难]。[举例][来说]，[只要][写一下名字]。 | zhège / bìng bù nán / jǔlì / lái shuō / zhǐyào / xiě yíxià míngzi
A | [我今天很累]，[加上][晚上还要工作]。 | wǒ jīntiān hěn lèi / jiāshàng / wǎnshang hái yào gōngzuò
B | [甚至][五分钟][就能做完]！ | shènzhì / wǔ fēnzhōng / jiù néng zuò wán
A | [不行]，[对不起]。 | bù xíng / duìbuqǐ
B | [好吧]，[那我][找小刘]。 | hǎo ba / nà wǒ / zhǎo Xiǎo Liú
A | [等等]，[小刘][昨天][已经做了]，[并且][发给你了]。 | děngdeng / Xiǎo Liú / zuótiān / yǐjīng zuò le / bìngqiě / fā gěi nǐ le
B | [是吗]？[哦]，[真的][在这儿]！ | shì ma / ò / zhēn de / zài zhèr
A | [哈哈]，[下次][先看看][手机]！ | hāha / xiàcì / xiān kànkan / shǒujī

## 4-4a | He never drinks coffee, he says; but he drinks at least five cups of tea a day and can't sleep
Q: Does he drink coffee? | 从来不喝
Q: How many times a day does he drink tea? | 至少五次
Q: Around what time does he usually fall asleep? | 两点左右
Q: What does she tell him to stop, at least? | 晚上别喝茶
A | [你喝咖啡吗]？ | nǐ hē kāfēi ma
B | [我从来][不喝咖啡]。 | wǒ cónglái / bù hē kāfēi
A | [从来不喝]？[那你][早上][怎么起床]？ | cónglái bù hē / nà nǐ / zǎoshang / zěnme qǐ chuáng
B | [我喝茶]。[一天][至少][喝五次]。 | wǒ hē chá / yì tiān / zhìshǎo / hē wǔ cì
A | [五次]？[多么][可怕]！ | wǔ cì / duōme / kěpà
B | [哈哈]，[偶尔][六次]。 | hāha / ǒu'ěr / liù cì
A | [那][晚上][你睡得着吗]？ | nà / wǎnshang / nǐ shuì de zháo ma
B | [嗯]，[往往][睡不着]……[一般][两点左右][才睡]。 | ǹg / wǎngwǎng / shuì bu zháo / yìbān / liǎng diǎn zuǒyòu / cái shuì
A | [你老是][说睡不着]！[你暂时][别喝了]，[至少][晚上][别喝]。 | nǐ lǎoshì / shuō shuì bu zháo / nǐ zànshí / bié hē le / zhìshǎo / wǎnshang / bié hē

## 4-4b | At the fruit stall she haggles the price down, then finds she has only fifty kuai
Q: What was the first price? | 八十五
Q: How much does he agree to in the end? | 八十
Q: How much money does she have on her? | 五十块
Q: What does she leave for next time? | 西瓜
A | [你这儿][水果][真多]！ | nǐ zhèr / shuǐguǒ / zhēn duō
B | [各种水果][都有]。[您要什么]？ | gèzhǒng shuǐguǒ / dōu yǒu / nín yào shénme
A | [苹果]、[香蕉]，[还有][西瓜]。[全部][多少钱]？ | píngguǒ / xiāngjiāo / hái yǒu / xīguā / quánbù / duōshao qián
B | [八十块][左右]……[稍等]。[八十五]。 | bāshí kuài / zuǒyòu / shāo děng / bāshíwǔ
A | [稍微][便宜一点儿]？[我][往往][在你这儿][买]。 | shāowēi / piányi yìdiǎnr / wǒ / wǎngwǎng / zài nǐ zhèr / mǎi
B | [好吧]，[八十]。[所有的][都给您][放在一起]？ | hǎo ba / bāshí / suǒyǒu de / dōu gěi nín / fàng zài yìqǐ
A | [好]……[哎呀]！[我暂时][只有五十块]。 | hǎo / āiyā / wǒ zànshí / zhǐ yǒu wǔshí kuài
B | [没关系]，[西瓜][下次][再买吧]。 | méi guānxi / xīguā / xiàcì / zài mǎi ba

## 4-4c | Grandma's birthday: the whole family came from every city, and the photographer is missing from the photo
Q: Whose birthday is it? | 奶奶的生日
Q: Where did the relatives come from? | 各个城市
Q: What does he hope for grandma? | 永远这么健康
Q: Who is not in the photo? | 他
A | [奶奶的生日][大家全都来了]！ | nǎinai de shēngrì / dàjiā quándōu lái le
B | [是啊]，[许多人][从各个城市][来]。 | shì a / xǔduō rén / cóng gègè chéngshì / lái
A | [一切][都准备好了吗]？ | yíqiè / dōu zhǔnbèi hǎo le ma
B | [好了]。[来]，[大家][看这儿]！ | hǎo le / lái / dàjiā / kàn zhèr
A | [奶奶][多么高兴啊]！ | nǎinai / duōme gāoxìng a
B | [我希望][她永远][这么健康]。 | wǒ xīwàng / tā yǒngyuǎn / zhème jiànkāng
A | [她今年][比去年][更加][健康了]！ | tā jīnnián / bǐ qùnián / gèngjiā / jiànkāng le
A | [看看照片]……[全家人][都在]。[等等]，[你呢]？ | kànkan zhàopiàn / quán jiā rén / dōu zài / děngdeng / nǐ ne
B | [哎呀]，[我在照呢]！[再照一张]！ | āiyā / wǒ zài zhào ne / zài zhào yì zhāng

## 4-5a | They race to catch the seven o'clock train, he almost forgets the tickets, and the train is late anyway
Q: When does the train leave? | 七点
Q: Why do they take the subway? | 打车来不及
Q: What did he almost forget? | 票
Q: How late is the train? | 半个小时
A | [快]！[火车][七点开]！ | kuài / huǒchē / qī diǎn kāi
B | [现在][几点]？ | xiànzài / jǐ diǎn
A | [六点四十]！[赶紧][走吧]！ | liù diǎn sìshí / gǎnjǐn / zǒu ba
B | [还来得及吗]？ | hái láidejí ma
A | [打车][恐怕][来不及]，[我们不得不][坐地铁]。 | dǎ chē / kǒngpà / láibují / wǒmen bùdébù / zuò dìtiě
B | [哎呀]，[我差点儿][忘了][票]！ | āiyā / wǒ chàdiǎnr / wàng le / piào
A | [千万][别忘了]！[赶快]！ | qiānwàn / bié wàng le / gǎnkuài
B | [到了]！[六点五十八]！ | dào le / liù diǎn wǔshíbā
A | [你看]，[火车][竟然][晚了半个小时]。 | nǐ kàn / huǒchē / jìngrán / wǎn le bàn ge xiǎoshí
B | [啊]？[那我们][到底][为什么跑]？ | á / nà wǒmen / dàodǐ / wèishénme pǎo

## 4-5b | A boy wants to swim in the lake, the sign forbids it; he finds out where he can, and suddenly he dares
Q: What does the sign say? | 禁止游泳
Q: Where can he swim? | 前面
Q: How old is he? | 八岁
B | [妈妈]，[我能][在这儿][游泳吗]？ | māma / wǒ néng / zài zhèr / yóu yǒng ma
A | [不行]。[你看]，[上面写着]：[禁止游泳]。 | bù xíng / nǐ kàn / shàngmiàn xiě zhe / jìnzhǐ yóu yǒng
B | [难道][连][站在水里][都不允许]？ | nándào / lián / zhàn zài shuǐ li / dōu bù yǔnxǔ
A | [都不允许]。[水][太冷了]。 | dōu bù yǔnxǔ / shuǐ / tài lěng le
B | [那][究竟][哪儿][能够游泳]？ | nà / jiūjìng / nǎr / nénggòu yóu yǒng
A | [前面][有一个][游泳的地方]。 | qiánmiàn / yǒu yí ge / yóu yǒng de dìfang
B | [太好了]！[我们][赶快去]！ | tài hǎo le / wǒmen / gǎnkuài qù
A | [你不是][不敢][游泳吗]？ | nǐ bú shì / bù gǎn / yóu yǒng ma
B | [我现在][敢了]！[我已经][八岁了]！ | wǒ xiànzài / gǎn le / wǒ yǐjīng / bā suì le

## 4-5c | He asks for help moving tomorrow; she has to work, until she realizes tomorrow is Saturday
Q: What does he need help with? | 搬家
Q: Why does she say no at first? | 她要上班
Q: What day is tomorrow? | 星期六
Q: What time should she come? | 早上七点
B | [你明天][能否][帮我搬家]？ | nǐ míngtiān / néng fǒu / bāng wǒ bān jiā
A | [明天]？[我恐怕][无法][去]，[我不得不][上班]。 | míngtiān / wǒ kǒngpà / wúfǎ / qù / wǒ bùdébù / shàngbān
B | [没关系]，[你不必][来了]。[我找别人]。 | méi guānxi / nǐ búbì / lái le / wǒ zhǎo biérén
A | [等等]，[明天][到底][星期几]？ | děngdeng / míngtiān / dàodǐ / xīngqī jǐ
B | [星期六]。 | xīngqīliù
A | [星期六]？[那我][不上班]！[我竟然][记错了]。 | xīngqīliù / nà wǒ / bú shàngbān / wǒ jìngrán / jì cuò le
B | [哈哈]！[那][你能够来]？ | hāha / nà / nǐ nénggòu lái
A | [能]！[几点]？ | néng / jǐ diǎn
B | [早上七点]。[千万][别来晚了]！ | zǎoshang qī diǎn / qiānwàn / bié lái wǎn le
A | [七点]？[那么早]……[我不敢说]。 | qī diǎn / nàme zǎo / wǒ bù gǎn shuō

## 4-6a | Her strict father criticized her plan to change jobs, but he brags about her to all the relatives
Q: What does she want to do? | 换工作
Q: What does her mother say matters most? | 幸福
Q: What did her father tell the relatives? | 我女儿做得很好
A | [我爸爸][又批评我了]。 | wǒ bàba / yòu pīpíng wǒ le
B | [为什么]？ | wèishénme
A | [我说想换工作]。[我父亲][很严格]，[他说][我没有耐心]。 | wǒ shuō xiǎng huàn gōngzuò / wǒ fùqīn / hěn yángé / tā shuō / wǒ méi yǒu nàixīn
B | [你母亲呢]？ | nǐ mǔqīn ne
A | [我妈妈][一直][鼓励我]。[她说][幸福][最重要]。 | wǒ māma / yìzhí / gǔlì wǒ / tā shuō / xìngfú / zuì zhòngyào
B | [每个家庭][都这样]。[父母][都是][为孩子好]。 | měi ge jiātíng / dōu zhèyàng / fùmǔ / dōu shì / wèi háizi hǎo
A | [可是][一个亲戚][告诉我]，[我爸爸][跟所有亲戚][说]：[我女儿][做得很好]！ | kěshì / yí ge qīnqi / gàosu wǒ / wǒ bàba / gēn suǒyǒu qīnqi / shuō / wǒ nǚ'ér / zuò de hěn hǎo
B | [哈哈]，[那他][为什么][批评你]？ | hāha / nà tā / wèishénme / pīpíng nǐ
A | [就是啊]！[他就是][不会说]。 | jiùshì a / tā jiù shì / bú huì shuō

## 4-6b | New Year at the family house: she works out who is who, until one child belongs to nobody there
Q: How often does the family get together? | 一年一次
Q: Whose son is grandma holding? | 他哥哥的儿子
Q: Whose daughter is the girl? | 他姐姐的
Q: Who is the last child? | 邻居家的孩子
A | [今天][亲戚们][都来了]，[真热闹]！ | jīntiān / qīnqimen / dōu lái le / zhēn rènao
B | [是啊]，[我们][一年][才聚一次]。 | shì a / wǒmen / yì nián / cái jù yí cì
A | [你看]，[奶奶][抱着][孙子][不放]。 | nǐ kàn / nǎinai / bào zhe / sūnzi / bú fàng
B | [那是][我哥哥的儿子]。[我们兄弟俩][小时候][也很像]。[他们父子俩][长得很像]。 | nà shì / wǒ gēge de érzi / wǒmen xiōngdì liǎ / xiǎo shíhou / yě hěn xiàng / tāmen fùzǐ liǎ / zhǎng de hěn xiàng
A | [那个女孩子呢]？ | nàge nǚ háizi ne
B | [她是][奶奶的孙女]，[我姐姐的女儿]。[她们母女][在做饭]。 | tā shì / nǎinai de sūnnǚ / wǒ jiějie de nǚ'ér / tāmen mǔnǚ / zài zuò fàn
A | [跟去年相比]，[她][高了很多]！ | gēn qùnián xiāngbǐ / tā / gāo le hěn duō
B | [嗯]……[等等]，[那个孩子][是谁]？ | ǹg / děngdeng / nàge háizi / shì shéi
A | [哈哈]，[那是][邻居家的孩子]！[他来][吃饺子]。 | hāha / nà shì / línjū jiā de háizi / tā lái / chī jiǎozi

## 4-6c | Who goes to the parents' meeting: he plans a father-daughter dinner, she insists on the whole family
Q: Who goes to the parents' meeting this time? | 他
Q: What did the teacher say about their daughter? | 跟同学互相帮助，成绩好多了
Q: What does he want to do with his daughter? | 出去吃饭
Q: What do they decide in the end? | 全家一起去
A | [明天][学校][开家长会]，[你去吗]？ | míngtiān / xuéxiào / kāi jiāzhǎng huì / nǐ qù ma
B | [我去吧]。[你上次去了]。 | wǒ qù ba / nǐ shàng cì qù le
A | [好]。[老师说][女儿][最近][跟同学][互相帮助]，[成绩][好多了]。 | hǎo / lǎoshī shuō / nǚ'ér / zuìjìn / gēn tóngxué / hùxiāng bāngzhù / chéngjì / hǎo duō le
B | [太好了]。[那][我们父女][晚上][出去吃饭]！ | tài hǎo le / nà / wǒmen fùnǚ / wǎnshang / chūqu chī fàn
A | [你们父女去]，[那我][陪儿子][在家]？ | nǐmen fùnǚ qù / nà wǒ / péi érzi / zài jiā
B | [对啊]，[你们母子][也可以][出去]。 | duì a / nǐmen mǔzǐ / yě kěyǐ / chūqu
A | [不行]！[一家人][要在一起]。[我们][全家][一起去]！ | bù xíng / yì jiā rén / yào zài yìqǐ / wǒmen / quán jiā / yìqǐ qù
B | [好吧]，[全家人][一起去]。 | hǎo ba / quán jiā rén / yìqǐ qù

## 4-7a | Looking at grandpa's old photos: the handsome young man is him, and the girl beside him isn't grandma
Q: How old was grandpa in the photo? | 二十岁
Q: Who is the girl next to him? | 他少年时的朋友
Q: What did she become later? | 老师
A | [爷爷]，[这个小伙子][是你吗]？ | yéye / zhège xiǎohuǒzi / shì nǐ ma
B | [是啊]。[那时候][我还是青年]，[二十岁]。 | shì a / nà shíhou / wǒ hái shì qīngnián / èrshí suì
A | [哇]，[你那时候][真帅]！ | wā / nǐ nà shíhou / zhēn shuài
B | [哈哈]，[现在][也帅]！ | hāha / xiànzài / yě shuài
A | [旁边这个姑娘][是奶奶吗]？ | pángbiān zhège gūniang / shì nǎinai ma
B | [嗯]……[不是]。[她是][我少年时的朋友]。 | ǹg / bú shì / tā shì / wǒ shàonián shí de péngyou
A | [啊]？[奶奶][知道吗]？ | á / nǎinai / zhīdào ma
B | [知道]。[那是][很难忘的][回忆]。[后来][她成为了][一名老师]。 | zhīdào / nà shì / hěn nánwàng de / huíyì / hòulái / tā chéngwéi le / yì míng lǎoshī
A | [爷爷]，[你的人生][真有意思]！ | yéye / nǐ de rénshēng / zhēn yǒu yìsi

## 4-7b | He wanted to be a doctor as a sick child and ended up with computers; she became the doctor he wanted to be
Q: What did he want to be as a child? | 医生
Q: Why? | 他小时候经常生病
Q: What does she do now? | 她是医生
Q: Where does she work? | 儿童医院
A | [你小时候][想当什么]？ | nǐ xiǎo shíhou / xiǎng dāng shénme
B | [我想当医生]。[我童年的时候][经常生病]。 | wǒ xiǎng dāng yīshēng / wǒ tóngnián de shíhou / jīngcháng shēng bìng
A | [那][你为什么][没成为医生]？ | nà / nǐ wèishénme / méi chéngwéi yīshēng
B | [我经历了][很多事]……[后来][喜欢上了][电脑]。 | wǒ jīnglì le / hěn duō shì / hòulái / xǐhuan shàng le / diànnǎo
A | [我小时候][想在儿童医院][工作]。 | wǒ xiǎo shíhou / xiǎng zài értóng yīyuàn / gōngzuò
B | [现在呢]？ | xiànzài ne
A | [现在][我就在][儿童医院]！[我是医生]。 | xiànzài / wǒ jiù zài / értóng yīyuàn / wǒ shì yīshēng
B | [啊]？[你成为了][我想当的人]！ | á / nǐ chéngwéi le / wǒ xiǎng dāng de rén
A | [哈哈]，[这就是][人生]。 | hāha / zhè jiù shì / rénshēng

## 4-7c | Grandma turns ninety: hard middle years, a happy old age, and she plans to live to a hundred and twenty
Q: How old is grandma? | 九十岁
Q: When were the days hard for her? | 中年的时候
Q: How long does she want to live? | 一百二十岁
A | [奶奶][今年][九十岁了]！ | nǎinai / jīnnián / jiǔshí suì le
B | [真不容易]！[她一生][经历了][很多]。 | zhēn bù róngyì / tā yìshēng / jīnglì le / hěn duō
A | [是啊]。[她说][中年的时候][日子][很难]。 | shì a / tā shuō / zhōngnián de shíhou / rìzi / hěn nán
B | [现在呢]？ | xiànzài ne
A | [现在][她说][老年][最美好]！[每天][都很快乐]。 | xiànzài / tā shuō / lǎonián / zuì měihǎo / měi tiān / dōu hěn kuàilè
B | [她想][活到一百岁吗]？ | tā xiǎng / huó dào yìbǎi suì ma
A | [她说][要活到一百二十岁]！ | tā shuō / yào huó dào yìbǎi èrshí suì
B | [哈哈]！[生命][真美好]。 | hāha / shēngmìng / zhēn měihǎo
A | [她还说]：[年龄][不是问题]。 | tā hái shuō / niánlíng / bú shì wèntí

## 4-8a | He describes his new coworker: funny but lazy and careless; the coworker turns out to be her brother
Q: Name one good point of the new coworker. | 活泼
Q: Where did the coworker put the coffee? | 冰箱里
Q: Who is the coworker to her? | 她弟弟
A | [你的新同事][怎么样]？ | nǐ de xīn tóngshì / zěnmeyàng
B | [优点][很多]：[性格][不错]，[很活泼]，[也很幽默]。 | yōudiǎn / hěn duō / xìnggé / bú cuò / hěn huópō / yě hěn yōumò
A | [有缺点吗]？ | yǒu quēdiǎn ma
B | [有]。[他有点儿懒]，[而且][很粗心]。[昨天][他把咖啡][放进了冰箱]！ | yǒu / tā yǒudiǎnr lǎn / érqiě / hěn cūxīn / zuótiān / tā bǎ kāfēi / fàng jìn le bīngxiāng
A | [哈哈]，[真好笑]！ | hāha / zhēn hǎoxiào
B | [不过][他很诚实]，[做错了][就说]。 | búguò / tā hěn chéngshí / zuò cuò le / jiù shuō
A | [我知道]。[他是][我弟弟]。 | wǒ zhīdào / tā shì / wǒ dìdi
B | [啊]？[对不起]，[我开玩笑的]！ | á / duìbuqǐ / wǒ kāi wánxiào de
A | [没事]，[你说的][都对]。 | méishì / nǐ shuō de / dōu duì

## 4-8b | At school the boy is polite, careful and shy; at home he never stops talking
Q: How is the boy with his classmates? | 很友好
Q: What is his problem at school? | 有点儿害羞
Q: How is he at home? | 特别爱说话
Q: What will the teacher do? | 上课的时候多问他
A | [老师]，[我儿子][在学校][怎么样]？ | lǎoshī / wǒ érzi / zài xuéxiào / zěnmeyàng
B | [他很有礼貌]，[对同学][也很友好]。 | tā hěn yǒu lǐmào / duì tóngxué / yě hěn yǒuhǎo
A | [学习呢]？ | xuéxí ne
B | [他很细心]，[作业][很少错]。[就是][有点儿害羞]。 | tā hěn xìxīn / zuòyè / hěn shǎo cuò / jiù shì / yǒudiǎnr hàixiū
A | [害羞]？[在家][他特别爱说话]！ | hàixiū / zài jiā / tā tèbié ài shuō huà
B | [真的吗]？[上课的时候][他从来][不说话]。 | zhēn de ma / shàng kè de shíhou / tā cónglái / bù shuō huà
A | [他可能][没有自信]。 | tā kěnéng / méi yǒu zìxìn
B | [嗯]，[上课的时候][我会][多问他]。[他其实][很优秀]。 | ǹg / shàng kè de shíhou / wǒ huì / duō wèn tā / tā qíshí / hěn yōuxiù
A | [谢谢老师]！[我回家][告诉他]，[他会很骄傲]！ | xièxie lǎoshī / wǒ huí jiā / gàosu tā / tā huì hěn jiāo'ào
B | [别客气]。[他是个][好孩子]。 | bié kèqi / tā shì ge / hǎo háizi

## 4-8c | She fails her driving test again and calls herself dumb; he failed four times and is proud of it
Q: What did she forget to do in the test? | 看后面
Q: How was the examiner? | 脾气很不好
Q: How many times has she taken the test? | 两次
Q: How many times did he take it? | 四次
A | [开车考试][我又没过]！[我真笨]！ | kāi chē kǎoshì / wǒ yòu méi guò / wǒ zhēn bèn
B | [别这么说]，[冷静][一点儿]。[哪儿错了]？ | bié zhème shuō / lěngjìng / yìdiǎnr / nǎr cuò le
A | [我忘了][看后面]。[老师][脾气很不好]，[说了我][半天]。 | wǒ wàng le / kàn hòumiàn / lǎoshī / píqi hěn bù hǎo / shuō le wǒ / bàntiān
B | [我讨厌][这样的老师]。[不过][你要积极][一点儿]。 | wǒ tǎoyàn / zhèyàng de lǎoshī / búguò / nǐ yào jījí / yìdiǎnr
A | [积极]？[我已经][考了两次了]！ | jījí / wǒ yǐjīng / kǎo le liǎng cì le
B | [两次][有什么]？[我考了][四次]！ | liǎng cì / yǒu shénme / wǒ kǎo le / sì cì
A | [四次]？[哈哈]，[真的吗]？ | sì cì / hāha / zhēn de ma
B | [有什么好笑的]？[我很勇敢]，[每次][都再去]！ | yǒu shénme hǎoxiào de / wǒ hěn yǒnggǎn / měi cì / dōu zài qù
A | [好吧]，[你说得对]。[下次][我也要][有自信]！ | hǎo ba / nǐ shuō de duì / xiàcì / wǒ yě yào / yǒu zìxìn

## 4-9a | She got the job she wanted; he is thrilled for her, until he hears she will be his manager
Q: What is her good news? | 找到工作了
Q: Why didn't she sleep last night? | 太激动了
Q: What will she be at his company? | 他的经理
A | [告诉你][一件好事]！ | gàosu nǐ / yí jiàn hǎo shì
B | [什么事]？[看你][这么兴奋]。 | shénme shì / kàn nǐ / zhème xīngfèn
A | [我找到工作了]！[那家公司][要我了]！ | wǒ zhǎo dào gōngzuò le / nà jiā gōngsī / yào wǒ le
B | [太棒了]！[祝贺你]！[什么感觉]？ | tài bàng le / zhùhè nǐ / shénme gǎnjué
A | [我太激动了]，[昨天][一晚上][没睡]。 | wǒ tài jīdòng le / zuótiān / yì wǎnshang / méi shuì
B | [我真羡慕你]！[哪家公司]？ | wǒ zhēn xiànmù nǐ / nǎ jiā gōngsī
A | [你的公司]！[下个月][我就是][你的经理了]！ | nǐ de gōngsī / xià ge yuè / wǒ jiù shì / nǐ de jīnglǐ le
B | [啊]？[我很吃惊]……[不过][我支持你]！ | á / wǒ hěn chījīng / búguò / wǒ zhīchí nǐ
A | [哈哈]，[感谢][你的支持]！ | hāha / gǎnxiè / nǐ de zhīchí

## 4-9b | He brags about being first in the exam, then her score arrives and it's higher
Q: What score did he get? | 九十分
Q: What score did she get? | 九十五分
Q: Who is first now? | 她
B | [考完了]！[真轻松]！ | kǎo wán le / zhēn qīngsōng
A | [你心情][不错啊]。[考得怎么样]？ | nǐ xīnqíng / bú cuò a / kǎo de zěnmeyàng
B | [九十分]！[老师说][我是][第一名]。 | jiǔshí fēn / lǎoshī shuō / wǒ shì / dì yī míng
A | [你看你][多得意]！ | nǐ kàn nǐ / duō déyì
B | [哈哈]，[你呢]？ | hāha / nǐ ne
A | [我还不知道]……[等一下]，[老师][刚发给我]：[九十五分]！ | wǒ hái bù zhīdào / děng yíxià / lǎoshī / gāng fā gěi wǒ / jiǔshíwǔ fēn
B | [什么]？[那][第一名][是你]！ | shénme / nà / dì yī míng / shì nǐ
A | [哈哈]，[现在][我的心情][更愉快了]！ | hāha / xiànzài / wǒ de xīnqíng / gèng yúkuài le
B | [好吧]……[祝贺你]。[我内心][很羡慕]。 | hǎo ba / zhùhè nǐ / wǒ nèixīn / hěn xiànmù

## 4-9c | A surprise birthday party for her father: all his old friends, a month of planning, and he is moved
Q: Whose birthday is it? | 爸爸的生日
Q: Who came to the party? | 他的老朋友
Q: How long did they prepare? | 一个月
A | [爸爸]，[生日快乐]！[这是][我们给你的]。 | bàba / shēngrì kuàilè / zhè shì / wǒmen gěi nǐ de
B | [啊]？[这么多人]！[我很吃惊]！ | á / zhème duō rén / wǒ hěn chījīng
A | [你的老朋友][都来了]。[我们][准备了][一个月]。 | nǐ de lǎo péngyou / dōu lái le / wǒmen / zhǔnbèi le / yí ge yuè
B | [一个月]？[我真的][很感动]。 | yí ge yuè / wǒ zhēn de / hěn gǎndòng
A | [你一直][支持我们]，[现在][我们][感谢你]！ | nǐ yìzhí / zhīchí wǒmen / xiànzài / wǒmen / gǎnxiè nǐ
B | [我太激动了]……[不知道][说什么]。 | wǒ tài jīdòng le / bù zhīdào / shuō shénme
A | [别哭]，[爸爸]！[今天][要轻松][愉快]！ | bié kū / bàba / jīntiān / yào qīngsōng / yúkuài
B | [好]，[好]。[我感觉][今天][太棒了]！ | hǎo / hǎo / wǒ gǎnjué / jīntiān / tài bàng le

## 4-10a | He missed the concert he waited half a year for because of work; there's another one next month
Q: What did he miss? | 音乐会
Q: Why did he miss it? | 他要工作
Q: Until what time does he work every day? | 十点
Q: When is the next concert? | 下个月
B | [我好后悔]！ | wǒ hǎo hòuhuǐ
A | [怎么了]？ | zěnme le
B | [昨天][我错过了][那个音乐会]，[因为][要工作]。 | zuótiān / wǒ cuòguò le / nàge yīnyuè huì / yīnwèi / yào gōngzuò
A | [真可惜]！[你等了][半年]。 | zhēn kěxī / nǐ děng le / bàn nián
B | [是啊]。[我很失望]，[也很烦]。 | shì a / wǒ hěn shīwàng / yě hěn fán
A | [别伤心了]。[最近][你压力][太大了]。 | bié shāngxīn le / zuìjìn / nǐ yālì / tài dà le
B | [我受不了了]……[每天][工作到十点]。 | wǒ shòubuliǎo le / měi tiān / gōngzuò dào shí diǎn
A | [周末][放松一下吧]。[哦]，[你看]：[下个月][他们][还有一个音乐会]！ | zhōumò / fàngsōng yíxià ba / ò / nǐ kàn / xià ge yuè / tāmen / hái yǒu yí ge yīnyuè huì
B | [真的吗]？[这次][我不会][错过了]！ | zhēn de ma / zhè cì / wǒ bú huì / cuòguò le

## 4-10b | She waited two hours and he didn't answer; he explains and apologizes, and a cake does the rest
Q: How long did she wait? | 两个小时
Q: Why didn't he answer the phone? | 手机没电了
Q: What did she think had happened? | 他出事了
Q: Why does she forgive him, she says? | 因为蛋糕
A | [你为什么][不接我电话]？[我很生气]！ | nǐ wèishénme / bù jiē wǒ diànhuà / wǒ hěn shēngqì
B | [抱歉]，[你误会了]。[听我解释]。 | bàoqiàn / nǐ wùhuì le / tīng wǒ jiěshì
A | [解释什么]？[我等了你][两个小时]！ | jiěshì shénme / wǒ děng le nǐ / liǎng ge xiǎoshí
B | [我的手机][没电了]，[而且][我在开会]。 | wǒ de shǒujī / méi diàn le / érqiě / wǒ zài kāi huì
A | [那][你开完会][也不能][告诉我]？ | nà / nǐ kāi wán huì / yě bù néng / gàosu wǒ
B | [是我不对]。[我跟你道歉]。[你能原谅我吗]？ | shì wǒ bú duì / wǒ gēn nǐ dàoqiàn / nǐ néng yuánliàng wǒ ma
A | [你知道][我的感受吗]？[我真的][很紧张]，[以为][你出事了]。 | nǐ zhīdào / wǒ de gǎnshòu ma / wǒ zhēn de / hěn jǐnzhāng / yǐwéi / nǐ chū shì le
B | [对不起]。[我买了][你最喜欢的蛋糕]…… | duìbuqǐ / wǒ mǎi le / nǐ zuì xǐhuan de dàngāo
A | [好吧]……[我原谅你了]。[不过][只是][因为蛋糕]！ | hǎo ba / wǒ yuánliàng nǐ le / búguò / zhǐshì / yīnwèi dàngāo

## 4-10c | Her best friend moved away without telling her; he thinks the friend couldn't face saying goodbye
Q: Why is she sad? | 她最好的朋友搬走了
Q: Where did her friend move? | 上海
Q: How long have they been friends? | 十年
Q: What makes her angry? | 朋友走的时候没告诉她
B | [你怎么了]？[一个人][在家][不无聊吗]？ | nǐ zěnme le / yí ge rén / zài jiā / bù wúliáo ma
A | [我心里][很难受]。[我最好的朋友][搬走了]。 | wǒ xīnli / hěn nánshòu / wǒ zuì hǎo de péngyou / bān zǒu le
B | [搬到哪儿了]？ | bān dào nǎr le
A | [上海]。[我们][十年的感情]……[我觉得][失去了她]。 | Shànghǎi / wǒmen / shí nián de gǎnqíng / wǒ juéde / shīqù le tā
B | [别这么想]。[你们][可以][每天][打电话]。 | bié zhème xiǎng / nǐmen / kěyǐ / měi tiān / dǎ diànhuà
A | [我知道]。[可是][我还是][很烦恼]。[还有][一件事][让我很气]。 | wǒ zhīdào / kěshì / wǒ háishi / hěn fánnǎo / hái yǒu / yí jiàn shì / ràng wǒ hěn qì
B | [什么事]？ | shénme shì
A | [她走的时候][没告诉我]！[我是][最后一个][知道的]。 | tā zǒu de shíhou / méi gàosu wǒ / wǒ shì / zuìhòu yí ge / zhīdào de
B | [也许][她不想][面对][说再见]。[她的心][也很难受]。 | yěxǔ / tā bù xiǎng / miànduì / shuō zàijiàn / tā de xīn / yě hěn nánshòu
A | [嗯]……[可能吧]。[我今天][就给她][打电话]。 | ǹg / kěnéng ba / wǒ jīntiān / jiù gěi tā / dǎ diànhuà

## 4-11a | He asks her out to somewhere romantic; it's the sunrise on a mountain, leaving at four in the morning
Q: Which day does he ask her out for? | 星期六
Q: What are they going to see? | 日出
Q: What time do they leave? | 早上四点
Q: What does he have to do in return? | 请她吃早饭
B | [你星期六][有空吗]？ | nǐ xīngqīliù / yǒu kòng ma
A | [有]，[怎么了]？ | yǒu / zěnme le
B | [我想][约你][去一个地方]，[很浪漫的地方]。 | wǒ xiǎng / yuē nǐ / qù yí ge dìfang / hěn làngmàn de dìfang
A | [浪漫]？[这是][约会吗]？ | làngmàn / zhè shì / yuēhuì ma
B | [嗯]……[也许][是爱情的开始]？[你答应吗]？ | ǹg / yěxǔ / shì àiqíng de kāishǐ / nǐ dāying ma
A | [我先问]：[去哪儿]？ | wǒ xiān wèn / qù nǎr
B | [山上]，[看日出]。[早上四点][出发]。 | shān shang / kàn rìchū / zǎoshang sì diǎn / chūfā
A | [四点]？[我怀疑][这不是浪漫]，[是运动]！ | sì diǎn / wǒ huáiyí / zhè bú shì làngmàn / shì yùndòng
B | [哈哈]，[那你][拒绝吗]？ | hāha / nà nǐ / jùjué ma
A | [好吧]，[我答应你]。[不过][你要][请我吃早饭]！ | hǎo ba / wǒ dāying nǐ / búguò / nǐ yào / qǐng wǒ chī zǎofàn

## 4-11b | Her online friend of three years invites her for coffee, and turns out to work in their building
Q: How long has she been in touch with her online friend? | 三年
Q: Have they met? | 没有
Q: What did the friend invite her to? | 喝咖啡
Q: Where does the friend work? | 这个楼
A | [我有个网友]，[我们][联系了][三年]。 | wǒ yǒu ge wǎngyǒu / wǒmen / liánxì le / sān nián
B | [三年]？[见过面吗]？ | sān nián / jiàn guo miàn ma
A | [没有]。[不过][我们的友情][很好]。 | méi yǒu / búguò / wǒmen de yǒuqíng / hěn hǎo
B | [你怎么知道][对方][是谁]？[我有点儿怀疑]。 | nǐ zěnme zhīdào / duìfāng / shì shéi / wǒ yǒudiǎnr huáiyí
A | [我们][每个星期][都写信]。[昨天][她回信][说]，[她邀请我][喝咖啡]！ | wǒmen / měi ge xīngqī / dōu xiě xìn / zuótiān / tā huíxìn / shuō / tā yāoqǐng wǒ / hē kāfēi
B | [你接受了]？ | nǐ jiēshòu le
A | [接受了]！[她说][她在][这个楼][工作]！ | jiēshòu le / tā shuō / tā zài / zhège lóu / gōngzuò
B | [同样的楼]？[哈哈]，[也许][你们][每天][打招呼]！ | tóngyàng de lóu / hāha / yěxǔ / nǐmen / měi tiān / dǎ zhāohu
A | [哎呀]，[那我][更想见她了]！ | āiyā / nà wǒ / gèng xiǎng jiàn tā le

## 4-11c | Two flatmates plan a Friday party and invite the neighbors, who are throwing one the same night
Q: When is the party? | 星期五
Q: When will it end? | 十一点以前
Q: Why do the neighbors say no? | 他们星期五也开晚会
Q: What do they decide? | 两家一起开
A | [我们][商量一下]：[星期五][在家][开个晚会]，[你有什么意见]？ | wǒmen / shāngliang yíxià / xīngqīwǔ / zài jiā / kāi ge wǎnhuì / nǐ yǒu shénme yìjiàn
B | [我没意见]。[不过][会不会][打扰][邻居]？ | wǒ méi yìjiàn / búguò / huì bu huì / dǎrǎo / línjū
A | [我们][十一点以前][结束]。 | wǒmen / shíyī diǎn yǐqián / jiéshù
B | [好]。[我们要][尊重][邻居]。[要不要][也邀请他们]？ | hǎo / wǒmen yào / zūnzhòng / línjū / yào bu yào / yě yāoqǐng tāmen
A | [好啊]！[我去][跟他们][打招呼]。 | hǎo a / wǒ qù / gēn tāmen / dǎ zhāohu
A | [他们][拒绝了]。[他们说][星期五][也开晚会]！ | tāmen / jùjué le / tāmen shuō / xīngqīwǔ / yě kāi wǎnhuì
B | [哈哈]，[那][他们][也会打扰我们]！ | hāha / nà / tāmen / yě huì dǎrǎo wǒmen
A | [我理解][他们]。[那][两家][一起开吧]！ | wǒ lǐjiě / tāmen / nà / liǎng jiā / yìqǐ kāi ba
B | [好啊]，[为了][友谊]！ | hǎo a / wèile / yǒuyì

## 4-12a | The company dinner celebrates ten years of the company, and it turns out to be Xiao Chen's birthday too
Q: What is the company celebrating? | 公司十岁了
Q: Whose birthday is it today? | 小陈
Q: What do they do for him? | 再干杯
A | [今天晚上][公司聚餐]，[你去吗]？ | jīntiān wǎnshang / gōngsī jùcān / nǐ qù ma
B | [去啊]！[庆祝什么]？ | qù a / qìngzhù shénme
A | [公司][十岁了]！[经理说][要][庆祝一下]。 | gōngsī / shí suì le / jīnglǐ shuō / yào / qìngzhù yíxià
B | [来]，[大家][干杯]！[祝我们][越来越好]！ | lái / dàjiā / gānbēi / zhù wǒmen / yuè lái yuè hǎo
A | [干杯]！[祝公司][成功]！ | gānbēi / zhù gōngsī / chénggōng
B | [哇]，[这个聚会][真不错]！ | wā / zhège jùhuì / zhēn bú cuò
A | [还有一件事]：[今天][也是小陈的生日]！ | hái yǒu yí jiàn shì / jīntiān / yě shì Xiǎo Chén de shēngrì
B | [真的吗]？[那][祝他][生日快乐]！[我们][再干杯]！ | zhēn de ma / nà / zhù tā / shēngrì kuàilè / wǒmen / zài gānbēi
A | [好]！[小陈]，[生日快乐]！ | hǎo / Xiǎo Chén / shēngrì kuàilè

## 4-12b | Mid-Autumn holiday: she goes home to her mom's mooncakes, which she secretly dislikes; he works for a red envelope
Q: What does she do on the holiday? | 回家过中秋节
Q: Why doesn't she like mooncakes? | 太甜了
Q: What does his company give him for working on the holiday? | 红包
B | [下个星期][放假]！[假日][你打算][做什么]？ | xià ge xīngqī / fàng jià / jiàrì / nǐ dǎsuàn / zuò shénme
A | [回家][过中秋节]。[我妈妈][做了很多月饼]。 | huí jiā / guò Zhōngqiūjié / wǒ māma / zuò le hěn duō yuèbing
B | [哇]，[你喜欢][吃月饼吗]？ | wā / nǐ xǐhuan / chī yuèbing ma
A | [其实][不喜欢]，[太甜了]。[不过][我不敢][告诉妈妈]。 | qíshí / bù xǐhuan / tài tián le / búguò / wǒ bù gǎn / gàosu māma
B | [哈哈]！[那][你的月饼][给我吧]！ | hāha / nà / nǐ de yuèbing / gěi wǒ ba
A | [好啊]。[对了]，[节假日][火车票][很难买]，[你买了吗]？ | hǎo a / duì le / jiéjiàrì / huǒchē piào / hěn nán mǎi / nǐ mǎi le ma
B | [我不回家]。[我在这儿][工作]，[公司][给红包]。 | wǒ bù huí jiā / wǒ zài zhèr / gōngzuò / gōngsī / gěi hóngbāo
A | [节假日][工作][有红包]？[那][我也不回了]！ | jiéjiàrì / gōngzuò / yǒu hóngbāo / nà / wǒ yě bù huí le
B | [哈哈]，[那][你妈妈的月饼][怎么办]？ | hāha / nà / nǐ māma de yuèbing / zěnme bàn

## 4-12c | He buys flowers for his mom's new restaurant; the florist has been delivering flowers there all morning
Q: Why does he want flowers? | 他妈妈的饭馆今天开门
Q: How much are the flowers? | 一百二
Q: Why are they a bit more expensive today? | 今天是节假日
Q: What has the florist been doing all morning? | 给那家饭馆送花
A | [您好]，[买花吗]？ | nín hǎo / mǎi huā ma
B | [对]。[我妈妈的饭馆][今天开门]，[我想][庆祝一下]。 | duì / wǒ māma de fànguǎn / jīntiān kāi mén / wǒ xiǎng / qìngzhù yíxià
A | [祝她][成功]！[你看][这些鲜花]，[又漂亮][又香]。 | zhù tā / chénggōng / nǐ kàn / zhèxiē xiānhuā / yòu piàoliang / yòu xiāng
B | [嗯]，[真香]！[多少钱]？ | ǹg / zhēn xiāng / duōshao qián
A | [一百二]。[今天][节假日]，[稍微][贵一点儿]。 | yìbǎi èr / jīntiān / jiéjiàrì / shāowēi / guì yìdiǎnr
B | [好]，[就要这个]。[送到][旁边那家][新饭馆]。 | hǎo / jiù yào zhège / sòng dào / pángbiān nà jiā / xīn fànguǎn
A | [旁边那家]？[我今天早上][已经送了][十几次花了]！ | pángbiān nà jiā / wǒ jīntiān zǎoshang / yǐjīng sòng le / shí jǐ cì huā le
B | [哈哈]，[那][我妈妈的饭馆][就像花店了]！ | hāha / nà / wǒ māma de fànguǎn / jiù xiàng huādiàn le
