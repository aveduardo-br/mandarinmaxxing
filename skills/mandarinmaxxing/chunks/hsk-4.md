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
4-3.4 | [你能][给我一个例子吗]？ | nǐ néng / gěi wǒ yí ge lìzi ma | can you / give me an example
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
4-4.2 | [全部][多少钱]？ | quánbù / duōshao qián | all of it / how much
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

