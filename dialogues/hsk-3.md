# HSK 3 dialogues

Written dialogues for the lessons' audio, before recording (guide: docs/guia-conteudo.md). One
`## id | scene` heading per dialogue, the id being level-lesson plus a letter (3-7a, 3-7b, 3-7c); `Q: question |
expected answer` lines (in English; the tutor asks them in the learner's language, the learner answers in Chinese);
then one line per spoken line, `speaker | Hanzi | pinyin`, as in listening/hsk-1.md: A is the woman's voice, B the
man's; Hanzi with its blocks of meaning in brackets and the punctuation outside; pinyin one entry per block, as said.
`python3 tools/check_dialogues.py 3` checks them. Not yet read by a native speaker; nothing recorded.


## 3-1a | Where to eat tonight: she wants the new restaurant, he says it's pricey, but he's been there and liked it
Q: Where does she want to eat? | 那个新饭馆
Q: Why doesn't he want to go at first? | 那里比较贵
Q: Has he been there before? | 去过一次
Q: What did he think of the food? | 挺好吃的
A | [今天晚上][去哪儿吃饭]？ | jīntiān wǎnshang / qù nǎr chī fàn
B | [你认为呢]？ | nǐ rènwéi ne
A | [我认为][应该去那个新饭馆]。 | wǒ rènwéi / yīnggāi qù nàge xīn fànguǎn
B | [新饭馆]？[可是][那里比较贵]。 | xīn fànguǎn / kěshì / nàlǐ bǐjiào guì
A | [其实][不太贵]。[你去过吗]？ | qíshí / bú tài guì / nǐ qùguo ma
B | [嗯]……[去过一次]。[菜挺好吃的]。 | ǹg / qùguo yí cì / cài tǐng hǎochī de
A | [看来][你也挺喜欢的]！ | kànlái / nǐ yě tǐng xǐhuan de
B | [当然]！[好吧]，[我同意]。[就去那儿]！ | dāngrán / hǎo ba / wǒ tóngyì / jiù qù nàr

## 3-1b | She wants a third cat; he's sure her husband will say no
Q: What does she want to buy? | 一只猫
Q: How many cats does she have now? | 两只
Q: Does her husband agree? | 不同意
Q: What must she do first? | 问问她丈夫
Q: What does he believe her husband will say? | 他一定不同意
A | [我想][再买一只猫]。 | wǒ xiǎng / zài mǎi yì zhī māo
B | [再买一只]？[你家已经有两只了]！ | zài mǎi yì zhī / nǐ jiā yǐjīng yǒu liǎng zhī le
A | [三只][不多]！ | sān zhī / bù duō
B | [你丈夫同意吗]？ | nǐ zhàngfu tóngyì ma
A | [他]？[他不同意]……[可是][我非常喜欢猫]！ | tā / tā bù tóngyì / kěshì / wǒ fēicháng xǐhuan māo
B | [你必须][问问他]。 | nǐ bìxū / wènwen tā
A | [行]，[行]。[我今天晚上问]。 | xíng / xíng / wǒ jīntiān wǎnshang wèn
B | [我相信][他一定不同意]！[哈哈]！ | wǒ xiāngxìn / tā yídìng bù tóngyì / hāha

## 3-1c | His head has hurt since yesterday and he says it's nothing; she makes him go to the hospital
Q: What's wrong with him? | 头疼
Q: Since when? | 昨天
Q: Why doesn't he want to go to the hospital? | 医院比较远
Q: How will he get there? | 她开车送他去
A | [你怎么了]？[看来][不太舒服]。 | nǐ zěnme le / kànlái / bú tài shūfu
B | [头有点儿疼]。[没事]。 | tóu yǒudiǎnr téng / méishì
A | [你昨天也说头疼]！ | nǐ zuótiān yě shuō tóu téng
B | [其实][不太疼]。[我相信][休息一下就好了]。 | qíshí / bú tài téng / wǒ xiāngxìn / xiūxi yíxià jiù hǎo le
A | [你可别再说没事了]！[你应该去医院]。[你必须去]！ | nǐ kě bié zài shuō méishì le / nǐ yīnggāi qù yīyuàn / nǐ bìxū qù
B | [医院]？[可是][医院比较远]…… | yīyuàn / kěshì / yīyuàn bǐjiào yuǎn
A | [我开车][送你去]。 | wǒ kāichē / sòng nǐ qù
B | [好吧]，[好吧]。[你说得对]。 | hǎo ba / hǎo ba / nǐ shuō de duì
A | [当然][我说得对]！[一定要听我的]！ | dāngrán / wǒ shuō de duì / yídìng yào tīng wǒ de

## 3-2a | He shows up very late: the subway suddenly stopped, and he couldn't call because his phone was at home
Q: Why was he late? | 地铁突然不走了
Q: How long did he wait on the subway? | 半个小时
Q: How did he get there then? | 走路
Q: Why didn't he call her? | 他把手机忘在家里了
A | [你怎么才来]？[我一直在等你]！ | nǐ zěnme cái lái / wǒ yìzhí zài děng nǐ
B | [对不起]，[对不起]！[刚才][地铁突然不走了]。 | duìbuqǐ / duìbuqǐ / gāngcái / dìtiě tūrán bù zǒu le
A | [发生什么事了]？ | fāshēng shénme shì le
B | [不知道]。[我等了半个小时]，[然后][走路过来的]。 | bù zhīdào / wǒ děngle bàn ge xiǎoshí / ránhòu / zǒulù guòlái de
A | [那你为什么不打电话]？ | nà nǐ wèishénme bù dǎ diànhuà
B | [我把手机][忘在家里了]…… | wǒ bǎ shǒujī / wàng zài jiā lǐ le
A | [哎呀]！[以后][你先打电话给我]，[好吗]？ | āiyā / yǐhòu / nǐ xiān dǎ diànhuà gěi wǒ / hǎo ma
B | [好的]，[一定]！ | hǎo de / yídìng

## 3-2b | Her bread vanished from the table; he says it wasn't him, and it turns out the dog ate it
Q: Where was her bread a moment ago? | 在桌子上
Q: Where was he the whole time? | 在房间里
Q: Who ate the bread? | 狗
Q: What will she do now? | 去买一个新的
B | [发生什么事了]？ | fāshēng shénme shì le
A | [我的面包呢]？[刚才][还在桌子上]，[突然就没有了]！ | wǒ de miànbāo ne / gāngcái / hái zài zhuōzi shang / tūrán jiù méiyǒu le
B | [不是我]！[我一直在房间里]。 | bú shì wǒ / wǒ yìzhí zài fángjiān lǐ
A | [那是谁]？ | nà shì shéi
B | [嗯]……[你看]，[狗在那儿吃东西]。 | ǹg / nǐ kàn / gǒu zài nàr chī dōngxi
A | [哎呀]！[我的面包][被狗吃了]！ | āiyā / wǒ de miànbāo / bèi gǒu chī le
B | [哈哈]！[它终于吃到面包了]！[以后][你把面包拿到房间里吧]。 | hāha / tā zhōngyú chīdào miànbāo le / yǐhòu / nǐ bǎ miànbāo nádào fángjiān lǐ ba
A | [好吧]……[我先去买一个新的]。 | hǎo ba / wǒ xiān qù mǎi yí ge xīn de

## 3-2c | How he learned to cook: rice first, then noodles, finally dumplings; but tonight he's too tired
Q: Could he cook before? | 不会
Q: Who taught him? | 他妈妈
Q: What did he learn to make first? | 米饭
Q: What can he make in the end? | 饺子
Q: Will he make dumplings tonight? Why? | 不做，他太累了
A | [你做的饭][挺好吃的]！[你以前就会做饭吗]？ | nǐ zuò de fàn / tǐng hǎochī de / nǐ yǐqián jiù huì zuò fàn ma
B | [以前]？[不会]！[我以前只会吃]。 | yǐqián / bú huì / wǒ yǐqián zhǐ huì chī
A | [哈哈]，[后来呢]？ | hāha / hòulái ne
B | [后来][我妈妈教我]。[先做米饭]，[然后][做面条儿]。 | hòulái / wǒ māma jiāo wǒ / xiān zuò mǐfàn / ránhòu / zuò miàntiáor
A | [最后呢]？ | zuìhòu ne
B | [最后]……[我终于会做饺子了]！ | zuìhòu / wǒ zhōngyú huì zuò jiǎozi le
A | [哇]！[那今天晚上][你做饺子吧]！ | wā / nà jīntiān wǎnshang / nǐ zuò jiǎozi ba
B | [今天]？[哎呀]，[我今天太累了]…… | jīntiān / āiyā / wǒ jīntiān tài lèi le
A | [我就知道]！ | wǒ jiù zhīdào

## 3-3a | He's going to Shanghai on Saturday to see his sister; she invites herself along, but the train is at 7 a.m.
Q: What is he planning to do on Saturday? | 去上海看他姐姐
Q: Train or plane? Why? | 坐火车，飞机票太贵了
Q: What time must she be at the station? | 早上七点
Q: What does he tell her to do today? | 早一点儿睡觉
A | [这个星期六][你打算做什么]？ | zhège xīngqīliù / nǐ dǎsuàn zuò shénme
B | [我打算去上海][看我姐姐]。 | wǒ dǎsuàn qù Shànghǎi / kàn wǒ jiějie
A | [上海]？[坐飞机或火车]？ | Shànghǎi / zuò fēijī huò huǒchē
B | [坐火车]。[飞机票太贵了]。 | zuò huǒchē / fēijīpiào tài guì le
A | [我也想去]！[可以吗]？ | wǒ yě xiǎng qù / kěyǐ ma
B | [当然可以]！[如果你愿意的话]，[我们一起去]。 | dāngrán kěyǐ / rúguǒ nǐ yuànyì dehuà / wǒmen yìqǐ qù
A | [好啊]！[我需要准备什么]？ | hǎo a / wǒ xūyào zhǔnbèi shénme
B | [只要你早上七点到火车站][就行]。 | zhǐyào nǐ zǎoshang qī diǎn dào huǒchēzhàn / jiù xíng
A | [七点]？[太早了吧]…… | qī diǎn / tài zǎo le ba
B | [那你最好][今天早一点儿睡觉]！ | nà nǐ zuìhǎo / jīntiān zǎo yìdiǎnr shuìjiào
A | [哈哈]，[好的]，[决定了]！ | hāha / hǎo de / juédìng le

## 3-3b | She needs his computer tonight for tomorrow's test; he has to work, and gives her half an hour
Q: What does she want to borrow? | 他的电脑
Q: Why can't he lend it right now? | 他得工作
Q: What is she preparing for? | 明天的考试
Q: When is the test? | 明天上午
Q: How long can she use it? | 半个小时
A | [我可以用一下你的电脑吗]？ | wǒ kěyǐ yòng yíxià nǐ de diànnǎo ma
B | [现在]？[不行]，[我得工作]。[我只有一个电脑]。 | xiànzài / bùxíng / wǒ děi gōngzuò / wǒ zhǐ yǒu yí ge diànnǎo
A | [我只需要半个小时]！[为了明天的考试]！ | wǒ zhǐ xūyào bàn ge xiǎoshí / wèile míngtiān de kǎoshì
B | [明天上午或者下午]，[你都可以用]。 | míngtiān shàngwǔ huòzhě xiàwǔ / nǐ dōu kěyǐ yòng
A | [可是][考试是明天上午]！[我今天就得用]！ | kěshì / kǎoshì shì míngtiān shàngwǔ / wǒ jīntiān jiù děi yòng
B | [好吧]……[只能半个小时]！ | hǎo ba / zhǐ néng bàn ge xiǎoshí
A | [谢谢]！[你最好了]！ | xièxie / nǐ zuì hǎo le
B | [半个小时以后][该我用了]！ | bàn ge xiǎoshí yǐhòu / gāi wǒ yòng le

## 3-3c | Planning mom's birthday: restaurant or cook at home? Mom says neither: she just wants everyone home
Q: Whose birthday is it? | 妈妈的
Q: What are the two ideas? | 去饭馆或者在家做饭
Q: What does mom want? | 大家都回家
Q: When does everyone have to go home? | 星期六
Q: Why didn't he want to go at first? | 他得工作
A | [妈妈的生日][你打算怎么过]？ | māma de shēngrì / nǐ dǎsuàn zěnme guò
B | [去饭馆或者在家做饭]？ | qù fànguǎn huòzhě zài jiā zuò fàn
A | [饭馆比较贵]。[如果在家做的话]，[谁做]？ | fànguǎn bǐjiào guì / rúguǒ zài jiā zuò dehuà / shéi zuò
B | [我愿意做]！ | wǒ yuànyì zuò
A | [你]？[哈哈]……[我们还是问问妈妈吧]。 | nǐ / hāha / wǒmen háishi wènwen māma ba
B | [我刚才问了]。[她说不用去饭馆]，[也不用做饭]。 | wǒ gāngcái wèn le / tā shuō búyòng qù fànguǎn / yě búyòng zuò fàn
A | [那她想要什么]？ | nà tā xiǎng yào shénme
B | [她说][只要我们都回家]，[她就很高兴]。 | tā shuō / zhǐyào wǒmen dōu huí jiā / tā jiù hěn gāoxìng
A | [好]，[那就决定了]！[星期六][大家都得回家]！ | hǎo / nà jiù juédìng le / xīngqīliù / dàjiā dōu děi huí jiā
B | [星期六]？[不行]，[我得工作]…… | xīngqīliù / bùxíng / wǒ děi gōngzuò
A | [你该回家了]！[你只有过年才回家]！ | nǐ gāi huí jiā le / nǐ zhǐyǒu guònián cái huí jiā
B | [好吧]，[好吧]，[为了妈妈]，[我回]。 | hǎo ba / hǎo ba / wèile māma / wǒ huí

## 3-4a | She runs at six almost every day and invites him; he sleeps till nine and keeps saying "next week"
Q: When does he usually get up? | 九点
Q: How often does she run? | 几乎每天
Q: How does she feel after running? | 特别舒服
Q: When does he say he'll start? | 下星期
A | [你平时几点起床]？ | nǐ píngshí jǐ diǎn qǐchuáng
B | [一般九点]。[你呢]？ | yìbān jiǔ diǎn / nǐ ne
A | [六点]。[我几乎每天][都去跑步]。 | liù diǎn / wǒ jīhū měitiān / dōu qù pǎobù
B | [六点]？[你不累吗]？ | liù diǎn / nǐ bú lèi ma
A | [习惯了]。[跑步以后][我一天都特别舒服]。 | xíguàn le / pǎobù yǐhòu / wǒ yì tiān dōu tèbié shūfu
B | [我也常常想跑步]…… | wǒ yě chángcháng xiǎng pǎobù
A | [那明天早上][跟我一起去吧]！ | nà míngtiān zǎoshang / gēn wǒ yìqǐ qù ba
B | [明天]？[嗯]……[下星期吧]。 | míngtiān / ǹg / xià xīngqī ba
A | [你总是说下星期]！ | nǐ zǒngshì shuō xià xīngqī

## 3-4b | At the café: she's been coming more often because the coffee got better, and he admits he's the one making it now
Q: Has she been coming more or less lately? | 常来
Q: What does she usually drink? | 红茶
Q: Why is the coffee better lately? | 是他做的
Q: What size does she want today? | 大的
B | [你又来了]！[你最近常来]。 | nǐ yòu lái le / nǐ zuìjìn cháng lái
A | [是啊]，[你们的咖啡越来越好喝了]！ | shì a / nǐmen de kāfēi yuè lái yuè hǎohē le
B | [真的吗]？[你平时喝什么]？ | zhēn de ma / nǐ píngshí hē shénme
A | [我一般喝红茶]，[可是][最近][更喜欢咖啡]。 | wǒ yìbān hē hóngchá / kěshì / zuìjìn / gèng xǐhuan kāfēi
B | [哈哈]，[你知道吗]？[最近的咖啡][都是我做的]！ | hāha / nǐ zhīdào ma / zuìjìn de kāfēi / dōu shì wǒ zuò de
A | [哦]！[看来][你做得好极了]！ | ò / kànlái / nǐ zuò de hǎo jí le
B | [谢谢]！[今天][还是咖啡]？ | xièxie / jīntiān / háishi kāfēi
A | [对]，[要大的]！[我只是喜欢你做的]！ | duì / yào dà de / wǒ zhǐshì xǐhuan nǐ zuò de
B | [哈哈]，[好极了]！ | hāha / hǎo jí le

## 3-4c | His dad always watches TV late, lately till almost two; no wonder: he sleeps during the day
Q: What's his dad's habit? | 看电视看到很晚
Q: When does his dad usually go to bed? | 十二点
Q: And lately? | 几乎两点
Q: What does his dad do during the day? | 常常睡觉
A | [你爸爸最近怎么样]？ | nǐ bàba zuìjìn zěnmeyàng
B | [挺好的]，[只是][他总是看电视看到很晚]。 | tǐng hǎo de / zhǐshì / tā zǒngshì kàn diànshì kàndào hěn wǎn
A | [多晚]？ | duō wǎn
B | [一般十二点]。[最近][越来越晚]，[几乎两点]！ | yìbān shí'èr diǎn / zuìjìn / yuè lái yuè wǎn / jīhū liǎng diǎn
A | [两点]？[比我更晚]！[他不累吗]？ | liǎng diǎn / bǐ wǒ gèng wǎn / tā bú lèi ma
B | [他说他习惯了]。[他白天常常睡觉]。 | tā shuō tā xíguàn le / tā báitiān chángcháng shuìjiào
A | [哈哈]，[那他晚上当然不想睡]！ | hāha / nà tā wǎnshang dāngrán bù xiǎng shuì
B | [对]！[我妈妈总说他]，[可是][他又不听]。 | duì / wǒ māma zǒng shuō tā / kěshì / tā yòu bù tīng

## 3-5a | Two old classmates run into each other at the supermarket; she got married, and to someone he knows well
Q: Where do they run into each other? | 超市
Q: Has Ana changed? | 一点儿都没变
Q: When did she get married? | 去年
Q: Who did she marry? | Max，他的老同学
Q: When will they meet? | 这个星期六
A | [哎呀]！[Leo]？[好久不见]！ | āiyā / Leo / hǎojiǔ bújiàn
B | [哇]，[Ana]！[在超市遇到你]！[你一点儿都没变]！ | wā / Ana / zài chāoshì yùdào nǐ / nǐ yìdiǎnr dōu méi biàn
A | [哪里]，[我老了]！[你还是那么年轻]。 | nǎlǐ / wǒ lǎo le / nǐ háishi nàme niánqīng
B | [哈哈]。[听说你结婚了]？ | hāha / tīngshuō nǐ jiéhūn le
A | [对]，[去年结婚的]。[你也认识他]！ | duì / qùnián jiéhūn de / nǐ yě rènshi tā
B | [谁]？[不会是Max吧]？ | shéi / bú huì shì Max ba
A | [就是他]！[你的老同学]！ | jiù shì tā / nǐ de lǎo tóngxué
B | [Max]？[哇]！[我们得见面聊聊]！ | Max / wā / wǒmen děi jiànmiàn liáoliao
A | [好啊]，[这个星期六][来我家吧]！ | hǎo a / zhège xīngqīliù / lái wǒ jiā ba

## 3-5b | He calls because he heard from her mom she's not well: she split up with her boyfriend last month
Q: Who did he run into yesterday? | 她妈妈
Q: What happened to her? | 她和男朋友分开了
Q: When? | 上个月
Q: How is she now? | 好一点儿了
Q: What will they do tomorrow night? | 一起吃饭，聊聊
B | [喂]？[好久没聊天儿了]！[昨天我遇到你妈妈]，[听说你不太好]？ | wéi / hǎojiǔ méi liáotiānr le / zuótiān wǒ yùdào nǐ māma / tīngshuō nǐ bú tài hǎo
A | [嗯]……[我和男朋友分开了]。 | ǹg / wǒ hé nánpéngyou fēnkāi le
B | [啊]？[什么时候]？ | á / shénme shíhou
A | [上个月]。[我难过了一个月]，[每天都哭]。 | shàng ge yuè / wǒ nánguòle yí ge yuè / měitiān dōu kū
B | [别哭了]，[别难过了]。[现在呢]？ | bié kū le / bié nánguò le / xiànzài ne
A | [现在好一点儿了]。[其实][分开也好]。 | xiànzài hǎo yìdiǎnr le / qíshí / fēnkāi yě hǎo
B | [那我们见个面吧]？[一起吃饭]，[好好聊聊]！ | nà wǒmen jiàn ge miàn ba / yìqǐ chī fàn / hǎohǎo liáoliao
A | [好啊]！[明天晚上]？ | hǎo a / míngtiān wǎnshang
B | [行]！[明天见]！ | xíng / míngtiān jiàn

## 3-5c | Back in his childhood street: the bookstore became a mall, and he bumps into his old teacher, who says he looks just like his dad
Q: What was here before? | 一个书店
Q: What is it now? | 商场
Q: Who did he bump into? | 他小学的老师
Q: Who does the teacher say he looks like? | 他爸爸
Q: How does he feel at the end? Why? | 有点儿难过，老师也老了
A | [你小时候住这儿吗]？ | nǐ xiǎoshíhou zhù zhèr ma
B | [对]！[可是][变化太大了]。[以前][这儿是一个书店]。 | duì / kěshì / biànhuà tài dà le / yǐqián / zhèr shì yí ge shūdiàn
A | [现在变成了商场]。 | xiànzài biànchéngle shāngchǎng
B | [是啊]……[哦]！[那是我小学的老师]！ | shì a / ò / nà shì wǒ xiǎoxué de lǎoshī
A | [你遇见老师了]！[快去跟他说说话]！ | nǐ yùjiàn lǎoshī le / kuài qù gēn tā shuōshuo huà
B | [老师说][我变化很大]，[还说][我很像我爸爸]。 | lǎoshī shuō / wǒ biànhuà hěn dà / hái shuō / wǒ hěn xiàng wǒ bàba
A | [你是很像他]！[哈哈]。 | nǐ shì hěn xiàng tā / hāha
B | [以前老师很年轻]，[现在也老了]……[我有点儿难过]。 | yǐqián lǎoshī hěn niánqīng / xiànzài yě lǎo le / wǒ yǒudiǎnr nánguò

## 3-6a | A very friendly new neighbor brings him dumplings, asks his age, and wants him to meet her daughter
Q: Who is the woman? | 他的邻居
Q: What does she bring him? | 饺子
Q: What year was he born? | 二零零零年
Q: Who is the same age as him? | 她女儿
Q: Why does he leave in a hurry? | 他说他得去工作
A | [你好]！[你是新来的邻居吧]？ | nǐ hǎo / nǐ shì xīn lái de línjū ba
B | [是]，[阿姨好]！[我叫Leo]。 | shì / āyí hǎo / wǒ jiào Leo
A | [我住你旁边]。[这是我做的饺子]，[你吃吧]！ | wǒ zhù nǐ pángbiān / zhè shì wǒ zuò de jiǎozi / nǐ chī ba
B | [谢谢阿姨]！[您真热情]！ | xièxie āyí / nín zhēn rèqíng
A | [不客气]！[你有爱人吗]？ | bú kèqi / nǐ yǒu àiren ma
B | [还没有]…… | hái méiyǒu
A | [你是哪年出生的]？ | nǐ shì nǎ nián chūshēng de
B | [二零零零年]。 | èr líng líng líng nián
A | [哦]！[跟我女儿一样大]！[她也没有男朋友]…… | ò / gēn wǒ nǚ'ér yíyàng dà / tā yě méiyǒu nánpéngyou
B | [阿姨]，[我得去工作了]！[再见]！ | āyí / wǒ děi qù gōngzuò le / zàijiàn

## 3-6b | He can't come out: he's looking after his grandma; she praises him, but it's grandma who looks after him
Q: Why isn't he coming today? | 他得在家照顾奶奶
Q: Who is at home? | 只有他和奶奶
Q: Who really looks after whom? | 奶奶照顾他
Q: What does his grandma do every day? | 给他做饭
A | [你今天怎么不来]？ | nǐ jīntiān zěnme bù lái
B | [我得在家照顾我奶奶]。 | wǒ děi zài jiā zhàogù wǒ nǎinai
A | [你爸爸妈妈呢]？ | nǐ bàba māma ne
B | [他们都很忙]。[家里只有我和奶奶]。 | tāmen dōu hěn máng / jiā lǐ zhǐ yǒu wǒ hé nǎinai
A | [你真关心老人]！[很多男人][不会照顾别人]。 | nǐ zhēn guānxīn lǎorén / hěn duō nánrén / bú huì zhàogù biérén
B | [男人女人][都一样]！[其实]……[是奶奶照顾我]。 | nánrén nǚrén / dōu yíyàng / qíshí / shì nǎinai zhàogù wǒ
A | [什么]？ | shénme
B | [哈哈]，[她每天给我做饭]！ | hāha / tā měitiān gěi wǒ zuò fàn

## 3-6c | Looking at a New Year photo on her phone, he takes her uncle's wife for her sister
Q: When is the photo from? | 过年的时候
Q: Who did he think the woman was? | 她姐姐
Q: Who is she really? | 她叔叔的爱人
Q: When was the little girl born? | 去年
Q: Does her uncle mind it's a girl? | 不，男孩儿女孩儿都一样
A | [你看]，[这是我们家过年的时候]。 | nǐ kàn / zhè shì wǒmen jiā guònián de shíhou
B | [哇]，[人真多]！[这是你姐姐吗]？ | wā / rén zhēn duō / zhè shì nǐ jiějie ma
A | [不是]！[她是我叔叔的爱人]。[我叫她阿姨]。 | bú shì / tā shì wǒ shūshu de àiren / wǒ jiào tā āyí
B | [哦]！[他们是夫妻]！[对不起]，[她长得真漂亮]。 | ò / tāmen shì fūqī / duìbuqǐ / tā zhǎng de zhēn piàoliang
A | [哈哈]，[没事]。[这三个是我们姐妹]。 | hāha / méishì / zhè sān ge shì wǒmen jiěmèi
B | [这个小孩儿呢]？ | zhège xiǎoháir ne
A | [她是叔叔的女儿]，[去年出生的]，[长得很快]。[大人都很喜欢她]。 | tā shì shūshu de nǚ'ér / qùnián chūshēng de / zhǎng de hěn kuài / dàren dōu hěn xǐhuan tā
B | [是女孩儿]！[你叔叔想要男孩儿吗]？ | shì nǚháir / nǐ shūshu xiǎng yào nánháir ma
A | [不想]！[他说][男孩儿女孩儿都一样]！ | bù xiǎng / tā shuō / nánháir nǚháir dōu yíyàng

## 3-7a | He sets her up with a friend he says is 1.80 m; she meets him, and he's shorter than her
Q: How tall did he say his friend is? | 一米八
Q: What kind of hair does the friend have? | 短头发
Q: What is the friend like when he smiles? | 很可爱
Q: Is the friend really tall? | 不高，好像比她还矮
Q: Who is the one who is 1.80 m? | 他哥哥
A | [你的朋友高吗]？[身高多少]？ | nǐ de péngyou gāo ma / shēngāo duōshao
B | [一米八]！[短头发]，[很聪明]，[工作也很努力]。 | yì mǐ bā / duǎn tóufa / hěn cōngmíng / gōngzuò yě hěn nǔlì
A | [胖不胖]？ | pàng bu pàng
B | [不胖]，[也不瘦]。[他笑的时候很可爱]！ | bú pàng / yě bú shòu / tā xiào de shíhou hěn kě'ài
A | [好]，[我明天去看看他]！ | hǎo / wǒ míngtiān qù kànkan tā
B | [怎么样]？[我朋友不错吧]？ | zěnmeyàng / wǒ péngyou búcuò ba
A | [一米八]？[他好像比我还矮]！ | yì mǐ bā / tā hǎoxiàng bǐ wǒ hái ǎi
B | [哎呀]，[对不起]！[一米八的是他哥哥]！ | āiyā / duìbuqǐ / yì mǐ bā de shì tā gēge

## 3-7b | Her white cat is lost; he found a white cat, but it's thin, not fat like hers
Q: What color is her cat? | 白色
Q: What are its ears like? | 很大
Q: She says it's a bit fat; what is the cat he found like? | 很瘦
Q: Where is the cat now? | 在他家
A | [你看见我的猫了吗]？ | nǐ kànjiàn wǒ de māo le ma
B | [什么颜色的猫]？ | shénme yánsè de māo
A | [白色的]，[耳朵很大]，[有点儿胖]。[很可爱]！ | báisè de / ěrduo hěn dà / yǒudiǎnr pàng / hěn kě'ài
B | [胖]？[我昨天看见一只白色的猫]，[可是很瘦]。 | pàng / wǒ zuótiān kànjiàn yì zhī báisè de māo / kěshì hěn shòu
A | [瘦]？[它在哪儿]？ | shòu / tā zài nǎr
B | [在我家]！[它好像几天没吃东西了]，[吃了很多]！ | zài wǒ jiā / tā hǎoxiàng jǐ tiān méi chī dōngxi le / chīle hěn duō
A | [耳朵大吗]？ | ěrduo dà ma
B | [大]！[嘴旁边还有一点儿黑色]。 | dà / zuǐ pángbiān hái yǒu yìdiǎnr hēisè
A | [就是它]！[我的猫]！ | jiù shì tā / wǒ de māo

## 3-7c | She describes the new classmate as smart and serious; he teases that she likes him, and points at her face
Q: What is the new classmate like? | 很聪明，学习很认真
Q: How tall is he? | 一米八五
Q: What does B think? | 她好像很喜欢他
Q: What does he tell her to look at? | 她的脸
B | [你们班新来的同学怎么样]？ | nǐmen bān xīn lái de tóngxué zěnmeyàng
A | [他很聪明]，[学习也很认真]，[每天都很努力]。 | tā hěn cōngmíng / xuéxí yě hěn rènzhēn / měitiān dōu hěn nǔlì
B | [他身高多少]？ | tā shēngāo duōshao
A | [一米八五]！[头发短短的]。 | yì mǐ bā wǔ / tóufa duǎnduǎn de
B | [哦]……[你好像很喜欢他]！ | ò / nǐ hǎoxiàng hěn xǐhuan tā
A | [没有]！[我只是说他很认真]！ | méiyǒu / wǒ zhǐshì shuō tā hěn rènzhēn
B | [哈哈]，[你看你的脸]！ | hāha / nǐ kàn nǐ de liǎn
A | [我的脸怎么了]？[别说了]！ | wǒ de liǎn zěnme le / bié shuō le

## 3-8a | Mom calls at eleven, worried and nearly angry he hasn't called; he's already at the door
Q: What time is it? | 十一点
Q: How does mom feel? | 很担心
Q: Why is she almost angry? | 他不打电话
Q: Where is he at the end? | 在门口
A | [喂]？[你在哪儿]？[已经十一点了]！ | wéi / nǐ zài nǎr / yǐjīng shíyī diǎn le
B | [妈妈]，[别着急]，[我在路上]。 | māma / bié zháojí / wǒ zài lùshang
A | [我很担心你]！[路上安全吗]？ | wǒ hěn dānxīn nǐ / lùshang ānquán ma
B | [很安全]，[你放心吧]。 | hěn ānquán / nǐ fàngxīn ba
A | [你为什么不打电话]？[我快生气了]！ | nǐ wèishénme bù dǎ diànhuà / wǒ kuài shēngqì le
B | [别生气]，[别生气]……[你开门吧]！ | bié shēngqì / bié shēngqì / nǐ kāi mén ba
A | [开门]？ | kāi mén
B | [我在门口]！[哈哈]。 | wǒ zài ménkǒu / hāha
A | [哎呀]！[你这个孩子]！ | āiyā / nǐ zhège háizi

## 3-8b | She aced her exam and he's happy for her, but something feels strange: she didn't prepare at all
Q: Why is she happy? | 她考试考得很好
Q: Who is pleased with her? | 老师
Q: What feels strange to her? | 她考试以前一点儿都没准备
A | [我今天特别开心]！ | wǒ jīntiān tèbié kāixīn
B | [怎么了]？ | zěnme le
A | [我考试考得很好]！[老师说][他很满意]。 | wǒ kǎoshì kǎo de hěn hǎo / lǎoshī shuō / tā hěn mǎnyì
B | [哇]，[我为你高兴]！ | wā / wǒ wèi nǐ gāoxìng
A | [可是][我心里感到有点儿奇怪]…… | kěshì / wǒ xīnlǐ gǎndào yǒudiǎnr qíguài
B | [为什么]？ | wèishénme
A | [考试以前][我一点儿都没准备]！ | kǎoshì yǐqián / wǒ yìdiǎnr dōu méi zhǔnbèi
B | [哈哈]，[看来][你不用准备]！ | hāha / kànlái / nǐ búyòng zhǔnbèi

## 3-8c | She's scared of a dog in the street; he calms her down, then jumps at a cat
Q: What is she afraid of? | 狗
Q: Which way does she want to go? | 那边
Q: What is he afraid of? | 猫
Q: What does she find strange? | 他不怕狗，怕猫
A | [你看]，[那儿有一只狗]！[我怕狗]…… | nǐ kàn / nàr yǒu yì zhī gǒu / wǒ pà gǒu
B | [别害怕]！[它很小]。 | bié hàipà / tā hěn xiǎo
A | [小也怕]！[我们走那边吧]。 | xiǎo yě pà / wǒmen zǒu nàbiān ba
B | [好]，[好]，[别急]。[有我在]，[放心]。 | hǎo / hǎo / bié jí / yǒu wǒ zài / fàngxīn
A | [嗯]，[谢谢你]。 | ǹg / xièxie nǐ
B | [哎呀]！[猫]！ | āiyā / māo
A | [你怎么了]？ | nǐ zěnme le
B | [我]……[我害怕猫]！ | wǒ / wǒ hàipà māo
A | [哈哈]！[真奇怪]！[你不怕狗]，[怕猫]！ | hāha / zhēn qíguài / nǐ bú pà gǒu / pà māo

## 3-9a | He just got back from two years in China, and he's already planning to go again the year after next
Q: When did he get back? | 前天
Q: How long was he in China? | 差不多两年
Q: When did he go? | 前年
Q: When will he probably go again? | 后年
A | [你什么时候回来的]？ | nǐ shénme shíhou huílái de
B | [前天]。[我刚到不久]。 | qiántiān / wǒ gāng dào bùjiǔ
A | [你在中国住了多久]？ | nǐ zài Zhōngguó zhùle duō jiǔ
B | [差不多两年]。[前年去的]。 | chàbuduō liǎng nián / qiánnián qù de
A | [两年]！[时间过得真快]。 | liǎng nián / shíjiān guò de zhēn kuài
B | [是啊]。[后年][我大概还会去]。 | shì a / hòunián / wǒ dàgài hái huì qù
A | [后年]？[那我跟你一起去]！ | hòunián / nà wǒ gēn nǐ yìqǐ qù
B | [好啊]！ | hǎo a

## 3-9b | She thinks they're meeting tomorrow, but it's the day after; he says 8:15, she bargains it to nine
Q: Which day do they meet? | 后天
Q: What time did he say first? | 八点一刻
Q: What time do they settle on? | 九点
Q: Where do they meet? | 学校门口
A | [我们明天几点见]？ | wǒmen míngtiān jǐ diǎn jiàn
B | [明天]？[不是后天吗]？ | míngtiān / bú shì hòutiān ma
A | [后天]？[哦]，[对]，[是后天]。[几点]？ | hòutiān / ò / duì / shì hòutiān / jǐ diǎn
B | [八点一刻]，[在学校门口]。 | bā diǎn yí kè / zài xuéxiào ménkǒu
A | [八点一刻]？[太早了]！[九点吧]？ | bā diǎn yí kè / tài zǎo le / jiǔ diǎn ba
B | [好吧]，[九点]。[别太晚]！ | hǎo ba / jiǔ diǎn / bié tài wǎn
A | [好的]！[后天见]！ | hǎo de / hòutiān jiàn

## 3-9c | He comes for Leo, who just left five minutes ago: Leo was tired of waiting, since he's always late
Q: When did Leo leave? | 刚刚，大概五分钟以前
Q: What time were they supposed to meet? | 三点
Q: Why didn't Leo wait? | 过去他总是来得很晚
Q: What time is it now? | 三点一刻
A | [你找Leo]？[他刚刚走]。 | nǐ zhǎo Leo / tā gānggāng zǒu
B | [刚刚]？[多久了]？ | gānggāng / duō jiǔ le
A | [大概五分钟]。 | dàgài wǔ fēnzhōng
B | [哎呀]！[我们说好三点在这儿]！ | āiyā / wǒmen shuōhǎo sān diǎn zài zhèr
A | [他说][过去你总是来得很晚]，[他不想等了]。 | tā shuō / guòqù nǐ zǒngshì lái de hěn wǎn / tā bù xiǎng děng le
B | [可是][我今天差不多三点就到了]！ | kěshì / wǒ jīntiān chàbuduō sān diǎn jiù dào le
A | [哈哈]，[现在三点一刻了]。 | hāha / xiànzài sān diǎn yí kè le
B | [好吧]…… | hǎo ba

## 3-10a | He can't go home for Spring Festival, so she invites him to spend it with her family; he insists on a present
Q: Why isn't he going home? | 今年的假期只有三天
Q: Where will he spend the holiday? | 她家
Q: What does she say about a present? | 不用
Q: What will he give her mom? | 茶
A | [春节放假][你回家吗]？ | Chūnjié fàngjià / nǐ huí jiā ma
B | [不回]。[今年的假期只有三天]。 | bù huí / jīnnián de jiàqī zhǐ yǒu sān tiān
A | [那来我家过节吧]！[欢迎你来做客]！ | nà lái wǒ jiā guòjié ba / huānyíng nǐ lái zuòkè
B | [真的吗]？[我送什么礼物好]？ | zhēn de ma / wǒ sòng shénme lǐwù hǎo
A | [不用]，[不用]！[你是客人]！ | búyòng / búyòng / nǐ shì kèrén
B | [那不行]！[你妈妈喜欢什么]？ | nà bùxíng / nǐ māma xǐhuan shénme
A | [嗯]……[她喜欢喝茶]。 | ǹg / tā xǐhuan hē chá
B | [好]，[那我送茶]！ | hǎo / nà wǒ sòng chá

## 3-10b | She wants the Great Wall this weekend; he says it's too crowded, but next month only she has time off
Q: What does she want to do this weekend? | 去长城照相
Q: Why doesn't he like the idea? | 周末人太多了
Q: When is she on leave? | 下个月
Q: What do they decide in the end? | 还是这个周末去
A | [这个周末][我们一块儿出去玩吧]！ | zhège zhōumò / wǒmen yíkuàir chūqù wán ba
B | [好啊]！[去哪儿]？ | hǎo a / qù nǎr
A | [去长城]！[在那儿照相]！ | qù Chángchéng / zài nàr zhàoxiàng
B | [长城]？[周末人太多了]！ | Chángchéng / zhōumò rén tài duō le
A | [那]……[下个月我休假]，[我们下个月去]？ | nà / xià ge yuè wǒ xiūjià / wǒmen xià ge yuè qù
B | [下个月]？[我没有假期]…… | xià ge yuè / wǒ méiyǒu jiàqī
A | [哎呀]！[那还是这个周末吧]。 | āiyā / nà háishi zhège zhōumò ba
B | [好吧]，[周末见]！ | hǎo ba / zhōumò jiàn

## 3-10c | New Year's Day at her place, full of guests; he brings a present and they all take a picture
Q: What does he give her? | 礼物
Q: Why are there so many people? | 过新年，大家都来
Q: What do they do together? | 照相
Q: What's his favorite holiday? | 新年
A | [欢迎]，[欢迎]！[新年快乐]！ | huānyíng / huānyíng / xīnnián kuàilè
B | [新年快乐]！[这是给你们的礼物]。 | xīnnián kuàilè / zhè shì gěi nǐmen de lǐwù
A | [哎呀]，[谢谢]，[谢谢]！[快进来]！ | āiyā / xièxie / xièxie / kuài jìnlái
B | [今天有这么多客人]！ | jīntiān yǒu zhème duō kèrén
A | [是啊]，[过新年]，[大家都来]。[来]，[我们一块儿照相]！ | shì a / guò xīnnián / dàjiā dōu lái / lái / wǒmen yíkuàir zhàoxiàng
B | [好]！[新年是我最喜欢的节日]！ | hǎo / xīnnián shì wǒ zuì xǐhuan de jiérì
A | [我也是]！[一]，[二]，[三]！ | wǒ yě shì / yī / èr / sān

## 3-11a | He says dinner is on him, she orders a lot, and then he finds he left his money at home
Q: Who says he'll pay? | 他
Q: What does she order? | 一碗面条儿，还要鸡蛋
Q: What's the problem at the end? | 他把钱忘在家里了
Q: Who pays in the end? | 她
A | [我饿了]！[我们去吃饭吧]。 | wǒ è le / wǒmen qù chī fàn ba
B | [好]，[今天我请客]！ | hǎo / jīntiān wǒ qǐngkè
A | [请给我们菜单]。[我要一碗面条儿]，[还要鸡蛋]，[还要]…… | qǐng gěi wǒmen càidān / wǒ yào yì wǎn miàntiáor / hái yào jīdàn / hái yào
B | [你要这么多]？ | nǐ yào zhème duō
A | [你请客]！[哈哈]。 | nǐ qǐngkè / hāha
B | [吃饱了吗]？ | chībǎo le ma
A | [吃饱了]！[一共多少钱]？ | chībǎo le / yígòng duōshao qián
B | [哎呀]……[我把钱忘在家里了]！ | āiyā / wǒ bǎ qián wàng zài jiā lǐ le
A | [什么]？[看来][今天是我请客]！ | shénme / kànlái / jīntiān shì wǒ qǐngkè

## 3-11b | He's thirsty but driving, so water for him; her milk tea is far too sweet, and she wants his water
Q: Why doesn't he drink beer? | 他开车
Q: What does he order? | 矿泉水，大瓶子的
Q: What's wrong with her milk tea? | 太甜了，糖太多了
Q: What does she want at the end? | 他的矿泉水
B | [我好渴]！[我们喝什么饮料]？ | wǒ hǎo kě / wǒmen hē shénme yǐnliào
A | [你喝啤酒吗]？ | nǐ hē píjiǔ ma
B | [我不喝酒]，[我开车]。[我要矿泉水]，[大瓶子的]。 | wǒ bù hē jiǔ / wǒ kāichē / wǒ yào kuàngquánshuǐ / dà píngzi de
A | [我要奶茶]。 | wǒ yào nǎichá
A | [哎呀]，[太甜了]！[里面糖太多了]。 | āiyā / tài tián le / lǐmiàn táng tài duō le
B | [我尝尝]……[真的很甜]！ | wǒ chángchang / zhēn de hěn tián
A | [你的矿泉水给我吧]！ | nǐ de kuàngquánshuǐ gěi wǒ ba
B | [哈哈]，[那我喝什么]？ | hāha / nà wǒ hē shénme

## 3-11c | He can't manage chopsticks, so she asks for a spoon; with a spoon, he says, he could eat three bowls
Q: Can he use chopsticks? | 不太会
Q: What does she ask for? | 一个勺子，还要一个盘子
Q: What does he think of the service? | 真好
Q: How many bowls could he eat with a spoon? | 三碗
A | [你会用筷子吗]？ | nǐ huì yòng kuàizi ma
B | [会一点儿]……[哎呀]，[不太会]。 | huì yìdiǎnr / āiyā / bú tài huì
A | [没关系]。[您好]，[可以给我们一个勺子吗]？[还要一个盘子]。 | méi guānxi / nín hǎo / kěyǐ gěi wǒmen yí ge sháozi ma / hái yào yí ge pánzi
B | [谢谢]！[这儿的服务真好]。[你尝尝这个鱼]，[很好吃]。 | xièxie / zhèr de fúwù zhēn hǎo / nǐ chángchang zhège yú / hěn hǎochī
A | [嗯]！[真好吃]！[你看]，[你用勺子吃得多快]！ | ǹg / zhēn hǎochī / nǐ kàn / nǐ yòng sháozi chī de duō kuài
B | [哈哈]，[用勺子][我能吃三碗]！ | hāha / yòng sháozi / wǒ néng chī sān wǎn

## 3-12a | She asks for a kilo of beef, then realizes a kilo is two jin and takes just one
Q: What does she buy? | 牛肉
Q: How much is it a jin? | 四十块
Q: How many jin are in a kilo? | 两斤
Q: How much does she buy in the end? | 一斤
A | [你好]，[牛肉新鲜吗]？ | nǐ hǎo / niúròu xīnxiān ma
B | [新鲜]！[今天早上的]。 | xīnxiān / jīntiān zǎoshang de
A | [多少钱一斤]？ | duōshao qián yì jīn
B | [四十块一斤]。 | sìshí kuài yì jīn
A | [我要一公斤]。 | wǒ yào yì gōngjīn
B | [一公斤]？[那是两斤]，[八十块]。 | yì gōngjīn / nà shì liǎng jīn / bāshí kuài
A | [八十]？[哦]，[一公斤是两斤]……[那我要一斤吧]！ | bāshí / ò / yì gōngjīn shì liǎng jīn / nà wǒ yào yì jīn ba
B | [好的]！[还要什么]？[羊肉也很新鲜]。 | hǎo de / hái yào shénme / yángròu yě hěn xīnxiān
A | [不要了]，[谢谢]！ | bú yào le / xièxie

## 3-12b | The watermelon comes to 35 kuai and she's fifty cents short; the seller lets it go
Q: How much is the watermelon a jin? | 三块五毛
Q: How heavy is it? | 十斤
Q: How much is she short? | 五毛
Q: What does the seller say? | 三十四块五也行
A | [这个西瓜][多少钱]？ | zhège xīguā / duōshao qián
B | [三块五毛一斤]。[这个有十斤]。 | sān kuài wǔ máo yì jīn / zhège yǒu shí jīn
A | [十斤]……[三十五块]？ | shí jīn / sānshíwǔ kuài
B | [对]。[很新鲜]！ | duì / hěn xīnxiān
A | [我看看]……[哎呀]，[我只有三十四块五]。 | wǒ kànkan / āiyā / wǒ zhǐ yǒu sānshísì kuài wǔ
B | [差五毛]？[没事]，[没事]，[三十四块五][也行]！ | chà wǔ máo / méishì / méishì / sānshísì kuài wǔ / yě xíng
A | [谢谢]！[你真好]！ | xièxie / nǐ zhēn hǎo

## 3-12c | Mom sends him for a chicken and bananas; the bananas are bad, so he comes back with apples
Q: What did mom ask him to buy? | 一只鸡，还有香蕉
Q: Why didn't he buy bananas? | 香蕉太差了，不新鲜
Q: What did he buy instead? | 苹果
Q: How much are the apples? | 五块五毛一斤
A | [你去超市][买一只鸡]，[还有香蕉]。 | nǐ qù chāoshì / mǎi yì zhī jī / hái yǒu xiāngjiāo
B | [好]。[买几斤香蕉]？ | hǎo / mǎi jǐ jīn xiāngjiāo
A | [两斤]。 | liǎng jīn
B | [妈妈]，[我回来了]！[超市里好多人]！ | māma / wǒ huílái le / chāoshì lǐ hǎoduō rén
A | [都买了吗]？ | dōu mǎi le ma
B | [鸡买了]。[香蕉太差了]，[不新鲜]。[我买了苹果]。 | jī mǎi le / xiāngjiāo tài chà le / bù xīnxiān / wǒ mǎile píngguǒ
A | [苹果多少钱]？ | píngguǒ duōshao qián
B | [上面写][五块五角一斤]，[就是五块五毛]。 | shàngmiàn xiě / wǔ kuài wǔ jiǎo yì jīn / jiù shì wǔ kuài wǔ máo
A | [哦]，[不贵]。[好孩子]！ | ò / bú guì / hǎo háizi
