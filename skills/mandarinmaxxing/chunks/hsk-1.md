# HSK 1 chunks

Ready-made useful phrases, keyed by block id (level-lesson.block, as in `web/data`). One line per chunk:
`block id | Hanzi | pinyin | English gloss`. The Hanzi marks its blocks of meaning in brackets, with the punctuation
outside; the pinyin and the gloss give one entry per block, split by ` / `, the pinyin as said (不 and 一 with their
tone change). A block of meaning that holds a word of the chunk's own map block is the one shown lit.
A map block gets only the chunks its words make naturally, and may have none. A `## NN` heading means the lesson
is covered: course.py gives its parts these chunks and no others. `tools/build_data.py` copies them into
`web/data/hsk-1.js`; `tools/check_anchors.py 1` checks their words and lines the pinyin up with the Hanzi.
Not yet read by a native speaker.


## 01
1-1.1 | [谢谢]，[再见]！ | xièxie / zàijiàn | thanks / bye
1-1.2 | [谢谢]！— [不客气]。 | xièxie / bú kèqi | thank you / you're welcome
1-1.2 | [对不起]！— [没关系]。 | duìbuqǐ / méi guānxi | sorry / that's all right
1-1.3 | [您好]！ | nín hǎo | hello (to sir or madam)
1-1.3 | [对不起]！— [没事]。 | duìbuqǐ / méishì | sorry / no problem

## 02
1-2.1 | [我要][茶]。 | wǒ yào / chá | I want / tea (can be swapped)
1-2.2 | [你要茶吗]？— [不要]，[谢谢]。 | nǐ yào chá ma / bú yào / xièxie | do you want tea / no / thanks
1-2.3 | [请][喝茶]。 | qǐng / hē chá | please / have some tea
1-2.3 | [我要][吃饭]。 | wǒ yào / chī fàn | I want / to eat
1-2.4 | [我想][喝水]。 | wǒ xiǎng / hē shuǐ | I'd like / to drink water
1-2.4 | [我喜欢][做饭]。 | wǒ xǐhuan / zuò fàn | I like / cooking

## 03
1-3.1 | [请问]，[你叫什么名字]？ | qǐngwèn / nǐ jiào shénme míngzi | excuse me / what's your name
1-3.1 | [我叫][Ana]。 | wǒ jiào / Ana | my name is / Ana (the name can be swapped)
1-3.2 | [你是Ana吗]？— [是]。 | nǐ shì Ana ma / shì | are you Ana / yes
1-3.2 | [她叫什么名字]？ | tā jiào shénme míngzi | what's her name
1-3.3 | [他是谁]？ | tā shì shéi | who is he
1-3.3 | [我也][喜欢喝茶]。 | wǒ yě / xǐhuan hē chá | I also / like tea

## 04
1-4.1 | [你是中国人吗]？ | nǐ shì Zhōngguó rén ma | are you Chinese
1-4.1 | [我在][中国]。 | wǒ zài / Zhōngguó | I'm in / China
1-4.1 | [我不是][中国人]。 | wǒ bú shì / Zhōngguó rén | I'm not / Chinese
1-4.2 | [你是][哪国人]？ | nǐ shì / nǎ guó rén | you are / from which country
1-4.2 | [我想][去中国]。 | wǒ xiǎng / qù Zhōngguó | I'd like / to go to China
1-4.3 | [你在][哪儿]？ | nǐ zài / nǎr | you are / where
1-4.3 | [你今天][去哪儿]？ | nǐ jīntiān / qù nǎr | today, you / are going where
1-4.3 | [你说][什么]？ | nǐ shuō / shénme | you said / what
1-4.4 | [你会说中文吗]？— [不会]。 | nǐ huì shuō Zhōngwén ma / bú huì | can you speak Chinese / no, I can't
1-4.4 | [我明天][去中国]。 | wǒ míngtiān / qù Zhōngguó | tomorrow I / go to China
1-4.5 | [他会说][汉语]。 | tā huì shuō / Hànyǔ | he can speak / Chinese
1-4.5 | [你昨天][在哪儿]？ | nǐ zuótiān / zài nǎr | yesterday you / were where

## 05
1-5.1 | [这是][我朋友]。 | zhè shì / wǒ péngyou | this is / my friend
1-5.1 | [那是][你的茶吗]？ | nà shì / nǐ de chá ma | is that / your tea
1-5.2 | [认识你][很高兴]。 | rènshi nǐ / hěn gāoxìng | meeting you / is a pleasure
1-5.2 | [你认识他吗]？ | nǐ rènshi tā ma | do you know him
1-5.3 | [我喜欢喝茶]，[你呢]？ | wǒ xǐhuan hē chá / nǐ ne | I like tea / and you
1-5.3 | [先生]，[您要茶吗]？ | xiānsheng / nín yào chá ma | sir / would you like tea
1-5.4 | [我们][是朋友]。 | wǒmen / shì péngyou | we / are friends
1-5.4 | [你们好]！ | nǐmen hǎo | hello, everyone
1-5.5 | [他们][都是][我的朋友]。 | tāmen / dōu shì / wǒ de péngyou | they / are all / my friends

## 06
1-6.1 | [他几岁]？— [他十岁]。 | tā jǐ suì / tā shí suì | how old is he / he's ten
1-6.2 | [我][二十五岁]。 | wǒ / èrshíwǔ suì | I'm / twenty-five
1-6.4 | [你今年][多大了]？ | nǐ jīnnián / duō dà le | this year you / are how old
1-6.4 | [我今年][三十岁]。 | wǒ jīnnián / sānshí suì | this year I / am thirty

## 07
1-7.1 | [这是][我爸爸]。 | zhè shì / wǒ bàba | this is / my dad
1-7.1 | [你妈妈][在家吗]？ | nǐ māma / zài jiā ma | your mom / is she home
1-7.2 | [你家][有几口人]？ | nǐ jiā / yǒu jǐ kǒu rén | your family / has how many people
1-7.2 | [你有中文名字吗]？— [没有]。 | nǐ yǒu Zhōngwén míngzi ma / méiyǒu | do you have a Chinese name / no
1-7.3 | [我有][一个哥哥][和一个妹妹]。 | wǒ yǒu / yí ge gēge / hé yí ge mèimei | I have / an older brother / and a younger sister
1-7.4 | [我爱][我的家人]。 | wǒ ài / wǒ de jiārén | I love / my family
1-7.4 | [你有弟弟吗]？ | nǐ yǒu dìdi ma | do you have a younger brother

## 08
1-8.1 | [喂]，[你好]！ | wèi / nǐ hǎo | hello? (on the phone) / hi
1-8.1 | [喂]？[你在哪儿]？ | wèi / nǐ zài nǎr | hello? / where are you
1-8.1 | [这是][我的电话]。 | zhè shì / wǒ de diànhuà | this is / my phone number
1-8.2 | [我给你][打电话]。 | wǒ gěi nǐ / dǎ diànhuà | I'll / call you
1-8.2 | [我的手机][在哪儿]？ | wǒ de shǒujī / zài nǎr | my phone / where is it
1-8.2 | [你明天][给妈妈打电话]。 | nǐ míngtiān / gěi māma dǎ diànhuà | tomorrow you / call mom
1-8.2 | [你有][他的手机吗]？ | nǐ yǒu / tā de shǒujī ma | do you have / his cell number

## 09
1-9.1 | [你有孩子吗]？ | nǐ yǒu háizi ma | do you have kids
1-9.1 | [我有][两个孩子]。 | wǒ yǒu / liǎng ge háizi | I have / two kids
1-9.1 | [他是男的吗]？ | tā shì nán de ma | is it a boy (a man)
1-9.2 | [小朋友]，[你几岁了]？ | xiǎopéngyǒu / nǐ jǐ suì le | little one / how old are you
1-9.2 | [我家有][一只狗]。 | wǒ jiā yǒu / yì zhī gǒu | at home we have / a dog
1-9.2 | [她是女的]。 | tā shì nǚ de | it's a girl (a woman)
1-9.3 | [它叫什么名字]？ | tā jiào shénme míngzi | what's its name
1-9.3 | [这是][我儿子]。 | zhè shì / wǒ érzi | this is / my son
1-9.3 | [你有女朋友吗]？ | nǐ yǒu nǚpéngyou ma | do you have a girlfriend
1-9.3 | [我喜欢猫]，[你呢]？ | wǒ xǐhuan māo / nǐ ne | I like cats / and you
1-9.4 | [这是][我女儿]。 | zhè shì / wǒ nǚ'ér | this is / my daughter
1-9.4 | [她有男朋友吗]？ | tā yǒu nánpéngyou ma | does she have a boyfriend
1-9.4 | [它们][都很小]。 | tāmen / dōu hěn xiǎo | they (the animals) / are all little

## 10
1-10.1 | [今天][星期几]？ | jīntiān / xīngqī jǐ | today / what day of the week
1-10.1 | [今天][几月几号]？ | jīntiān / jǐ yuè jǐ hào | today / what's the date
1-10.1 | [明天][五月一号]。 | míngtiān / wǔ yuè yī hào | tomorrow / is May 1st
1-10.2 | [星期天][你在家吗]？ | xīngqītiān / nǐ zài jiā ma | on Sunday / are you home
1-10.2 | [这是][我在中国的第一天]。 | zhè shì / wǒ zài Zhōngguó de dì yī tiān | this is / my first day in China
1-10.3 | [明年][我想去中国]。 | míngnián / wǒ xiǎng qù Zhōngguó | next year / I'd like to go to China
1-10.3 | [我在中国][两年了]。 | wǒ zài Zhōngguó / liǎng nián le | I've been in China / for two years
1-10.4 | [我去年][在中国]。 | wǒ qùnián / zài Zhōngguó | last year I / was in China
1-10.4 | [星期日][我不在家]。 | xīngqīrì / wǒ bú zài jiā | on Sunday / I'm not home

## 11
1-11.1 | [现在][几点]？ | xiànzài / jǐ diǎn | now / what time is it
1-11.1 | [现在][三点半]。 | xiànzài / sān diǎn bàn | it's now / half past three
1-11.2 | [你几点][起床]？ | nǐ jǐ diǎn / qǐchuáng | what time do you / get up
1-11.2 | [你今天][很早啊]！ | nǐ jīntiān / hěn zǎo a | today you're / so early!
1-11.2 | [上午][你在家吗]？ | shàngwǔ / nǐ zài jiā ma | in the morning / are you home
1-11.3 | [你什么时候][去中国]？ | nǐ shénme shíhou / qù Zhōngguó | when are you / going to China
1-11.3 | [很晚了]。 | hěn wǎn le | it's late
1-11.3 | [下午][我不在家]。 | xiàwǔ / wǒ bú zài jiā | in the afternoon / I'm not home
1-11.4 | [你有时间吗]？ | nǐ yǒu shíjiān ma | do you have time
1-11.4 | [我没有时间]。 | wǒ méiyǒu shíjiān | I don't have time
1-11.4 | [早上好]！ | zǎoshang hǎo | good morning
1-11.5 | [现在][八点十分]。 | xiànzài / bā diǎn shí fēn | it's now / ten past eight
1-11.5 | [中午][你吃什么]？ | zhōngwǔ / nǐ chī shénme | at noon / what are you eating
1-11.6 | [我想][休息]。 | wǒ xiǎng / xiūxi | I'd like / to rest
1-11.6 | [我晚上][十一点睡觉]。 | wǒ wǎnshang / shíyī diǎn shuìjiào | at night I / go to bed at eleven
1-11.6 | [我睡了][八个小时]。 | wǒ shuì le / bā ge xiǎoshí | I slept / eight hours
1-11.7 | [我想休息][十分钟]。 | wǒ xiǎng xiūxi / shí fēnzhōng | I'd like to rest / ten minutes
1-11.7 | [我白天][不在家]。 | wǒ báitiān / bú zài jiā | during the day I'm / not home

## 12
1-12.1 | [你早饭][吃什么]？ | nǐ zǎofàn / chī shénme | for breakfast you / eat what
1-12.1 | [我要][一个鸡蛋]。 | wǒ yào / yí ge jīdàn | I want / an egg
1-12.1 | [你喝牛奶吗]？ | nǐ hē niúnǎi ma | do you drink milk
1-12.1 | [我吃面包]，[喝牛奶]。 | wǒ chī miànbāo / hē niúnǎi | I have bread / and drink milk
1-12.2 | [这个菜][很好吃]！ | zhège cài / hěn hǎochī | this dish / is delicious
1-12.2 | [好吃吗]？ | hǎochī ma | is it good
1-12.2 | [我午饭][吃面条儿]。 | wǒ wǔfàn / chī miàntiáor | for lunch I / have noodles
1-12.3 | [晚饭][吃什么]？ | wǎnfàn / chī shénme | dinner / what are we eating
1-12.3 | [我喜欢][吃饺子]。 | wǒ xǐhuan / chī jiǎozi | I like / eating dumplings
1-12.3 | [今天晚饭][我做]。 | jīntiān wǎnfàn / wǒ zuò | dinner today / I'll make it
1-12.4 | [我们去饭店][吃饭吗]？ | wǒmen qù fàndiàn / chī fàn ma | shall we go to a restaurant / to eat
1-12.4 | [你喜欢吃水果吗]？ | nǐ xǐhuan chī shuǐguǒ ma | do you like fruit
1-12.4 | [我要米饭]。 | wǒ yào mǐfàn | I want rice
1-12.5 | [我要][两个包子]。 | wǒ yào / liǎng ge bāozi | I want / two steamed buns
1-12.5 | [这是][你的杯子吗]？ | zhè shì / nǐ de bēizi ma | is this / your cup
1-12.5 | [你要苹果吗]？ | nǐ yào píngguǒ ma | do you want an apple

## 13
1-13.1 | [你想买什么]？ | nǐ xiǎng mǎi shénme | what would you like to buy
1-13.1 | [我去][买东西]。 | wǒ qù / mǎi dōngxi | I'm going / shopping
1-13.1 | [这个店][很好]。 | zhège diàn / hěn hǎo | this shop / is good
1-13.2 | [多少钱]？ | duōshao qián | how much is it
1-13.2 | [太贵了]！ | tài guì le | too expensive
1-13.2 | [这个][十块钱]。 | zhège / shí kuài qián | this one / is ten kuai
1-13.3 | [可以便宜一点儿吗]？ | kěyǐ piányi yìdiǎnr ma | can you make it a bit cheaper
1-13.3 | [有便宜一点儿的吗]？ | yǒu piányi yìdiǎnr de ma | is there a cheaper one
1-13.3 | [可以]，[可以]！ | kěyǐ / kěyǐ | sure / sure
1-13.4 | [一百块][可以吗]？ | yìbǎi kuài / kěyǐ ma | a hundred kuai / is that OK
1-13.4 | [两千元]。 | liǎngqiān yuán | two thousand yuan
1-13.5 | [你们卖茶吗]？ | nǐmen mài chá ma | do you sell tea
1-13.5 | [还要什么]？ | hái yào shénme | anything else
1-13.5 | [我还想][买水]。 | wǒ hái xiǎng / mǎi shuǐ | I'd also like / to buy water
1-13.6 | [有点儿贵]。 | yǒudiǎnr guì | it's a bit expensive
1-13.6 | [我们][一人一半]。 | wǒmen / yì rén yíbàn | let's / go halves
1-13.7 | [我去超市]，[你要什么]？ | wǒ qù chāoshì / nǐ yào shénme | I'm going to the supermarket / what do you need
1-13.7 | [书店][在哪儿]？ | shūdiàn / zài nǎr | the bookstore / where is it
1-13.7 | [这个][太少了]！ | zhège / tài shǎo le | this / is too little

## 14
1-14.1 | [我要][这件衣服]。 | wǒ yào / zhè jiàn yīfu | I'll take / this piece of clothing
1-14.1 | [你的衣服][很多]！ | nǐ de yīfu / hěn duō | your clothes / are many
1-14.2 | [你今天][穿什么]？ | nǐ jīntiān / chuān shénme | today you're / wearing what
1-14.2 | [我穿这个]。 | wǒ chuān zhège | I'll wear this one
1-14.2 | [这些][都是我的]。 | zhèxiē / dōu shì wǒ de | these / are all mine
1-14.3 | [很好看]！ | hěn hǎokàn | it looks great
1-14.3 | [这件衣服][好看吗]？ | zhè jiàn yīfu / hǎokàn ma | this piece of clothing / does it look good
1-14.3 | [我要那个]。 | wǒ yào nàge | I want that one
1-14.3 | [那些][都很好看]。 | nàxiē / dōu hěn hǎokàn | those / all look good
1-14.4 | [这是新的吗]？ | zhè shì xīn de ma | is this new
1-14.4 | [你今天][很漂亮]！ | nǐ jīntiān / hěn piàoliang | today you / look beautiful
1-14.4 | [我想要][一些新衣服]。 | wǒ xiǎng yào / yìxiē xīn yīfu | I'd like / some new clothes
1-14.5 | [你要哪个]？ | nǐ yào nǎge | which one do you want
1-14.5 | [哪个好看]？ | nǎge hǎokàn | which one looks better
1-14.5 | [哪些是你的]？ | nǎxiē shì nǐ de | which ones are yours

## 15
1-15.1 | [你住在哪儿]？ | nǐ zhù zài nǎr | where do you live
1-15.1 | [我住这儿]。 | wǒ zhù zhèr | I live here
1-15.1 | [这是][我的房间]。 | zhè shì / wǒ de fángjiān | this is / my room
1-15.2 | [你找什么]？ | nǐ zhǎo shénme | what are you looking for
1-15.2 | [你找谁]？ | nǐ zhǎo shéi | who are you looking for
1-15.2 | [我在房间里]。 | wǒ zài fángjiān li | I'm in my room
1-15.2 | [你在那儿吗]？ | nǐ zài nàr ma | are you there
1-15.3 | [在桌子上]。 | zài zhuōzi shang | on the table
1-15.3 | [你在哪里]？ | nǐ zài nǎlǐ | where are you
1-15.4 | [这里有人吗]？ | zhèlǐ yǒu rén ma | is this seat taken
1-15.4 | [在这里]！ | zài zhèlǐ | it's here
1-15.5 | [在前边]。 | zài qiánbian | it's in front
1-15.5 | [他在那里]。 | tā zài nàlǐ | he's over there
1-15.6 | [这边请]。 | zhèbiān qǐng | this way, please
1-15.6 | [我在外边]。 | wǒ zài wàibian | I'm outside
1-15.7 | [在那边]。 | zài nàbiān | over there
1-15.7 | [在你后边]！ | zài nǐ hòubian | it's behind you

## 16
1-16.1 | [你来吧]！ | nǐ lái ba | come on over
1-16.1 | [我回家了]。 | wǒ huí jiā le | I'm heading home
1-16.1 | [你明天回家吗]？ | nǐ míngtiān huí jiā ma | are you going home tomorrow
1-16.1 | [好吧]，[我来]。 | hǎo ba / wǒ lái | all right / I'll come
1-16.2 | [你会开车吗]？ | nǐ huì kāichē ma | can you drive
1-16.2 | [我开车][去]。 | wǒ kāichē / qù | I'll drive / there
1-16.2 | [这是][你的车吗]？ | zhè shì / nǐ de chē ma | is this / your car
1-16.3 | [你怎么去]？ | nǐ zěnme qù | how are you getting there
1-16.3 | [我坐火车去]。 | wǒ zuò huǒchē qù | I'm going by train
1-16.3 | [请坐]！ | qǐng zuò | please, have a seat
1-16.4 | [你到了吗]？ | nǐ dào le ma | are you there yet
1-16.4 | [我们坐出租车吧]。 | wǒmen zuò chūzūchē ba | let's take a taxi
1-16.4 | [我坐飞机去]。 | wǒ zuò fēijī qù | I'm flying
1-16.4 | [我到家了]。 | wǒ dào jiā le | I'm home

## 17
1-17.1 | [你看电视吗]？ | nǐ kàn diànshì ma | do you watch TV
1-17.1 | [大家好]！ | dàjiā hǎo | hi, everyone
1-17.1 | [我看看]。 | wǒ kànkan | let me see
1-17.2 | [你喜欢听歌吗]？ | nǐ xǐhuan tīng gē ma | do you like listening to music
1-17.2 | [很好听]！ | hěn hǎotīng | it sounds great
1-17.2 | [我喜欢][唱歌]。 | wǒ xǐhuan / chàng gē | I like / singing
1-17.3 | [好玩儿吗]？ | hǎowánr ma | was it fun
1-17.3 | [明天见]！ | míngtiān jiàn | see you tomorrow
1-17.3 | [我们去玩]！ | wǒmen qù wán | we're going out to have fun
1-17.4 | [你在做什么]？— [我正在看电影]。 | nǐ zài zuò shénme / wǒ zhèngzài kàn diànyǐng | what are you doing / I'm watching a movie
1-17.4 | [我们去电影院吗]？ | wǒmen qù diànyǐngyuàn ma | shall we go to the movies
1-17.5 | [我听见了]。 | wǒ tīngjiàn le | I heard it
1-17.5 | [请不要说话]。 | qǐng bú yào shuōhuà | please don't talk
1-17.6 | [你看见他了吗]？ | nǐ kànjiàn tā le ma | did you see him
1-17.6 | [不要看了]！ | bú yào kàn le | stop watching

## 18
1-18.1 | [今天天气][怎么样]？ | jīntiān tiānqì / zěnmeyàng | today's weather / how is it
1-18.1 | [很冷]！ | hěn lěng | it's cold
1-18.1 | [你怎么样]？ | nǐ zěnmeyàng | how are you doing
1-18.2 | [今天][非常热]。 | jīntiān / fēicháng rè | today / it's really hot
1-18.2 | [明天有雨]。 | míngtiān yǒu yǔ | it'll rain tomorrow
1-18.3 | [下雨了]！ | xià yǔ le | it's raining
1-18.3 | [真冷]！ | zhēn lěng | it's so cold
1-18.3 | [雪][很大]。 | xuě / hěn dà | the snow / is heavy
1-18.3 | [你真好]！ | nǐ zhēn hǎo | you're so kind

## 19
1-19.1 | [我想学中文]。 | wǒ xiǎng xué Zhōngwén | I want to learn Chinese
1-19.1 | [这个字][你会写吗]？ | zhège zì / nǐ huì xiě ma | this character / can you write it
1-19.1 | [你会写][你的名字吗]？ | nǐ huì xiě / nǐ de míngzi ma | can you write / your name
1-19.2 | [这本书][很好]。 | zhè běn shū / hěn hǎo | this book / is good
1-19.2 | [请读][这个字]。 | qǐng dú / zhège zì | please read / this character
1-19.3 | [我问你一个问题]，[好吗]？ | wǒ wèn nǐ yí ge wèntí / hǎo ma | let me ask you a question / OK?
1-19.3 | [没问题]！ | méi wèntí | no problem
1-19.3 | [你在哪儿][学习]？ | nǐ zài nǎr / xuéxí | where do you / study
1-19.4 | [请再说一下]。 | qǐng zài shuō yíxià | please say it again
1-19.4 | [对]，[对]！ | duì / duì | right / right
1-19.4 | [我问一下]。 | wǒ wèn yíxià | let me ask
1-19.4 | [对不对]？ | duì bu duì | right or not
1-19.5 | [我不知道]。 | wǒ bù zhīdào | I don't know
1-19.5 | [你知道吗]？ | nǐ zhīdào ma | do you know
1-19.5 | [我喜欢][写汉字]。 | wǒ xǐhuan / xiě Hànzì | I like / writing Chinese characters
1-19.5 | [他在中国读书]。 | tā zài Zhōngguó dúshū | he studies in China

## 20
1-20.1 | [你是学生吗]？ | nǐ shì xuésheng ma | are you a student
1-20.1 | [老师好]！ | lǎoshī hǎo | hello, teacher
1-20.1 | [我们学校][很大]。 | wǒmen xuéxiào / hěn dà | our school / is big
1-20.2 | [我们是同学]。 | wǒmen shì tóngxué | we're classmates
1-20.2 | [今天上课吗]？ | jīntiān shàngkè ma | is there class today
1-20.2 | [今天没有课]。 | jīntiān méiyǒu kè | there's no class today
1-20.3 | [下课了]！ | xiàkè le | class is over
1-20.3 | [我是大学生]。 | wǒ shì dàxuéshēng | I'm a college student
1-20.3 | [你在哪个大学]？ | nǐ zài nǎge dàxué | which university are you at
1-20.4 | [他是中学生]。 | tā shì zhōngxuéshēng | he's in secondary school (middle or high)
1-20.4 | [有些同学][不喜欢上学]。 | yǒuxiē tóngxué / bù xǐhuan shàngxué | some classmates / don't like school
1-20.5 | [我妹妹][是小学生]。 | wǒ mèimei / shì xiǎoxuéshēng | my little sister / is in primary school
1-20.5 | [有的老师][很好]。 | yǒude lǎoshī / hěn hǎo | some teachers / are great

## 21
1-21.1 | [你做什么工作]？ | nǐ zuò shénme gōngzuò | what do you do for work
1-21.1 | [我在公司工作]。 | wǒ zài gōngsī gōngzuò | I work at a company
1-21.1 | [你忙吗]？— [很忙]。 | nǐ máng ma / hěn máng | are you busy / very
1-21.2 | [你今天上班吗]？ | nǐ jīntiān shàngbān ma | are you working today
1-21.2 | [我有事]。 | wǒ yǒu shì | I've got something on
1-21.2 | [你明天能去吗]？ | nǐ míngtiān néng qù ma | can you go tomorrow
1-21.2 | [没事]，[我能做]。 | méishì / wǒ néng zuò | no problem / I can do it
1-21.3 | [你下班了吗]？ | nǐ xiàbān le ma | are you off work yet
1-21.3 | [我下班了]！ | wǒ xiàbān le | I'm off work
1-21.3 | [我的电脑][在公司]。 | wǒ de diànnǎo / zài gōngsī | my computer / is at the office

## 22
1-22.1 | [你去看病吗]？ | nǐ qù kànbìng ma | are you going to see a doctor
1-22.1 | [你的病][好了吗]？ | nǐ de bìng / hǎo le ma | your illness / is it better
1-22.1 | [她是医生]。 | tā shì yīshēng | she's a doctor
1-22.2 | [我生病了]。 | wǒ shēngbìng le | I'm sick
1-22.2 | [你生病了吗]？ | nǐ shēngbìng le ma | are you sick
1-22.2 | [我们去医院]，[好吗]？ | wǒmen qù yīyuàn / hǎo ma | let's go to the hospital / OK?
1-22.2 | [我觉得][我生病了]。 | wǒ juéde / wǒ shēngbìng le | I think / I'm getting sick
