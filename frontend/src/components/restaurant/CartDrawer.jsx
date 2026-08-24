import { useMemo, useState } from "react";
import axios from "axios";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Minus, Plus, Trash2, ShoppingBag, MessageCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/context/CartContext";
import { RESTAURANT } from "@/lib/scroll";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ORDER_TYPES = [
  { id: "delivery", label: "Home Delivery" },
  { id: "dinein", label: "Dine-in Pre-order" },
  { id: "takeaway", label: "Express Takeaway" },
];

export const CartDrawer = () => {
  const { list, subtotal, setQty, remove, clear, open, setOpen } = useCart();
  const [orderType, setOrderType] = useState("delivery");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(null);
  const [placing, setPlacing] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const discount = useMemo(() => {
    if (applied === "PARISFIRST") return Math.round(subtotal * 0.15);
    if (applied === "FAMILYCELEBRATE" && subtotal >= 999) return 150;
    return 0;
  }, [applied, subtotal]);

  const gst = Math.round((subtotal - discount) * 0.05);
  const deliveryFee = orderType === "delivery" && subtotal < 499 ? 40 : 0;
  const total = subtotal - discount + gst + deliveryFee;

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === "PARISFIRST") {
      setApplied(code);
      toast.success("PARISFIRST applied — 15% off");
    } else if (code === "FAMILYCELEBRATE") {
      if (subtotal < 999) return toast.error("FAMILYCELEBRATE needs a minimum order of ₹999");
      setApplied(code);
      toast.success("FAMILYCELEBRATE applied — ₹150 off");
    } else {
      toast.error("Invalid coupon code");
    }
  };

  const placeOrder = async () => {
    if (!name.trim() || !phone.trim()) return toast.error("Please add your name and phone number");
    if (orderType === "delivery" && !address.trim())
      return toast.error("Please add a delivery address");
    setPlacing(true);
    try {
      const { data } = await axios.post(`${API}/orders`, {
        customer_name: name,
        phone,
        address,
        order_type: orderType,
        notes,
        coupon: applied || "",
        items: list.map(({ item, qty }) => ({ id: item.id, qty })),
      });
      setReceipt(data);
      clear();
      toast.success("Order placed! We'll confirm shortly.");
    } catch (e) {
      toast.error(e.response?.data?.detail || "Could not place the order");
    } finally {
      setPlacing(false);
    }
  };

  const whatsappOrder = () => {
    if (!receipt) return;
    const lines = receipt.items
      .map((i) => `• ${i.qty} × ${i.name} — ₹${i.line_total}`)
      .join("\n");
    const text = encodeURIComponent(
      `Hello The Paris! Order confirmation request\nOrder ID: ${receipt.id.slice(0, 8)}\n\n${lines}\n\nTotal: ₹${receipt.total}\nName: ${receipt.customer_name}\nPhone: ${receipt.phone}`
    );
    window.open(`${RESTAURANT.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          data-testid="cart-drawer-sheet"
          side="right"
          className="w-full sm:max-w-md bg-[#171411] border-l gold-border text-[#F8F5EE] overflow-y-auto"
        >
          <SheetHeader>
            <SheetTitle className="font-serif-display text-xl text-[#F8F5EE] flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#E5A93C]" /> Your Order
            </SheetTitle>
          </SheetHeader>

          {list.length === 0 ? (
            <p data-testid="cart-empty-state" className="mt-10 text-center text-[#A89F91] text-sm">
              Your cart is empty — the tandoor awaits.
            </p>
          ) : (
            <div className="mt-6 space-y-6">
              <div className="space-y-3">
                {list.map(({ item, qty }) => (
                  <div
                    key={item.id}
                    data-testid={`cart-item-row-${item.id}`}
                    className="flex items-center gap-3 bg-[#211d18] rounded-xl p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#F8F5EE] truncate">{item.name}</p>
                      <p className="text-xs text-[#A89F91]">₹{item.price} each</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        data-testid={`cart-item-minus-${item.id}`}
                        onClick={() => setQty(item.id, qty - 1)}
                        className="p-1 rounded-full border gold-border text-[#FAD074]"
                        aria-label="Decrease"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{qty}</span>
                      <button
                        data-testid={`cart-item-plus-${item.id}`}
                        onClick={() => setQty(item.id, qty + 1)}
                        className="p-1 rounded-full border gold-border text-[#FAD074]"
                        aria-label="Increase"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        data-testid={`cart-item-remove-btn-${item.id}`}
                        onClick={() => remove(item.id)}
                        className="p-1 text-[#A89F91] hover:text-[#EF4444] transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div data-testid="cart-delivery-type-selector" className="flex gap-2">
                {ORDER_TYPES.map((t) => (
                  <button
                    key={t.id}
                    data-testid={`cart-order-type-${t.id}`}
                    onClick={() => setOrderType(t.id)}
                    className={`flex-1 rounded-full px-2 py-2 text-[11px] font-medium transition-colors ${
                      orderType === t.id
                        ? "bg-[#E5A93C] text-[#0e0c0a] font-bold"
                        : "border gold-border text-[#A89F91] hover:text-[#FAD074]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <input
                  data-testid="cart-customer-name-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg bg-[#211d18] border gold-border px-4 py-2.5 text-sm placeholder:text-[#A89F91]/60 focus:outline-none focus:border-[#E5A93C]/55"
                />
                <input
                  data-testid="cart-customer-phone-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className="w-full rounded-lg bg-[#211d18] border gold-border px-4 py-2.5 text-sm placeholder:text-[#A89F91]/60 focus:outline-none focus:border-[#E5A93C]/55"
                />
                {orderType === "delivery" && (
                  <input
                    data-testid="cart-customer-address-input"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Delivery address"
                    className="w-full rounded-lg bg-[#211d18] border gold-border px-4 py-2.5 text-sm placeholder:text-[#A89F91]/60 focus:outline-none focus:border-[#E5A93C]/55"
                  />
                )}
                <input
                  data-testid="cart-notes-input"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Notes — less spicy, extra raita..."
                  className="w-full rounded-lg bg-[#211d18] border gold-border px-4 py-2.5 text-sm placeholder:text-[#A89F91]/60 focus:outline-none focus:border-[#E5A93C]/55"
                />
              </div>

              <div className="flex gap-2">
                <input
                  data-testid="cart-coupon-input"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupon — try PARISFIRST"
                  className="flex-1 rounded-lg bg-[#211d18] border gold-border px-4 py-2.5 text-sm placeholder:text-[#A89F91]/60 focus:outline-none focus:border-[#E5A93C]/55"
                />
                <button
                  data-testid="cart-apply-coupon-btn"
                  onClick={applyCoupon}
                  className="rounded-lg border border-[#E5A93C]/50 px-4 text-sm font-medium text-[#FAD074] hover:bg-[#E5A93C]/10 transition-colors"
                >
                  Apply
                </button>
              </div>

              <div className="space-y-1.5 text-sm border-t gold-border pt-4">
                <div className="flex justify-between text-[#A89F91]">
                  <span>Subtotal</span>
                  <span data-testid="cart-subtotal-price">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#22C55E]">
                    <span>Discount ({applied})</span>
                    <span data-testid="cart-discount-price">−₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#A89F91]">
                  <span>GST (5%)</span>
                  <span>₹{gst}</span>
                </div>
                {deliveryFee > 0 && (
                  <div className="flex justify-between text-[#A89F91]">
                    <span>Delivery fee</span>
                    <span>₹{deliveryFee}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-[#F8F5EE] pt-2">
                  <span>Total</span>
                  <span data-testid="cart-final-total-price" className="text-[#FAD074]">
                    ₹{total}
                  </span>
                </div>
              </div>

              <button
                data-testid="cart-checkout-direct-btn"
                onClick={placeOrder}
                disabled={placing}
                className="w-full rounded-full bg-[#E5A93C] py-3.5 text-sm font-bold text-[#0e0c0a] hover:bg-[#FAD074] transition-colors disabled:opacity-60"
              >
                {placing ? "Placing order..." : `Place Order — ₹${total}`}
              </button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <Dialog open={!!receipt} onOpenChange={(v) => !v && setReceipt(null)}>
        <DialogContent
          data-testid="order-receipt-modal"
          className="bg-[#171411] border gold-border text-[#F8F5EE] sm:max-w-md"
        >
          {receipt && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif-display text-xl flex items-center gap-2 text-[#F8F5EE]">
                  <CheckCircle2 className="w-5 h-5 text-[#22C55E]" /> Order Confirmed
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <p className="text-[#A89F91]">
                  Order <span className="font-mono-accent text-[#FAD074]">#{receipt.id.slice(0, 8)}</span>{" "}
                  · {ORDER_TYPES.find((t) => t.id === receipt.order_type)?.label}
                </p>
                <div className="border-y gold-border py-3 space-y-1.5">
                  {receipt.items.map((i) => (
                    <div key={i.id} className="flex justify-between text-[#A89F91]">
                      <span>
                        {i.qty} × {i.name}
                      </span>
                      <span>₹{i.line_total}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between font-bold">
                  <span>Total paid at {receipt.order_type === "delivery" ? "delivery" : "counter"}</span>
                  <span className="text-[#FAD074]">₹{receipt.total}</span>
                </div>
                <button
                  data-testid="receipt-whatsapp-confirm-btn"
                  onClick={whatsappOrder}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#22C55E] py-3 text-sm font-bold text-[#0e0c0a] hover:bg-[#4ade80] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> Confirm on WhatsApp
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
