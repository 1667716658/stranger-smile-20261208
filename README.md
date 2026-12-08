# Stranger Smile Entry

一个使用 Node.js 标准库的小入口程序。运行 `main.ts` 后，它会把一句关于陌生小狗的温暖短句写入输出目录的 `entry.txt`。

默认输出目录为 `/output`；也可以通过环境变量 `MAKEFUN_OUTPUT_DIR` 指定其他目录。

```bash
node main.ts
# 或
MAKEFUN_OUTPUT_DIR=./output node main.ts
```




