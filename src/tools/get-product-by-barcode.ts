import { z } from "zod";
import { type InferSchema, type ToolMetadata } from "xmcp";

const BASE_URL = "https://backend.codingthailand.com";

export const schema = {
  barcode: z.string().describe("บาร์โค้ดสินค้า"),
};

export const metadata: ToolMetadata = {
  name: "get-product-by-barcode",
  description: "ค้นหาข้อมูลสินค้าจากบาร์โค้ด แสดงชื่อ ราคา ต้นทุน สต็อก และหมวดหมู่",
  annotations: {
    title: "Get Product By Barcode",
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: true,
  },
};

export default async function getProductByBarcode({ barcode }: InferSchema<typeof schema>) {
  try {
    const res = await fetch(`${BASE_URL}/v2/products/barcode/${encodeURIComponent(barcode)}`);

    if (res.status === 404) {
      return `ไม่พบสินค้าที่มีบาร์โค้ด ${barcode}`;
    }

    if (!res.ok) {
      return `ไม่สามารถดึงข้อมูลสินค้าได้: ${res.statusText}`;
    }

    const product = await res.json();

    return {
      // structuredContent: product, // optional
      content: [
        {
          type: "text" as const,
          text:
            `📦 ${product.name}\n` +
            `🔖 บาร์โค้ด: ${product.barcode}\n` +
            `🆔 รหัสสินค้า: ${product.id}\n` +
            `🏷️ หมวดหมู่: ${product.category?.name ?? "-"}\n` +
            `💰 ราคา: ${Number(product.price).toLocaleString("th-TH")} บาท\n` +
            `💵 ต้นทุน: ${Number(product.cost).toLocaleString("th-TH")} บาท\n` +
            `📊 สต็อก: ${Number(product.stock).toLocaleString("th-TH")} ชิ้น`,
        },
      ],
    };
  } catch (error) {
    return `เกิดข้อผิดพลาด: ${error instanceof Error ? error.message : "Unknown error"}`;
  }
}
