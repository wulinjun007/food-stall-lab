import json
import time
import urllib.request

request_data = {
    "model": "qwen3:4b",
    "stream": False,
    "think": False,
    "options": {"temperature": 0},
    "format": "json",
    "messages": [
        {"role": "user", "content": "这是虚构餐饮样本：每份售价25元，食材9元，包装1元，配送2元，损耗1元；每天固定成本360元。请计算单份贡献和每日保本销量，仅返回JSON：{\"contribution\":数字,\"breakeven_quantity\":数字}。"}
    ],
}
request = urllib.request.Request(
    "http://127.0.0.1:11434/api/chat",
    data=json.dumps(request_data, ensure_ascii=False).encode(),
    headers={"Content-Type": "application/json"},
)
start = time.monotonic()
with urllib.request.urlopen(request, timeout=180) as response:
    data = json.load(response)
elapsed = time.monotonic() - start
result = {"elapsed_seconds": round(elapsed, 2), "response": data}
print(json.dumps(result, ensure_ascii=False, indent=2))
