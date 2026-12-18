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

## 05
3-5.1 | [好久不见]！ | hǎojiǔ bújiàn | long time no see
3-5.1 | [我们什么时候见面]？ | wǒmen shénme shíhou jiànmiàn | when shall we meet
3-5.1 | [好久没见面了]。 | hǎojiǔ méi jiànmiàn le | we haven't seen each other in ages
3-5.2 | [听说你结婚了]？ | tīngshuō nǐ jiéhūn le | I heard you got married
3-5.2 | [我们聊聊吧]。 | wǒmen liáoliao ba | let's have a chat
3-5.2 | [你听说了吗]？ | nǐ tīngshuō le ma | have you heard
3-5.3 | [你一点儿都没变]！ | nǐ yìdiǎnr dōu méi biàn | you haven't changed a bit
3-5.3 | [你还是那么年轻]！ | nǐ háishi nàme niánqīng | you still look so young
3-5.3 | [我昨天在超市][遇到他了]。 | wǒ zuótiān zài chāoshì / yùdào tā le | yesterday at the supermarket / I ran into him
3-5.4 | [你变化很大]！ | nǐ biànhuà hěn dà | you've changed a lot
3-5.4 | [我们聊天儿][聊到很晚]。 | wǒmen liáotiānr / liáodào hěn wǎn | we chatted / until late
3-5.4 | [我在路上][遇见了你哥哥]。 | wǒ zài lùshang / yùjiànle nǐ gēge | on the way / I bumped into your brother
3-5.5 | [他很像他爸爸]。 | tā hěn xiàng tā bàba | he looks a lot like his dad
3-5.5 | [我老了]！ | wǒ lǎo le | I'm getting old
3-5.5 | [这儿变成了][一个大商场]。 | zhèr biànchéngle / yí ge dà shāngchǎng | this place became / a big mall
3-5.6 | [别难过]。 | bié nánguò | don't be sad
3-5.6 | [别哭了]。 | bié kū le | stop crying
3-5.6 | [我们分开了]。 | wǒmen fēnkāi le | we split up

## 06
3-6.1 | [阿姨好]！ | āyí hǎo | hello, auntie
3-6.1 | [我得照顾][我奶奶]。 | wǒ děi zhàogù / wǒ nǎinai | I have to look after / my grandma
3-6.1 | [谢谢你照顾我]。 | xièxie nǐ zhàogù wǒ | thanks for looking after me
3-6.2 | [谢谢你的关心]。 | xièxie nǐ de guānxīn | thanks for caring
3-6.2 | [叔叔好]！ | shūshu hǎo | hello, uncle
3-6.2 | [别人都去了]。 | biérén dōu qù le | everyone else went
3-6.3 | [你是哪年出生的]？ | nǐ shì nǎ nián chūshēng de | what year were you born
3-6.3 | [我在中国出生]。 | wǒ zài Zhōngguó chūshēng | I was born in China
3-6.3 | [他们是夫妻]。 | tāmen shì fūqī | they're husband and wife
3-6.4 | [你长大了]！ | nǐ zhǎngdà le | you've grown up
3-6.4 | [你长得真漂亮]！ | nǐ zhǎng de zhēn piàoliang | you're so pretty
3-6.4 | [我有两个姐妹]。 | wǒ yǒu liǎng ge jiěmèi | I have two sisters
3-6.5 | [我的邻居][很热情]。 | wǒ de línjū / hěn rèqíng | my neighbor / is really friendly
3-6.5 | [这是我爱人]。 | zhè shì wǒ àiren | this is my husband (my wife)
3-6.6 | [跟你一样]。 | gēn nǐ yíyàng | same as you
3-6.6 | [我跟你一样大]。 | wǒ gēn nǐ yíyàng dà | I'm the same age as you

## 07
3-7.1 | [你身高多少]？ | nǐ shēngāo duōshao | how tall are you
3-7.1 | [他一米八]。 | tā yì mǐ bā | he's one meter eighty
3-7.1 | [我比他矮]。 | wǒ bǐ tā ǎi | I'm shorter than him
3-7.2 | [你的头发短了]！ | nǐ de tóufa duǎn le | your hair is shorter
3-7.2 | [好可爱]！ | hǎo kě'ài | so cute
3-7.2 | [她是短头发]。 | tā shì duǎn tóufa | she has short hair
3-7.3 | [他好像不在家]。 | tā hǎoxiàng bú zài jiā | it seems he's not home
3-7.3 | [我胖了]。 | wǒ pàng le | I've put on weight
3-7.3 | [你的脸][怎么了]？ | nǐ de liǎn / zěnme le | your face / what happened to it
3-7.4 | [你瘦了]！ | nǐ shòu le | you've lost weight
3-7.4 | [他学习很努力]。 | tā xuéxí hěn nǔlì | he studies really hard
3-7.4 | [我们一起努力吧]！ | wǒmen yìqǐ nǔlì ba | let's work hard together
3-7.5 | [他很聪明]。 | tā hěn cōngmíng | he's really smart
3-7.5 | [她做事很认真]。 | tā zuò shì hěn rènzhēn | she takes things seriously
3-7.5 | [认真一点儿]！ | rènzhēn yìdiǎnr | be a bit more serious

## 08
3-8.1 | [我很开心]！ | wǒ hěn kāixīn | I'm so happy
3-8.1 | [我感到很累]。 | wǒ gǎndào hěn lèi | I feel really tired
3-8.1 | [你心里怎么想]？ | nǐ xīnlǐ zěnme xiǎng | what do you really think
3-8.2 | [别生气了]。 | bié shēngqì le | don't be angry
3-8.2 | [我为你高兴]！ | wǒ wèi nǐ gāoxìng | I'm happy for you
3-8.2 | [别急]！ | bié jí | no rush
3-8.2 | [你为什么生气]？ | nǐ wèishénme shēngqì | why are you angry
3-8.3 | [别担心]。 | bié dānxīn | don't worry
3-8.3 | [你满意吗]？ | nǐ mǎnyì ma | are you happy with it
3-8.3 | [我很担心你]。 | wǒ hěn dānxīn nǐ | I'm worried about you
3-8.3 | [路上安全吗]？ | lùshang ānquán ma | is it safe on the way
3-8.4 | [别着急]，[慢慢来]。 | bié zháojí / mànmàn lái | don't rush / take your time
3-8.4 | [你放心吧]！ | nǐ fàngxīn ba | don't worry, really
3-8.4 | [我怕狗]。 | wǒ pà gǒu | I'm scared of dogs
3-8.5 | [好奇怪]！ | hǎo qíguài | how strange
3-8.5 | [别害怕]。 | bié hàipà | don't be scared
3-8.5 | [我有点儿害怕]。 | wǒ yǒudiǎnr hàipà | I'm a bit scared

## 09
3-9.1 | [多久了]？ | duō jiǔ le | how long has it been
3-9.1 | [前年][我去了中国]。 | qiánnián / wǒ qùle Zhōngguó | the year before last / I went to China
3-9.1 | [过去的事][别想了]。 | guòqù de shì / bié xiǎng le | what's past / don't dwell on it
3-9.2 | [我刚到]。 | wǒ gāng dào | I just got here
3-9.2 | [前天][我见过他]。 | qiántiān / wǒ jiànguo tā | the day before yesterday / I saw him
3-9.2 | [不久以前][我还在上学]。 | bùjiǔ yǐqián / wǒ hái zài shàngxué | not long ago / I was still at school
3-9.3 | [后天见]！ | hòutiān jiàn | see you the day after tomorrow
3-9.3 | [大概三点]。 | dàgài sān diǎn | around three
3-9.3 | [八点一刻]。 | bā diǎn yí kè | quarter past eight
3-9.4 | [差不多了]。 | chàbuduō le | that's about it
3-9.4 | [他刚刚走]。 | tā gānggāng zǒu | he just left
3-9.4 | [后年][我想去中国]。 | hòunián / wǒ xiǎng qù Zhōngguó | the year after next / I'd like to go to China

## 10
3-10.1 | [新年快乐]！ | xīnnián kuàilè | happy New Year
3-10.1 | [这是给你的礼物]。 | zhè shì gěi nǐ de lǐwù | this is a present for you
3-10.1 | [谢谢你的礼物]！ | xièxie nǐ de lǐwù | thanks for the present
3-10.2 | [欢迎][来我家做客]！ | huānyíng / lái wǒ jiā zuòkè | you're welcome / to come visit us
3-10.2 | [欢迎欢迎]！ | huānyíng huānyíng | welcome, welcome
3-10.2 | [假期][你打算做什么]？ | jiàqī / nǐ dǎsuàn zuò shénme | over the holidays / what are you planning
3-10.3 | [周末][一块儿去吧]！ | zhōumò / yíkuàir qù ba | at the weekend / let's go together
3-10.3 | [我们一块儿照相吧]！ | wǒmen yíkuàir zhàoxiàng ba | let's take a picture together
3-10.3 | [周末你有时间吗]？ | zhōumò nǐ yǒu shíjiān ma | are you free at the weekend
3-10.4 | [什么时候放假]？ | shénme shíhou fàngjià | when does the holiday start
3-10.4 | [你们怎么过节]？ | nǐmen zěnme guòjié | how do you celebrate the holidays
3-10.4 | [今天家里有客人]。 | jīntiān jiā lǐ yǒu kèrén | we have guests today
3-10.5 | [节日快乐]！ | jiérì kuàilè | happy holidays
3-10.5 | [我下个月休假]。 | wǒ xià ge yuè xiūjià | I'm off next month

## 11
3-11.1 | [我饿了]！ | wǒ è le | I'm hungry
3-11.1 | [今天我请客]！ | jīntiān wǒ qǐngkè | today it's on me
3-11.1 | [请给我菜单]。 | qǐng gěi wǒ càidān | the menu, please
3-11.2 | [你尝尝]！ | nǐ chángchang | have a taste
3-11.2 | [太甜了]。 | tài tián le | it's too sweet
3-11.2 | [可以给我一个勺子吗]？ | kěyǐ gěi wǒ yí ge sháozi ma | can I have a spoon
3-11.3 | [你想喝什么饮料]？ | nǐ xiǎng hē shénme yǐnliào | what would you like to drink
3-11.3 | [不要糖]，[谢谢]。 | bú yào táng / xièxie | no sugar / thanks
3-11.3 | [我渴了]。 | wǒ kě le | I'm thirsty
3-11.4 | [我吃饱了]。 | wǒ chībǎo le | I'm full
3-11.4 | [我不会用筷子]。 | wǒ bú huì yòng kuàizi | I can't use chopsticks
3-11.5 | [这儿的服务很好]。 | zhèr de fúwù hěn hǎo | the service here is great
3-11.5 | [我要矿泉水]。 | wǒ yào kuàngquánshuǐ | I'll have mineral water
3-11.5 | [再给我们一个盘子]。 | zài gěi wǒmen yí ge pánzi | one more plate for us, please
3-11.6 | [你喝酒吗]？ | nǐ hē jiǔ ma | do you drink
3-11.6 | [我不喝酒]，[我开车]。 | wǒ bù hē jiǔ / wǒ kāichē | I don't drink / I'm driving
3-11.6 | [把瓶子给我]。 | bǎ píngzi gěi wǒ | pass me the bottle
3-11.7 | [一共多少钱]？ | yígòng duōshao qián | how much is it altogether
3-11.7 | [我要一碗米饭]。 | wǒ yào yì wǎn mǐfàn | I'll have a bowl of rice
3-11.7 | [你喝啤酒吗]？ | nǐ hē píjiǔ ma | do you drink beer

## 12
3-12.1 | [这个新鲜吗]？ | zhège xīnxiān ma | is this fresh
3-12.1 | [多少钱一斤]？ | duōshao qián yì jīn | how much a jin
3-12.1 | [我要一斤牛肉]。 | wǒ yào yì jīn niúròu | I'll have a jin of beef
3-12.2 | [好多人]！ | hǎoduō rén | so many people
3-12.2 | [羊肉怎么卖]？ | yángròu zěnme mài | how much is the lamb
3-12.2 | [来一公斤][羊肉]。 | lái yì gōngjīn / yángròu | a kilo / of lamb
3-12.3 | [西瓜多少钱一斤]？ | xīguā duōshao qián yì jīn | how much is watermelon a jin
3-12.3 | [三块五毛]。 | sān kuài wǔ máo | three fifty
3-12.3 | [还差五毛]。 | hái chà wǔ máo | still fifty cents short
3-12.4 | [我要两斤香蕉]。 | wǒ yào liǎng jīn xiāngjiāo | I'll have two jin of bananas
3-12.4 | [鸡肉][多少钱一斤]？ | jīròu / duōshao qián yì jīn | chicken / how much a jin
