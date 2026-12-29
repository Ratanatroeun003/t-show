'use client';

import { useMemo, useState } from 'react';
import { Minus, Plus, Trash2, Copy, Check, ShoppingBag } from 'lucide-react';
import { FaTelegramPlane } from 'react-icons/fa';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ImageDisplay } from '@/components/shared/image-display';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import type { MenuListData } from '../queries';

export interface CartEntry {
  item: MenuListData;
  quantity: number;
}

interface OrderCartSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  storeName: string;
  telegramUrl?: string | null;
  items: CartEntry[];
  totalPrice: number;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

function buildTelegramOrderHref(
  telegramUrl: string,
  message: string
): string | null {
  try {
    const parsed = new URL(telegramUrl);
    parsed.searchParams.set('text', message);
    return parsed.toString();
  } catch {
    return null;
  }
}

export function OrderCartSheet({
  open,
  onOpenChange,
  storeName,
  telegramUrl,
  items,
  totalPrice,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: OrderCartSheetProps) {
  const t = useTranslations('StorePage');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const orderMessage = useMemo(() => {
    const lines = [
      t('orderGreeting', { store: storeName }),
      '',
      ...items.map(
        ({ item, quantity }) =>
          `- ${quantity}x ${item.name} ($${item.price.toFixed(2)}) = $${(item.price * quantity).toFixed(2)}`
      ),
    ];
    if (note.trim()) {
      lines.push('', `${t('orderNoteLabel')}: ${note.trim()}`);
    }
    lines.push('', `${t('total')}: $${totalPrice.toFixed(2)}`);
    return lines.join('\n');
  }, [items, note, storeName, t, totalPrice]);

  const telegramHref = useMemo(() => {
    if (!telegramUrl || items.length === 0) return null;
    return buildTelegramOrderHref(telegramUrl, orderMessage);
  }, [items.length, orderMessage, telegramUrl]);

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      toast.success(t('orderCopied'));
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(t('orderCopyFailed'));
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col">
        <SheetHeader className="border-b">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-primary" />
            {t('cartTitle')}
          </SheetTitle>
          <SheetDescription>{t('cartDescription')}</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
              <ShoppingBag className="h-10 w-10 mb-3 opacity-40" />
              <p className="text-sm">{t('cartEmpty')}</p>
            </div>
          ) : (
            items.map(({ item, quantity }) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-lg border bg-card p-2.5"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-muted">
                  <ImageDisplay
                    src={item.imageUrl}
                    alt={item.name}
                    width={112}
                    height={112}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    ${item.price.toFixed(2)} × {quantity} ={' '}
                    <span className="font-semibold text-foreground">
                      ${(item.price * quantity).toFixed(2)}
                    </span>
                  </p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-xs"
                      aria-label={t('decreaseQty')}
                      onClick={() => onUpdateQuantity(item.id, -1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-6 text-center text-xs font-semibold">
                      {quantity}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-xs"
                      aria-label={t('increaseQty')}
                      onClick={() => onUpdateQuantity(item.id, 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={t('removeItem')}
                  onClick={() => onRemoveItem(item.id)}
                  className="text-muted-foreground hover:text-destructive shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="border-t bg-muted/20 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="order-note"
                className="text-xs font-medium text-muted-foreground"
              >
                {t('orderNoteLabel')}
              </label>
              <Input
                id="order-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t('orderNotePlaceholder')}
              />
            </div>

            <div className="flex items-center justify-between text-base font-bold pt-1">
              <span>{t('total')}</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            {telegramHref ? (
              <Button
                className="w-full"
                nativeButton={false}
                render={
                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <FaTelegramPlane className="h-4 w-4 mr-2" />
                {t('orderViaTelegram')}
              </Button>
            ) : (
              <p className="text-xs text-muted-foreground text-center">
                {t('telegramNotConfigured')}
              </p>
            )}

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={handleCopyOrder}
              >
                {copied ? (
                  <Check className="h-4 w-4 mr-1.5 text-primary" />
                ) : (
                  <Copy className="h-4 w-4 mr-1.5" />
                )}
                {copied ? t('copiedOrder') : t('copyOrder')}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={onClearCart}
                className="text-muted-foreground hover:text-destructive"
              >
                {t('clearCart')}
              </Button>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
