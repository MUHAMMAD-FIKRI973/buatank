import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const PrivacyControls = ({ privacy, onPrivacyChange }) => {
  const [localPrivacy, setLocalPrivacy] = useState(privacy);
  const [isExporting, setIsExporting] = useState(false);

  const handleExportData = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Data Anda telah diekspor dan akan diunduh segera.');
    }, 2000);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="Shield" size={24} color="var(--color-primary)" strokeWidth={2.5} />
        <h2 className="text-xl font-bold text-foreground">Privasi & Keamanan</h2>
      </div>
      <div className="space-y-4">
        <Checkbox
          label="Bagikan Lokasi Real-time"
          description="Izinkan aplikasi mengakses lokasi Anda secara real-time untuk rekomendasi yang lebih akurat"
          checked={localPrivacy?.shareLocation}
          onChange={(e) => {
            const updated = { ...localPrivacy, shareLocation: e?.target?.checked };
            setLocalPrivacy(updated);
            onPrivacyChange(updated);
          }}
        />

        <Checkbox
          label="Simpan Riwayat Pencarian"
          description="Simpan riwayat pencarian untuk meningkatkan rekomendasi personal"
          checked={localPrivacy?.saveSearchHistory}
          onChange={(e) => {
            const updated = { ...localPrivacy, saveSearchHistory: e?.target?.checked };
            setLocalPrivacy(updated);
            onPrivacyChange(updated);
          }}
        />

        <Checkbox
          label="Izinkan Berbagi Sosial"
          description="Aktifkan fitur berbagi perjalanan ke media sosial"
          checked={localPrivacy?.socialSharing}
          onChange={(e) => {
            const updated = { ...localPrivacy, socialSharing: e?.target?.checked };
            setLocalPrivacy(updated);
            onPrivacyChange(updated);
          }}
        />

        <Checkbox
          label="Analitik Anonim"
          description="Bantu kami meningkatkan aplikasi dengan berbagi data penggunaan anonim"
          checked={localPrivacy?.analytics}
          onChange={(e) => {
            const updated = { ...localPrivacy, analytics: e?.target?.checked };
            setLocalPrivacy(updated);
            onPrivacyChange(updated);
          }}
        />

        <div className="pt-4 border-t border-border">
          <h3 className="text-sm font-semibold text-foreground mb-3">Manajemen Data</h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              iconName="Download"
              iconPosition="left"
              loading={isExporting}
              onClick={handleExportData}
            >
              Ekspor Data Saya
            </Button>
            <Button
              variant="destructive"
              iconName="Trash2"
              iconPosition="left"
              onClick={() => {
                if (confirm('Apakah Anda yakin ingin menghapus semua data? Tindakan ini tidak dapat dibatalkan.')) {
                  alert('Data Anda telah dihapus.');
                }
              }}
            >
              Hapus Semua Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyControls;