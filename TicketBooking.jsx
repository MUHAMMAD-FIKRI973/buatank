import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TicketBooking = ({ price, currency, availableTickets }) => {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => {
    if (quantity < availableTickets) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const totalPrice = price * quantity;

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="Ticket" size={20} color="var(--color-primary)" strokeWidth={2} />
        </div>
        <h2 className="text-xl font-bold text-foreground">Pemesanan Tiket</h2>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <span className="text-sm font-medium text-foreground">Harga per Tiket</span>
          <span className="text-lg font-bold text-primary">
            {currency} {price?.toLocaleString('id-ID')}
          </span>
        </div>

        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <span className="text-sm font-medium text-foreground">Jumlah Tiket</span>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDecrement}
              disabled={quantity <= 1}
              className="flex items-center justify-center w-8 h-8 bg-background hover:bg-muted rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon name="Minus" size={16} color="var(--color-foreground)" strokeWidth={2} />
            </button>
            <span className="text-lg font-bold text-foreground w-8 text-center">{quantity}</span>
            <button
              onClick={handleIncrement}
              disabled={quantity >= availableTickets}
              className="flex items-center justify-center w-8 h-8 bg-background hover:bg-muted rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon name="Plus" size={16} color="var(--color-foreground)" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg">
          <span className="text-sm font-semibold text-foreground">Total Pembayaran</span>
          <span className="text-xl font-bold text-primary">
            {currency} {totalPrice?.toLocaleString('id-ID')}
          </span>
        </div>

        <Button variant="default" fullWidth iconName="ShoppingCart" iconPosition="left">
          Pesan Sekarang
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          Tersedia {availableTickets} tiket • Pembatalan gratis hingga 24 jam sebelum kunjungan
        </p>
      </div>
    </div>
  );
};

export default TicketBooking;