import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const LanguageSettings = ({ settings, onSettingsChange }) => {
  const [localSettings, setLocalSettings] = useState(settings);

  const languageOptions = [
    { value: 'id', label: 'Bahasa Indonesia' },
    { value: 'en', label: 'English' }
  ];

  const currencyOptions = [
    { value: 'IDR', label: 'Indonesian Rupiah (Rp)' },
    { value: 'USD', label: 'US Dollar ($)' },
    { value: 'EUR', label: 'Euro (€)' }
  ];

  const dateFormatOptions = [
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' }
  ];

  const handleLanguageChange = (value) => {
    const updated = { ...localSettings, language: value };
    setLocalSettings(updated);
    onSettingsChange(updated);
    localStorage.setItem('userLanguage', value);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="Globe" size={24} color="var(--color-primary)" strokeWidth={2.5} />
        <h2 className="text-xl font-bold text-foreground">Pengaturan Bahasa & Regional</h2>
      </div>
      <div className="space-y-6">
        <div>
          <Select
            label="Bahasa Aplikasi"
            description="Pilih bahasa untuk antarmuka aplikasi"
            options={languageOptions}
            value={localSettings?.language}
            onChange={handleLanguageChange}
          />
        </div>

        <div>
          <Select
            label="Mata Uang"
            description="Format mata uang untuk tampilan harga"
            options={currencyOptions}
            value={localSettings?.currency}
            onChange={(value) => {
              const updated = { ...localSettings, currency: value };
              setLocalSettings(updated);
              onSettingsChange(updated);
            }}
          />
        </div>

        <div>
          <Select
            label="Format Tanggal"
            description="Format tampilan tanggal di aplikasi"
            options={dateFormatOptions}
            value={localSettings?.dateFormat}
            onChange={(value) => {
              const updated = { ...localSettings, dateFormat: value };
              setLocalSettings(updated);
              onSettingsChange(updated);
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default LanguageSettings;