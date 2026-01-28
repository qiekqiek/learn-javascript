// 定义一个对象,模拟一篇Obsidian笔记
let note = {
    title:"学习 JavaScript",
    content:"这是一篇关于代码的笔记",
    tags:["#学习","#Obsidian","#JS"],
    isFavorite: true,

    //对象里甚至可以有函数(这叫方法)
    read: function() {
        console.log("正在阅读: " + this.title);
    }
}

// 1. 获取属性
console.log("笔记标题: " + note.title);
console.log("包含标签：" + note.tags[0]);// 拿第一个标签

// 2. 修改属性
note.content = "内容已经修改";
console.log("新" + note.content);

// 3. dnysfhfa 
note.read();