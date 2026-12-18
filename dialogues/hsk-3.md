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
