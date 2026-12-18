# HSK 4 chunks

Ready-made useful phrases, keyed by block id (level-lesson.block, as in `web/data`). One line per chunk:
`block id | Hanzi | pinyin | English gloss`. The Hanzi marks its blocks of meaning in brackets, with the punctuation
outside; the pinyin and the gloss give one entry per block, split by ` / `, the pinyin as said (不 and 一 with their
tone change). A block of meaning that holds a word of the chunk's own map block is the one shown lit.
A map block gets only the chunks its words make naturally, and may have none. A `## NN` heading means the lesson
is covered: course.py gives its parts these chunks and no others. `tools/build_data.py` copies them into
`web/data/hsk-4.js`; `tools/check_anchors.py 4` checks their words and lines the pinyin up with the Hanzi.
Not yet read by a native speaker.


## 01
4-1.1 | [他肯定][会来]。 | tā kěndìng / huì lái | he'll definitely / come
4-1.1 | [也许][他忘了]。 | yěxǔ / tā wàng le | maybe / he forgot
4-1.1 | [确实]，[太贵了]。 | quèshí / tài guì le | true / it's too expensive
4-1.1 | [你肯定吗]？— [肯定]！ | nǐ kěndìng ma / kěndìng | are you sure / sure!
4-1.2 | [我估计][他不来了]。 | wǒ gūjì / tā bù lái le | my guess is / he's not coming
4-1.2 | [恐怕][不行]。 | kǒngpà / bù xíng | I'm afraid / it won't work
4-1.2 | [大约][半个小时]。 | dàyuē / bàn ge xiǎoshí | about / half an hour
4-1.3 | [我想去]，[不过][没时间]。 | wǒ xiǎng qù / búguò / méi shíjiān | I'd like to go / but / I have no time
4-1.3 | [实在][对不起]！ | shízài / duìbuqǐ | really / sorry
4-1.3 | [我实在][太累了]。 | wǒ shízài / tài lèi le | I'm really / too tired
4-1.3 | [这件事][十分重要]。 | zhè jiàn shì / shífēn zhòngyào | this matter / is extremely important
4-1.4 | [我完全][不知道]。 | wǒ wánquán / bù zhīdào | I have absolutely / no idea
4-1.4 | [你说得][完全对]。 | nǐ shuō de / wánquán duì | what you said / is completely right
4-1.4 | [基本][没问题]。 | jīběn / méi wèntí | basically / no problem
4-1.4 | [我叫了他三次]，[他却][没听见]。 | wǒ jiào le tā sān cì / tā què / méi tīngjiàn | I called him three times / yet he / didn't hear
4-1.5 | [我喜欢中国菜]，[尤其是][饺子]。 | wǒ xǐhuan Zhōngguó cài / yóuqí shì / jiǎozi | I like Chinese food / especially / dumplings
4-1.5 | [基本上][都做完了]。 | jīběnshàng / dōu zuò wán le | basically / it's all done
4-1.5 | [大家都说好]，[然而][我不这么想]。 | dàjiā dōu shuō hǎo / rán'ér / wǒ bú zhème xiǎng | everyone says it's good / however / I don't think so
4-1.6 | [就是啊]！ | jiùshì a | exactly!
4-1.6 | [嗯]，[就是][这个]。 | ǹg / jiù shì / zhège | mm / it's precisely / this one
4-1.6 | [啊]？[真的吗]？ | á / zhēn de ma | huh? / really?

## 02
4-2.1 | [你知道][原因吗]？ | nǐ zhīdào / yuányīn ma | do you know / the reason
4-2.1 | [由于][天气不好]，[我们][没去]。 | yóuyú / tiānqì bù hǎo / wǒmen / méi qù | due to / the bad weather / we / didn't go
4-2.1 | [因此][我来晚了]。 | yīncǐ / wǒ lái wǎn le | that's why / I'm late
4-2.1 | [原因][很简单]。 | yuányīn / hěn jiǎndān | the reason / is simple
4-2.2 | [既然][来了]，[就][坐一会儿吧]。 | jìrán / lái le / jiù / zuò yíhuìr ba | since / you're here / then / sit for a while
4-2.2 | [结果][他没来]。 | jiéguǒ / tā méi lái | in the end / he didn't come
4-2.2 | [既然][你不喜欢]，[那就][别买了]。 | jìrán / nǐ bù xǐhuan / nà jiù / bié mǎi le | since / you don't like it / then / don't buy it
4-2.2 | [我等了很久]，[于是][先走了]。 | wǒ děng le hěn jiǔ / yúshì / xiān zǒu le | I waited a long time / so / I left first
4-2.3 | [要是][你有时间]，[来我家吧]。 | yàoshi / nǐ yǒu shíjiān / lái wǒ jiā ba | if / you have time / come over to my place
4-2.3 | [快点]，[否则][要迟到了]。 | kuài diǎn / fǒuzé / yào chídào le | hurry up / or else / we'll be late
4-2.3 | [没车了]，[我只好][走回去]。 | méi chē le / wǒ zhǐhǎo / zǒu huíqu | no more buses / I have no choice but / to walk back
4-2.4 | [即使][下雨]，[我也去]。 | jíshǐ / xià yǔ / wǒ yě qù | even if / it rains / I'm still going
4-2.4 | [不管][多忙]，[他都][给妈妈打电话]。 | bùguǎn / duō máng / tā dōu / gěi māma dǎ diànhuà | no matter / how busy / he always / calls his mom
4-2.4 | [他仍然][不同意]。 | tā réngrán / bù tóngyì | he still / doesn't agree
4-2.4 | [不管怎么样]，[谢谢你]。 | bùguǎn zěnmeyàng / xièxie nǐ | anyway / thank you
4-2.5 | [有任何问题]，[都可以][问我]。 | yǒu rènhé wèntí / dōu kěyǐ / wèn wǒ | any questions / you can always / ask me
4-2.5 | [无论][你去哪儿]，[我都][跟你去]。 | wúlùn / nǐ qù nǎr / wǒ dōu / gēn nǐ qù | wherever / you go / I'll / go with you
4-2.5 | [你是否][同意]？ | nǐ shìfǒu / tóngyì | do you or don't you / agree
4-2.6 | [尽管][很累]，[他还是][来了]。 | jǐnguǎn / hěn lèi / tā háishi / lái le | even though / he was tired / he still / came
4-2.6 | [不论][谁来]，[都欢迎]。 | búlùn / shéi lái / dōu huānyíng | no matter / who comes / they're all welcome
4-2.6 | [他仍][在等你]。 | tā réng / zài děng nǐ | he's still / waiting for you

## 03
4-3.1 | [首先][便宜]，[其次][离家近]。 | shǒuxiān / piányi / qícì / lí jiā jìn | first / it's cheap / second / it's close to home
4-3.1 | [首先]，[我们得][买票]。 | shǒuxiān / wǒmen děi / mǎi piào | first / we have to / buy tickets
4-3.1 | [此外]，[还有一个问题]。 | cǐwài / hái yǒu yí ge wèntí | besides / there's one more problem
4-3.2 | [他甚至][不知道][我的名字]。 | tā shènzhì / bù zhīdào / wǒ de míngzi | he doesn't even / know / my name
4-3.2 | [不仅][便宜]，[而且][好吃]。 | bùjǐn / piányi / érqiě / hǎochī | not only / is it cheap / but also / tasty
4-3.2 | [这里很安静]，[并且][离地铁很近]。 | zhèlǐ hěn ānjìng / bìngqiě / lí dìtiě hěn jìn | it's quiet here / and also / close to the subway
4-3.3 | [另外]，[别忘了][带伞]。 | lìngwài / bié wàng le / dài sǎn | also / don't forget / to bring an umbrella
4-3.3 | [我不能][同时][做两件事]。 | wǒ bù néng / tóngshí / zuò liǎng jiàn shì | I can't / at the same time / do two things
4-3.3 | [天气不好]，[加上][我很累]，[就没去]。 | tiānqì bù hǎo / jiāshàng / wǒ hěn lèi / jiù méi qù | the weather was bad / plus / I was tired / so I didn't go
4-3.4 | [有没有][例子]？ | yǒu méiyǒu / lìzi | is there / an example
4-3.4 | [很多水果]，[例如][苹果]、[香蕉][等]。 | hěn duō shuǐguǒ / lìrú / píngguǒ / xiāngjiāo / děng | lots of fruit / for example / apples / bananas / and so on
4-3.5 | [这][并不难]。 | zhè / bìng bù nán | this / isn't hard at all
4-3.5 | [不光][是我]，[大家都][这么想]。 | bùguāng / shì wǒ / dàjiā dōu / zhème xiǎng | not only / me / everyone / thinks so
4-3.5 | [我喜欢茶]，[而他][喜欢咖啡]。 | wǒ xǐhuan chá / ér tā / xǐhuan kāfēi | I like tea / while he / likes coffee
4-3.6 | [再说]，[我们][也没钱]。 | zàishuō / wǒmen / yě méi qián | besides / we / don't have money either
4-3.6 | [吃完饭]，[接着][看电影]。 | chī wán fàn / jiēzhe / kàn diànyǐng | after eating / next / we watch a movie
4-3.6 | [这是][另一个问题]。 | zhè shì / lìng yí ge wèntí | that's / another problem
4-3.6 | [举例][来说]…… | jǔlì / lái shuō | to give an example / let's say

## 04
4-4.1 | [我有][许多][问题]。 | wǒ yǒu / xǔduō / wèntí | I have / a lot of / questions
4-4.1 | [所有的人][都来了]。 | suǒyǒu de rén / dōu lái le | everyone / has come
4-4.1 | [这儿有][各种][水果]。 | zhèr yǒu / gèzhǒng / shuǐguǒ | there are / all kinds of / fruit here
4-4.2 | [至少][要一个小时]。 | zhìshǎo / yào yí ge xiǎoshí | at least / it takes an hour
4-4.2 | [三点左右][见]。 | sān diǎn zuǒyòu / jiàn | around three / see you
4-4.2 | [这些][我全部要了]。 | zhèxiē / wǒ quánbù yào le | these / I'll take them all
4-4.3 | [我从来][不喝咖啡]。 | wǒ cónglái / bù hē kāfēi | I never / drink coffee
4-4.3 | [我从来没][去过]。 | wǒ cónglái méi / qù guo | I've never / been there
4-4.3 | [周末][他往往][在家]。 | zhōumò / tā wǎngwǎng / zài jiā | on weekends / he's usually / at home
4-4.3 | [全家人][都去了]。 | quán jiā rén / dōu qù le | the whole family / went
4-4.4 | [你老是][迟到]！ | nǐ lǎoshì / chídào | you're always / late
4-4.4 | [稍微][等一下]。 | shāowēi / děng yíxià | just / wait a moment
4-4.4 | [暂时][还不知道]。 | zànshí / hái bù zhīdào | for now / we don't know yet
4-4.4 | [这件][稍微][大了一点儿]。 | zhè jiàn / shāowēi / dà le yìdiǎnr | this one / is slightly / a bit big
4-4.5 | [我永远][不会忘记]。 | wǒ yǒngyuǎn / bú huì wàngjì | I'll never / forget
4-4.5 | [多么][漂亮啊]！ | duōme / piàoliang a | how / beautiful!
4-4.5 | [他更加][努力了]。 | tā gèngjiā / nǔlì le | he's working / even harder
4-4.6 | [一切][都好]。 | yíqiè / dōu hǎo | everything / is fine
4-4.6 | [我们全都][同意]。 | wǒmen quándōu / tóngyì | all of us / agree
4-4.6 | [各人][有各人的][习惯]。 | gè rén / yǒu gè rén de / xíguàn | everyone / has their own / habits
4-4.7 | [稍等]！ | shāo děng | just a moment!
4-4.7 | [我偶尔][喝一点儿酒]。 | wǒ ǒu'ěr / hē yìdiǎnr jiǔ | I occasionally / have a little drink
4-4.7 | [各个][房间][都很干净]。 | gègè / fángjiān / dōu hěn gānjìng | every / room / is very clean

## 05
4-5.1 | [来不及了]！ | láibují le | there's no time!
4-5.1 | [赶紧][走吧]！ | gǎnjǐn / zǒu ba | quick / let's go
4-5.1 | [我不得不][走了]。 | wǒ bùdébù / zǒu le | I have to / go now
4-5.2 | [还来得及]。 | hái láidejí | there's still time
4-5.2 | [赶快][回家吧]。 | gǎnkuài / huí jiā ba | hurry / go home
4-5.2 | [我希望][能够][帮你]。 | wǒ xīwàng / nénggòu / bāng nǐ | I hope / I can / help you
4-5.3 | [我差点儿][忘了]！ | wǒ chàdiǎnr / wàng le | I almost / forgot
4-5.3 | [他竟然][不知道]！ | tā jìngrán / bù zhīdào | he actually / didn't know (surprise)
4-5.3 | [连我][都不知道]。 | lián wǒ / dōu bù zhīdào | even I / don't know
4-5.3 | [我无法][相信]。 | wǒ wúfǎ / xiāngxìn | I can't / believe it
4-5.4 | [千万][别告诉他]！ | qiānwàn / bié gàosu tā | whatever you do / don't tell him
4-5.4 | [你到底][去不去]？ | nǐ dàodǐ / qù bu qù | so are you / going or not
4-5.4 | [你不必][来了]。 | nǐ búbì / lái le | you don't need / to come
4-5.5 | [难道][你不知道吗]？ | nándào / nǐ bù zhīdào ma | don't tell me / you didn't know
4-5.5 | [能否][帮我一下]？ | néng fǒu / bāng wǒ yíxià | could you / give me a hand
4-5.5 | [这里][不允许][带狗]。 | zhèlǐ / bù yǔnxǔ / dài gǒu | here / it's not allowed / to bring dogs
4-5.6 | [我不敢][告诉他]。 | wǒ bù gǎn / gàosu tā | I don't dare / tell him
4-5.6 | [究竟][怎么回事]？ | jiūjìng / zěnme huí shì | what on earth / is going on
4-5.6 | [禁止][拍照]。 | jìnzhǐ / pāi zhào | no / photos (on a sign)

## 06
4-6.1 | [我父母][身体][都很好]。 | wǒ fùmǔ / shēntǐ / dōu hěn hǎo | my parents / health-wise / are both fine
4-6.1 | [他们][很幸福]。 | tāmen / hěn xìngfú | they're / very happy
4-6.1 | [每个家庭][都不一样]。 | měi ge jiātíng / dōu bù yíyàng | every family / is different
4-6.2 | [我父亲][很严格]。 | wǒ fùqīn / hěn yángé | my father / is strict
4-6.2 | [他又][批评我了]。 | tā yòu / pīpíng wǒ le | he / criticized me again
4-6.2 | [别老是][批评他]。 | bié lǎoshì / pīpíng tā | don't keep / criticizing him
4-6.3 | [我母亲][很有耐心]。 | wǒ mǔqīn / hěn yǒu nàixīn | my mother / is very patient
4-6.3 | [她一直][鼓励我]。 | tā yìzhí / gǔlì wǒ | she always / encourages me
4-6.3 | [耐心][一点儿]。 | nàixīn / yìdiǎnr | be a little / more patient
4-6.4 | [你们俩][去哪儿]？ | nǐmen liǎ / qù nǎr | where are you two / going
4-6.4 | [我们][互相][帮助]。 | wǒmen / hùxiāng / bāngzhù | we / each other / help
4-6.4 | [我们俩][是兄弟]。 | wǒmen liǎ / shì xiōngdì | we two / are brothers
4-6.5 | [我陪你去]。 | wǒ péi nǐ qù | I'll go with you
4-6.5 | [周末][我陪父母]。 | zhōumò / wǒ péi fùmǔ | on weekends / I spend time with my parents
4-6.5 | [来]，[让奶奶][抱抱]！ | lái / ràng nǎinai / bàobao | come here / let grandma / give you a hug
4-6.5 | [奶奶][最喜欢][孙子]。 | nǎinai / zuì xǐhuan / sūnzi | grandma / loves most / her grandson
4-6.6 | [我们][什么时候][聚一聚]？ | wǒmen / shénme shíhou / jù yi jù | we / when / get together
4-6.6 | [家里][很热闹]。 | jiā li / hěn rènao | the house / is lively
4-6.6 | [过年][亲戚][都来了]。 | guò nián / qīnqi / dōu lái le | at New Year / the relatives / all came
4-6.7 | [跟去年相比]，[好多了]。 | gēn qùnián xiāngbǐ / hǎo duō le | compared to last year / it's much better
4-6.7 | [他们父子俩][很像]。 | tāmen fùzǐ liǎ / hěn xiàng | father and son / look alike
4-6.8 | [明天][开家长会]。 | míngtiān / kāi jiāzhǎng huì | tomorrow / there's a parents' meeting
4-6.8 | [他们母子][关系很好]。 | tāmen mǔzǐ / guānxi hěn hǎo | mother and son / get along well

## 07
4-7.1 | [我的童年][很快乐]。 | wǒ de tóngnián / hěn kuàilè | my childhood / was very happy
4-7.1 | [那是][一段][难忘的][回忆]。 | nà shì / yí duàn / nánwàng de / huíyì | that's / a / unforgettable / memory
4-7.1 | [这让我][回忆起][小时候]。 | zhè ràng wǒ / huíyì qǐ / xiǎo shíhou | this makes me / remember / when I was little
4-7.2 | [你是][哪年][生的]？ | nǐ shì / nǎ nián / shēng de | you were / what year / born
4-7.2 | [生命][最重要]。 | shēngmìng / zuì zhòngyào | life / matters most
4-7.2 | [这是][儿童][看的书]。 | zhè shì / értóng / kàn de shū | this is / a children's / book
4-7.3 | [我想][当老师]。 | wǒ xiǎng / dāng lǎoshī | I want / to be a teacher
4-7.3 | [他成为了][一名医生]。 | tā chéngwéi le / yì míng yīshēng | he became / a doctor
4-7.4 | [这个小伙子][真帅]！ | zhège xiǎohuǒzi / zhēn shuài | this young guy / is really handsome
4-7.4 | [他年轻的时候][很帅]。 | tā niánqīng de shíhou / hěn shuài | when he was young / he was handsome
4-7.5 | [这就是][人生]。 | zhè jiù shì / rénshēng | that's / life
4-7.5 | [年龄][不是问题]。 | niánlíng / bú shì wèntí | age / isn't a problem
4-7.5 | [那个姑娘][是谁]？ | nàge gūniang / shì shéi | that girl / who is she
4-7.6 | [他经历了][很多事]。 | tā jīnglì le / hěn duō shì | he's been through / a lot
4-7.6 | [那段日子][不好过]。 | nà duàn rìzi / bù hǎo guò | those days / were hard
4-7.6 | [好日子][来了]！ | hǎo rìzi / lái le | good times / are here
4-7.7 | [我想][活到一百岁]。 | wǒ xiǎng / huó dào yìbǎi suì | I want / to live to a hundred
4-7.7 | [美好的][一天]！ | měihǎo de / yì tiān | a wonderful / day
4-7.7 | [他一生][都在这儿]。 | tā yìshēng / dōu zài zhèr | all his life / he's been here

## 08
4-8.1 | [她很活泼]。 | tā hěn huópō | she's very lively
4-8.1 | [别害羞]！ | bié hàixiū | don't be shy
4-8.1 | [他的性格][很好]。 | tā de xìnggé / hěn hǎo | his personality / is great
4-8.2 | [冷静][一点儿]！ | lěngjìng / yìdiǎnr | calm down / a bit
4-8.2 | [他脾气][不好]。 | tā píqi / bù hǎo | he has / a bad temper
4-8.2 | [我讨厌][下雨天]。 | wǒ tǎoyàn / xià yǔ tiān | I hate / rainy days
4-8.3 | [你的优点][是什么]？ | nǐ de yōudiǎn / shì shénme | your strengths / what are they
4-8.3 | [他很诚实]。 | tā hěn chéngshí | he's very honest
4-8.3 | [勇敢][一点儿]！ | yǒnggǎn / yìdiǎnr | be brave / a little
4-8.4 | [我太粗心了]。 | wǒ tài cūxīn le | I'm so careless
4-8.4 | [每个人][都有缺点]。 | měi ge rén / dōu yǒu quēdiǎn | everyone / has flaws
4-8.4 | [别这么懒]！ | bié zhème lǎn | don't be so lazy
4-8.5 | [我开玩笑的]！ | wǒ kāi wánxiào de | I'm just kidding!
4-8.5 | [他很幽默]。 | tā hěn yōumò | he's very funny
4-8.5 | [你别开玩笑了]。 | nǐ bié kāi wánxiào le | stop joking
4-8.5 | [他对工作][很积极]。 | tā duì gōngzuò / hěn jījí | about work / he's very keen
4-8.6 | [她很细心]。 | tā hěn xìxīn | she's very careful
4-8.6 | [这样][不礼貌]。 | zhèyàng / bù lǐmào | that's / rude
4-8.6 | [大家][都很友好]。 | dàjiā / dōu hěn yǒuhǎo | everyone / is very friendly
4-8.7 | [我为你][骄傲]！ | wǒ wèi nǐ / jiāo'ào | I'm / proud of you
4-8.7 | [要有自信]。 | yào yǒu zìxìn | be confident
4-8.7 | [她是][很优秀的][学生]。 | tā shì / hěn yōuxiù de / xuésheng | she's / an excellent / student
4-8.8 | [别客气]！ | bié kèqi | don't mention it
4-8.8 | [我真笨]！ | wǒ zhēn bèn | I'm so dumb!
4-8.8 | [有什么好笑的]？ | yǒu shénme hǎoxiào de | what's so funny

## 09
4-9.1 | [今天][心情][很好]。 | jīntiān / xīnqíng / hěn hǎo | today / my mood / is great
4-9.1 | [考完了]，[真轻松]！ | kǎo wán le / zhēn qīngsōng | the exam is over / what a relief
4-9.1 | [周末][过得愉快吗]？ | zhōumò / guò de yúkuài ma | the weekend / did you have a nice time
4-9.2 | [我好羡慕你]！ | wǒ hǎo xiànmù nǐ | I'm so jealous of you!
4-9.2 | [我太激动了]！ | wǒ tài jīdòng le | I'm so excited!
4-9.2 | [感觉][怎么样]？ | gǎnjué / zěnmeyàng | how does it / feel
4-9.3 | [祝贺你]！ | zhùhè nǐ | congratulations!
4-9.3 | [我很感动]。 | wǒ hěn gǎndòng | I'm really touched
4-9.3 | [你看他][多得意]！ | nǐ kàn tā / duō déyì | look at him / so pleased with himself
4-9.4 | [感谢][你的支持]！ | gǎnxiè / nǐ de zhīchí | thank you / for your support
4-9.4 | [我支持你]！ | wǒ zhīchí nǐ | I'm with you!
4-9.4 | [我内心][其实][很想去]。 | wǒ nèixīn / qíshí / hěn xiǎng qù | deep down / actually / I really want to go
4-9.5 | [太棒了]！ | tài bàng le | awesome!
4-9.5 | [你真棒]！ | nǐ zhēn bàng | you're amazing!
4-9.5 | [我很吃惊]。 | wǒ hěn chījīng | I'm really surprised
4-9.5 | [孩子们][都很兴奋]。 | háizimen / dōu hěn xīngfèn | the kids / are all excited

## 10
4-10.1 | [别伤心了]。 | bié shāngxīn le | don't be sad
4-10.1 | [我对他][很失望]。 | wǒ duì tā / hěn shīwàng | I'm / very disappointed in him
4-10.1 | [他这个人][心很好]。 | tā zhège rén / xīn hěn hǎo | he's someone / with a good heart
4-10.2 | [真可惜]！ | zhēn kěxī | what a pity!
4-10.2 | [我好后悔]！ | wǒ hǎo hòuhuǐ | I really regret it!
4-10.2 | [我错过了][最后一班车]。 | wǒ cuòguò le / zuìhòu yì bān chē | I missed / the last bus
4-10.3 | [别紧张]。 | bié jǐnzhāng | don't be nervous
4-10.3 | [最近][压力][很大]。 | zuìjìn / yālì / hěn dà | lately / the pressure / is huge
4-10.3 | [真烦]！ | zhēn fán | so annoying!
4-10.4 | [放松一下吧]。 | fàngsōng yíxià ba | relax a bit
4-10.4 | [周末][好无聊]。 | zhōumò / hǎo wúliáo | the weekend / is so boring
4-10.4 | [你有什么烦恼]？ | nǐ yǒu shénme fánnǎo | what's bothering you
4-10.5 | [我心里][很难受]。 | wǒ xīnli / hěn nánshòu | inside / I feel awful
4-10.5 | [我不想][失去你]。 | wǒ bù xiǎng / shīqù nǐ | I don't want / to lose you
4-10.5 | [他们的感情][很好]。 | tāmen de gǎnqíng / hěn hǎo | their relationship / is very good
4-10.6 | [我受不了了]！ | wǒ shòubuliǎo le | I can't take it anymore!
4-10.6 | [别气了]。 | bié qì le | don't be mad
4-10.6 | [我们][要面对][问题]。 | wǒmen / yào miànduì / wèntí | we / have to face / the problem
4-10.7 | [抱歉]，[我来晚了]。 | bàoqiàn / wǒ lái wǎn le | sorry / I'm late
4-10.7 | [请原谅我]。 | qǐng yuánliàng wǒ | please forgive me
4-10.7 | [我知道][你的感受]。 | wǒ zhīdào / nǐ de gǎnshòu | I know / how you feel
4-10.8 | [你误会了]。 | nǐ wùhuì le | you've got it wrong
4-10.8 | [听我解释]！ | tīng wǒ jiěshì | let me explain!
4-10.8 | [你应该][跟她道歉]。 | nǐ yīnggāi / gēn tā dàoqiàn | you should / apologize to her

## 11
4-11.1 | [我理解你]。 | wǒ lǐjiě nǐ | I understand you
4-11.1 | [你要][尊重][别人]。 | nǐ yào / zūnzhòng / biérén | you have to / respect / other people
4-11.1 | [我们的友谊][很重要]。 | wǒmen de yǒuyì / hěn zhòngyào | our friendship / matters a lot
4-11.2 | [你明天][有空吗]？ | nǐ míngtiān / yǒu kòng ma | tomorrow / are you free
4-11.2 | [我们约][明天三点]。 | wǒmen yuē / míngtiān sān diǎn | let's meet / tomorrow at three
4-11.2 | [他答应了]！ | tā dāying le | he said yes!
4-11.2 | [跟大家][打招呼]。 | gēn dàjiā / dǎ zhāohu | to everyone / say hi
4-11.3 | [今天晚上][有约会]。 | jīntiān wǎnshang / yǒu yuēhuì | tonight / I have a date
4-11.3 | [真浪漫]！ | zhēn làngmàn | how romantic!
4-11.3 | [他们的爱情故事][很浪漫]。 | tāmen de àiqíng gùshi / hěn làngmàn | their love story / is very romantic
4-11.4 | [她拒绝了我]。 | tā jùjué le wǒ | she turned me down
4-11.4 | [我有点儿怀疑]。 | wǒ yǒudiǎnr huáiyí | I have my doubts
4-11.4 | [要多想想][对方]。 | yào duō xiǎngxiang / duìfāng | think more / about the other person
4-11.5 | [我们][多联系]！ | wǒmen / duō liánxì | let's / keep in touch
4-11.5 | [他是][我的网友]。 | tā shì / wǒ de wǎngyǒu | he's / a friend I met online
4-11.5 | [她还没][回信]。 | tā hái méi / huíxìn | she hasn't / written back yet
4-11.6 | [谢谢你的邀请]！ | xièxie nǐ de yāoqǐng | thanks for the invitation!
4-11.6 | [我不能][接受]。 | wǒ bù néng / jiēshòu | I can't / accept that
4-11.6 | [我们][遇到了][同样的问题]。 | wǒmen / yùdào le / tóngyàng de wèntí | we / ran into / the same problem
4-11.7 | [不好意思]，[打扰一下]。 | bù hǎoyìsi / dǎrǎo yíxià | sorry / to bother you
4-11.7 | [我们][商量一下]。 | wǒmen / shāngliang yíxià | let's / talk it over
4-11.7 | [你有什么意见]？ | nǐ yǒu shénme yìjiàn | what do you think

## 12
4-12.1 | [来]，[干杯]！ | lái / gānbēi | come on / cheers!
4-12.1 | [祝你][生日快乐]！ | zhù nǐ / shēngrì kuàilè | wishing you / a happy birthday
4-12.1 | [周末][有个聚会]。 | zhōumò / yǒu ge jùhuì | this weekend / there's a party
4-12.2 | [我们][庆祝一下]！ | wǒmen / qìngzhù yíxià | let's / celebrate
4-12.2 | [祝你][成功]！ | zhù nǐ / chénggōng | wishing you / success
4-12.2 | [今天晚上][公司聚餐]。 | jīntiān wǎnshang / gōngsī jùcān | tonight / there's a company dinner
4-12.3 | [过年][给孩子][红包]。 | guò nián / gěi háizi / hóngbāo | at New Year / you give kids / red envelopes
4-12.3 | [你喜欢][吃月饼吗]？ | nǐ xǐhuan / chī yuèbing ma | do you like / mooncakes
4-12.3 | [假日][你去哪儿]？ | jiàrì / nǐ qù nǎr | on the holiday / where are you going
4-12.4 | [这花][真香]！ | zhè huā / zhēn xiāng | these flowers / smell so good
4-12.4 | [我给她][买了鲜花]。 | wǒ gěi tā / mǎi le xiānhuā | I / bought her fresh flowers
4-12.4 | [节假日][人很多]。 | jiéjiàrì / rén hěn duō | on public holidays / it's crowded

## 13
4-13.1 | [你的家乡][在哪儿]？ | nǐ de jiāxiāng / zài nǎr | your hometown / where is it
4-13.1 | [你是][哪个省的]？ | nǐ shì / nǎge shěng de | you're / from which province
4-13.1 | [我家在][北部]。 | wǒ jiā zài / běibù | my family is / in the north
4-13.2 | [这是][国际学校]。 | zhè shì / guójì xuéxiào | this is / an international school
4-13.2 | [首都][人很多]。 | shǒudū / rén hěn duō | the capital / is crowded
4-13.2 | [我住在][东部]。 | wǒ zhù zài / dōngbù | I live / in the east
4-13.3 | [我回老家][过年]。 | wǒ huí lǎojiā / guò nián | I go back to my hometown / for New Year
4-13.3 | [各地的菜][都不一样]。 | gèdì de cài / dōu bù yíyàng | food from each place / is different
4-13.3 | [南部][很热]。 | nánbù / hěn rè | the south / is hot
4-13.4 | [我去过][亚洲的][很多国家]。 | wǒ qù guo / Yàzhōu de / hěn duō guójiā | I've been / to Asia's / many countries
4-13.4 | [全球][都有]。 | quánqiú / dōu yǒu | all over the world / you find it
4-13.4 | [西部][人比较少]。 | xībù / rén bǐjiào shǎo | the west / has fewer people
4-13.5 | [这里的文化][多种多样]。 | zhèlǐ de wénhuà / duōzhǒng duōyàng | the culture here / is very varied
4-13.5 | [中国有][五十六个民族]。 | Zhōngguó yǒu / wǔshíliù ge mínzú | China has / fifty-six ethnic groups

## 14
4-14.1 | [原来][是你]！ | yuánlái / shì nǐ | so / it's you!
4-14.1 | [当时][我不在]。 | dāngshí / wǒ bú zài | at the time / I wasn't there
4-14.1 | [天][忽然][下雨了]。 | tiān / hūrán / xià yǔ le | the sky / suddenly / started raining
4-14.2 | [我本来][想去]，[后来][没时间]。 | wǒ běnlái / xiǎng qù / hòulái / méi shíjiān | I originally / wanted to go / then / had no time
4-14.2 | [我之前][来过]。 | wǒ zhīqián / lái guo | I've / been here before
4-14.2 | [他已][走了]。 | tā yǐ / zǒu le | he has already / left
4-14.3 | [吃完饭之后][给我打电话]。 | chī wán fàn zhīhòu / gěi wǒ dǎ diànhuà | after dinner / give me a call
4-14.3 | [目前][还不错]。 | mùqián / hái bú cuò | for now / it's pretty good
4-14.3 | [飞机][将要][起飞]。 | fēijī / jiāngyào / qǐfēi | the plane / is about to / take off
4-14.4 | [年底][很忙]。 | niándǐ / hěn máng | the end of the year / is busy
4-14.4 | [你几月份][去]？ | nǐ jǐ yuèfèn / qù | which month / are you going
4-14.4 | [日期][是哪天]？ | rìqī / shì nǎ tiān | the date / which day is it
4-14.5 | [现在][三点整]。 | xiànzài / sān diǎn zhěng | it's / three o'clock sharp
4-14.5 | [我等了][整整一天]。 | wǒ děng le / zhěngzhěng yì tiān | I waited / a whole day
4-14.5 | [下个月末][我回来]。 | xià ge yuè mò / wǒ huílai | at the end of next month / I'll be back
4-14.5 | [这是][上个世纪的][房子]。 | zhè shì / shàng ge shìjì de / fángzi | this is / a last-century / house
4-14.6 | [其中][一个][是我的]。 | qízhōng / yí ge / shì wǒ de | of them / one / is mine
4-14.6 | [我们之间][没问题]。 | wǒmen zhījiān / méi wèntí | between us / there's no problem
4-14.6 | [这个学期][很忙]。 | zhège xuéqī / hěn máng | this semester / is busy
4-14.7 | [一个星期以内][给你]。 | yí ge xīngqī yǐnèi / gěi nǐ | within a week / I'll give it to you
4-14.7 | [过年前后][人很多]。 | guò nián qiánhòu / rén hěn duō | around New Year / it's crowded
4-14.7 | [我们之中][谁去]？ | wǒmen zhīzhōng / shéi qù | among us / who goes
4-14.8 | [从此][他不喝酒了]。 | cóngcǐ / tā bù hē jiǔ le | from then on / he quit drinking
4-14.8 | [此次][会议][很重要]。 | cǐ cì / huìyì / hěn zhòngyào | this / meeting / is important

## 15
4-15.1 | [我太困了]。 | wǒ tài kùn le | I'm so sleepy
4-15.1 | [你醒了吗]？ | nǐ xǐng le ma | are you awake
4-15.1 | [我每天早晨][跑步]。 | wǒ měi tiān zǎochen / pǎo bù | every morning I / go running
4-15.2 | [我躺一会儿]。 | wǒ tǎng yíhuìr | I'll lie down a bit
4-15.2 | [昨天夜里][下雨了]。 | zuótiān yè li / xià yǔ le | last night / it rained
4-15.2 | [他躺着][看手机]。 | tā tǎng zhe / kàn shǒujī | he's lying down / looking at his phone
4-15.2 | [我梦到][你了]。 | wǒ mèng dào / nǐ le | I dreamed / of you
4-15.3 | [晚安]，[早一点儿睡]。 | wǎn'ān / zǎo yìdiǎnr shuì | good night / go to bed early
4-15.3 | [昨天晚上][我又做梦了]。 | zuótiān wǎnshang / wǒ yòu zuòmèng le | last night / I was dreaming again
4-15.3 | [夜晚][很安静]。 | yèwǎn / hěn ānjìng | the night / is quiet
4-15.4 | [牙膏][用完了]。 | yágāo / yòng wán le | the toothpaste / is finished
4-15.4 | [给我][一条毛巾]。 | gěi wǒ / yì tiáo máojīn | give me / a towel
4-15.4 | [擦一下][桌子]。 | cā yíxià / zhuōzi | wipe / the table
4-15.5 | [我们][去散步吧]。 | wǒmen / qù sànbù ba | let's / go for a walk
4-15.5 | [平常][我七点起床]。 | píngcháng / wǒ qī diǎn qǐ chuáng | usually / I get up at seven
4-15.5 | [今天][不外出]。 | jīntiān / bú wàichū | today / I'm not going out

## 16
4-16.1 | [房间][太乱了]！ | fángjiān / tài luàn le | the room / is such a mess
4-16.1 | [收拾一下][房间]。 | shōushi yíxià / fángjiān | tidy up / the room
4-16.1 | [整个房间][都是垃圾]！ | zhěnggè fángjiān / dōu shì lājī | the whole room / is full of trash
4-16.2 | [我去][扔垃圾]。 | wǒ qù / rēng lājī | I'll go / take out the trash
4-16.2 | [垃圾桶][在哪儿]？ | lājī tǒng / zài nǎr | the trash can / where is it
4-16.2 | [整理一下][东西]。 | zhěnglǐ yíxià / dōngxi | sort out / your things
4-16.2 | [月底][没钱了]。 | yuèdǐ / méi qián le | at the end of the month / I'm out of money
4-16.3 | [辛苦了]！ | xīnkǔ le | thanks for your hard work!
4-16.3 | [一起][干活儿]！ | yìqǐ / gànhuór | let's / get to work
4-16.3 | [今天][打扫卫生]。 | jīntiān / dǎsǎo wèishēng | today / we clean the house
4-16.4 | [我们要][节约用水]。 | wǒmen yào / jiéyuē yòng shuǐ | we should / save water
4-16.4 | [塑料的东西][不环保]。 | sùliào de dōngxi / bù huánbǎo | plastic things / aren't eco-friendly
4-16.5 | [你在干什么]？ | nǐ zài gàn shénme | what are you doing
4-16.5 | [别浪费]！ | bié làngfèi | don't waste it!
4-16.5 | [给我][一张纸巾]。 | gěi wǒ / yì zhāng zhǐjīn | give me / a tissue
4-16.5 | [这是][浪费时间]。 | zhè shì / làngfèi shíjiān | it's / a waste of time

## 17
4-17.1 | [穿上外套]，[外面冷]。 | chuān shang wàitào / wàimiàn lěng | put on a coat / it's cold out
4-17.1 | [今天][很暖和]。 | jīntiān / hěn nuǎnhuo | today / it's nice and warm
4-17.1 | [这件外套][太厚了]。 | zhè jiàn wàitào / tài hòu le | this coat / is too thick
4-17.2 | [把毛衣][脱了吧]。 | bǎ máoyī / tuō le ba | your sweater / take it off
4-17.2 | [衣服][挂在哪儿]？ | yīfu / guà zài nǎr | the clothes / where do I hang them
4-17.3 | [戴上帽子]！ | dài shang màozi | put on a hat!
4-17.3 | [我的眼镜][在哪儿]？ | wǒ de yǎnjìng / zài nǎr | my glasses / where are they
4-17.3 | [你戴眼镜][很好看]。 | nǐ dài yǎnjìng / hěn hǎokàn | you with glasses / look great
4-17.4 | [袜子][破了]。 | wàzi / pò le | the sock / has a hole
4-17.4 | [这双皮鞋][多少钱]？ | zhè shuāng píxié / duōshao qián | these leather shoes / how much
4-17.5 | [我该][理发了]。 | wǒ gāi / lǐfà le | I need / a haircut
4-17.5 | [你看你][这个样子]！ | nǐ kàn nǐ / zhège yàngzi | look at you / in this state!
4-17.5 | [照照镜子]！ | zhàozhao jìngzi | look in the mirror!
4-17.5 | [真美]！ | zhēn měi | so beautiful!

## 18
4-18.1 | [味道][怎么样]？ | wèidào / zěnmeyàng | the taste / how is it
4-18.1 | [太辣了]！ | tài là le | it's too spicy!
4-18.1 | [有点儿咸]。 | yǒudiǎnr xián | it's a bit salty
4-18.1 | [我不吃辣]。 | wǒ bù chī là | I don't eat spicy food
4-18.2 | [先喝汤]。 | xiān hē tāng | have the soup first
4-18.2 | [少放一点儿盐]。 | shǎo fàng yìdiǎnr yán | go easy on the salt
4-18.2 | [汤][有点儿酸]。 | tāng / yǒudiǎnr suān | the soup / is a bit sour
4-18.3 | [你闻闻][这个]。 | nǐ wénwen / zhège | smell / this
4-18.3 | [这是][什么味]？ | zhè shì / shénme wèi | what's / that smell?
4-18.3 | [这个药][很苦]。 | zhège yào / hěn kǔ | this medicine / is bitter
4-18.4 | [这儿的小吃][很有名]。 | zhèr de xiǎochī / hěn yǒumíng | the snacks here / are famous
4-18.4 | [我们][去找美食吧]。 | wǒmen / qù zhǎo měishí ba | let's / go find good food
4-18.4 | [鱼][很鲜]。 | yú / hěn xiān | the fish / is very fresh

## 19
4-19.1 | [我在厨房][做饭]。 | wǒ zài chúfáng / zuò fàn | I'm in the kitchen / cooking
4-19.1 | [肉][熟了吗]？ | ròu / shú le ma | the meat / is it done
4-19.1 | [我们][烤鱼吧]。 | wǒmen / kǎo yú ba | let's / grill some fish
4-19.2 | [小心][刀]！ | xiǎoxīn / dāo | careful / with the knife!
4-19.2 | [这个肉][还是生的]。 | zhège ròu / hái shì shēng de | this meat / is still raw
4-19.2 | [给我][一片面包]。 | gěi wǒ / yí piàn miànbāo | give me / a slice of bread
4-19.2 | [我爱吃][西红柿鸡蛋]。 | wǒ ài chī / xīhóngshì jīdàn | I love / tomato and egg
4-19.3 | [少放油]。 | shǎo fàng yóu | use less oil
4-19.3 | [早上][吃馒头]。 | zǎoshang / chī mántou | in the morning / I eat steamed buns
4-19.3 | [冰箱里][没有食物了]。 | bīngxiāng li / méi yǒu shíwù le | in the fridge / there's no food left
4-19.4 | [你真厉害]！ | nǐ zhēn lìhai | you're amazing!
4-19.4 | [我想吃中餐]。 | wǒ xiǎng chī zhōngcān | I want Chinese food
4-19.4 | [他爸爸][是厨师]。 | tā bàba / shì chúshī | his dad / is a chef

## 20
4-20.1 | [我请你][吃顿饭]。 | wǒ qǐng nǐ / chī dùn fàn | let me treat you / to a meal
4-20.1 | [这家餐厅][怎么样]？ | zhè jiā cāntīng / zěnmeyàng | this restaurant / how is it
4-20.1 | [晚餐][几点]？ | wǎncān / jǐ diǎn | dinner / what time
4-20.2 | [中午][去食堂吃吧]。 | zhōngwǔ / qù shítáng chī ba | at noon / let's eat at the canteen
4-20.2 | [来一份][米饭]。 | lái yí fèn / mǐfàn | one portion / of rice
4-20.2 | [午餐][吃什么]？ | wǔcān / chī shénme | for lunch / what are we having
4-20.3 | [服务员]，[结账]！ | fúwùyuán / jiézhàng | waiter / the check, please!
4-20.3 | [我来付]。 | wǒ lái fù | I'll pay
4-20.3 | [早餐][吃了吗]？ | zǎocān / chī le ma | breakfast / have you had it
4-20.4 | [手机][支付][就行]。 | shǒujī / zhīfù / jiù xíng | phone / payment / is fine
4-20.4 | [可以][用现金吗]？ | kěyǐ / yòng xiànjīn ma | can I / pay cash
4-20.4 | [少吃快餐]。 | shǎo chī kuàicān | eat less fast food
4-20.5 | [我给你][倒水]。 | wǒ gěi nǐ / dào shuǐ | I'll / pour you some water
4-20.5 | [我不喝白酒]。 | wǒ bù hē báijiǔ | I don't drink baijiu

## 21
4-21.1 | [少吃零食]！ | shǎo chī língshí | fewer snacks!
4-21.1 | [饼干][在盒子里]。 | bǐnggān / zài hézi li | the cookies / are in the box
4-21.1 | [你要][饼干吗]？ | nǐ yào / bǐnggān ma | do you want / a cookie
4-21.2 | [我想吃][巧克力]。 | wǒ xiǎng chī / qiǎokèlì | I feel like / chocolate
4-21.2 | [给我][一个袋子]。 | gěi wǒ / yí ge dàizi | give me / a bag
4-21.2 | [一百克][多少钱]？ | yìbǎi kè / duōshao qián | a hundred grams / how much
4-21.3 | [葡萄][一千克][多少钱]？ | pútao / yì qiānkè / duōshao qián | grapes / one kilo / how much
4-21.3 | [我要][果汁]。 | wǒ yào / guǒzhī | I'll have / juice
4-21.3 | [这些葡萄][很甜]。 | zhèxiē pútao / hěn tián | these grapes / are sweet
4-21.4 | [都吃光了]！ | dōu chī guāng le | it's all gone!
4-21.4 | [只剩][一个了]。 | zhǐ shèng / yí ge le | there's only / one left
4-21.4 | [早上][喝酸奶]。 | zǎoshang / hē suānnǎi | in the morning / I have yogurt
4-21.4 | [别喝][汽水]。 | bié hē / qìshuǐ | don't drink / soda
4-21.5 | [买二两茶叶]。 | mǎi èr liǎng cháyè | buy two liang (100 g) of tea
4-21.5 | [这些食品][很健康]。 | zhèxiē shípǐn / hěn jiànkāng | these foods / are healthy
4-21.5 | [你喝][葡萄酒吗]？ | nǐ hē / pútaojiǔ ma | do you drink / wine

## 22
4-22.1 | [我们][去逛逛吧]。 | wǒmen / qù guàngguang ba | let's / go have a look around
4-22.1 | [去市场][买菜]。 | qù shìchǎng / mǎi cài | go to the market / to buy groceries
4-22.1 | [今天][顾客很多]。 | jīntiān / gùkè hěn duō | today / there are lots of customers
4-22.2 | [能打折吗]？ | néng dǎzhé ma | can you give a discount
4-22.2 | [价格][太高了]。 | jiàgé / tài gāo le | the price / is too high
4-22.2 | [这个][不值]。 | zhège / bù zhí | this / isn't worth it
4-22.3 | [这个][降价了]！ | zhège / jiàngjià le | this / is on sale now!
4-22.3 | [这些商品][都降价了]。 | zhèxiē shāngpǐn / dōu jiàngjià le | these goods / are all cheaper now
4-22.3 | [在网上][购买]。 | zài wǎng shang / gòumǎi | online / buy it
4-22.4 | [这是][什么牌的]？ | zhè shì / shénme pái de | this is / what brand
4-22.4 | [价钱][怎么样]？ | jiàqián / zěnmeyàng | the price / how is it
4-22.4 | [新货][到了]！ | xīn huò / dào le | new stock / has arrived!
4-22.5 | [值得][买]。 | zhídé / mǎi | worth / buying
4-22.5 | [这个牌子][质量很好]。 | zhège páizi / zhìliàng hěn hǎo | this brand / has great quality
4-22.5 | [你喜欢][什么牌子]？ | nǐ xǐhuan / shénme páizi | you like / which brand
4-22.6 | [钱][够吗]？ | qián / gòu ma | the money / is it enough
4-22.6 | [有零钱吗]？ | yǒu língqián ma | do you have change
4-22.6 | [我喜欢购物]。 | wǒ xǐhuan gòuwù | I love shopping
4-22.7 | [钱不够]。 | qián bú gòu | not enough money
4-22.7 | [妈妈][给我][零花钱]。 | māma / gěi wǒ / línghuāqián | mom / gives me / pocket money

## 23
4-23.1 | [快递][到了]！ | kuàidì / dào le | the delivery / is here!
4-23.1 | [我喜欢网购]。 | wǒ xǐhuan wǎnggòu | I love online shopping
4-23.1 | [我给你][寄过去]。 | wǒ gěi nǐ / jì guòqu | I'll / mail it to you
4-23.2 | [先扫码]。 | xiān sǎomǎ | scan the code first
4-23.2 | [这个][免费吗]？ | zhège / miǎnfèi ma | is this / free
4-23.2 | [会员][免费]。 | huìyuán / miǎnfèi | for members / it's free
4-23.3 | [我去][取快递]。 | wǒ qù / qǔ kuàidì | I'm going / to pick up a package
4-23.3 | [密码][是多少]？ | mìmǎ / shì duōshao | the password / what is it
4-23.3 | [可以][上门][取吗]？ | kěyǐ / shàngmén / qǔ ma | can you / come to the door / to pick it up
4-23.4 | [你的地址][是什么]？ | nǐ de dìzhǐ / shì shénme | your address / what is it
4-23.4 | [要收费吗]？ | yào shōufèi ma | is there a charge
4-23.4 | [把钱][存起来]。 | bǎ qián / cún qǐlai | the money / put it away

## 24
4-24.1 | [麻烦你了]！ | máfan nǐ le | sorry for the trouble, thanks!
4-24.1 | [他的态度][很不好]。 | tā de tàidù / hěn bù hǎo | his attitude / is really bad
4-24.1 | [我对这个][很不满]。 | wǒ duì zhège / hěn bùmǎn | I'm / not happy with this
4-24.1 | [太麻烦了]。 | tài máfan le | it's too much hassle
4-24.2 | [提醒我一下]。 | tíxǐng wǒ yíxià | remind me
4-24.2 | [顺便][帮我][买一下]。 | shùnbiàn / bāng wǒ / mǎi yíxià | while you're at it / for me / buy it
4-24.2 | [等到][明天][再说]。 | děngdào / míngtiān / zài shuō | wait until / tomorrow / then we'll see
4-24.3 | [我是][专门][来看你的]。 | wǒ shì / zhuānmén / lái kàn nǐ de | I came / especially / to see you
4-24.3 | [我在家][待了一天]。 | wǒ zài jiā / dāi le yì tiān | I stayed home / all day
4-24.3 | [对不起]，[给您][带来不便]。 | duìbuqǐ / gěi nín / dài lái búbiàn | sorry / to you / for the inconvenience
4-24.4 | [你好好][休息]。 | nǐ hǎohǎo / xiūxi | get / a good rest
4-24.4 | [老师][表扬了我]！ | lǎoshī / biǎoyáng le wǒ | the teacher / praised me!
4-24.4 | [他很有爱心]。 | tā hěn yǒu àixīn | he's very caring
4-24.5 | [我不是][故意的]！ | wǒ bú shì / gùyì de | I didn't / do it on purpose!
4-24.5 | [随便][坐]。 | suíbiàn / zuò | sit / anywhere
4-24.5 | [你今天][表现][很好]。 | nǐ jīntiān / biǎoxiàn / hěn hǎo | today you / did / great
4-24.6 | [我对这儿][不熟悉]。 | wǒ duì zhèr / bù shúxi | I don't / know this place well
4-24.6 | [这个工作][适合你]。 | zhège gōngzuò / shìhé nǐ | this job / suits you
4-24.6 | [大家][相互][帮助]。 | dàjiā / xiānghù / bāngzhù | everyone / each other / helps

## 25
4-25.1 | [有什么区别]？ | yǒu shénme qūbié | what's the difference
4-25.1 | [坐车][不如][走路]。 | zuò chē / bùrú / zǒu lù | taking the bus / isn't as good as / walking
4-25.1 | [它的特点][是什么]？ | tā de tèdiǎn / shì shénme | its main features / what are they
4-25.1 | [这才是][真正的][朋友]。 | zhè cái shì / zhēnzhèng de / péngyou | that's / a real / friend
4-25.2 | [真巧]！ | zhēn qiǎo | what a coincidence!
4-25.2 | [这两个][完全相同]。 | zhè liǎng ge / wánquán xiāngtóng | these two / are exactly the same
4-25.2 | [我只是][普通人]。 | wǒ zhǐ shì / pǔtōng rén | I'm just / an ordinary person
4-25.3 | [这个][很轻]。 | zhège / hěn qīng | this / is light
4-25.3 | [这种颜色][很少见]。 | zhè zhǒng yánsè / hěn shǎojiàn | this color / is rare
4-25.3 | [这个笔][太粗了]。 | zhège bǐ / tài cū le | this pen / is too thick
4-25.4 | [这个箱子][太重了]。 | zhège xiāngzi / tài zhòng le | this suitcase / is too heavy
4-25.4 | [我们有][很多共同点]。 | wǒmen yǒu / hěn duō gòngtóng diǎn | we have / a lot in common
4-25.4 | [面条][很细]。 | miàntiáo / hěn xì | the noodles / are thin
4-25.5 | [你来得][正好]！ | nǐ lái de / zhènghǎo | you came / at just the right time!
4-25.5 | [这是][假的]！ | zhè shì / jiǎ de | this is / fake!
4-25.5 | [时间][准吗]？ | shíjiān / zhǔn ma | the time / is it right

## 26
4-26.1 | [我想][租房子]。 | wǒ xiǎng / zū fángzi | I'd like / to rent a place
4-26.1 | [房租][多少钱]？ | fángzū / duōshao qián | the rent / how much
4-26.1 | [房东][人很好]。 | fángdōng / rén hěn hǎo | the landlord / is very nice
4-26.2 | [这个房子][出租吗]？ | zhège fángzi / chūzū ma | this place / is it for rent
4-26.2 | [有家具吗]？ | yǒu jiājù ma | is it furnished
4-26.2 | [客厅][很大]。 | kètīng / hěn dà | the living room / is big
4-26.2 | [水电费][多少]？ | shuǐ diàn fèi / duōshao | water and power bills / how much
4-26.3 | [房间][很亮]。 | fángjiān / hěn liàng | the room / is bright
4-26.3 | [开一下窗]。 | kāi yíxià chuāng | open the window
4-26.3 | [还有][一个小院子]。 | hái yǒu / yí ge xiǎo yuànzi | there's also / a little yard
4-26.4 | [我的钥匙][掉了]！ | wǒ de yàoshi / diào le | my keys / I lost them!
4-26.4 | [有人][敲门]。 | yǒu rén / qiāo mén | someone / is knocking
4-26.5 | [厕所][在哪儿]？ | cèsuǒ / zài nǎr | the toilet / where is it
4-26.5 | [灯坏了]，[能修吗]？ | dēng huài le / néng xiū ma | the light is broken / can you fix it
4-26.5 | [别弄了]，[我来]。 | bié nòng le / wǒ lái | stop fiddling / let me
4-26.6 | [师傅]，[能修理一下吗]？ | shīfu / néng xiūlǐ yíxià ma | excuse me (to a repairman) / can you fix it
4-26.6 | [窗户][关不上了]。 | chuānghu / guān bu shàng le | the window / won't shut

## 27
4-27.1 | [先看][说明书]。 | xiān kàn / shuōmíngshū | read / the instructions first
4-27.1 | [仔细看看]。 | zǐxì kànkan | take a careful look
4-27.1 | [给我][留一个]。 | gěi wǒ / liú yí ge | for me / save one
4-27.1 | [怎么使用]？ | zěnme shǐyòng | how do you use it
4-27.2 | [按一下][这儿]。 | àn yíxià / zhèr | press / here
4-27.2 | [门要推]。 | mén yào tuī | the door needs a push
4-27.2 | [按顺序][来]。 | àn shùnxù / lái | in order / go ahead
4-27.3 | [我来][装一下]。 | wǒ lái / zhuāng yíxià | let me / put it together
4-27.3 | [说得][很详细]。 | shuō de / hěn xiángxì | it explains / in detail
4-27.3 | [别压][我的书]！ | bié yā / wǒ de shū | don't squash / my book!
4-27.4 | [直接][告诉我]。 | zhíjiē / gàosu wǒ | just / tell me
4-27.4 | [重写][一遍]。 | chóng xiě / yí biàn | rewrite it / once more
4-27.5 | [就这么定了]！ | jiù zhème dìng le | it's settled!
4-27.5 | [重新][开始]。 | chóngxīn / kāishǐ | start / over
4-27.5 | [我们][定个时间]。 | wǒmen / dìng ge shíjiān | let's / set a time
4-27.6 | [这里][不能吸烟]。 | zhèlǐ / bù néng xī yān | here / no smoking
4-27.6 | [手机][响了]。 | shǒujī / xiǎng le | the phone / is ringing
4-27.6 | [它][发出][很大的声音]。 | tā / fāchū / hěn dà de shēngyīn | it / makes / a loud noise

## 28
4-28.1 | [我每天][健身]。 | wǒ měi tiān / jiànshēn | every day I / work out
4-28.1 | [我没有力气了]。 | wǒ méi yǒu lìqi le | I've got no strength left
4-28.1 | [教练说][再来一次]！ | jiàoliàn shuō / zài lái yí cì | the trainer says / one more time!
4-28.2 | [一起去健身房吗]？ | yìqǐ qù jiànshēnfáng ma | want to go to the gym together
4-28.2 | [流了][很多汗]。 | liú le / hěn duō hàn | I sweated / a lot
4-28.2 | [身上][都是汗]。 | shēn shang / dōu shì hàn | I'm / covered in sweat
4-28.3 | [我想][减五公斤]。 | wǒ xiǎng / jiǎn wǔ gōngjīn | I want / to lose five kilos
4-28.3 | [每天][走一万步]。 | měi tiān / zǒu yí wàn bù | every day / walk ten thousand steps
4-28.3 | [你的体重][是多少]？ | nǐ de tǐzhòng / shì duōshao | your weight / what is it
4-28.4 | [还有][十秒]！ | hái yǒu / shí miǎo | ten more / seconds!
4-28.4 | [举起][胳膊]。 | jǔ qǐ / gēbo | raise / your arms
4-28.4 | [我的胳膊][好疼]。 | wǒ de gēbo / hǎo téng | my arms / really hurt
4-28.5 | [把腿][抬起来]。 | bǎ tuǐ / tái qǐlai | your legs / lift them
4-28.5 | [我全身][都疼]。 | wǒ quánshēn / dōu téng | my whole body / hurts
4-28.5 | [她的皮肤][很好]。 | tā de pífū / hěn hǎo | her skin / is great
4-28.5 | [我肚子][饿了]。 | wǒ dùzi / è le | I'm / hungry

## 29
4-29.1 | [我这儿][很痛]。 | wǒ zhèr / hěn tòng | right here / it hurts
4-29.1 | [我的鼻子][不舒服]。 | wǒ de bízi / bù shūfu | my nose / feels bad
4-29.1 | [他一直在咳]。 | tā yìzhí zài ké | he keeps coughing
4-29.2 | [大夫]，[我咳嗽][好几天了]。 | dàifu / wǒ késou / hǎo jǐ tiān le | doctor / I've been coughing / for days
4-29.2 | [我头痛]。 | wǒ tóutòng | I have a headache
4-29.3 | [先量一下][体温]。 | xiān liáng yíxià / tǐwēn | first let's take / your temperature
4-29.3 | [我怕打针]。 | wǒ pà dǎzhēn | I'm scared of injections
4-29.3 | [护士][来了]。 | hùshi / lái le | the nurse / is here
4-29.4 | [你受伤了吗]？ | nǐ shòushāng le ma | are you hurt
4-29.4 | [严重吗]？ | yánzhòng ma | is it serious
4-29.4 | [出血了]！ | chū xiě le | it's bleeding!
4-29.5 | [一切][正常]。 | yíqiè / zhèngcháng | everything / is normal
4-29.5 | [每年][体检一次]。 | měi nián / tǐjiǎn yí cì | every year / a check-up
4-29.5 | [吃了药]，[头痛][减轻了]。 | chī le yào / tóutòng / jiǎnqīng le | after the medicine / the headache / eased

## 30
4-30.1 | [你住在][哪个区]？ | nǐ zhù zài / nǎge qū | you live / in which district
4-30.1 | [离这儿][五公里]。 | lí zhèr / wǔ gōnglǐ | from here / five kilometers
4-30.1 | [我在城里][工作]。 | wǒ zài chéng li / gōngzuò | I / work in town
4-30.2 | [距离][不远]。 | jùlí / bù yuǎn | the distance / isn't far
4-30.2 | [市区的房子][很贵]。 | shìqū de fángzi / hěn guì | homes downtown / are expensive
4-30.2 | [这条街道][很干净]。 | zhè tiáo jiēdào / hěn gānjìng | this street / is clean
4-30.3 | [我住在][郊区]。 | wǒ zhù zài / jiāoqū | I live / in the suburbs
4-30.3 | [我奶奶][住在村里]。 | wǒ nǎinai / zhù zài cūn li | my grandma / lives in a village
4-30.3 | [我想][远离城市]。 | wǒ xiǎng / yuǎnlí chéngshì | I want / to get away from the city
4-30.4 | [我在农村][长大]。 | wǒ zài nóngcūn / zhǎngdà | in the countryside / I grew up
4-30.4 | [鞋上][都是土]。 | xié shang / dōu shì tǔ | my shoes / are all dusty
4-30.4 | [农村的道路][很好走]。 | nóngcūn de dàolù / hěn hǎo zǒu | country roads / are easy to drive
4-30.5 | [就在][对面]。 | jiù zài / duìmiàn | it's right / across the street
4-30.5 | [周围][有超市吗]？ | zhōuwéi / yǒu chāoshì ma | around here / is there a supermarket
4-30.5 | [你看][我指的地方]。 | nǐ kàn / wǒ zhǐ de dìfang | look / where I'm pointing
4-30.6 | [在十字路口][左转]。 | zài shízì lùkǒu / zuǒ zhuǎn | at the crossroads / turn left
4-30.6 | [往右转]。 | wǎng yòu zhuǎn | turn right
4-30.6 | [前方][就是]。 | qiánfāng / jiù shì | straight ahead / there it is
4-30.7 | [过了桥][就到了]。 | guò le qiáo / jiù dào le | once you cross the bridge / you're there
4-30.7 | [我路过][你家]。 | wǒ lùguò / nǐ jiā | I'm passing by / your place
4-30.7 | [入口][在哪儿]？ | rùkǒu / zài nǎr | the entrance / where is it
4-30.8 | [出口][在那边]。 | chūkǒu / zài nàbiān | the exit / is over there
4-30.8 | [我在桥底下]。 | wǒ zài qiáo dǐxia | I'm under the bridge


## 31
4-31.1 | [路上][堵车了]。 | lù shang / dǔchē le | on the road / there's a traffic jam
4-31.1 | [这儿的交通][很不好]。 | zhèr de jiāotōng / hěn bù hǎo | traffic here / is really bad
4-31.1 | [我在赶时间]。 | wǒ zài gǎn shíjiān | I'm in a hurry
4-31.1 | [我要][赶飞机]。 | wǒ yào / gǎn fēijī | I have / to catch a plane
4-31.2 | [车位][都满了]。 | chēwèi / dōu mǎn le | the parking spots / are all full
4-31.2 | [这儿][能停吗]？ | zhèr / néng tíng ma | here / can I stop
4-31.2 | [车][停在哪儿]？ | chē / tíng zài nǎr | the car / where is it parked
4-31.3 | [这儿][不能停车]。 | zhèr / bù néng tíngchē | here / no parking
4-31.3 | [警察][在喊你]。 | jǐngchá / zài hǎn nǐ | the police officer / is calling you
4-31.3 | [你别喊]！ | nǐ bié hǎn | stop shouting
4-31.4 | [停车场][满了]。 | tíngchēchǎng / mǎn le | the parking lot / is full
4-31.4 | [那边][有一个车位][是空的]。 | nàbiān / yǒu yí ge chēwèi / shì kōng de | over there / there's a spot / that's free
4-31.4 | [我骑电动车][上班]。 | wǒ qí diàndòngchē / shàngbān | I ride an e-bike / to work
4-31.4 | [电动车][没电了]。 | diàndòngchē / méi diàn le | the e-bike / is out of battery
4-31.5 | [速度][太快了]！ | sùdù / tài kuài le | the speed / is too fast
4-31.5 | [这条公路][很新]。 | zhè tiáo gōnglù / hěn xīn | this road / is new
4-31.5 | [他超过了][我们]。 | tā chāoguò le / wǒmen | he passed / us
4-31.6 | [太危险了]！ | tài wēixiǎn le | that's too dangerous!
4-31.6 | [在高速上][别开太快]。 | zài gāosù shang / bié kāi tài kuài | on the highway / don't drive too fast
4-31.6 | [交警][让我停车]。 | jiāojǐng / ràng wǒ tíngchē | the traffic cop / told me to pull over
4-31.7 | [车][要加油了]。 | chē / yào jiāyóu le | the car / needs gas
4-31.7 | [加油]，[你可以的]！ | jiāyóu / nǐ kěyǐ de | go for it / you can do it
4-31.7 | [车速][太快]。 | chēsù / tài kuài | the car's speed / is too high
4-31.7 | [你拉我一下]。 | nǐ lā wǒ yíxià | give me a pull
4-31.8 | [前面][有加油站]。 | qiánmiàn / yǒu jiāyóuzhàn | up ahead / there's a gas station
4-31.8 | [我们][坐大巴去]。 | wǒmen / zuò dàbā qù | we'll / take the coach

## 32
4-32.1 | [我们][乘动车去]。 | wǒmen / chéng dòngchē qù | we'll / take the bullet train
4-32.1 | [这列动车][去哪儿]？ | zhè liè dòngchē / qù nǎr | this train / where does it go
4-32.2 | [在这儿][换乘]。 | zài zhèr / huànchéng | here / you change lines
4-32.2 | [下一趟车][几点]？ | xià yí tàng chē / jǐ diǎn | the next train / what time
4-32.2 | [我去了][一趟]。 | wǒ qù le / yí tàng | I went / once, on a trip
4-32.3 | [乘客][很多]。 | chéngkè / hěn duō | there are / lots of passengers
4-32.3 | [你坐][几排]？ | nǐ zuò / jǐ pái | which row / are you in
4-32.3 | [他排在][我后面]。 | tā pái zài / wǒ hòumiàn | he's in line / behind me
4-32.4 | [这是][我的座位]。 | zhè shì / wǒ de zuòwèi | this is / my seat
4-32.4 | [排队][买票]。 | páiduì / mǎi piào | line up / to buy tickets
4-32.4 | [售票员说][没票了]。 | shòupiàoyuán shuō / méi piào le | the ticket seller said / it's sold out
4-32.5 | [车][准时到了]。 | chē / zhǔnshí dào le | the train / arrived on time
4-32.5 | [我们][提前走吧]。 | wǒmen / tíqián zǒu ba | let's / leave early
4-32.5 | [时间表][在哪儿]？ | shíjiānbiǎo / zài nǎr | the timetable / where is it
4-32.6 | [我们][赶上了]！ | wǒmen / gǎnshàng le | we / made it!
4-32.6 | [会议][推迟了]。 | huìyì / tuīchí le | the meeting / was postponed
4-32.6 | [你来得][真及时]！ | nǐ lái de / zhēn jíshí | you came / just in time!

## 33
4-33.1 | [你的航班][几点]？ | nǐ de hángbān / jǐ diǎn | your flight / what time
4-33.1 | [开始登机了]。 | kāishǐ dēngjī le | boarding has started
4-33.1 | [过安检的人][很多]。 | guò ānjiǎn de rén / hěn duō | the line at security / is long
4-33.1 | [航班][晚点了]。 | hángbān / wǎndiǎn le | the flight / is delayed
4-33.2 | [飞机][降落了]。 | fēijī / jiàngluò le | the plane / has landed
4-33.2 | [我们][要转机]。 | wǒmen / yào zhuǎnjī | we / have a connection
4-33.2 | [你的目的地][是哪儿]？ | nǐ de mùdìdì / shì nǎr | your destination / where is it
4-33.3 | [你带证了吗]？ | nǐ dài zhèng le ma | did you bring your ID
4-33.3 | [这是][我的学生证]。 | zhè shì / wǒ de xuéshengzhèng | this is / my student card
4-33.3 | [现在][出行][很方便]。 | xiànzài / chūxíng / hěn fāngbiàn | these days / getting around / is easy
4-33.4 | [你办签证了吗]？ | nǐ bàn qiānzhèng le ma | did you get your visa
4-33.4 | [带好证件]。 | dài hǎo zhèngjiàn | bring your documents
4-33.4 | [去使馆][办理]。 | qù shǐguǎn / bànlǐ | go to the embassy / to apply

## 34
4-34.1 | [请][填写][这个表]。 | qǐng / tiánxiě / zhège biǎo | please / fill in / this form
4-34.1 | [这一项][不用写]。 | zhè yí xiàng / bú yòng xiě | this field / you can skip
4-34.1 | [每一项][都要填写]。 | měi yí xiàng / dōu yào tiánxiě | every field / must be filled in
4-34.1 | [男士][这边请]。 | nánshì / zhèbiān qǐng | gentlemen / this way please
4-34.2 | [性别][写男]。 | xìngbié / xiě nán | for sex / put male
4-34.2 | [你的国籍][是什么]？ | nǐ de guójí / shì shénme | your nationality / what is it
4-34.3 | [你带身份证了吗]？ | nǐ dài shēnfènzhèng le ma | did you bring your ID card
4-34.3 | [我没有身份证]，[用护照][可以吗]？ | wǒ méiyǒu shēnfènzhèng / yòng hùzhào / kěyǐ ma | I don't have an ID card / with my passport / is that OK

## 35
4-35.1 | [我们][去旅行吧]！ | wǒmen / qù lǚxíng ba | let's / go on a trip!
4-35.1 | [你订旅馆了吗]？ | nǐ dìng lǚguǎn le ma | did you book a hotel
4-35.1 | [几点][可以入住]？ | jǐ diǎn / kěyǐ rùzhù | what time / is check-in
4-35.1 | [我订了][两个晚上]。 | wǒ dìng le / liǎng ge wǎnshang | I booked / two nights
4-35.2 | [导游说][在这儿][等]。 | dǎoyóu shuō / zài zhèr / děng | the guide said / here / to wait
4-35.2 | [这个景点][人太多了]。 | zhège jǐngdiǎn / rén tài duō le | this spot / is too crowded
4-35.2 | [我们][去参观][一下]。 | wǒmen / qù cānguān / yíxià | let's / go and see it / for a bit
4-35.3 | [去海边][度假]。 | qù hǎibiān / dùjià | to the beach / on vacation
4-35.3 | [景区][很大]。 | jǐngqū / hěn dà | the park / is huge
4-35.4 | [这儿的风景][很美丽]。 | zhèr de fēngjǐng / hěn měilì | the scenery here / is beautiful
4-35.4 | [这儿][什么最吸引你]？ | zhèr / shénme zuì xīyǐn nǐ | here / what draws you most
4-35.5 | [他背着][一个大背包]。 | tā bēi zhe / yí ge dà bēibāo | he's carrying / a big backpack
4-35.5 | [我背不动了]。 | wǒ bēi bu dòng le | I can't carry it anymore
4-35.6 | [景色][真好]！ | jǐngsè / zhēn hǎo | the view / is great!
4-35.6 | [给我][留下了][很好的印象]。 | gěi wǒ / liúxia le / hěn hǎo de yìnxiàng | on me / it left / a great impression
4-35.6 | [眼前][就是大海]。 | yǎnqián / jiù shì dàhǎi | right in front of you / is the sea

## 36
4-36.1 | [森林里][很安静]。 | sēnlín li / hěn ānjìng | in the forest / it's quiet
4-36.1 | [我们][要保护森林]。 | wǒmen / yào bǎohù sēnlín | we / must protect the forests
4-36.1 | [很自然]。 | hěn zìrán | it's natural
4-36.2 | [这是][什么植物]？ | zhè shì / shénme zhíwù | what / plant is this
4-36.2 | [这棵树][很老了]。 | zhè kē shù / hěn lǎo le | this tree / is very old
4-36.2 | [这种植物][很少]。 | zhè zhǒng zhíwù / hěn shǎo | this kind of plant / is rare
4-36.3 | [叶子][都落了]。 | yèzi / dōu luò le | the leaves / have all fallen
4-36.3 | [树林里][很凉快]。 | shùlín li / hěn liángkuai | in the woods / it's cool
4-36.4 | [这儿的水][很深]。 | zhèr de shuǐ / hěn shēn | the water here / is deep
4-36.4 | [这条江][很长]。 | zhè tiáo jiāng / hěn cháng | this river / is long
4-36.5 | [阳光][真好]！ | yángguāng / zhēn hǎo | the sunshine / is lovely!
4-36.5 | [空气][很新鲜]。 | kōngqì / hěn xīnxiān | the air / is fresh
4-36.5 | [城市的空气][被污染了]。 | chéngshì de kōngqì / bèi wūrǎn le | the city air / has been polluted
4-36.6 | [天上][有很多星星]。 | tiān shang / yǒu hěn duō xīngxing | in the sky / there are lots of stars
4-36.6 | [今天][云很多]。 | jīntiān / yún hěn duō | today / it's very cloudy
4-36.6 | [我们][要保护地球]。 | wǒmen / yào bǎohù dìqiú | we / must protect the planet
4-36.7 | [我喜欢][大自然]。 | wǒ xǐhuan / dàzìrán | I love / nature
4-36.7 | [森林里][有熊]！ | sēnlín li / yǒu xióng | in the forest / there are bears!
4-36.7 | [花][死了]。 | huā / sǐ le | the flowers / died
4-36.8 | [着火了]！ | zháohuǒ le | fire!
4-36.8 | [火][很大]。 | huǒ / hěn dà | the fire / is big

## 37
4-37.1 | [明天的气温][多少]？ | míngtiān de qìwēn / duōshao | tomorrow's temperature / what is it
4-37.1 | [气温][降了]。 | qìwēn / jiàng le | the temperature / dropped
4-37.1 | [晚上][会到零下]。 | wǎnshang / huì dào líng xià | tonight / it'll go below zero
4-37.2 | [明天][要降温了]。 | míngtiān / yào jiàngwēn le | tomorrow / it's getting colder
4-37.2 | [我还不适应][这儿的气候]。 | wǒ hái bú shìyìng / zhèr de qìhòu | I'm still not used / to the climate here
4-37.3 | [今天的温度][很低]。 | jīntiān de wēndù / hěn dī | today's temperature / is low
4-37.3 | [明天][零下五摄氏度]。 | míngtiān / líng xià wǔ shèshìdù | tomorrow / minus five degrees
4-37.4 | [天凉了]。 | tiān liáng le | it's gotten chilly
4-37.4 | [温度][下降了]。 | wēndù / xiàjiàng le | the temperature / has dropped
4-37.4 | [明天][还是高温]。 | míngtiān / hái shì gāowēn | tomorrow / still a heat wave
4-37.5 | [风][吹得][人很冷]。 | fēng / chuī de / rén hěn lěng | the wind / blows so / you feel cold
4-37.5 | [这儿的冬天][很寒冷]。 | zhèr de dōngtiān / hěn hánlěng | winters here / are bitter

## 38
4-38.1 | [老师][点名了]！ | lǎoshī / diǎnmíng le | the teacher / is taking roll!
4-38.1 | [课堂上][不能玩手机]。 | kètáng shang / bù néng wán shǒujī | in class / no playing on your phone
4-38.2 | [明天][要交作业]。 | míngtiān / yào jiāo zuòyè | tomorrow / homework is due
4-38.2 | [我的功课][还没做]。 | wǒ de gōngkè / hái méi zuò | my homework / isn't done yet
4-38.2 | [先][预习一下]。 | xiān / yùxí yíxià | first / go over it beforehand
4-38.2 | [作业][交了吗]？ | zuòyè / jiāo le ma | the homework / did you hand it in
4-38.3 | [晚上][在教室][自习]。 | wǎnshang / zài jiàoshì / zìxí | in the evening / in the classroom / self-study
4-38.3 | [在操场上][跑步]。 | zài cāochǎng shang / pǎobù | on the sports field / go running
4-38.4 | [我是][自学的]。 | wǒ shì / zìxué de | I / taught myself
4-38.4 | [我的基础][不好]。 | wǒ de jīchǔ / bù hǎo | my foundation / is weak
4-38.4 | [这门课程][很难]。 | zhè mén kèchéng / hěn nán | this course / is hard
4-38.5 | [他的知识][很丰富]。 | tā de zhīshi / hěn fēngfù | he / knows a lot
4-38.5 | [多看书][有好处]。 | duō kàn shū / yǒu hǎochù | reading a lot / is good for you
4-38.5 | [这有什么好处]？ | zhè yǒu shénme hǎochù | what's the good of that
4-38.5 | [每天][积累一点儿]。 | měi tiān / jīlěi yìdiǎnr | every day / build up a little

## 39
4-39.1 | [你的口语][很流利]！ | nǐ de kǒuyǔ / hěn liúlì | your spoken Chinese / is fluent!
4-39.1 | [我们][说普通话吧]。 | wǒmen / shuō pǔtōnghuà ba | let's / speak Mandarin
4-39.2 | [我的听力][不好]。 | wǒ de tīnglì / bù hǎo | my listening / is weak
4-39.2 | [语法][不难]，[词][太多了]。 | yǔfǎ / bù nán / cí / tài duō le | the grammar / isn't hard / but the words / are too many
4-39.2 | [阅读][比口语][容易]。 | yuèdú / bǐ kǒuyǔ / róngyì | reading / than speaking / is easier
4-39.3 | [你帮我][翻译一下]。 | nǐ bāng wǒ / fānyì yíxià | can you / translate this for me
4-39.3 | [这个词语][是什么意思]？ | zhège cíyǔ / shì shénme yìsi | this word / what does it mean
4-39.3 | [翻译得][很准确]。 | fānyì de / hěn zhǔnquè | the translation / is spot on
4-39.4 | [写一篇作文]。 | xiě yì piān zuòwén | write an essay
4-39.4 | [看图][说话]。 | kàn tú / shuō huà | look at the picture / and talk
4-39.4 | [这幅图][很有意思]。 | zhè fú tú / hěn yǒu yìsi | this picture / is interesting
4-39.5 | [他的普通话][很标准]。 | tā de pǔtōnghuà / hěn biāozhǔn | his Mandarin / is standard
4-39.5 | [这个句子][语法正确吗]？ | zhège jùzi / yǔfǎ zhèngquè ma | this sentence / is the grammar right
4-39.5 | [这篇文章][太长了]。 | zhè piān wénzhāng / tài cháng le | this article / is too long

## 40
4-40.1 | [下个星期][期末考试]。 | xià ge xīngqī / qīmò kǎoshì | next week / final exams
4-40.1 | [试题][很难]。 | shìtí / hěn nán | the questions / were hard
4-40.1 | [先笔试]，[再口试]。 | xiān bǐshì / zài kǒushì | first the written test / then the oral
4-40.2 | [这道题][我答不出来]。 | zhè dào tí / wǒ dá bu chūlái | this question / I can't answer
4-40.2 | [答案][是什么]？ | dá'àn / shì shénme | the answer / what is it
4-40.2 | [期中考试][考得怎么样]？ | qīzhōng kǎoshì / kǎo de zěnmeyàng | the midterm / how did it go
4-40.3 | [分数][出来了]。 | fēnshù / chūlái le | the scores / are out
4-40.3 | [我合格了]！ | wǒ hégé le | I passed!
4-40.3 | [错误][太多了]。 | cuòwù / tài duō le | too many / mistakes
4-40.4 | [你报名了吗]？ | nǐ bàomíng le ma | did you sign up
4-40.4 | [暑假][去哪儿玩]？ | shǔjià / qù nǎr wán | summer break / where are you going
4-40.4 | [他今年][参加高考]。 | tā jīnnián / cānjiā gāokǎo | this year he / takes the college entrance exam
4-40.5 | [寒假][快到了]。 | hánjià / kuài dào le | winter break / is almost here
4-40.5 | [考生][很多]。 | kǎoshēng / hěn duō | there are / lots of candidates

## 41
4-41.1 | [你学][什么专业]？ | nǐ xué / shénme zhuānyè | what's your / major
4-41.1 | [我在读本科]。 | wǒ zài dú běnkē | I'm an undergrad
4-41.1 | [九月][入学]。 | jiǔ yuè / rùxué | in September / classes start
4-41.2 | [我明年][毕业]。 | wǒ míngnián / bìyè | I graduate / next year
4-41.2 | [毕业以后][你想做什么]？ | bìyè yǐhòu / nǐ xiǎng zuò shénme | after graduation / what do you want to do
4-41.2 | [他在][哪个学院]？ | tā zài / nǎge xuéyuàn | which school / is he in
4-41.3 | [我想][读硕士]。 | wǒ xiǎng / dú shuòshì | I want / to do a master's
4-41.3 | [我拿到了][奖学金]！ | wǒ ná dào le / jiǎngxuéjīn | I got / the scholarship!
4-41.3 | [你申请了吗]？ | nǐ shēnqǐng le ma | did you apply
4-41.4 | [他在研究][中国历史]。 | tā zài yánjiū / Zhōngguó lìshǐ | he's researching / Chinese history
4-41.4 | [她在读博士]。 | tā zài dú bóshì | she's doing a PhD
4-41.4 | [我是研究生]。 | wǒ shì yánjiūshēng | I'm a grad student
4-41.5 | [他是][我们的教授]。 | tā shì / wǒmen de jiàoshòu | he's / our professor
4-41.5 | [院长][来了]。 | yuànzhǎng / lái le | the dean / is here
4-41.6 | [学费][太贵了]。 | xuéfèi / tài guì le | tuition / is too expensive
4-41.6 | [他们][很重视教育]。 | tāmen / hěn zhòngshì jiàoyù | they / value education a lot

## 42
4-42.1 | [那家公司][在招聘]。 | nà jiā gōngsī / zài zhāopìn | that company / is hiring
4-42.1 | [有什么条件]？ | yǒu shénme tiáojiàn | what are the requirements
4-42.1 | [我符合条件]。 | wǒ fúhé tiáojiàn | I meet the requirements
4-42.2 | [明天][面试]。 | míngtiān / miànshì | tomorrow / the interview
4-42.2 | [你去应聘吧]！ | nǐ qù yìngpìn ba | go apply for it!
4-42.2 | [面试][怎么样]？ | miànshì / zěnmeyàng | the interview / how did it go
4-42.2 | [他很有能力]。 | tā hěn yǒu nénglì | he's very capable
4-42.3 | [工资][多少]？ | gōngzī / duōshao | the salary / how much
4-42.3 | [赚得][不多]。 | zhuàn de / bù duō | it doesn't / pay much
4-42.3 | [你的职业][是什么]？ | nǐ de zhíyè / shì shénme | your occupation / what is it
4-42.4 | [我在打工]。 | wǒ zài dǎgōng | I have a part-time job
4-42.4 | [我没有经验]。 | wǒ méiyǒu jīngyàn | I have no experience
4-42.4 | [收入][不高]。 | shōurù / bù gāo | the income / isn't high

## 43
4-43.1 | [你在哪个单位][工作]？ | nǐ zài nǎge dānwèi / gōngzuò | which organization / do you work for
4-43.1 | [这件事][谁负责]？ | zhè jiàn shì / shéi fùzé | this matter / who's in charge
4-43.1 | [我们部门][人很少]。 | wǒmen bùmén / rén hěn shǎo | our department / is small
4-43.2 | [今天][又要加班]。 | jīntiān / yòu yào jiābān | today / overtime again
4-43.2 | [任务][太多了]。 | rènwu / tài duō le | tasks / way too many
4-43.2 | [一定要][按时完成]。 | yídìng yào / ànshí wánchéng | it must / be done on time
4-43.3 | [我下个星期][出差]。 | wǒ xià ge xīngqī / chūchāi | next week I'm / on a business trip
4-43.3 | [我来安排]。 | wǒ lái ānpái | I'll arrange it
4-43.3 | [我去银行][办事]。 | wǒ qù yínháng / bànshì | I'm going to the bank / to take care of something
4-43.4 | [你别管]。 | nǐ bié guǎn | stay out of it
4-43.4 | [我们组][有五个人]。 | wǒmen zǔ / yǒu wǔ ge rén | our team / has five people
4-43.4 | [这个月][有什么计划]？ | zhège yuè / yǒu shénme jìhuà | this month / what's the plan
4-43.5 | [他是][负责人]。 | tā shì / fùzérén | he's / the person in charge
4-43.5 | [问一下][工作人员]。 | wèn yíxià / gōngzuò rényuán | ask / the staff

## 44
4-44.1 | [帮我][打印一下][这个文件]。 | bāng wǒ / dǎyìn yíxià / zhège wénjiàn | can you / print / this file for me
4-44.1 | [我在办公室]。 | wǒ zài bàngōngshì | I'm in the office
4-44.2 | [打印机][坏了]。 | dǎyìnjī / huài le | the printer / is broken
4-44.2 | [复印一下]。 | fùyìn yíxià | make a copy
4-44.2 | [材料][准备好了吗]？ | cáiliào / zhǔnbèi hǎo le ma | the materials / are they ready
4-44.2 | [这台电脑][太慢了]。 | zhè tái diànnǎo / tài màn le | this computer / is too slow
4-44.3 | [我在查找资料]。 | wǒ zài cházhǎo zīliào | I'm looking up information
4-44.3 | [这个表格][怎么写]？ | zhège biǎogé / zěnme xiě | this form / how do I fill it in
4-44.4 | [我们小组][开个会]。 | wǒmen xiǎozǔ / kāi ge huì | our group / will have a meeting
4-44.4 | [写一个总结]。 | xiě yí ge zǒngjié | write a summary
4-44.4 | [你收到通知了吗]？ | nǐ shōu dào tōngzhī le ma | did you get the notice
4-44.4 | [我来通知大家]。 | wǒ lái tōngzhī dàjiā | I'll let everyone know

## 45
4-45.1 | [我们][讨论一下]。 | wǒmen / tǎolùn yíxià | let's / talk it over
4-45.1 | [你有什么建议]？ | nǐ yǒu shénme jiànyì | any suggestions
4-45.1 | [我提一个建议]。 | wǒ tí yí ge jiànyì | let me make a suggestion
4-45.2 | [你的看法呢]？ | nǐ de kànfǎ ne | what's your view
4-45.2 | [我反对]。 | wǒ fǎnduì | I'm against it
4-45.2 | [我们][多交流]。 | wǒmen / duō jiāoliú | let's / keep talking
4-45.2 | [他表示同意]。 | tā biǎoshì tóngyì | he said he agrees
4-45.3 | [我有一个想法]。 | wǒ yǒu yí ge xiǎngfǎ | I have an idea
4-45.3 | [我考虑一下]。 | wǒ kǎolǜ yíxià | let me think about it
4-45.3 | [我们][谈谈]。 | wǒmen / tántan | let's / talk
4-45.3 | [很难判断]。 | hěn nán pànduàn | it's hard to say
4-45.4 | [好主意]！ | hǎo zhǔyi | good idea!
4-45.4 | [这个说法][不对]。 | zhège shuōfǎ / bú duì | that way of putting it / isn't right
4-45.4 | [他指出了][一个问题]。 | tā zhǐchū le / yí ge wèntí | he pointed out / a problem
4-45.5 | [重点][是什么]？ | zhòngdiǎn / shì shénme | the main point / what is it
4-45.5 | [你说明一下]。 | nǐ shuōmíng yíxià | explain it
4-45.5 | [他提出了][一个问题]。 | tā tíchū le / yí ge wèntí | he raised / a question
4-45.6 | [情况][怎么样]？ | qíngkuàng / zěnmeyàng | the situation / how is it
4-45.6 | [你刚才][提到]…… | nǐ gāngcái / tídào | you just / mentioned
4-45.6 | [有什么坏处]？ | yǒu shénme huàichù | what's the downside

## 46
4-46.1 | [我们][做了一个调查]。 | wǒmen / zuò le yí ge diàochá | we / ran a survey
4-46.1 | [调查][进行得][怎么样]？ | diàochá / jìnxíng de / zěnmeyàng | the survey / is going / how
4-46.1 | [过程][很长]。 | guòchéng / hěn cháng | the process / is long
4-46.2 | [效果][很好]。 | xiàoguǒ / hěn hǎo | it / worked well
4-46.2 | [没有效果]。 | méiyǒu xiàoguǒ | it didn't work
4-46.2 | [换一个方式]。 | huàn yí ge fāngshì | try another way
4-46.3 | [关键][是什么]？ | guānjiàn / shì shénme | the key / what is it
4-46.3 | [一部分人][不同意]。 | yí bùfen rén / bù tóngyì | some people / disagree
4-46.3 | [这方面][我不懂]。 | zhè fāngmiàn / wǒ bù dǒng | in this area / I don't know much
4-46.4 | [出现了][一个问题]。 | chūxiàn le / yí ge wèntí | there's / a problem
4-46.4 | [引起了][很多问题]。 | yǐnqǐ le / hěn duō wèntí | it caused / lots of problems
4-46.5 | [我们][提供早饭]。 | wǒmen / tígōng zǎofàn | we / provide breakfast
4-46.5 | [通过调查][我们知道了]…… | tōngguò diàochá / wǒmen zhīdào le | through the survey / we learned
4-46.6 | [我们][不断努力]。 | wǒmen / búduàn nǔlì | we / keep working hard
4-46.6 | [我们][得加快一点儿了]。 | wǒmen / děi jiākuài yìdiǎnr le | we / need to speed up a bit
4-46.7 | [这个做法][很好]。 | zhège zuòfǎ / hěn hǎo | this approach / is good
4-46.7 | [要][加强练习]。 | yào / jiāqiáng liànxí | you need / more practice
4-46.8 | [实际上][很复杂]。 | shíjìshang / hěn fùzá | actually / it's complicated
4-46.8 | [起到了][作用]。 | qǐdào le / zuòyòng | it / had an effect

## 47
4-47.1 | [生意][怎么样]？ | shēngyi / zěnmeyàng | business / how's it going
4-47.1 | [竞争][很大]。 | jìngzhēng / hěn dà | the competition / is tough
4-47.1 | [他们][推出了][新的]。 | tāmen / tuīchū le / xīn de | they / launched / a new one
4-47.2 | [他在工厂][工作]。 | tā zài gōngchǎng / gōngzuò | he works / in a factory
4-47.2 | [厂里][缺人]。 | chǎng li / quē rén | the factory / is short of workers
4-47.2 | [我缺钱]。 | wǒ quē qián | I'm short of money
4-47.3 | [这个数字][不对]。 | zhège shùzì / bú duì | this number / is wrong
4-47.3 | [你][算一下]。 | nǐ / suàn yíxià | you / work it out
4-47.3 | [算了]。 | suàn le | forget it
4-47.4 | [增长了][两倍]。 | zēngzhǎng le / liǎng bèi | it grew / by 200% (it tripled)
4-47.4 | [经济][不太好]。 | jīngjì / bú tài hǎo | the economy / isn't great
4-47.5 | [来的人][增加了]。 | lái de rén / zēngjiā le | the people coming / went up
4-47.5 | [数量][太多了]。 | shùliàng / tài duō le | the quantity / is too large
4-47.6 | [人数][减少了]。 | rénshù / jiǎnshǎo le | the number of people / dropped
4-47.6 | [只有少数人][知道]。 | zhǐ yǒu shǎoshù rén / zhīdào | only a few people / know
4-47.7 | [广告][太多了]！ | guǎnggào / tài duō le | ads / way too many!
4-47.7 | [降低费用]。 | jiàngdī fèiyong | cut costs
4-47.8 | [多数人][同意]。 | duōshù rén / tóngyì | most people / agree
4-47.8 | [这样的事][很普遍]。 | zhèyàng de shì / hěn pǔbiàn | this kind of thing / is common

## 48
4-48.1 | [我们要][举办一个晚会]。 | wǒmen yào / jǔbàn yí ge wǎnhuì | we're going to / throw a party
4-48.1 | [在大厅][等你]。 | zài dàtīng / děng nǐ | in the lobby / waiting for you
4-48.1 | [这场比赛][很好看]。 | zhè chǎng bǐsài / hěn hǎokàn | this match / is great
4-48.2 | [比赛][取消了]。 | bǐsài / qǔxiāo le | the match / was called off
4-48.2 | [一切][都很顺利]。 | yíqiè / dōu hěn shùnlì | everything / went smoothly
4-48.2 | [明天][在这儿举行]。 | míngtiān / zài zhèr jǔxíng | tomorrow / it's held here
4-48.3 | [欢迎各位]！ | huānyíng gèwèi | welcome, everyone!
4-48.3 | [谢谢][大家的到来]。 | xièxie / dàjiā de dàolái | thank you / all for coming
4-48.3 | [他点了点头]。 | tā diǎn le diǎn tóu | he nodded
4-48.4 | [请][进入大厅]。 | qǐng / jìnrù dàtīng | please / go into the hall
4-48.4 | [大家][抬头][看这儿]！ | dàjiā / táitóu / kàn zhèr | everyone / look up / over here!
4-48.4 | [我给你们][拍一张]。 | wǒ gěi nǐmen / pāi yì zhāng | let me / take one of you

## 49
4-49.1 | [这个信息][不对]。 | zhège xìnxī / bú duì | this information / is wrong
4-49.1 | [他是][做技术的]。 | tā shì / zuò jìshù de | he / works in tech
4-49.1 | [没有互联网][怎么办]？ | méiyǒu hùliánwǎng / zěnme bàn | without the internet / what would we do
4-49.2 | [打开][这个网页]。 | dǎkāi / zhège wǎngyè | open / this web page
4-49.2 | [你查看一下]。 | nǐ chákàn yíxià | take a look
4-49.2 | [这张图片][很好看]。 | zhè zhāng túpiàn / hěn hǎokàn | this picture / looks nice
4-49.3 | [看视频]。 | kàn shìpín | watch videos
4-49.3 | [暂停一下]！ | zàntíng yíxià | pause it!
4-49.4 | [他还没回复]。 | tā hái méi huífù | he hasn't replied yet
4-49.4 | [给我][发短信]。 | gěi wǒ / fā duǎnxìn | send me / a text
4-49.4 | [网址][是什么]？ | wǎngzhǐ / shì shénme | the web address / what is it
4-49.5 | [有消息吗]？ | yǒu xiāoxi ma | any news
4-49.5 | [这儿][没有信号]。 | zhèr / méiyǒu xìnhào | here / there's no signal
4-49.5 | [电话][打不通]。 | diànhuà / dǎ bu tōng | the call / won't go through
4-49.5 | [转发给我]。 | zhuǎnfā gěi wǒ | forward it to me
4-49.6 | [线上][还是线下]？ | xiànshàng / háishi xiànxià | online / or in person
4-49.6 | [周末][有一个活动]。 | zhōumò / yǒu yí ge huódòng | this weekend / there's an event

## 50
4-50.1 | [我们][去看话剧吧]。 | wǒmen / qù kàn huàjù ba | let's / go see a play
4-50.1 | [他是演员]。 | tā shì yǎnyuán | he's an actor
4-50.1 | [他演得][很好]。 | tā yǎn de / hěn hǎo | he acts / really well
4-50.2 | [演出][几点开始]？ | yǎnchū / jǐ diǎn kāishǐ | the show / what time does it start
4-50.2 | [太精彩了]！ | tài jīngcǎi le | that was amazing!
4-50.2 | [剧院门口][见]。 | jùyuàn ménkǒu / jiàn | at the theater entrance / see you
4-50.3 | [你看过京剧吗]？ | nǐ kàn guo jīngjù ma | have you ever seen Peking opera
4-50.3 | [观众][很多]。 | guānzhòng / hěn duō | the audience / is big
4-50.4 | [这部电视剧][很感人]。 | zhè bù diànshìjù / hěn gǎnrén | this TV series / is moving
4-50.4 | [这部电影][我看哭了]。 | zhè bù diànyǐng / wǒ kàn kū le | this movie / made me cry

## 51
4-51.1 | [我喜欢][这个歌手]。 | wǒ xǐhuan / zhège gēshǒu | I like / this singer
4-51.1 | [唱一首歌]！ | chàng yì shǒu gē | sing a song!
4-51.1 | [这首歌][很好听]。 | zhè shǒu gē / hěn hǎotīng | this song / sounds great
4-51.1 | [去听演唱会]。 | qù tīng yǎnchàng huì | go to a concert
4-51.2 | [你会弹琴吗]？ | nǐ huì tán qín ma | can you play (the piano)
4-51.2 | [他的歌声][很好听]。 | tā de gēshēng / hěn hǎotīng | his singing voice / is lovely
4-51.3 | [我开车的时候][听广播]。 | wǒ kāi chē de shíhou / tīng guǎngbō | when I drive / I listen to the radio
4-51.4 | [我会弹][一点儿钢琴]。 | wǒ huì tán / yìdiǎnr gāngqín | I can play / a little piano
4-51.4 | [现在][流行什么]？ | xiànzài / liúxíng shénme | these days / what's popular
4-51.4 | [这首歌][很流行]。 | zhè shǒu gē / hěn liúxíng | this song / is really popular

## 52
4-52.1 | [你在看][什么小说]？ | nǐ zài kàn / shénme xiǎoshuō | what novel / are you reading
4-52.1 | [他是][很著名的作家]。 | tā shì / hěn zhùmíng de zuòjiā | he's / a very famous writer
4-52.2 | [内容][是什么]？ | nèiróng / shì shénme | the content / what is it (what's it about)
4-52.2 | [我在看杂志]。 | wǒ zài kàn zázhì | I'm reading a magazine
4-52.3 | [作者][是谁]？ | zuòzhě / shì shéi | the author / who is it
4-52.3 | [很有趣]！ | hěn yǒuqù | it's really fun!
4-52.4 | [你猜]！ | nǐ cāi | guess!
4-52.4 | [我每天][写日记]。 | wǒ měi tiān / xiě rìjì | every day I / write in my diary
4-52.4 | [讲一个笑话]。 | jiǎng yí ge xiàohua | tell a joke
4-52.5 | [他是记者]。 | tā shì jìzhě | he's a journalist

## 53
4-53.1 | [我们队][赢了]！ | wǒmen duì / yíng le | our team / won!
4-53.1 | [我是][球迷]。 | wǒ shì / qiúmí | I'm / a big fan
4-53.1 | [你想][加入我们吗]？ | nǐ xiǎng / jiārù wǒmen ma | do you want / to join us
4-53.2 | [我们][输了]。 | wǒmen / shū le | we / lost
4-53.2 | [他是队长]。 | tā shì duìzhǎng | he's the captain
4-53.2 | [周末][打排球]。 | zhōumò / dǎ páiqiú | on weekends / play volleyball
4-53.3 | [打乒乓球]。 | dǎ pīngpāngqiú | play ping-pong
4-53.3 | [我们][打败了他们]！ | wǒmen / dǎbài le tāmen | we / beat them!
4-53.4 | [他得了][一个奖]。 | tā dé le / yí ge jiǎng | he won / a prize
4-53.4 | [最终][我们赢了]。 | zuìzhōng / wǒmen yíng le | in the end / we won
4-53.4 | [奖金][多少]？ | jiǎngjīn / duōshao | the prize money / how much
4-53.5 | [他获奖了]！ | tā huòjiǎng le | he won an award!
4-53.5 | [你参赛吗]？ | nǐ cānsài ma | are you competing
4-53.6 | [我们的球队][很好]。 | wǒmen de qiúduì / hěn hǎo | our team / is good
4-53.6 | [失败了][也没关系]。 | shībài le / yě méi guānxi | if we lose / it's fine
4-53.7 | [他会功夫]！ | tā huì gōngfu | he knows kung fu!
4-53.7 | [这个动作][很难]。 | zhège dòngzuò / hěn nán | this move / is hard
4-53.7 | [他们][很强]。 | tāmen / hěn qiáng | they're / really strong

## 54
4-54.1 | [你的理想][是什么]？ | nǐ de lǐxiǎng / shì shénme | your dream / what is it
4-54.1 | [将来][你想做什么]？ | jiānglái / nǐ xiǎng zuò shénme | in the future / what do you want to do
4-54.1 | [我有信心]！ | wǒ yǒu xìnxīn | I'm confident!
4-54.2 | [我的目标][是]…… | wǒ de mùbiāo / shì | my goal / is
4-54.2 | [继续努力]！ | jìxù nǔlì | keep it up!
4-54.2 | [达到目标了]！ | dádào mùbiāo le | goal reached!
4-54.3 | [别放弃]！ | bié fàngqì | don't give up!
4-54.3 | [有什么困难]？ | yǒu shénme kùnnan | what's the difficulty
4-54.3 | [我的梦想][是]…… | wǒ de mèngxiǎng / shì | my dream / is
4-54.4 | [养成][好习惯]。 | yǎngchéng / hǎo xíguàn | build / good habits
4-54.4 | [我改了]。 | wǒ gǎi le | I've changed it
4-54.4 | [今后][我会注意]。 | jīnhòu / wǒ huì zhùyì | from now on / I'll be careful
4-54.5 | [你的目的][是什么]？ | nǐ de mùdì / shì shénme | your purpose / what is it
4-54.5 | [我想][改变自己]。 | wǒ xiǎng / gǎibiàn zìjǐ | I want / to change myself
4-54.5 | [取得了][好成绩]。 | qǔdé le / hǎo chéngjì | got / good results

## 55
4-55.1 | [我们][找一个律师]。 | wǒmen / zhǎo yí ge lǜshī | let's / get a lawyer
4-55.1 | [法律][不允许]。 | fǎlǜ / bù yǔnxǔ | the law / doesn't allow it
4-55.2 | [我保证]！ | wǒ bǎozhèng | I promise!
4-55.2 | [公司][有规定]。 | gōngsī / yǒu guīdìng | the company / has rules
4-55.2 | [按照规定]…… | ànzhào guīdìng | according to the rules
4-55.3 | [这是][你的责任]。 | zhè shì / nǐ de zérèn | this is / your responsibility
4-55.3 | [坐公共汽车]。 | zuò gōnggòng qìchē | take the bus
4-55.3 | [现在的社会]…… | xiànzài de shèhuì | today's society
4-55.4 | [你需要][一个证明]。 | nǐ xūyào / yí ge zhèngmíng | you need / a certificate
4-55.4 | [还有效吗]？ | hái yǒuxiào ma | is it still valid
4-55.4 | [明天][正式开始]。 | míngtiān / zhèngshì kāishǐ | tomorrow / it officially starts

## 56
4-56.1 | [会议][将在三点][开始]。 | huìyì / jiāng zài sān diǎn / kāishǐ | the meeting / will at three / begin
4-56.1 | [由经理][介绍]。 | yóu jīnglǐ / jièshào | by the manager / presented
4-56.2 | [自明天起]…… | zì míngtiān qǐ | starting tomorrow
4-56.2 | [三天内]。 | sān tiān nèi | within three days
4-56.2 | [禁止入内]。 | jìnzhǐ rùnèi | no entry
4-56.3 | [共五个人]。 | gòng wǔ ge rén | five people in total
4-56.3 | [分为][两天]。 | fēnwéi / liǎng tiān | split into / two days
4-56.3 | [为大家][服务]。 | wèi dàjiā / fúwù | for everyone / at your service
4-56.4 | [仅][一天]。 | jǐn / yì tiān | only / one day
4-56.4 | [用于学习]。 | yòngyú xuéxí | for study use
4-56.5 | [这是][最好的饭店之一]。 | zhè shì / zuì hǎo de fàndiàn zhī yī | this is / one of the best restaurants
4-56.5 | [作为学生]…… | zuòwéi xuésheng | as a student
4-56.6 | [这是][用来做什么的]？ | zhè shì / yònglái zuò shénme de | this is / used for what
4-56.6 | [既好看][又便宜]。 | jì hǎokàn / yòu piányi | both nice-looking / and cheap
4-56.7 | [这叫作][什么]？ | zhè jiàozuò / shénme | this is called / what
4-56.8 | [仅仅][一天]！ | jǐnjǐn / yì tiān | just / one day!
4-56.8 | [低于][六十分]。 | dīyú / liùshí fēn | below / sixty points
