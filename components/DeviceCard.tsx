import React from 'react';
import { MedicalDevice } from '../types';

interface DeviceCardProps {
  device: MedicalDevice;
  onSelect: (device: MedicalDevice) => void;
  language: 'ar' | 'en';
}

const DeviceCard: React.FC<DeviceCardProps> = ({ device, onSelect, language }) => {
  const isRTL = language === 'ar';
  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg dark:shadow-2xl dark:shadow-gray-950/50 overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer flex flex-col group"
      onClick={() => onSelect(device)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${device.name}`}
    >
      <div className="overflow-hidden relative">
        <img src={device.imageUrl} alt={device.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className={`absolute top-2 ${isRTL ? 'right-2' : 'left-2'} bg-teal-600/80 text-white text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm`}>
            {isRTL ? device.arabicCategory : device.category}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 flex-grow">{isRTL ? device.arabicName : device.name}</h3>
        <div className={`mt-4 ${isRTL ? 'text-right' : 'text-left'}`}>
            <span className="text-teal-600 dark:text-teal-400 font-semibold group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                {isRTL ? 'اعرف المزيد' : 'Learn More'} 
                <i className={`fa-solid ${isRTL ? 'fa-arrow-left mr-1' : 'fa-arrow-right ml-1'} transition-transform group-hover:translate-x-${isRTL ? '[-4px]' : '[4px]'}`}></i>
            </span>
        </div>
      </div>
    </div>
  );
};

export default DeviceCard;