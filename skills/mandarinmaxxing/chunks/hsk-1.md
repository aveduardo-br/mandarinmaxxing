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
1-11.2 | [你今天][很早]！ | nǐ jīntiān / hěn zǎo | today you're / early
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
