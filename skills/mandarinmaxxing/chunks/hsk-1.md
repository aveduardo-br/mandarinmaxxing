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
