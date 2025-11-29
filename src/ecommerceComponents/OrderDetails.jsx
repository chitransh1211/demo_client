// src/components/OrderDetails.jsx
import React, { useEffect, useState, useContext, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "../utils/axiosConfig.js";
import { AuthContext } from "../context/AuthContext";
import { useAppConfig } from "../context/AppConfigContext";
import { FaInfoCircle } from "react-icons/fa";
import { IoDownload } from "react-icons/io5";
import DeliveryLoader from "./DeliveryLoader.jsx";
import Loading from "./Loading.jsx";
import InvoiceLoader from "./InvoiceLoader.jsx";

/**
 * OrderDetails — rewritten per request:
 * - COD shows Pending + tooltip
 * - Table simplified (Product, Qty, Unit Price, Line Total)
 * - Show product discounts (computed from price/finalPrice/discount)
 * - If item.isCombo || product.tags includes "Combo" => show extra combo note
 * - Download Invoice via jsPDF (dynamic import)
 * - Cancel flow: confirmation modal -> then API call
 * - Cancelled order: prominent banner + refund info, disable cancel button
 *
 * Uses logo from useAppConfig().
 */

function classNames(...c) {
  return c.filter(Boolean).join(" ");
}

const StatusBadge = ({ status }) => {
  const map = {
    cancelled: "bg-red-100 text-red-700 border-red-200",
    delivered: "bg-emerald-50 text-emerald-600 border-emerald-200",
    shipped: "bg-blue-50 text-blue-600 border-blue-200",
    processing: "bg-amber-50 text-amber-700 border-amber-200",
    pending: "bg-gray-100 text-gray-700 border-gray-200",
  };
  const key = (status || "pending").toLowerCase();
  return (
    <span
      className={classNames(
        "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold shadow",
        map[key] || map.pending
      )}
    >
      <span className="h-2 w-2 rounded-full bg-current" />
      {status ? status[0].toUpperCase() + status.slice(1) : "Pending"}
    </span>
  );
};

const Money = ({ value }) => (
  <span>₹{typeof value === "number" ? value.toFixed(2) : Number(value || 0).toFixed(2)}</span>
);

export default function OrderDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const { config } = useAppConfig();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelConfirmOpen, setCancelConfirmOpen] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [invoiceGenerating, setInvoiceGenerating] = useState(false);
  const [cancelResultMessage, setCancelResultMessage] = useState("");
  const [invoiceLoading, setInvoiceLoading] = useState(false);
  useEffect(() => {
    if (!user) return;
    setLoading(true);
    setError("");
    axios
      .get(`/order/${id}`)
      .then((res) => {
        setOrder(res?.data?.data || null);
      })
      .catch((err) => {
        setError(err?.response?.data?.message || "Failed to fetch order details.");
      })
      .finally(() => setLoading(false));
  }, [user, id]);

  // Computations
  const computed = useMemo(() => {
    if (!order) {
      return {
        subtotal: 0,
        deliveryCharge: 0,
        codChargeFinal: 0,
        giftCostFinal: 0,
        couponDiscount: 0,
        comboDiscount: 0,
        calculatedGrandTotal: 0,
      };
    }

    const items = order.items || [];

    const subtotalLocal = items.reduce((s, it) => {
      const unit = it?.productId?.finalPrice ?? it?.productId?.price ?? 0;
      const qty = it?.quantity ?? 1;
      return s + unit * qty;
    }, 0);

    const delivery = Number(order?.deliveryCharge ?? 0);
    const codApplicable = (order?.paymentMethod || "").toLowerCase() === "cod";
    const cod = codApplicable ? Number(order?.codCharge ?? 0) : 0;
    const gift = order?.isGift ? Number(order?.giftCost ?? 0) : 0;

    const coupon = Number(order?.couponDiscount ?? 0);
    const combo = Number(order?.discountOnCombo ?? 0);

    const grand = Number(order?.grandTotal ?? subtotalLocal + delivery + cod + gift - coupon - combo);

    return {
      subtotal: subtotalLocal,
      deliveryCharge: delivery,
      codChargeFinal: cod,
      giftCostFinal: gift,
      couponDiscount: coupon,
      comboDiscount: combo,
      calculatedGrandTotal: grand,
    };
  }, [order]);

  const { subtotal, deliveryCharge, codChargeFinal, giftCostFinal, couponDiscount, comboDiscount, calculatedGrandTotal } =
    computed;

  const isCancelled = (order?.deliveryStatus || "").toLowerCase() === "cancelled";
  const showPaymentPending = (order?.paymentMethod || "").toLowerCase() === "cod";

  // Cancel flow
  const handleCancelConfirm = async () => {
    if (!order?._id) return;
    setCancelling(true);
    try {
      const res = await axios.patch(`/order/cancel/${order._id}`, {userMail:user.email, adminEmail:['akshatslnk121@gmail.com', 'chitranshsharma1211@gmail.com']});
      // Assume success -> update order state to cancelled
      setOrder((prev) => (prev ? { ...prev, deliveryStatus: "cancelled" } : prev));
      setCancelResultMessage("Order cancelled. Refund will be processed if applicable.");
      setCancelConfirmOpen(false);
    } catch (err) {
      setCancelResultMessage(err?.response?.data?.message || "Failed to cancel order.");
    } finally {
      setCancelling(false);
    }
  };

  // Invoice generation using jsPDF (dynamically imported)
  const downloadInvoice = async () => {
    if (!order) return;
    setInvoiceGenerating(true);
    try {
      setInvoiceLoading(true);
      const { jsPDF } = await import("jspdf"); // dynamic
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const margin = 40;
      let y = 40;

      // Header - logo & invoice title
      if (config.logo) {
        try {
          // drawImage requires base64 or image element; try to load as image
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.src = config.logo;
          // await image load (wrap in Promise)
          await new Promise((res, rej) => {
            img.onload = () => res(true);
            img.onerror = () => res(false);
          });
          doc.addImage(img, "PNG", margin, y, 120, 40);
        } catch (e) {
          // ignore if can't load
        }
      }
      doc.setFontSize(18);
      doc.text("Invoice", 500, y + 28, { align: "right" });
      y += 60;

      // Order meta
      doc.setFontSize(10);
      doc.text(`Order ID: ${order._id}`, margin, y);
      doc.text(`Date: ${new Date(order.createdAt).toLocaleString()}`, margin, y + 14);
      doc.text(`Customer: ${order.userId?.name || "N/A"}`, margin, y + 28);
      y += 48;

      // Table header
      doc.setFontSize(11);
      doc.text("Product", margin, y);
      doc.text("Qty", margin + 260, y);
      doc.text("Unit", margin + 320, y, { align: "right" });
      doc.text("Line", margin + 420, y, { align: "right" });
      y += 14;
      doc.setLineWidth(0.5);
      doc.line(margin, y, 560, y);
      y += 10;

      // Table rows
      order.items.forEach((it) => {
        const product = it.productId || {};
        const name = product.name || "Unnamed";
        const qty = it.quantity || 1;
        const unit = product.finalPrice ?? product.price ?? 0;
        const line = (unit * qty).toFixed(2);

        // Wrap product name if necessary
        const splitted = doc.splitTextToSize(name, 240);
        doc.setFontSize(10);
        doc.text(splitted, margin, y);
        doc.text(String(qty), margin + 260, y);
        doc.text(`₹${unit.toFixed(2)}`, margin + 320, y, { align: "right" });
        doc.text(`₹${Number(line).toFixed(2)}`, margin + 420, y, { align: "right" });
        y += Math.max(14, splitted.length * 12);

        // Show discount line if product.discount present
        if (product.discount) {
          const discountValue = product.price ? product.price - (product.finalPrice ?? product.price) : 0;
          doc.setFontSize(9);
          doc.setTextColor(100);
          doc.text(`Discount: ${product.discount}% (Saved ₹${discountValue.toFixed(2)} per unit)`, margin + 6, y);
          y += 12;
        }

        // Combo note
        const isComboItem = Boolean(it.isCombo) || (Array.isArray(product.tags) && product.tags.includes("Combo"));
        if (isComboItem) {
          doc.setFontSize(9);
          doc.setTextColor(150, 20, 60);
          doc.text("Extra 10% combo discount applied", margin + 6, y);
          y += 12;
        }

        y += 6;
        // page break
        if (y > 720) {
          doc.addPage();
          y = 40;
        }
      });

      // Totals
      y += 6;
      doc.setLineWidth(0.5);
      doc.line(margin, y, 560, y);
      y += 12;
      doc.setFontSize(11);
      doc.text("Subtotal:", margin + 320, y, { align: "right" });
      doc.text(`₹${subtotal.toFixed(2)}`, margin + 420, y, { align: "right" });
      y += 14;
      if (comboDiscount > 0) {
        doc.text("Combo Discount (-):", margin + 320, y, { align: "right" });
        doc.text(`-₹${comboDiscount.toFixed(2)}`, margin + 420, y, { align: "right" });
        y += 14;
      }
      if (couponDiscount > 0) {
        doc.text("Coupon Discount (-):", margin + 320, y, { align: "right" });
        doc.text(`-₹${couponDiscount.toFixed(2)}`, margin + 420, y, { align: "right" });
        y += 14;
      }
      if (deliveryCharge > 0) {
        doc.text("Delivery Charge (+):", margin + 320, y, { align: "right" });
        doc.text(`₹${deliveryCharge.toFixed(2)}`, margin + 420, y, { align: "right" });
        y += 14;
      }
      if (codChargeFinal > 0) {
        doc.text("COD Charge (+):", margin + 320, y, { align: "right" });
        doc.text(`₹${codChargeFinal.toFixed(2)}`, margin + 420, y, { align: "right" });
        y += 14;
      }
      if (giftCostFinal > 0) {
        doc.text("Gift Packaging (+):", margin + 320, y, { align: "right" });
        doc.text(`₹${giftCostFinal.toFixed(2)}`, margin + 420, y, { align: "right" });
        y += 14;
      }
      doc.setFontSize(13);
      doc.text("Grand Total:", margin + 320, y + 6, { align: "right" });
      doc.text(`₹${calculatedGrandTotal.toFixed(2)}`, margin + 420, y + 6, { align: "right" });

      // Save
      const filename = `invoice_${order._id}.pdf`;
      doc.save(filename);
      setInvoiceLoading(false);
    } catch (err) {
      console.error("Invoice generation failed", err);
      alert("Failed to generate invoice. Try again.");
      setInvoiceLoading(false);
    } finally {
      setInvoiceGenerating(false);
      setInvoiceLoading(false);
    }
  };

  // UI
  if (!user) return <Loading />;
  if (loading) return <DeliveryLoader />
  if(invoiceLoading) return <InvoiceLoader />;
  if (error) return <div className="text-red-600 text-center mt-10">{error}</div>;
  if (!order) return <div className="text-center mt-10">Order not found.</div>;

  return (
    <section className="relative py-10 bg-[#FDEEF2] mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
        {/* Cancelled banner */}
        {isCancelled ? (
          <div className="mb-6 rounded-lg border-2 border-red-200 bg-red-50 p-6 text-center">
            <h2 className="text-2xl font-bold text-red-700">❌ This Order Has Been Cancelled</h2>
            <p className="mt-2 text-sm text-red-600">
              Refund has been generated and will be credited to your account in{" "}
              <strong>3–5 business days</strong>.
            </p>
          </div>
        ) : null}

        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            {config.logo ? <img src={config.logo} alt="Logo" className="h-10 w-auto" /> : null}
            <div>
              <h1 className="text-2xl font-bold">{isCancelled ? "Order Cancelled" : "Payment Successful"}</h1>
              <div className="flex items-center gap-3 mt-1">
                <StatusBadge status={order?.deliveryStatus} />
                <div className="text-sm text-gray-600">Order #{order._id}</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-600">
              <div>
                <span className="font-medium">Order date:</span>{" "}
                {new Date(order.createdAt).toLocaleString()}
              </div>
              <div className="mt-1">
                <span className="font-medium">Payment method:</span>{" "}
                {order.paymentMethod ? order.paymentMethod.toUpperCase() : "N/A"}
                {showPaymentPending && (
                  <span className="ml-2 inline-flex items-center gap-1 text-xs text-gray-600">
                    <FaInfoCircle className="text-pink-600" />
                    <span className="ml-1 text-xs text-gray-700">Payment status will be updated after delivery</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Invoice card */}
        <div className={classNames("relative overflow-hidden rounded-2xl border bg-white shadow-sm", isCancelled ? "opacity-60" : "")}>
          {/* small invoice ribbon */}
          <div className="absolute -left-6 top-6 -rotate-12 rounded bg-pink-600 px-6 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md">
            Invoice
          </div>

          <div className="p-6">
            {/* Addresses & notes */}
            <div className="grid gap-6 md:grid-cols-3 mb-6">
              <div>
                <p className="text-sm text-gray-500">Shipping Address</p>
                {order.shippingAddress ? (
                  <div className="text-sm text-gray-700 mt-1">
                    <div>{order.shippingAddress.street}</div>
                    <div>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</div>
                    <div>{order.shippingAddress.country}</div>
                    <div>Phone: {order.shippingAddress.phone}</div>
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 mt-1">N/A</div>
                )}
              </div>

              <div>
                <p className="text-sm text-gray-500">Order Notes</p>
                <div className="text-sm text-gray-700 mt-1">{order.orderNotes || "—"}</div>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-500">Payment Status</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="text-sm font-semibold">
                    {/* If COD, always pending */}
                    {showPaymentPending ? "Pending" : (order.paymentStatus || "N/A")}
                  </div>
                  {showPaymentPending && (
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <FaInfoCircle className="text-pink-600" />
                      <span>Payment status will be updated after delivery</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Items table */}
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-y bg-gray-50 text-gray-600">
                    <th className="px-3 py-3 font-semibold">Product</th>
                    <th className="px-3 py-3 font-semibold">Qty</th>
                    <th className="px-3 py-3 font-semibold text-right">Unit Price</th>
                    <th className="px-3 py-3 font-semibold text-right">Line Total</th>
                  </tr>
                </thead>
                <tbody>
                  {(order.items || []).length ? (
                    order.items.map((item, idx) => {
                      const product = item.productId || {};
                      const unit = product.finalPrice ?? product.price ?? 0;
                      const qty = item.quantity ?? 1;
                      const lineTotal = unit * qty;
                      const discountPerUnit = product.price ? (product.price - (product.finalPrice ?? product.price)) : 0;
                      const discountPct = product.discount ?? 0;
                      const isComboItem = Boolean(item.isCombo) || (Array.isArray(product.tags) && product.tags.includes("Combo"));

                      return (
                        <tr key={item._id || idx} className="border-b last:border-0 align-top">
                          <td className="px-3 py-4">
                            <div className="flex items-start gap-3">
                              <Link to={`/product/${product._id}`} className="w-16 h-16 flex-shrink-0 rounded overflow-hidden border">
                                <img src={product.images?.[0] || "https://placehold.net/400x400.png"} alt={product.name} className="w-full h-full object-cover" />
                              </Link>
                              <div className="min-w-0">
                                <Link to={`/product/${product._id}`} className="font-medium text-gray-900 hover:underline">
                                  {product.name}
                                </Link>

                                <div className="text-xs text-gray-500 mt-1">
                                  {product.discount ? (
                                    <>
                                      <span className="line-through mr-2">₹{(product.price ?? unit).toFixed(2)}</span>
                                      <span className="text-emerald-700 font-semibold">₹{(product.finalPrice ?? unit).toFixed(2)}</span>
                                      <span className="ml-2 text-pink-600">({discountPct}% off)</span>
                                    </>
                                  ) : (
                                    <span className="text-emerald-700 font-semibold">₹{unit.toFixed(2)}</span>
                                  )}
                                </div>

                                {isComboItem && (
                                  <div className="mt-2 text-[12px] text-pink-600 font-semibold">Extra 10% Combo discount applied</div>
                                )}
                              </div>
                            </div>
                          </td>

                          <td className="px-3 py-4">{qty}</td>

                          <td className="px-3 py-4 text-right">
                            <div>₹{unit.toFixed(2)}</div>
                            {discountPerUnit > 0 && (
                              <div className="text-xs text-gray-500">You saved ₹{discountPerUnit.toFixed(2)} each</div>
                            )}
                          </td>

                          <td className="px-3 py-4 text-right font-medium">₹{lineTotal.toFixed(2)}</td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td className="px-3 py-6 text-center text-gray-500" colSpan={4}>No items found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Totals & summary */}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border bg-gray-50 p-5">
                <h4 className="mb-3 font-semibold text-gray-900">Delivery</h4>
                <div className="text-sm text-gray-700">
                  <p><span className="font-medium">Expected delivery:</span> {order.expectedDeliveryDate ? new Date(order.expectedDeliveryDate).toLocaleString() : "N/A"}</p>
                  <p><span className="font-medium">Status:</span> {order.deliveryStatus || "Pending"}</p>
                </div>
              </div>

              <div className="rounded-xl border bg-white p-5">
                <h4 className="mb-3 font-semibold text-gray-900">Price Summary</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium text-gray-900"><Money value={subtotal} /></span>
                  </li>

                  {comboDiscount > 0 && (
                    <li className="flex items-center justify-between text-emerald-600">
                      <span>Combo Discount</span>
                      <span>-<Money value={comboDiscount} /></span>
                    </li>
                  )}

                  {couponDiscount > 0 && (
                    <li className="flex items-center justify-between text-blue-600">
                      <span>Coupon Discount {order?.couponCode ? `(${order.couponCode})` : ""}</span>
                      <span>-<Money value={couponDiscount} /></span>
                    </li>
                  )}

                  {deliveryCharge > 0 && (
                    <li className="flex items-center justify-between">
                      <span className="text-gray-600">Delivery Charge</span>
                      <span className="font-medium text-gray-900"><Money value={deliveryCharge} /></span>
                    </li>
                  )}

                  {codChargeFinal > 0 && (
                    <li className="flex items-center justify-between">
                      <span className="text-gray-600">COD Charge</span>
                      <span className="font-medium text-gray-900"><Money value={codChargeFinal} /></span>
                    </li>
                  )}

                  {giftCostFinal > 0 && (
                    <li className="flex items-center justify-between">
                      <span className="text-gray-600">Gift Charge</span>
                      <span className="font-medium text-gray-900"><Money value={giftCostFinal} /></span>
                    </li>
                  )}

                  <li className="mt-3 flex items-center justify-between border-t pt-3 text-base">
                    <span className="font-semibold text-gray-900">Grand Total</span>
                    <span className="font-bold text-indigo-600"><Money value={calculatedGrandTotal} /></span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col-reverse items-center justify-between gap-4 border-t pt-6 sm:flex-row">
              <div className="text-sm text-gray-600">
                Paid using <span className="font-medium text-gray-900">{order.paymentMethod ? order.paymentMethod : "N/A"}</span>
                {order?.paymentMethod?.toLowerCase() !== "cod" && order?.razorpayPaymentId ? (
                  <span className="text-gray-500"> • Payment ID: {order.razorpayPaymentId}</span>
                ) : null}
              </div>

              <div className="flex items-center gap-3">
                {!isCancelled && (
                  <button onClick={() => setCancelConfirmOpen(true)} className="bg-rose-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-rose-700">
                    Cancel Order
                  </button>
                )}

                <button onClick={downloadInvoice} className="bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-700">
                  Download Invoice
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Cancel confirmation modal */}
      {cancelConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6">
            <h3 className="text-lg font-semibold">Are you sure you want to cancel this order?</h3>
            <p className="mt-2 text-sm text-gray-600">Cancelling will stop shipment and you may be eligible for a refund. Refunds (if any) will be processed in 3–5 business days.</p>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setCancelConfirmOpen(false)} className="px-4 py-2 rounded-md border">No, Keep Order</button>
              <button onClick={handleCancelConfirm} disabled={cancelling} className="px-4 py-2 rounded-md bg-rose-600 text-white">
                {cancelling ? "Cancelling..." : "Yes, Cancel"}
              </button>
            </div>
            {cancelResultMessage && <div className="mt-4 text-sm text-red-600">{cancelResultMessage}</div>}
          </div>
        </div>
      )}
    </section>
  );
}
