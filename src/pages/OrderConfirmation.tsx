import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Download, Truck, ArrowRight, ShieldCheck } from "lucide-react";
import { companyInfo } from "@/lib/data";
import { useCartStore } from "@/lib/cart-store";

interface OrderDetailData {
  order_reference: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: string;
  city: string;
  state: string;
  pincode: string;
  subtotal_amount: number;
  total_amount: number;
  payment_method: string;
  payment_status: string;
  order_status: string;
  payu_mihpayid?: string;
  created_at?: string;
}

interface OrderItemData {
  name: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export const OrderConfirmation: React.FC = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("id") || "DST-8600-9482";
  const paymentParam = searchParams.get("payment");
  const mihpayidParam = searchParams.get("mihpayid");
  const { clearCart } = useCartStore();

  const [order, setOrder] = useState<OrderDetailData | null>(null);
  const [items, setItems] = useState<OrderItemData[]>([]);

  useEffect(() => {
    if (paymentParam === "success") {
      clearCart();
    }
  }, [paymentParam, clearCart]);

  useEffect(() => {
    if (!orderId) return;
    const apiBase =
      typeof window !== "undefined" && window.location.hostname !== "localhost"
        ? "/api"
        : "http://localhost:5000/api";

    fetch(`${apiBase}/orders/reference/${encodeURIComponent(orderId)}`, {
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success && data.order) {
          setOrder(data.order);
          if (Array.isArray(data.items)) {
            setItems(data.items);
          }
        }
      })
      .catch(() => {});
  }, [orderId]);

  const dateStr = order?.created_at
    ? new Date(order.created_at).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

  const displaySubtotal = Number(order?.subtotal_amount ?? order?.total_amount ?? 0);
  const displayTotal = Number(order?.total_amount ?? 0);
  const shippingAmt = displayTotal > displaySubtotal ? displayTotal - displaySubtotal : 0;
  const discountSaved = displaySubtotal > displayTotal ? displaySubtotal - displayTotal : 0;
  const includedGst = ((displayTotal * 18) / 118).toFixed(2);
  const paymentTxId = order?.payu_mihpayid || mihpayidParam;

  const handleDownloadInvoice = () => {
    window.print();
  };

  return (
    <div className="pt-32 pb-24 px-4 sm:px-8 md:px-12 lg:px-16 w-full min-h-screen bg-[#F6F5F0] text-[#0E382E]">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Success Header Card */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#74B487]/40 shadow-xl text-center space-y-4 invoice-success-card print:hidden">
          <div className="w-20 h-20 bg-[#E8F1E9] text-[#E67E22] rounded-full flex items-center justify-center mx-auto border-2 border-[#74B487]/50 shadow-md">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.25em] text-[#E67E22] font-extrabold">
              ORDER CONFIRMED & DISPATCH READY
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0E382E]">
              Thank You for Choice of Motherland!
            </h1>
            <p className="text-xs text-[#1F684B] font-semibold">
              Order Reference ID: <strong className="text-[#0E382E] font-mono">{orderId}</strong>
            </p>
            {paymentTxId && (
              <p className="text-[11px] text-[#1F684B] font-semibold inline-flex items-center gap-1 justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#25D366]" />
                <span>PayU Transaction ID: <strong className="font-mono text-[#0E382E]">{paymentTxId}</strong></span>
              </p>
            )}
          </div>

          <div className="p-4 bg-[#E8F1E9]/60 rounded-2xl border border-[#74B487]/30 max-w-md mx-auto text-xs text-[#1F684B] space-y-1">
            <p>
              Confirmation sent for{" "}
              <strong>{order?.customer_email || "your registered email"}</strong>
            </p>
            <p className="text-[11px] text-[#74B487] font-bold">
              Estimated Dispatch: Within 24 Hours from Pune Hub
            </p>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-4 print:hidden">
            <Link
              to={`/order-tracking?id=${orderId}`}
              className="btn-dust-orange px-6 py-3 text-white font-extrabold text-xs uppercase tracking-wider rounded-full inline-flex items-center gap-2 shadow-md"
            >
              <Truck className="w-4 h-4" /> Track Order Status
            </Link>

            <button
              onClick={handleDownloadInvoice}
              className="bg-[#0E382E] text-white hover:bg-[#1F684B] px-6 py-3 font-extrabold text-xs uppercase tracking-wider rounded-full inline-flex items-center gap-2 shadow-md transition-colors"
            >
              <Download className="w-4 h-4 text-[#E67E22]" /> Download Tax Invoice (PDF)
            </button>
          </div>
        </div>

        {/* Printable Tax Invoice Container */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#74B487]/40 shadow-md space-y-6 printable-invoice">
          <div className="flex flex-col sm:flex-row justify-between items-start border-b border-[#74B487]/30 pb-6 gap-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#74B487]/50 shadow-xs flex items-center justify-center bg-[#0E382E] shrink-0">
                  <img
                    src="/logo.png"
                    alt="DUST — Choice of Motherland"
                    className="w-full h-full object-cover scale-[1.38]"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#0E382E] tracking-wider leading-tight">
                    DUST — CHOICE OF MOTHERLAND
                  </h2>
                  <p className="text-[10px] text-[#E67E22] font-black uppercase tracking-widest">
                    Pure & Natural Wellness Nutrition
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-[#1F684B] mt-2 font-semibold">
                Parent Company: <strong>{companyInfo.name}</strong>
              </p>
              <p className="text-[10px] text-[#74B487] font-medium">
                CIN: {companyInfo.cin} | GSTIN: {companyInfo.gstin}
              </p>
              <p className="text-[10px] text-[#74B487] font-medium">
                Address: {companyInfo.address}
              </p>
              {order && (
                <p className="text-[11px] text-[#0E382E] mt-2 font-semibold">
                  Billed To: {order.customer_name} • {order.shipping_address}, {order.city} {order.pincode}
                </p>
              )}
            </div>

            <div className="text-right text-xs space-y-0.5">
              <h3 className="font-extrabold text-[#0E382E] text-base">TAX INVOICE</h3>
              <p className="font-mono text-[#1F684B]">Invoice #: {orderId}</p>
              <p className="text-[#74B487] font-semibold">Date: {dateStr}</p>
              <p className="text-[#E67E22] font-bold">
                Payment: {order?.payment_status || "PAID"} ({order?.payment_method || "PayU Prepaid"})
              </p>
              {paymentTxId && (
                <p className="text-[10px] font-mono text-stone-500">Txn ID: {paymentTxId}</p>
              )}
            </div>
          </div>

          {/* Items Table */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-[#0E382E] uppercase tracking-wider">
              Order Items Summary
            </h3>

            <div className="border border-[#74B487]/30 rounded-2xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#E8F1E9] text-[#0E382E] font-extrabold">
                  <tr>
                    <th className="p-3">Product Description</th>
                    <th className="p-3 text-center">Qty</th>
                    <th className="p-3 text-right">Price</th>
                    <th className="p-3 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#74B487]/20 text-[#1F684B]">
                  {items.length > 0 ? (
                    items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="p-3 font-semibold text-[#0E382E]">{item.name}</td>
                        <td className="p-3 text-center font-bold">{item.quantity}</td>
                        <td className="p-3 text-right">₹{Number(item.price)}</td>
                        <td className="p-3 text-right font-extrabold text-[#0E382E]">
                          ₹{Number(item.subtotal || item.price * item.quantity)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="p-3 font-semibold text-[#0E382E]">
                        DUST Organic Wellness Order ({orderId})
                      </td>
                      <td className="p-3 text-center font-bold">1</td>
                      <td className="p-3 text-right">₹{displaySubtotal}</td>
                      <td className="p-3 text-right font-extrabold text-[#0E382E]">₹{displaySubtotal}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Total Calculation */}
          <div className="flex justify-end pt-2">
            <div className="w-full sm:w-64 space-y-2 text-xs border-t border-[#74B487]/30 pt-4">
              <div className="flex justify-between text-[#1F684B]">
                <span>Items Subtotal</span>
                <span className="font-bold">₹{displaySubtotal}</span>
              </div>
              <div className="flex justify-between text-[#1F684B]">
                <span>GST (18% Included)</span>
                <span className="font-bold">₹{includedGst}</span>
              </div>
              {discountSaved > 0 && (
                <div className="flex justify-between text-[#E67E22]">
                  <span>Offer / Discount</span>
                  <span className="font-bold">-₹{discountSaved}</span>
                </div>
              )}
              <div className="flex justify-between text-[#1F684B]">
                <span>Shipping Charge</span>
                <span className="text-[#25D366] font-bold">
                  {shippingAmt === 0 ? "FREE" : `₹${shippingAmt}`}
                </span>
              </div>
              <div className="flex justify-between text-[#0E382E] font-extrabold text-base pt-2 border-t border-[#74B487]/40">
                <span>Total Paid</span>
                <span className="text-[#E67E22]">₹{displayTotal}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center print:hidden">
          <Link
            to="/shop"
            className="text-xs font-extrabold text-[#0E382E] hover:text-[#E67E22] underline tracking-wider uppercase inline-flex items-center gap-1"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
