// 商品データ
const products = {
  chair1: { name: "Söl（ソール）アーチウッドチェア", price: 48000 },
  lamp1: { name: "Måne（モーネ）ドームランプ", price: 38000 },
  cabinet1: { name: "Björk（ビョルク）キャビネット", price: 138000 },
  set1: { name: "Serene Curve Set（セリーン カーブセット）", price: 268000 },
  set2: { name: "Hygge Dining Set（ヒュッゲ ダイニングセット）", price: 310000 },
  set3: { name: "Mellow Pink Set（メロウ ピンクセット）", price: 138000 }
};

// 金額をフォーマット
function formatPrice(price) {
  return "¥" + price.toLocaleString();
}

// 計算を実行
function calculateTotal() {
  const product1Value = document.getElementById("product1").value;
  const product2Value = document.getElementById("product2").value;

  const resultContainer = document.getElementById("resultContainer");
  const initialMessage = document.getElementById("initialMessage");

  // どちらかが選択されていない場合
  if (!product1Value || !product2Value) {
    resultContainer.style.display = "none";
    initialMessage.style.display = "block";
    return;
  }

  // 商品情報を取得
  const product1 = products[product1Value];
  const product2 = products[product2Value];

  // 定価合計
  const priceNormal = product1.price + product2.price;
  
  // 割引額（10%OFF）
  const discountAmount = Math.floor(priceNormal * 0.1);
  
  // お支払い合計
  const priceTotal = priceNormal - discountAmount;

  // DOM更新
  document.getElementById("product1Name").textContent = product1.name;
  document.getElementById("product1Price").textContent = formatPrice(product1.price);
  
  document.getElementById("product2Name").textContent = product2.name;
  document.getElementById("product2Price").textContent = formatPrice(product2.price);

  document.getElementById("priceNormal").textContent = formatPrice(priceNormal);
  document.getElementById("priceDiscount").textContent = "-" + formatPrice(discountAmount);
  document.getElementById("priceTotal").textContent = formatPrice(priceTotal);
  document.getElementById("savingAmount").textContent = formatPrice(discountAmount) + "お得！";

  // 表示切り替え
  resultContainer.style.display = "block";
  initialMessage.style.display = "none";
}

// イベントリスナー
document.getElementById("product1").addEventListener("change", calculateTotal);
document.getElementById("product2").addEventListener("change", calculateTotal);
