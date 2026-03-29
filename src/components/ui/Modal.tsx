import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  icon?: ReactNode;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  footer?: ReactNode;
  description?: string;
}

export const Modal = ({ isOpen, onClose, title, icon, children, size = 'md', footer, description }: ModalProps) => {
  // Disable body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-3xl',
    xl: 'max-w-5xl',
    full: 'max-w-[95vw] h-[95vh] overflow-hidden flex flex-col',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-[fadeIn_0.2s_ease-out]">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Window */}
      <div 
        className={`bg-white rounded-2xl shadow-2xl w-full z-10 flex flex-col relative animate-[fadeInUp_0.3s_ease-out_forwards] ${sizeClasses[size]}`}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        {(title || icon) && (
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-start sticky top-0 bg-white z-20 rounded-t-2xl">
            <div className="flex gap-3 items-start pr-8">
              {icon && (
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  {icon}
                </div>
              )}
              <div>
                <h3 className="text-xl font-bold text-gray-900 tracking-tight">{title}</h3>
                {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
              </div>
            </div>
            <button 
              onClick={onClose} 
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Content */}
        <div className={`p-6 overflow-y-auto ${size === 'full' ? 'flex-1' : 'max-h-[calc(100vh-12rem)]'}`}>
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/80 rounded-b-2xl flex justify-end gap-3 sticky bottom-0 z-20">
             {footer}
          </div>
        )}
        
        {/* Close Button if no header */}
        {!title && !icon && (
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 bg-white hover:bg-gray-100 p-2 rounded-full transition-colors z-20 shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Modal;
