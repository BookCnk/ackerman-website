"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  CATALOG_ITEMS,
  CatalogItem,
  ErpBookingRecord,
  INITIAL_ERP_BOOKINGS,
  VEHICLES,
} from "@/lib/mock-erp-data";

export type FulfillmentMode = "INSTALL" | "DELIVERY";

export type CartEntry = {
  item: CatalogItem;
  quantity: number;
};

export type SavedVehicle = {
  id: string;
  vehicleId?: string;
  make: string;
  model: string;
  chassisCode: string;
  year: string;
  licensePlate: string;
  isPrimary?: boolean;
};

export type SavedAddress = {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  addressLine: string;
  district: string;
  province: string;
  postalCode: string;
  isDefault?: boolean;
};

export type DeliveryOrderRecord = {
  orderNo: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  paymentMethod: "PROMPTPAY_QR" | "CREDIT_CARD";
  items: {
    id: string;
    sku: string;
    name: string;
    unitPrice: number;
    quantity: number;
    stockStatus: CatalogItem["stockStatus"];
  }[];
  subtotal: number;
  shippingFee: number;
  grandTotal: number;
  status: "DEMO_CONFIRMED" | "PENDING_PAYMENT_VERIFICATION";
  isDemoMode: boolean;
};

/**
 * Default quantity rule confirmed by Product Owner:
 * - Wheels & Tires default to 4 (1 full set), adjustable to 1, 2, 4, etc.
 * - Suspension, Brakes, Accessories, Services default to 1.
 */
export function getDefaultQuantityForItem(item: CatalogItem): number {
  const cat = `${item.category} ${item.name}`.toLowerCase();
  if (
    cat.includes("wheel") ||
    cat.includes("ล้อ") ||
    cat.includes("tire") ||
    cat.includes("ยาง")
  ) {
    // If product name explicitly says "Set of 4" or "ชุด 4", keep 1; otherwise 4
    if (cat.includes("set of 4") || cat.includes("ชุด 4") || cat.includes("(4 ")) {
      return 1;
    }
    return 4;
  }
  return 1;
}

export function isWheelOrTireItem(item: CatalogItem): boolean {
  const cat = `${item.category} ${item.name}`.toLowerCase();
  return (
    cat.includes("wheel") ||
    cat.includes("ล้อ") ||
    cat.includes("tire") ||
    cat.includes("ยาง")
  );
}

type BookingContextValue = {
  selectedVehicleId: string;
  setSelectedVehicleId: (id: string) => void;
  /** Full cart entries with live ERP item snapshot + quantity */
  cartEntries: CartEntry[];
  /** Backwards-compatible flat list of items in cart */
  selectedItems: CatalogItem[];
  totalCartCount: number;
  fulfillmentMode: FulfillmentMode;
  setFulfillmentMode: (mode: FulfillmentMode) => void;
  addItem: (item: CatalogItem, openDrawer?: boolean, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
  loadBuildPreset: (vehicleId: string, partIds: string[], customItems?: CatalogItem[]) => void;
  bookings: ErpBookingRecord[];
  addBookingRecord: (record: ErpBookingRecord) => void;
  deliveryOrders: DeliveryOrderRecord[];
  addDeliveryOrder: (order: DeliveryOrderRecord) => void;
  savedItemIds: string[];
  savedItems: CatalogItem[];
  toggleSavedItem: (item: CatalogItem) => void;
  isItemSaved: (id: string) => boolean;
  myVehicles: SavedVehicle[];
  addMyVehicle: (v: Omit<SavedVehicle, "id">) => void;
  removeMyVehicle: (id: string) => void;
  setPrimaryVehicle: (id: string) => void;
  savedAddresses: SavedAddress[];
  addSavedAddress: (addr: Omit<SavedAddress, "id">) => void;
  removeSavedAddress: (id: string) => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  inspectedBuildId: string | null;
  setInspectedBuildId: (buildId: string | null) => void;
  introReplayCount: number;
  replayIntro: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

const STORAGE_KEY_VEHICLE = "ackermann_selected_vehicle_v2";
const STORAGE_KEY_CART = "ackermann_cart_entries_v2";
const STORAGE_KEY_MODE = "ackermann_fulfillment_mode_v2";
const STORAGE_KEY_BOOKINGS = "ackermann_erp_bookings_v1";
const STORAGE_KEY_DELIVERY_ORDERS = "ackermann_delivery_orders_v1";
const STORAGE_KEY_SAVED_ITEMS = "ackermann_saved_items_v1";
const STORAGE_KEY_MY_VEHICLES = "ackermann_my_vehicles_v1";
const STORAGE_KEY_ADDRESSES = "ackermann_saved_addresses_v1";

const DEFAULT_SAVED_VEHICLES: SavedVehicle[] = [
  {
    id: "veh-default-1",
    vehicleId: "bmw-g87-m2",
    make: "BMW",
    model: "M2 Coupe",
    chassisCode: "G87",
    year: "2024",
    licensePlate: "3ขฬ 9911 กรุงเทพมหานคร",
    isPrimary: true,
  },
];

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [selectedVehicleId, setSelectedVehicleIdState] = useState<string>("ALL");
  const [cartEntries, setCartEntries] = useState<CartEntry[]>([]);
  const [fulfillmentMode, setFulfillmentModeState] = useState<FulfillmentMode>("INSTALL");
  const [bookings, setBookings] = useState<ErpBookingRecord[]>(INITIAL_ERP_BOOKINGS);
  const [deliveryOrders, setDeliveryOrders] = useState<DeliveryOrderRecord[]>([]);
  const [savedItems, setSavedItems] = useState<CatalogItem[]>([]);
  const [myVehicles, setMyVehicles] = useState<SavedVehicle[]>(DEFAULT_SAVED_VEHICLES);
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [inspectedBuildId, setInspectedBuildId] = useState<string | null>(null);
  const [introReplayCount, setIntroReplayCount] = useState(0);

  useEffect(() => {
    try {
      const savedVehicle = localStorage.getItem(STORAGE_KEY_VEHICLE);
      if (savedVehicle) setSelectedVehicleIdState(savedVehicle);

      const savedCart = localStorage.getItem(STORAGE_KEY_CART);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCartEntries(parsed);
      }

      const savedMode = localStorage.getItem(STORAGE_KEY_MODE);
      if (savedMode === "INSTALL" || savedMode === "DELIVERY") {
        setFulfillmentModeState(savedMode);
      }

      const savedBookings = localStorage.getItem(STORAGE_KEY_BOOKINGS);
      if (savedBookings) {
        const parsed = JSON.parse(savedBookings);
        if (Array.isArray(parsed) && parsed.length > 0) setBookings(parsed);
      }

      const savedDelivery = localStorage.getItem(STORAGE_KEY_DELIVERY_ORDERS);
      if (savedDelivery) {
        const parsed = JSON.parse(savedDelivery);
        if (Array.isArray(parsed)) setDeliveryOrders(parsed);
      }

      const savedWishlist = localStorage.getItem(STORAGE_KEY_SAVED_ITEMS);
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) setSavedItems(parsed);
      }

      const savedVehs = localStorage.getItem(STORAGE_KEY_MY_VEHICLES);
      if (savedVehs) {
        const parsed = JSON.parse(savedVehs);
        if (Array.isArray(parsed)) setMyVehicles(parsed);
      }

      const savedAddrs = localStorage.getItem(STORAGE_KEY_ADDRESSES);
      if (savedAddrs) {
        const parsed = JSON.parse(savedAddrs);
        if (Array.isArray(parsed)) setSavedAddresses(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persist = (key: string, value: unknown) => {
    try {
      localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  };

  const setSelectedVehicleId = (id: string) => {
    setSelectedVehicleIdState(id);
    persist(STORAGE_KEY_VEHICLE, id);
  };

  const setFulfillmentMode = (mode: FulfillmentMode) => {
    setFulfillmentModeState(mode);
    persist(STORAGE_KEY_MODE, mode);
  };

  const syncCart = (entries: CartEntry[]) => {
    setCartEntries(entries);
    persist(STORAGE_KEY_CART, entries);
  };

  const addItem = (item: CatalogItem, openDrawer = true, quantity?: number) => {
    const qty = quantity ?? getDefaultQuantityForItem(item);
    const existing = cartEntries.find((e) => e.item.id === item.id);
    if (existing) {
      syncCart(
        cartEntries.map((e) =>
          e.item.id === item.id ? { ...e, item, quantity: quantity ?? e.quantity } : e
        )
      );
    } else {
      syncCart([...cartEntries, { item, quantity: Math.max(1, qty) }]);
    }
    if (openDrawer) {
      setInspectedBuildId(null);
      setIsCartDrawerOpen(true);
    }
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    syncCart(
      cartEntries.map((e) => (e.item.id === id ? { ...e, quantity } : e))
    );
  };

  const removeItem = (id: string) => {
    syncCart(cartEntries.filter((e) => e.item.id !== id));
  };

  const clearItems = () => {
    syncCart([]);
  };

  const loadBuildPreset = (
    vehicleId: string,
    partIds: string[],
    customItems?: CatalogItem[]
  ) => {
    if (VEHICLES.some((v) => v.id === vehicleId)) {
      setSelectedVehicleId(vehicleId);
    }
    setFulfillmentMode("INSTALL");
    const itemsToLoad =
      customItems && customItems.length > 0
        ? customItems
        : partIds
            .map((id) => CATALOG_ITEMS.find((item) => item.id === id))
            .filter((item): item is CatalogItem => Boolean(item));

    syncCart(
      itemsToLoad.map((item) => ({
        item,
        quantity: getDefaultQuantityForItem(item),
      }))
    );
  };

  const addBookingRecord = (record: ErpBookingRecord) => {
    const next = [record, ...bookings.filter((b) => b.bookingNo !== record.bookingNo)];
    setBookings(next);
    persist(STORAGE_KEY_BOOKINGS, next);
  };

  const addDeliveryOrder = (order: DeliveryOrderRecord) => {
    const next = [order, ...deliveryOrders];
    setDeliveryOrders(next);
    persist(STORAGE_KEY_DELIVERY_ORDERS, next);
  };

  const toggleSavedItem = (item: CatalogItem) => {
    const exists = savedItems.some((i) => i.id === item.id);
    const next = exists
      ? savedItems.filter((i) => i.id !== item.id)
      : [item, ...savedItems];
    setSavedItems(next);
    persist(STORAGE_KEY_SAVED_ITEMS, next);
  };

  const savedItemIds = useMemo(() => savedItems.map((i) => i.id), [savedItems]);
  const isItemSaved = (id: string) => savedItemIds.includes(id);

  const addMyVehicle = (v: Omit<SavedVehicle, "id">) => {
    const newVeh: SavedVehicle = {
      ...v,
      id: `veh-${Date.now()}`,
      isPrimary: myVehicles.length === 0 ? true : Boolean(v.isPrimary),
    };
    const next = newVeh.isPrimary
      ? [newVeh, ...myVehicles.map((m) => ({ ...m, isPrimary: false }))]
      : [...myVehicles, newVeh];
    setMyVehicles(next);
    persist(STORAGE_KEY_MY_VEHICLES, next);
  };

  const removeMyVehicle = (id: string) => {
    const next = myVehicles.filter((v) => v.id !== id);
    setMyVehicles(next);
    persist(STORAGE_KEY_MY_VEHICLES, next);
  };

  const setPrimaryVehicle = (id: string) => {
    const target = myVehicles.find((v) => v.id === id);
    const next = myVehicles.map((v) => ({ ...v, isPrimary: v.id === id }));
    setMyVehicles(next);
    persist(STORAGE_KEY_MY_VEHICLES, next);
    if (target?.vehicleId) {
      setSelectedVehicleId(target.vehicleId);
    }
  };

  const addSavedAddress = (addr: Omit<SavedAddress, "id">) => {
    const newAddr: SavedAddress = {
      ...addr,
      id: `addr-${Date.now()}`,
      isDefault: savedAddresses.length === 0 ? true : Boolean(addr.isDefault),
    };
    const next = newAddr.isDefault
      ? [newAddr, ...savedAddresses.map((a) => ({ ...a, isDefault: false }))]
      : [...savedAddresses, newAddr];
    setSavedAddresses(next);
    persist(STORAGE_KEY_ADDRESSES, next);
  };

  const removeSavedAddress = (id: string) => {
    const next = savedAddresses.filter((a) => a.id !== id);
    setSavedAddresses(next);
    persist(STORAGE_KEY_ADDRESSES, next);
  };

  const replayIntro = () => {
    setIntroReplayCount((c) => c + 1);
  };

  const selectedItems = useMemo(() => cartEntries.map((e) => e.item), [cartEntries]);
  const totalCartCount = useMemo(
    () => cartEntries.reduce((sum, e) => sum + e.quantity, 0),
    [cartEntries]
  );

  return (
    <BookingContext.Provider
      value={{
        selectedVehicleId,
        setSelectedVehicleId,
        cartEntries,
        selectedItems,
        totalCartCount,
        fulfillmentMode,
        setFulfillmentMode,
        addItem,
        updateQuantity,
        removeItem,
        clearItems,
        loadBuildPreset,
        bookings,
        addBookingRecord,
        deliveryOrders,
        addDeliveryOrder,
        savedItemIds,
        savedItems,
        toggleSavedItem,
        isItemSaved,
        myVehicles,
        addMyVehicle,
        removeMyVehicle,
        setPrimaryVehicle,
        savedAddresses,
        addSavedAddress,
        removeSavedAddress,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        inspectedBuildId,
        setInspectedBuildId,
        introReplayCount,
        replayIntro,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
