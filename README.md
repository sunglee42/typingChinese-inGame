# Why?  
Because some games do not support using Chinese in chat rooms.  
I don't know why, maybe it's wrong setting?  
But we can use this "method" to made it work.  

# How to use?  
Step 1:
Download ```Python``` from Microsoft Store (most easy way).  
https://apps.microsoft.com/detail/9pnrbtzxmb4z  

Step 2:  
Open ```big5_decimal.py``` (if ask, make sure open by Python).  

Step 3:  
Type the Chinese words you want to use (can be multiple words).  
Press ```Enter``` to submit and program will output an array.
likes ```[46809]``` or  ```[42148, 42213]```  
(it will have 5 digits for one word)  

Step 4:  
Press ```Alt``` + ```the code you just converted``` (one word, one times)  
When you release ```Alt```, you can type one Chinese word  

Congratulations 🎉  

# TODO  
maybe website?  
I always open browser on my second monitor...  

## 網頁版

用電腦或手機瀏覽器開啟 `index.html`，貼上文字後按「轉換字碼」。結果依原文順序逐字顯示，每頁最多 60 個字元，「複製全部」會複製所有頁面的結果。英文與空白顯示單位元組十進位值，無 Big5 對應碼的字元會標示出來。轉換在瀏覽器內完成。

若要用本機伺服器開發，在專案目錄執行 `python3 -m http.server 8000`。靜態部署時一併提供 index.html、style.css、app.js 和 big5-map.js。
