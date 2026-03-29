interface AvatarProps {
  initials: string;
  imageUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Avatar = ({ initials, imageUrl, size = 'md' }: AvatarProps) => {
  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-14 w-14 text-lg'
  };

  return (
    <div className={`relative flex items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold ${sizeClasses[size]}`}>
      {imageUrl ? (
        <img className="h-full w-full rounded-full object-cover" src={imageUrl} alt={initials} />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};

export default Avatar;
