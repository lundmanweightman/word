export interface Word {
  word: string;
  translation: string;
  unit: string;
  sentence?: string;
}

export const wordData: Word[] = [
  // Unit 1: Animals
  { word: "animal", translation: "动物", unit: "Unit 1" },
  { word: "panda", translation: "大熊猫", unit: "Unit 1" },
  { word: "elephant", translation: "象", unit: "Unit 1" },
  { word: "bear", translation: "熊", unit: "Unit 1" },
  { word: "giraffe", translation: "长颈鹿", unit: "Unit 1" },
  { word: "monkey", translation: "猴", unit: "Unit 1" },
  { word: "tiger", translation: "老虎", unit: "Unit 1" },
  { word: "zebra", translation: "斑马", unit: "Unit 1" },
  { word: "lion", translation: "狮子", unit: "Unit 1" },
  { word: "strong", translation: "强壮的", unit: "Unit 1" },
  
  // Unit 2: Body Parts
  { word: "body", translation: "身体", unit: "Unit 2" },
  { word: "head", translation: "头", unit: "Unit 2" },
  { word: "eye", translation: "眼睛", unit: "Unit 2" },
  { word: "ear", translation: "耳朵", unit: "Unit 2" },
  { word: "mouth", translation: "嘴", unit: "Unit 2" },
  { word: "nose", translation: "鼻子", unit: "Unit 2" },
  { word: "hand", translation: "手", unit: "Unit 2" },
  { word: "arm", translation: "手臂", unit: "Unit 2" },
  { word: "leg", translation: "腿", unit: "Unit 2" },
  { word: "foot", translation: "脚", unit: "Unit 2" },

  // Unit 3: Food
  { word: "yummy", translation: "美味的", unit: "Unit 3" },
  { word: "food", translation: "食物", unit: "Unit 3" },
  { word: "strawberry", translation: "草莓", unit: "Unit 3" },
  { word: "tomato", translation: "番茄", unit: "Unit 3" },
  { word: "noodles", translation: "面条", unit: "Unit 3" },
  { word: "carrot", translation: "胡萝卜", unit: "Unit 3" },
  { word: "chicken", translation: "鸡肉", unit: "Unit 3" },
  { word: "fish", translation: "鱼", unit: "Unit 3" },
  { word: "rice", translation: "米饭", unit: "Unit 3" },
  { word: "fruit", translation: "水果", unit: "Unit 3" },

  // Unit 4: Hobbies & Learning
  { word: "hobby", translation: "业余爱好", unit: "Unit 4" },
  { word: "swim", translation: "游泳", unit: "Unit 4" },
  { word: "learn", translation: "学习", unit: "Unit 4" },
  { word: "plant", translation: "植物", unit: "Unit 4" },
  { word: "question", translation: "问题", unit: "Unit 4" },
  { word: "watch", translation: "观察", unit: "Unit 4" },
  { word: "interesting", translation: "有趣的", unit: "Unit 4" },
  { word: "skate", translation: "滑冰", unit: "Unit 4" },

  // Unit 5: Time & Subjects
  { word: "clock", translation: "时钟", unit: "Unit 5" },
  { word: "dinner", translation: "正餐", unit: "Unit 5" },
  { word: "maths", translation: "数学", unit: "Unit 5" },
  { word: "science", translation: "科学", unit: "Unit 5" },
  { word: "subject", translation: "学科", unit: "Unit 5" },
  { word: "teach", translation: "教", unit: "Unit 5" },

  // Unit 6: Days & Activities
  { word: "Monday", translation: "星期一", unit: "Unit 6" },
  { word: "Friday", translation: "星期五", unit: "Unit 6" },
  { word: "Sunday", translation: "星期日", unit: "Unit 6" },
  { word: "park", translation: "公园", unit: "Unit 6" },
  { word: "visit", translation: "看望", unit: "Unit 6" },
  { word: "lesson", translation: "课", unit: "Unit 6" },
  { word: "basketball", translation: "篮球", unit: "Unit 6" },
  { word: "music", translation: "音乐", unit: "Unit 6" },
];
