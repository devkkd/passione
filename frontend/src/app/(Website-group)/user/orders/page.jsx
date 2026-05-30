"use client";

import Image from "next/image";
import Link from "next/link";
import { useUser } from "@/Context/UserContext";
import { orders } from "@/data/orders";

const DELIVERY_LABEL = {
  estimate: "Estimate Delivery",
  delivered: "Delivered",
  returned: "Return and Refund Success",
};

export default function OrdersPage() {
  const { user } = useUser();

  if (!user) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-400 text-sm mb-4">Please log in to view your orders.</p>
        <Link href="/user" className="text-sm font-semibold underline underline-offset-4 text-gray-700">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-super text-xl font-normal text-gray-900">Orders</h2>

      {orders.length === 0 ? (
        <p className="text-[13px] text-gray-400 pt-4 border-t border-gray-100">
          You do not have any orders yet.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => {
            const item = order.items[0];
            const isTrackable = order.deliveryStatus === "estimate";

            return (
              <div key={order.id} className="border border-gray-200 p-5 flex flex-col sm:flex-row gap-5">
                {/* Product image */}
                <div className="relative w-24 h-24 shrink-0 bg-[#e8edf2] rounded-sm overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-center"
                    sizes="96px"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col gap-2">
                  {/* Top row: title + delivery status */}
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <h3 className="text-[14px] font-semibold text-gray-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[12px] text-gray-500 shrink-0 text-right">
                      <span className="font-semibold text-gray-700">
                        {DELIVERY_LABEL[order.deliveryStatus]} :
                      </span>{" "}
                      {order.estimatedDelivery}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-[12px] text-gray-500 leading-snug">{item.description}</p>

                  {/* Price + qty */}
                  <p className="text-[13px] font-semibold text-gray-900">
                    ${item.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}{" "}
                    <span className="font-normal text-gray-500">QTY : {item.quantity}</span>
                  </p>

                  {/* Meta + action */}
                  <div className="flex items-end justify-between gap-4 flex-wrap mt-1">
                    <div className="flex flex-col gap-1">
                      <p className="text-[12px] text-gray-500">
                        <span className="font-medium text-gray-700">Order ID :</span> #{order.id}
                      </p>
                      <p className="text-[12px] text-gray-500">
                        <span className="font-medium text-gray-700">Date :</span> {order.date}
                      </p>
                      <p className="text-[12px] text-gray-500">
                        <span className="font-medium text-gray-700">Status :</span> {order.status}
                      </p>
                      <p className="text-[12px] text-gray-500">
                        <span className="font-medium text-gray-700">Payment :</span> {order.payment}
                      </p>
                    </div>

                    {/* Action button */}
                    <button
                      className="flex items-center gap-2 px-5 py-2.5 text-[12px] font-semibold tracking-widest uppercase text-white shrink-0 hover:opacity-90 transition-opacity"
                      style={
                        isTrackable
                          ? { background: "linear-gradient(180deg, #E9E9F3 0%, #767682 100%)" }
                          : { background: "transparent", color: "#374151", border: "1px solid #d1d5db" }
                      }
                    >
                      {isTrackable ? "Track Order" : "Order Details"}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
