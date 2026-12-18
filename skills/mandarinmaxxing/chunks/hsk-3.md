# HSK 3 chunks

Ready-made useful phrases, keyed by block id (level-lesson.block, as in `web/data`). One line per chunk:
`block id | Hanzi | pinyin | English gloss`. The Hanzi marks its blocks of meaning in brackets, with the punctuation
outside; the pinyin and the gloss give one entry per block, split by ` / `, the pinyin as said (不 and 一 with their
tone change). A block of meaning that holds a word of the chunk's own map block is the one shown lit.
A map block gets only the chunks its words make naturally, and may have none. A `## NN` heading means the lesson
is covered: course.py gives its parts these chunks and no others. `tools/build_data.py` copies them into
`web/data/hsk-3.js`; `tools/check_anchors.py 3` checks their words and lines the pinyin up with the Hanzi.
Not yet read by a native speaker.


## 01
3-1.1 | [你认为呢]？ | nǐ rènwéi ne | what do you think
3-1.1 | [当然][可以]！ | dāngrán / kěyǐ | of course / you can
3-1.1 | [我认为][你应该去]。 | wǒ rènwéi / nǐ yīnggāi qù | I think / you should go
3-1.1 | [应该][没问题]。 | yīnggāi / méi wèntí | it should be / no problem
3-1.2 | [其实][我不太喜欢]。 | qíshí / wǒ bú tài xǐhuan | actually / I don't really like it
3-1.2 | [我比较喜欢][这个]。 | wǒ bǐjiào xǐhuan / zhège | I prefer / this one
3-1.2 | [好看]，[可是][太贵了]。 | hǎokàn / kěshì / tài guì le | it's nice / but / it's too expensive
3-1.3 | [我同意]。 | wǒ tóngyì | I agree
3-1.3 | [行吗]？— [行]！ | xíng ma / xíng | is that OK / OK
3-1.3 | [我家有][两只猫]。 | wǒ jiā yǒu / liǎng zhī māo | at home I have / two cats
3-1.4 | [相信我]！ | xiāngxìn wǒ | trust me
3-1.4 | [挺好的]。 | tǐng hǎo de | it's pretty good
3-1.4 | [你必须][去看医生]。 | nǐ bìxū / qù kàn yīshēng | you must / go see a doctor
3-1.5 | [看来][他不来了]。 | kànlái / tā bù lái le | looks like / he's not coming
3-1.5 | [你一定要来]！ | nǐ yídìng yào lái | you have to come
3-1.5 | [这个菜可好吃了]！ | zhège cài kě hǎochī le | this dish is really delicious

## 02
3-2.1 | [先吃饭]，[然后][去看电影]。 | xiān chī fàn / ránhòu / qù kàn diànyǐng | first we eat / then / go see a movie
3-2.1 | [把手机给我]。 | bǎ shǒujī gěi wǒ | give me the phone
3-2.1 | [我把钱][忘在家里了]。 | wǒ bǎ qián / wàng zài jiā lǐ le | I left my money / at home
3-2.1 | [最后][我们都去了]。 | zuìhòu / wǒmen dōu qù le | in the end / we all went
3-2.2 | [后来呢]？ | hòulái ne | and then what
3-2.2 | [终于][到家了]！ | zhōngyú / dào jiā le | finally / home
3-2.2 | [我以前][不喜欢喝茶]。 | wǒ yǐqián / bù xǐhuan hē chá | I used to / not like tea
3-2.3 | [发生什么事了]？ | fāshēng shénme shì le | what happened
3-2.3 | [刚才][谁来了]？ | gāngcái / shéi lái le | just now / who came
3-2.3 | [我的面包][被狗吃了]！ | wǒ de miànbāo / bèi gǒu chī le | my bread / got eaten by the dog
3-2.3 | [突然][下雨了]。 | tūrán / xià yǔ le | suddenly / it started raining
3-2.4 | [你怎么才来]？ | nǐ zěnme cái lái | how come you're only getting here now
3-2.4 | [我一直在等你]。 | wǒ yìzhí zài děng nǐ | I've been waiting for you all along
3-2.4 | [以后][别这样了]。 | yǐhòu / bié zhèyàng le | from now on / don't do that again

## 03
3-3.1 | [你打算做什么]？ | nǐ dǎsuàn zuò shénme | what are you planning to do
3-3.1 | [如果下雨的话]，[我们就不去了]。 | rúguǒ xià yǔ dehuà / wǒmen jiù bú qù le | if it rains / we won't go
3-3.1 | [你打算什么时候去]？ | nǐ dǎsuàn shénme shíhou qù | when are you planning to go
3-3.2 | [你决定了吗]？ | nǐ juédìng le ma | have you decided
3-3.2 | [你最好][早一点儿来]。 | nǐ zuìhǎo / zǎo yìdiǎnr lái | you'd better / come a bit early
3-3.2 | [今天或者明天]，[都可以]。 | jīntiān huòzhě míngtiān / dōu kěyǐ | today or tomorrow / either works
3-3.3 | [需要我帮忙吗]？ | xūyào wǒ bāngmáng ma | do you need my help
3-3.3 | [你需要什么]？ | nǐ xūyào shénme | what do you need
3-3.3 | [我只有一个小时]。 | wǒ zhǐ yǒu yí ge xiǎoshí | I only have an hour
3-3.3 | [喝茶或咖啡]？ | hē chá huò kāfēi | tea or coffee
3-3.4 | [我得走了]。 | wǒ děi zǒu le | I have to go
3-3.4 | [可以用一下你的手机吗]？ | kěyǐ yòng yíxià nǐ de shǒujī ma | can I use your phone for a sec
3-3.4 | [为了学汉语]，[我去了中国]。 | wèile xué Hànyǔ / wǒ qùle Zhōngguó | to learn Chinese / I went to China
3-3.4 | [今天只能这样了]。 | jīntiān zhǐ néng zhèyàng le | that's all we can do today
3-3.5 | [这样不行]。 | zhèyàng bùxíng | this won't do
3-3.5 | [你愿意去吗]？ | nǐ yuànyì qù ma | would you be willing to go
3-3.5 | [只要你愿意]，[就可以来]。 | zhǐyào nǐ yuànyì / jiù kěyǐ lái | as long as you want to / you can come
3-3.6 | [不用了]，[谢谢]。 | búyòng le / xièxie | no need / thanks
3-3.6 | [我该走了]。 | wǒ gāi zǒu le | I should get going
3-3.6 | [该你了]！ | gāi nǐ le | your turn

## 04
3-4.1 | [你平时几点起床]？ | nǐ píngshí jǐ diǎn qǐchuáng | what time do you usually get up
3-4.1 | [我几乎每天][都跑步]。 | wǒ jīhū měitiān / dōu pǎobù | almost every day I / go running
3-4.1 | [我常常][去那儿喝咖啡]。 | wǒ chángcháng / qù nàr hē kāfēi | I often / go there for coffee
3-4.2 | [我习惯了]。 | wǒ xíguàn le | I'm used to it
3-4.2 | [你又来了]！ | nǐ yòu lái le | you again!
3-4.2 | [他总是很忙]。 | tā zǒngshì hěn máng | he's always busy
3-4.2 | [我不习惯][这么早起床]。 | wǒ bù xíguàn / zhème zǎo qǐchuáng | I'm not used to / getting up this early
3-4.3 | [最近怎么样]？ | zuìjìn zěnmeyàng | how have you been lately
3-4.3 | [你常来这儿吗]？ | nǐ cháng lái zhèr ma | do you come here often
3-4.3 | [我更喜欢][这个]。 | wǒ gèng xǐhuan / zhège | I like more / this one
3-4.4 | [一般][我在家吃饭]。 | yìbān / wǒ zài jiā chī fàn | usually / I eat at home
3-4.4 | [我只是][问问]。 | wǒ zhǐshì / wènwen | I'm just / asking
3-4.4 | [今天特别冷]。 | jīntiān tèbié lěng | it's especially cold today
3-4.5 | [越来越好了]。 | yuè lái yuè hǎo le | it's getting better and better
3-4.5 | [好极了]！ | hǎo jí le | excellent
3-4.5 | [你总说明天]！ | nǐ zǒng shuō míngtiān | you always say tomorrow
