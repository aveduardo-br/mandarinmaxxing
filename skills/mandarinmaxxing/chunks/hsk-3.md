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
3-1.3 | [我只喝茶]。 | wǒ zhǐ hē chá | I only drink tea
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
3-3.3 | [茶或咖啡][都行]。 | chá huò kāfēi / dōu xíng | tea or coffee / either is fine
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
3-8.3 | [晚上一个人走][不安全]。 | wǎnshang yí ge rén zǒu / bù ānquán | walking alone at night / isn't safe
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
3-10.2 | [欢迎][来我家做客]！ | huānyíng / lái wǒ jiā zuòkè | welcome / come visit us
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

## 13
3-13.1 | [我们叫外卖吧]。 | wǒmen jiào wàimài ba | let's order takeout
3-13.1 | [你方便吗]？ | nǐ fāngbiàn ma | is it a good time for you
3-13.1 | [外卖][很方便]。 | wàimài / hěn fāngbiàn | takeout / is so convenient
3-13.2 | [加冰吗]？ | jiā bīng ma | with ice
3-13.2 | [我想吃冰激凌]！ | wǒ xiǎng chī bīngjīlíng | I want ice cream
3-13.2 | [不要冰]，[谢谢]。 | bú yào bīng / xièxie | no ice / thanks
3-13.3 | [冰箱里有什么]？ | bīngxiāng lǐ yǒu shénme | what's in the fridge
3-13.3 | [把蛋糕][放在冰箱里]。 | bǎ dàngāo / fàng zài bīngxiāng lǐ | put the cake / in the fridge
3-13.3 | [放这儿吧]。 | fàng zhèr ba | put it here
3-13.4 | [咱们吃方便面吧]。 | zánmen chī fāngbiànmiàn ba | let's have instant noodles
3-13.4 | [咱们走吧]！ | zánmen zǒu ba | let's go

## 14
3-14.1 | [我可以试试吗]？ | wǒ kěyǐ shìshi ma | can I try it on
3-14.1 | [这件衬衫][很合适]。 | zhè jiàn chènshān / hěn héshì | this shirt / fits well
3-14.1 | [不太合适]。 | bú tài héshì | it doesn't quite fit
3-14.2 | [大小合适吗]？ | dàxiǎo héshì ma | is the size right
3-14.2 | [能换一件吗]？ | néng huàn yí jiàn ma | can I swap it for another
3-14.2 | [这条裙子][真漂亮]！ | zhè tiáo qúnzi / zhēn piàoliang | this skirt / is so pretty
3-14.3 | [这双鞋][多少钱]？ | zhè shuāng xié / duōshao qián | these shoes / how much
3-14.3 | [我的鞋太旧了]。 | wǒ de xié tài jiù le | my shoes are too old
3-14.4 | [我喜欢蓝的]。 | wǒ xǐhuan lán de | I like the blue one
3-14.4 | [这件上衣][有点儿难看]。 | zhè jiàn shàngyī / yǒudiǎnr nánkàn | this top / is a bit ugly
3-14.5 | [有别的颜色吗]？ | yǒu biéde yánsè ma | do you have other colors
3-14.5 | [你帮我选一件吧]。 | nǐ bāng wǒ xuǎn yí jiàn ba | help me pick one
3-14.5 | [我要黄色的]。 | wǒ yào huángsè de | I'll take the yellow one
3-14.6 | [这种大衣][怎样]？ | zhè zhǒng dàyī / zěnyàng | this kind of coat / how is it
3-14.6 | [我喜欢这种]。 | wǒ xǐhuan zhè zhǒng | I like this kind
3-14.7 | [你选择哪个]？ | nǐ xuǎnzé nǎge | which one do you choose
3-14.7 | [我想买一条短裤]。 | wǒ xiǎng mǎi yì tiáo duǎnkù | I want to buy a pair of shorts

## 15
3-15.1 | [帮我搬一下]。 | bāng wǒ bān yíxià | help me carry this
3-15.1 | [把沙发][搬到这边]。 | bǎ shāfā / bāndào zhèbiān | move the sofa / over here
3-15.1 | [屋子里太热了]。 | wūzi lǐ tài rè le | it's too hot in the room
3-15.2 | [我下个月搬家]。 | wǒ xià ge yuè bānjiā | I'm moving next month
3-15.2 | [你的新房子][在哪儿]？ | nǐ de xīn fángzi / zài nǎr | your new place / where is it
3-15.2 | [这个小区][很大]。 | zhège xiǎoqū / hěn dà | this housing complex / is big
3-15.3 | [把灯关了]。 | bǎ dēng guān le | turn off the light
3-15.3 | [没电了]。 | méi diàn le | the power's out
3-15.3 | [洗衣机坏了]。 | xǐyījī huài le | the washing machine is broken

## 16
3-16.1 | [地太脏了]！ | dì tài zāng le | the floor is filthy
3-16.1 | [我去扫地]。 | wǒ qù sǎo dì | I'll sweep the floor
3-16.1 | [你的手好脏]！ | nǐ de shǒu hǎo zāng | your hands are so dirty
3-16.2 | [你在干什么]？ | nǐ zài gàn shénme | what are you up to
3-16.2 | [我打扫了半天]！ | wǒ dǎsǎole bàntiān | I've been cleaning for ages
3-16.2 | [我们一起打扫吧]。 | wǒmen yìqǐ dǎsǎo ba | let's clean together
3-16.3 | [刷牙了吗]？ | shuā yá le ma | did you brush your teeth
3-16.3 | [你几点起]？ | nǐ jǐ diǎn qǐ | what time do you get up
3-16.3 | [我先去刷牙]。 | wǒ xiān qù shuā yá | I'll brush my teeth first
3-16.4 | [我去洗澡]。 | wǒ qù xǐzǎo | I'm going to take a shower
3-16.4 | [我的牙刷呢]？ | wǒ de yáshuā ne | where's my toothbrush

## 17
3-17.1 | [我感冒了]。 | wǒ gǎnmào le | I've caught a cold
3-17.1 | [你发烧了吗]？ | nǐ fāshāo le ma | do you have a fever
3-17.1 | [注意身体]！ | zhùyì shēntǐ | take care of yourself
3-17.2 | [去医院][检查一下]。 | qù yīyuàn / jiǎnchá yíxià | go to the hospital / get checked
3-17.2 | [他住院了]。 | tā zhùyuàn le | he's in the hospital
3-17.2 | [我的腿很疼]。 | wǒ de tuǐ hěn téng | my leg really hurts
3-17.3 | [他什么时候出院]？ | tā shénme shíhou chūyuàn | when does he get out of the hospital
3-17.3 | [健康第一]！ | jiànkāng dì yī | health comes first
3-17.4 | [我每天锻炼]。 | wǒ měitiān duànliàn | I work out every day
3-17.4 | [你要坚持]！ | nǐ yào jiānchí | keep at it
3-17.4 | [我的脚很疼]。 | wǒ de jiǎo hěn téng | my foot really hurts

## 18
3-18.1 | [我的手机丢了]！ | wǒ de shǒujī diū le | I've lost my phone
3-18.1 | [我以为][你不来了]。 | wǒ yǐwéi / nǐ bù lái le | I thought / you weren't coming
3-18.1 | [可以用卡吗]？ | kěyǐ yòng kǎ ma | can I pay by card
3-18.2 | [他的手机关机了]。 | tā de shǒujī guānjī le | his phone is off
3-18.2 | [我的银行卡丢了]。 | wǒ de yínhángkǎ diū le | I've lost my bank card
3-18.2 | [我发现][手机不在包里]。 | wǒ fāxiàn / shǒujī bú zài bāo lǐ | I noticed / the phone wasn't in my bag
3-18.3 | [可以用信用卡吗]？ | kěyǐ yòng xìnyòngkǎ ma | can I use a credit card
3-18.3 | [开机了吗]？ | kāijī le ma | is it on

## 19
3-19.1 | [我给你发邮件]。 | wǒ gěi nǐ fā yóujiàn | I'll email you
3-19.1 | [你的手机号码][是多少]？ | nǐ de shǒujī hàomǎ / shì duōshao | your phone number / what is it
3-19.1 | [发给我吧]。 | fā gěi wǒ ba | send it to me
3-19.2 | [你的邮箱是什么]？ | nǐ de yóuxiāng shì shénme | what's your email address
3-19.2 | [有关考试的事]，[我发邮件给你]。 | yǒuguān kǎoshì de shì / wǒ fā yóujiàn gěi nǐ | about the exam / I'll email you
3-19.3 | [你收到了吗]？ | nǐ shōudào le ma | did you get it
3-19.3 | [我收到一封信]。 | wǒ shōudào yì fēng xìn | I got a letter
3-19.3 | [我给他写了一封信]。 | wǒ gěi tā xiěle yì fēng xìn | I wrote him a letter

## 20
3-20.1 | [你最喜欢哪个季节]？ | nǐ zuì xǐhuan nǎge jìjié | which season do you like best
3-20.1 | [春天到了]！ | chūntiān dào le | spring is here
3-20.1 | [春天开花]，[很漂亮]。 | chūntiān kāihuā / hěn piàoliang | flowers bloom in spring / it's lovely
3-20.2 | [太阳太大了]。 | tàiyáng tài dà le | the sun is too strong
3-20.2 | [你有伞吗]？ | nǐ yǒu sǎn ma | do you have an umbrella
3-20.2 | [夏天太热了]。 | xiàtiān tài rè le | summer is too hot
3-20.3 | [秋天很凉快]。 | qiūtiān hěn liángkuai | autumn is nice and cool
3-20.3 | [今天刮风]。 | jīntiān guā fēng | it's windy today
3-20.4 | [北方的冬天][很冷]。 | běifāng de dōngtiān / hěn lěng | winter in the north / is very cold
3-20.4 | [每个人都不同]。 | měi ge rén dōu bù tóng | everyone is different
3-20.5 | [别忘了带伞]！ | bié wàngle dài sǎn | don't forget your umbrella
3-20.5 | [带上雨衣]。 | dàishang yǔyī | take a raincoat
3-20.5 | [南方很热]。 | nánfāng hěn rè | the south is hot
3-20.6 | [这里四季][都很舒服]。 | zhèlǐ sìjì / dōu hěn shūfu | here all four seasons / are pleasant

## 21
3-21.1 | [我们去公园吧]。 | wǒmen qù gōngyuán ba | let's go to the park
3-21.1 | [骑自行车去]。 | qí zìxíngchē qù | go by bike
3-21.1 | [这儿的环境真好]。 | zhèr de huánjìng zhēn hǎo | it's really nice here
3-21.2 | [星期六][去爬山吧]！ | xīngqīliù / qù pá shān ba | on Saturday / let's go hiking
3-21.2 | [今天的月亮][真好看]！ | jīntiān de yuèliang / zhēn hǎokàn | the moon tonight / is beautiful
3-21.3 | [我们坐船吧]！ | wǒmen zuò chuán ba | let's take a boat
3-21.3 | [一边走][一边说]。 | yìbiān zǒu / yìbiān shuō | walk / and talk
3-21.3 | [河边][很漂亮]。 | hébiān / hěn piàoliang | the riverside / is lovely
3-21.4 | [我们在树下][休息一下吧]。 | wǒmen zài shù xià / xiūxi yíxià ba | under the tree / let's rest a bit
3-21.4 | [别站在草上]。 | bié zhàn zài cǎo shang | don't stand on the grass
3-21.5 | [到处都是人]！ | dàochù dōu shì rén | there are people everywhere
3-21.5 | [我想去海边]。 | wǒ xiǎng qù hǎibiān | I want to go to the seaside
3-21.5 | [坐在草地上]。 | zuò zài cǎodì shang | sit on the grass

## 22
3-22.1 | [你喜欢什么动物]？ | nǐ xǐhuan shénme dòngwù | what animals do you like
3-22.1 | [我家养了一只狗]。 | wǒ jiā yǎngle yì zhī gǒu | we have a dog at home
3-22.1 | [马跑得真快]！ | mǎ pǎo de zhēn kuài | horses run so fast
3-22.2 | [我们去动物园吧]！ | wǒmen qù dòngwùyuán ba | let's go to the zoo
3-22.2 | [我想看大熊猫]！ | wǒ xiǎng kàn dàxióngmāo | I want to see the pandas
3-22.2 | [大家都喜爱][大熊猫]。 | dàjiā dōu xǐ'ài / dàxióngmāo | everyone loves / pandas
3-22.3 | [帮我照一下]。 | bāng wǒ zhào yíxià | take one of me
3-22.3 | [今天游客很多]。 | jīntiān yóukè hěn duō | there are lots of visitors today
3-22.4 | [可以拍照吗]？ | kěyǐ pāizhào ma | can I take pictures
3-22.4 | [看不清楚]。 | kàn bu qīngchu | I can't see clearly
3-22.4 | [你的相机真好]！ | nǐ de xiàngjī zhēn hǎo | nice camera
3-22.5 | [给我们照一张照片吧]！ | gěi wǒmen zhào yì zhāng zhàopiàn ba | take a picture of us
3-22.5 | [这张照片][真好看]！ | zhè zhāng zhàopiàn / zhēn hǎokàn | this picture / is so nice

## 23
3-23.1 | [附近有超市吗]？ | fùjìn yǒu chāoshì ma | is there a supermarket nearby
3-23.1 | [我查一下地图]。 | wǒ chá yíxià dìtú | let me check the map
3-23.1 | [你在附近吗]？ | nǐ zài fùjìn ma | are you nearby
3-23.2 | [到了路口][向右走]。 | dàole lùkǒu / xiàng yòu zǒu | at the crossing / turn right
3-23.2 | [这条街][叫什么]？ | zhè tiáo jiē / jiào shénme | this street / what's it called
3-23.3 | [过马路][要小心]！ | guò mǎlù / yào xiǎoxīn | crossing the road / be careful
3-23.3 | [小心车]！ | xiǎoxīn chē | watch out for cars
3-23.3 | [在红绿灯那儿]。 | zài hónglǜdēng nàr | at the traffic lights
3-23.4 | [我在路边等你]。 | wǒ zài lùbiān děng nǐ | I'll wait for you by the road
3-23.4 | [经过一个银行]。 | jīngguò yí ge yínháng | you go past a bank
3-23.5 | [就在你面前]！ | jiù zài nǐ miànqián | it's right in front of you
3-23.5 | [书店在超市和银行中间]。 | shūdiàn zài chāoshì hé yínháng zhōngjiān | the bookstore is between the supermarket and the bank
3-23.6 | [这是什么地方]？ | zhè shì shénme dìfang | where is this
3-23.6 | [我就在你身边]。 | wǒ jiù zài nǐ shēnbiān | I'm right next to you

## 24
3-24.1 | [哪个方向]？ | nǎge fāngxiàng | which way
3-24.1 | [往北走]。 | wǎng běi zǒu | head north
3-24.2 | [这个城市很大]。 | zhège chéngshì hěn dà | this city is big
3-24.2 | [往东走]。 | wǎng dōng zǒu | head east
3-24.3 | [你去过哪些国家]？ | nǐ qùguo nǎxiē guójiā | which countries have you been to
3-24.3 | [世界很大]！ | shìjiè hěn dà | the world is big
3-24.3 | [他住在南边]。 | tā zhù zài nánbian | he lives in the south part
3-24.4 | [我是外地人]。 | wǒ shì wàidì rén | I'm not from around here
3-24.4 | [我家在城市的西边]。 | wǒ jiā zài chéngshì de xībian | my home is on the west side of the city
3-24.5 | [我是东北人]。 | wǒ shì dōngběi rén | I'm from the northeast
3-24.5 | [关于这个城市]，[我知道得不多]。 | guānyú zhège chéngshì / wǒ zhīdào de bù duō | about this city / I don't know much
3-24.6 | [你来自哪个国家]？ | nǐ láizì nǎge guójiā | which country are you from
3-24.6 | [我是西南人]。 | wǒ shì xīnán rén | I'm from the southwest
3-24.7 | [这个城市][发展得很快]。 | zhège chéngshì / fāzhǎn de hěn kuài | this city / is growing fast
3-24.7 | [东南][比较热]。 | dōngnán / bǐjiào rè | the southeast / is rather hot
3-24.8 | [我住在市里]。 | wǒ zhù zài shì lǐ | I live in the city
3-24.8 | [西北][很大]。 | xīběi / hěn dà | the northwest / is huge

## 25
3-25.1 | [我们几点出发]？ | wǒmen jǐ diǎn chūfā | what time do we leave
3-25.1 | [坐高铁去]。 | zuò gāotiě qù | go by high-speed train
3-25.1 | [开始检票了]！ | kāishǐ jiǎnpiào le | boarding has started
3-25.2 | [我马上到]！ | wǒ mǎshàng dào | I'll be right there
3-25.2 | [飞机晚点了]。 | fēijī wǎndiǎn le | the flight is delayed
3-25.2 | [马上起飞了]。 | mǎshàng qǐfēi le | we're about to take off
3-25.3 | [我去机场接你]。 | wǒ qù jīchǎng jiē nǐ | I'll pick you up at the airport
3-25.3 | [你的行李多吗]？ | nǐ de xíngli duō ma | do you have a lot of luggage
3-25.3 | [这个箱子太大了]。 | zhège xiāngzi tài dà le | this suitcase is too big
3-25.4 | [司机在门口等]。 | sījī zài ménkǒu děng | the driver is waiting at the door
3-25.4 | [那辆汽车][是谁的]？ | nà liàng qìchē / shì shéi de | that car / whose is it
3-25.5 | [别忘了护照]！ | bié wàngle hùzhào | don't forget your passport
3-25.5 | [你什么时候离开]？ | nǐ shénme shíhou líkāi | when are you leaving
3-25.5 | [直到现在][他还没来]。 | zhídào xiànzài / tā hái méi lái | even now / he still hasn't come

## 26
3-26.1 | [我的房间在几层]？ | wǒ de fángjiān zài jǐ céng | which floor is my room on
3-26.1 | [我住在宾馆]。 | wǒ zhù zài bīnguǎn | I'm staying at a hotel
3-26.1 | [您的房间][是八零二室]。 | nín de fángjiān / shì bā líng èr shì | your room / is number 802
3-26.2 | [卫生间在哪儿]？ | wèishēngjiān zài nǎr | where's the bathroom
3-26.2 | [房间很干净]。 | fángjiān hěn gānjìng | the room is very clean
3-26.2 | [电梯在那边]。 | diàntī zài nàbiān | the elevator is over there
3-26.3 | [电梯坏了]，[走楼梯吧]。 | diàntī huài le / zǒu lóutī ba | the elevator's broken / let's take the stairs
3-26.3 | [空调开了吗]？ | kōngtiáo kāi le ma | is the AC on
3-26.3 | [这儿很安静]。 | zhèr hěn ānjìng | it's quiet here

## 27
3-27.1 | [十八岁以上]。 | shíbā suì yǐshàng | eighteen and over
3-27.1 | [这是常用的字]。 | zhè shì cháng yòng de zì | this is a common character
3-27.1 | [三个人中][他最高]。 | sān ge rén zhōng / tā zuì gāo | of the three / he's the tallest
3-27.2 | [六岁以下][不用买票]。 | liù suì yǐxià / búyòng mǎi piào | under six / no ticket needed
3-27.2 | [这个字很常见]。 | zhège zì hěn cháng jiàn | this character is very common
3-27.3 | [除了他]，[大家都来了]。 | chúle tā / dàjiā dōu lái le | except him / everyone came
3-27.3 | [除了茶以外]，[我还喜欢咖啡]。 | chúle chá yǐwài / wǒ hái xǐhuan kāfēi | besides tea / I also like coffee

## 28
3-28.1 | [你上几年级]？ | nǐ shàng jǐ niánjí | what grade are you in
3-28.1 | [别迟到]！ | bié chídào | don't be late
3-28.1 | [我上初中了]。 | wǒ shàng chūzhōng le | I'm in junior high now
3-28.2 | [这个学期][很忙]。 | zhège xuéqī / hěn máng | this semester / is busy
3-28.2 | [我们班男生多]。 | wǒmen bān nánshēng duō | our class has lots of boys
3-28.2 | [我们班级][有三十个人]。 | wǒmen bānjí / yǒu sānshí ge rén | our class / has thirty people
3-28.3 | [校长][在讲什么]？ | xiàozhǎng / zài jiǎng shénme | the principal / what is he talking about
3-28.3 | [老师讲得很好]。 | lǎoshī jiǎng de hěn hǎo | the teacher explains really well
3-28.3 | [校园很大]。 | xiàoyuán hěn dà | the campus is big
3-28.4 | [几点放学]？ | jǐ diǎn fàngxué | what time does school finish
3-28.4 | [看黑板]！ | kàn hēibǎn | look at the board
3-28.4 | [名单上有你吗]？ | míngdān shang yǒu nǐ ma | are you on the list
3-28.4 | [我们班女生多]。 | wǒmen bān nǚshēng duō | our class has lots of girls

## 29
3-29.1 | [作业做完了吗]？ | zuòyè zuòwán le ma | is your homework done
3-29.1 | [我还没完成]。 | wǒ hái méi wánchéng | I haven't finished yet
3-29.1 | [在第几页]？ | zài dì jǐ yè | what page is it on
3-29.2 | [再复习一遍]。 | zài fùxí yí biàn | go over it once more
3-29.2 | [课文][我看了三遍]。 | kèwén / wǒ kànle sān biàn | the text / I read it three times
3-29.3 | [请回答]。 | qǐng huídá | please answer
3-29.3 | [我再练练]。 | wǒ zài liànlian | let me practice some more
3-29.3 | [一句一句地练]。 | yí jù yí jù de liàn | practice it sentence by sentence
3-29.4 | [打开课本]。 | dǎkāi kèběn | open your textbooks
3-29.4 | [读这一段]。 | dú zhè yí duàn | read this paragraph
3-29.4 | [做练习]。 | zuò liànxí | do the exercises
3-29.5 | [你记笔记了吗]？ | nǐ jì bǐjì le ma | did you take notes
3-29.5 | [有铅笔吗]？ | yǒu qiānbǐ ma | do you have a pencil
3-29.5 | [我记不住]。 | wǒ jì bu zhù | I can't remember it
3-29.6 | [这个句子][什么意思]？ | zhège jùzi / shénme yìsi | this sentence / what does it mean
3-29.6 | [我们练习对话吧]。 | wǒmen liànxí duìhuà ba | let's practice the dialogue
3-29.6 | [有纸吗]？ | yǒu zhǐ ma | do you have any paper
3-29.6 | [我的笔记本呢]？ | wǒ de bǐjìběn ne | where's my notebook

## 30
3-30.1 | [数学太难了]！ | shùxué tài nán le | math is too hard
3-30.1 | [你的成绩怎么样]？ | nǐ de chéngjì zěnmeyàng | how are your grades
3-30.1 | [这次成绩不错]。 | zhè cì chéngjì búcuò | the grades were good this time
3-30.2 | [我的成绩提高了]。 | wǒ de chéngjì tígāo le | my grades went up
3-30.2 | [历史很容易]。 | lìshǐ hěn róngyì | history is easy
3-30.3 | [这个很简单]。 | zhège hěn jiǎndān | this is simple
3-30.3 | [你的汉语水平很高]！ | nǐ de Hànyǔ shuǐpíng hěn gāo | your Chinese is really good
3-30.3 | [你学什么外语]？ | nǐ xué shénme wàiyǔ | what foreign language are you learning
3-30.4 | [我明白了]！ | wǒ míngbai le | I get it now
3-30.4 | [你明白吗]？ | nǐ míngbai ma | do you understand
3-30.4 | [我最喜欢体育课]。 | wǒ zuì xǐhuan tǐyù kè | PE is my favorite class
3-30.4 | [这个难题][我不会]。 | zhège nántí / wǒ bú huì | this tough question / I can't do it

## 31
3-31.1 | [我可以借这本书吗]？ | wǒ kěyǐ jiè zhè běn shū ma | can I borrow this book
3-31.1 | [我去图书馆]。 | wǒ qù túshūguǎn | I'm going to the library
3-31.1 | [借我一下你的词典]。 | jiè wǒ yíxià nǐ de cídiǎn | lend me your dictionary for a bit
3-31.2 | [我明天还你]。 | wǒ míngtiān huán nǐ | I'll give it back tomorrow
3-31.2 | [这个字你认得吗]？ | zhège zì nǐ rènde ma | do you know this character
3-31.2 | [什么时候还]？ | shénme shíhou huán | when is it due back
3-31.3 | [这个故事][很有意思]。 | zhège gùshi / hěn yǒu yìsi | this story / is really interesting
3-31.3 | [我喜欢看电子书]。 | wǒ xǐhuan kàn diànzǐshū | I like reading e-books
3-31.3 | [他懂得很多]。 | tā dǒngde hěn duō | he knows a lot

## 32
3-32.1 | [我想去中国留学]。 | wǒ xiǎng qù Zhōngguó liúxué | I want to study in China
3-32.1 | [这是一个好机会]！ | zhè shì yí ge hǎo jīhuì | this is a great chance
3-32.1 | [我喜欢学语言]。 | wǒ xǐhuan xué yǔyán | I like learning languages
3-32.2 | [我想了解][中国文化]。 | wǒ xiǎng liǎojiě / Zhōngguó wénhuà | I want to understand / Chinese culture
3-32.2 | [他是留学生]。 | tā shì liúxuéshēng | he's an international student
3-32.2 | [你了解他吗]？ | nǐ liǎojiě tā ma | do you know him well
3-32.3 | [这儿的生活][怎么样]？ | zhèr de shēnghuó / zěnmeyàng | life here / how is it
3-32.3 | [比如]，[饺子]。 | bǐrú / jiǎozi | for example / dumplings
3-32.3 | [我是西方人]。 | wǒ shì xīfāng rén | I'm a Westerner
3-32.4 | [不但便宜]，[而且好吃]。 | búdàn piányi / érqiě hǎochī | not only cheap / but also tasty
3-32.4 | [我喜欢东方文化]。 | wǒ xǐhuan dōngfāng wénhuà | I like Eastern culture

## 33
3-33.1 | [我想请假]。 | wǒ xiǎng qǐngjià | I'd like to take time off
3-33.1 | [我在办公室]。 | wǒ zài bàngōngshì | I'm at the office
3-33.1 | [他是我同事]。 | tā shì wǒ tóngshì | he's my coworker
3-33.2 | [下午有个会]。 | xiàwǔ yǒu ge huì | there's a meeting this afternoon
3-33.2 | [经理找你]。 | jīnglǐ zhǎo nǐ | the manager is looking for you
3-33.2 | [这个很重要]。 | zhège hěn zhòngyào | this is important
3-33.3 | [会议几点结束]？ | huìyì jǐ diǎn jiéshù | what time does the meeting end
3-33.3 | [你参加会议吗]？ | nǐ cānjiā huìyì ma | are you going to the meeting
3-33.4 | [我在开会]。 | wǒ zài kāihuì | I'm in a meeting
3-33.4 | [工作日][我很忙]。 | gōngzuòrì / wǒ hěn máng | on workdays / I'm busy
3-33.4 | [主要是][太忙了]。 | zhǔyào shì / tài máng le | mainly / it's too busy

## 34
3-34.1 | [谢谢你的帮助]。 | xièxie nǐ de bāngzhù | thanks for your help
3-34.1 | [这件事我来办]。 | zhè jiàn shì wǒ lái bàn | I'll take care of this
3-34.1 | [他的要求太多了]。 | tā de yāoqiú tài duō le | he asks for too much
3-34.2 | [那怎么办]？ | nà zěnme bàn | so what do we do
3-34.2 | [我有办法]！ | wǒ yǒu bànfǎ | I've got an idea
3-34.2 | [问题解决了]。 | wèntí jiějué le | the problem's solved
3-34.3 | [这个方法很有用]。 | zhège fāngfǎ hěn yǒuyòng | this method really works
3-34.3 | [还有其他办法吗]？ | hái yǒu qítā bànfǎ ma | is there any other way
3-34.4 | [我受不了了]！ | wǒ shòu bu liǎo le | I can't take it anymore
3-34.4 | [别影响他学习]。 | bié yǐngxiǎng tā xuéxí | don't disturb his studying
3-34.4 | [我们关系很好]。 | wǒmen guānxì hěn hǎo | we get along really well
3-34.5 | [根据天气][再决定]。 | gēnjù tiānqì / zài juédìng | depending on the weather / we'll decide then
3-34.5 | [我也受到了影响]。 | wǒ yě shòudàole yǐngxiǎng | it affected me too

## 35
3-35.1 | [今天有比赛]！ | jīntiān yǒu bǐsài | there's a match today
3-35.1 | [他是运动员]。 | tā shì yùndòngyuán | he's an athlete
3-35.1 | [我们得了第一]！ | wǒmen déle dì yī | we came first
3-35.2 | [你会打网球吗]？ | nǐ huì dǎ wǎngqiú ma | can you play tennis
3-35.2 | [他得分了]！ | tā défēn le | he scored
3-35.2 | [我们在球场见]。 | wǒmen zài qiúchǎng jiàn | see you at the court
3-35.3 | [去体育馆][打羽毛球吧]。 | qù tǐyùguǎn / dǎ yǔmáoqiú ba | let's go to the gym / and play badminton
3-35.3 | [他跳得很高]。 | tā tiào de hěn gāo | he jumps really high
3-35.4 | [学校开运动会]。 | xuéxiào kāi yùndònghuì | the school is holding a sports day
3-35.4 | [你得到了什么]？ | nǐ dédàole shénme | what did you get

## 36
3-36.1 | [今天晚上有晚会]。 | jīntiān wǎnshang yǒu wǎnhuì | there's a party tonight
3-36.1 | [你最喜欢哪个节目]？ | nǐ zuì xǐhuan nǎge jiémù | which act did you like best
3-36.1 | [她的表演][很好看]。 | tā de biǎoyǎn / hěn hǎokàn | her performance / was great
3-36.2 | [你在听什么音乐]？ | nǐ zài tīng shénme yīnyuè | what music are you listening to
3-36.2 | [小声一点儿]！ | xiǎo shēng yìdiǎnr | keep it down
3-36.2 | [用耳机听吧]。 | yòng ěrjī tīng ba | use your headphones
3-36.3 | [他是一个有名的画家]。 | tā shì yí ge yǒumíng de huàjiā | he's a famous painter
3-36.4 | [你的声音真好听]！ | nǐ de shēngyīn zhēn hǎotīng | you have a lovely voice
3-36.4 | [太难听了]！ | tài nántīng le | that sounds awful
3-36.4 | [他是名人]。 | tā shì míngrén | he's a celebrity

## 37
3-37.1 | [你的兴趣是什么]？ | nǐ de xìngqù shì shénme | what are you into
3-37.1 | [我喜欢玩游戏]。 | wǒ xǐhuan wán yóuxì | I like playing games
3-37.1 | [我忘记了]！ | wǒ wàngjì le | I forgot
3-37.2 | [你对什么感兴趣]？ | nǐ duì shénme gǎn xìngqù | what are you interested in
3-37.2 | [我对新闻][很感兴趣]。 | wǒ duì xīnwén / hěn gǎn xìngqù | news / interests me a lot
3-37.2 | [这个网站很好]。 | zhège wǎngzhàn hěn hǎo | this website is good
3-37.3 | [我关注了你]！ | wǒ guānzhùle nǐ | I followed you
3-37.3 | [我每天看报纸]。 | wǒ měitiān kàn bàozhǐ | I read the paper every day
