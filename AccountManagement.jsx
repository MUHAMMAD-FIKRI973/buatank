import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AccountManagement = ({ account, onAccountUpdate }) => {
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const connectedAccounts = [
    { id: 'google', name: 'Google', icon: 'Mail', connected: true },
    { id: 'facebook', name: 'Facebook', icon: 'Facebook', connected: false },
    { id: 'apple', name: 'Apple', icon: 'Apple', connected: false }
  ];

  const handlePasswordChange = () => {
    if (passwordData?.new !== passwordData?.confirm) {
      alert('Password baru tidak cocok!');
      return;
    }
    alert('Password berhasil diubah!');
    setIsChangingPassword(false);
    setPasswordData({ current: '', new: '', confirm: '' });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="UserCog" size={24} color="var(--color-primary)" strokeWidth={2.5} />
        <h2 className="text-xl font-bold text-foreground">Manajemen Akun</h2>
      </div>
      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Keamanan Akun</h3>
            <Button
              variant="outline"
              size="sm"
              iconName={isChangingPassword ? "X" : "Key"}
              iconPosition="left"
              onClick={() => setIsChangingPassword(!isChangingPassword)}
            >
              {isChangingPassword ? "Batal" : "Ubah Password"}
            </Button>
          </div>

          {isChangingPassword && (
            <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
              <Input
                type="password"
                label="Password Saat Ini"
                placeholder="Masukkan password saat ini"
                value={passwordData?.current}
                onChange={(e) => setPasswordData({ ...passwordData, current: e?.target?.value })}
              />
              <Input
                type="password"
                label="Password Baru"
                placeholder="Masukkan password baru"
                value={passwordData?.new}
                onChange={(e) => setPasswordData({ ...passwordData, new: e?.target?.value })}
              />
              <Input
                type="password"
                label="Konfirmasi Password Baru"
                placeholder="Konfirmasi password baru"
                value={passwordData?.confirm}
                onChange={(e) => setPasswordData({ ...passwordData, confirm: e?.target?.value })}
              />
              <Button
                variant="default"
                iconName="Check"
                iconPosition="left"
                onClick={handlePasswordChange}
                fullWidth
              >
                Simpan Password Baru
              </Button>
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground mb-4">Akun Terhubung</h3>
          <div className="space-y-3">
            {connectedAccounts?.map((social) => (
              <div
                key={social?.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/50 transition-colors duration-200"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                    <Icon name={social?.icon} size={20} color="var(--color-primary)" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{social?.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {social?.connected ? 'Terhubung' : 'Tidak terhubung'}
                    </div>
                  </div>
                </div>
                <Button
                  variant={social?.connected ? "destructive" : "outline"}
                  size="sm"
                >
                  {social?.connected ? "Putuskan" : "Hubungkan"}
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between p-4 rounded-lg bg-warning/10 border border-warning/20">
            <div className="flex items-center gap-3">
              <Icon name="Crown" size={24} color="var(--color-warning)" strokeWidth={2.5} />
              <div>
                <div className="font-semibold text-foreground">Status Langganan</div>
                <div className="text-sm text-muted-foreground">{account?.subscription}</div>
              </div>
            </div>
            {account?.subscription === 'Free' && (
              <Button variant="warning" size="sm" iconName="Sparkles" iconPosition="left">
                Upgrade ke Premium
              </Button>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <Button
            variant="ghost"
            iconName="LogOut"
            iconPosition="left"
            onClick={() => {
              if (confirm('Apakah Anda yakin ingin keluar?')) {
                alert('Anda telah keluar dari aplikasi.');
              }
            }}
            fullWidth
          >
            Keluar dari Akun
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AccountManagement;