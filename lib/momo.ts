import "server-only";
import crypto from "crypto";

const {
  MOMO_PARTNER_CODE: partnerCode,
  MOMO_ACCESS_KEY: accessKey,
  MOMO_SECRET_KEY: secretKey,
  MOMO_ENDPOINT: endpoint,
  APP_URL: appUrl,
} = process.env;

const sign = (raw: string) =>
  crypto.createHmac("sha256", secretKey!).update(raw).digest("hex");

export async function createMomoPayment(p: {
  orderId: string;
  amount: number;
  orderInfo: string;
}) {
  const redirectUrl = `${appUrl}/order-success`;
  const ipnUrl = `${appUrl}/api/momo/ipn`;
  const requestType = "payWithMethod";
  const extraData = "";
  const requestId = p.orderId;

  const raw =
    `accessKey=${accessKey}&amount=${p.amount}&extraData=${extraData}` +
    `&ipnUrl=${ipnUrl}&orderId=${p.orderId}&orderInfo=${p.orderInfo}` +
    `&partnerCode=${partnerCode}&redirectUrl=${redirectUrl}` +
    `&requestId=${requestId}&requestType=${requestType}`;

  const res = await fetch(endpoint!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      partnerCode, requestId, requestType, extraData, redirectUrl, ipnUrl,
      amount: p.amount,
      orderId: p.orderId,
      orderInfo: p.orderInfo,
      lang: "vi",
      signature: sign(raw),
      orderExpireTime: 1,
    }),
  });

  const data = await res.json();
  if (data.resultCode !== 0) throw new Error(data.message);
  return data.payUrl as string;
}

export function verifyMomoIpn(b: Record<string, any>) {
  const raw =
    `accessKey=${accessKey}&amount=${b.amount}&extraData=${b.extraData}` +
    `&message=${b.message}&orderId=${b.orderId}&orderInfo=${b.orderInfo}` +
    `&orderType=${b.orderType}&partnerCode=${b.partnerCode}&payType=${b.payType}` +
    `&requestId=${b.requestId}&responseTime=${b.responseTime}` +
    `&resultCode=${b.resultCode}&transId=${b.transId}`;
  return sign(raw) === b.signature;
}

// resultCode nghĩa là "chưa xong, đang chờ"
export const MOMO_PENDING_CODES = [1000, 7000, 7002];

export async function queryMomoPayment(orderId: string) {
  const requestId = orderId;
  const raw = `accessKey=${accessKey}&orderId=${orderId}&partnerCode=${partnerCode}&requestId=${requestId}`;

  const res = await fetch(endpoint!.replace("/create", "/query"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      partnerCode, requestId, orderId, lang: "vi", signature: sign(raw),
    }),
  });
  return (await res.json()) as {
    resultCode: number;
    amount: number;
    transId: number;
  };
}