// 歌名搜尋用的繁簡對照，兩行的字要一一對應；歌名出現新的繁體字時在這裡補上
const traditional = '愛裡裏恆願們懷樹著時結漸滿從來穌屬靈爭戰勝禱於難離開風賜給見獻樂話悅單隨腳這樣為尋遠頭榮讚聖國寶聽聲歡頌憐憫義會無萬歲應許護與雙淚淨潔憂憑讓親誰飛鷹陽陰復興燈賞體傳報應壞變';
const simplified = '爱里里恒愿们怀树着时结渐满从来稣属灵争战胜祷于难离开风赐给见献乐话悦单随脚这样为寻远头荣赞圣国宝听声欢颂怜悯义会无万岁应许护与双泪净洁忧凭让亲谁飞鹰阳阴复兴灯赏体传报应坏变';

export const toSimplified = new Map([...traditional].map((char, position) => [char, [...simplified][position]]));
