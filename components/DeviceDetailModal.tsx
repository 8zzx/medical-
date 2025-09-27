import React from 'react';
import { MedicalDevice, Fault, DevicePart } from '../types';

interface DeviceDetailModalProps {
  device: MedicalDevice;
  onClose: () => void;
  isLoading: boolean;
  language: 'ar' | 'en';
}

const DetailSection: React.FC<{ title: string; children: React.ReactNode, icon: string }> = ({ title, children, icon }) => (
    <div className="mb-6">
        <h3 className="text-xl font-bold text-teal-700 dark:text-teal-400 mb-3 flex items-center gap-3">
            <i className={`fa-solid ${icon}`}></i>
            <span>{title}</span>
        </h3>
        <div className="prose prose-lg max-w-none text-gray-700 dark:text-gray-300 leading-relaxed">{children}</div>
    </div>
);

const FaultItem: React.FC<{ fault: Fault, language: 'ar' | 'en' }> = ({ fault, language }) => {
  const isRTL = language === 'ar';
  return (
    <div className={`p-4 rounded-lg border-teal-500 dark:border-teal-400 ${isRTL ? 'border-r-4' : 'border-l-4'} bg-teal-50 dark:bg-gray-700/50`}>
        <p className="font-semibold text-gray-800 dark:text-gray-100"><i className="fa-solid fa-triangle-exclamation text-yellow-500 mr-2"></i>{isRTL ? 'العطل: ' : 'Fault: '}{isRTL ? fault.arabicFault : fault.fault}</p>
        <p className="mt-2 text-gray-600 dark:text-gray-300"><i className="fa-solid fa-screwdriver-wrench text-green-600 dark:text-green-400 mr-2"></i>{isRTL ? 'الحل: ' : 'Solution: '}{isRTL ? fault.arabicSolution : fault.solution}</p>
    </div>
  )
};

const PartFaults: React.FC<{ part: DevicePart, language: 'ar' | 'en' }> = ({ part, language }) => {
  const isRTL = language === 'ar';
  return (
    <div className="mb-6 last:mb-0">
        <h4 className={`text-lg font-bold text-gray-800 dark:text-gray-100 mb-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-md border-teal-600 dark:border-teal-500 ${isRTL ? 'border-l-4' : 'border-r-4'}`}>
            {isRTL ? part.arabicPartName : part.partName}
        </h4>
        <div className={`space-y-3 ${isRTL ? 'pl-4' : 'pr-4'}`}>
            {part.faults.map((fault, index) => (
                <FaultItem key={index} fault={fault} language={language} />
            ))}
        </div>
    </div>
  )
};


const ModalSkeleton: React.FC = () => (
    <div className="p-6 md:p-10 animate-pulse">
        <div className="w-full h-64 bg-gray-200 dark:bg-gray-700 rounded-lg mb-6"></div>
        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-full mb-8"></div>
        
        <div className="space-y-8">
            <div>
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-3"></div>
                <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
                <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
            </div>
            <div>
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-3"></div>
                <div className="mb-6">
                    <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-3"></div>
                    <div className="pl-4 space-y-4">
                        <div className="bg-gray-200 dark:bg-gray-700/50 p-4 rounded-lg">
                            <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
                            <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
                        </div>
                        <div className="bg-gray-200 dark:bg-gray-700/50 p-4 rounded-lg">
                            <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-2/3 mb-2"></div>
                            <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-5/6"></div>
                        </div>
                    </div>
                </div>
                 <div className="mb-6">
                    <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-3"></div>
                     <div className="pl-4 space-y-4">
                        <div className="bg-gray-200 dark:bg-gray-700/50 p-4 rounded-lg">
                            <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
                            <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);


const DeviceDetailModal: React.FC<DeviceDetailModalProps> = ({ device, onClose, isLoading, language }) => {
  const isRTL = language === 'ar';
  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 dark:bg-opacity-80 z-50 flex justify-center items-center p-4"
        onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative animate-fade-in-up text-gray-800 dark:text-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition-colors z-10 w-10 h-10 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-full flex items-center justify-center`}
          aria-label="Close"
        >
          <i className="fa-solid fa-times text-xl"></i>
        </button>
        
        {isLoading ? (
            <ModalSkeleton />
        ) : (
            <div className="p-6 md:p-10">
                <img src={device.imageUrl} alt={device.name} className="w-full h-64 object-cover rounded-lg mb-6" />
                
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-2">{isRTL ? device.arabicName : device.name}</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">{isRTL ? device.arabicDescription : device.description}</p>

                <div className="space-y-8">
                    {device.howItWorks && (
                        <DetailSection title={isRTL ? "آلية العمل" : "How it Works"} icon="fa-cogs">
                            <p>{isRTL ? device.arabicHowItWorks : device.howItWorks}</p>
                        </DetailSection>
                    )}

                    {device.deviceParts && device.deviceParts.length > 0 && (
                        <DetailSection title={isRTL ? "المكونات، الأعطال الشائعة، والحلول" : "Components, Common Faults, and Solutions"} icon="fa-wrench">
                            {device.deviceParts.map((part, index) => (
                                <PartFaults key={index} part={part} language={language} />
                            ))}
                        </DetailSection>
                    )}
                </div>
            </div>
        )}

      </div>
      <style>{`
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default DeviceDetailModal;