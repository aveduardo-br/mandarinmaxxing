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
