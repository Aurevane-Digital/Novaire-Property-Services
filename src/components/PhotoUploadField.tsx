import { ChangeEvent, DragEvent, useEffect, useId, useRef, useState } from 'react';

export interface UploadedPhoto {
  id: string;
  file: File;
  previewUrl: string;
}

interface PhotoUploadFieldProps {
  photos: UploadedPhoto[];
  onChange: (photos: UploadedPhoto[]) => void;
  surfaceVariant?: 'cream' | 'white';
  maxPhotos?: number;
}

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

export function PhotoUploadField({
  photos,
  onChange,
  surfaceVariant = 'cream',
  maxPhotos = 6,
}: PhotoUploadFieldProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  const photosRef = useRef(photos);
  photosRef.current = photos;

  useEffect(() => {
    return () => {
      photosRef.current.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, []);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const remainingSlots = maxPhotos - photos.length;
    if (remainingSlots <= 0) {
      setUploadNotice(`Maximum of ${maxPhotos} photos allowed per request.`);
      return;
    }

    const validItems: UploadedPhoto[] = [];
    let skippedNotice: string | null = null;

    Array.from(fileList).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        skippedNotice = 'Only image files (JPG, PNG, WEBP, HEIC) can be attached.';
        return;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        skippedNotice = 'Each photo must be under 10 MB.';
        return;
      }
      if (validItems.length < remainingSlots) {
        validItems.push({
          id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
          file,
          previewUrl: URL.createObjectURL(file),
        });
      } else {
        skippedNotice = `Only the first ${maxPhotos} photos were added.`;
      }
    });

    setUploadNotice(skippedNotice);
    if (validItems.length > 0) {
      onChange([...photos, ...validItems]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    addFiles(e.target.files);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const handleRemove = (id: string) => {
    const target = photos.find((p) => p.id === id);
    if (target) {
      URL.revokeObjectURL(target.previewUrl);
    }
    setUploadNotice(null);
    onChange(photos.filter((p) => p.id !== id));
  };

  const surfaceClass =
    surfaceVariant === 'white' ? 'bg-surface' : 'bg-surface-cream';

  return (
    <div className="flex flex-col gap-gutter-xs">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="font-body text-label-sm uppercase text-on-surface"
        >
          Photos (Optional)
        </label>
        <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
          {photos.length} / {maxPhotos}
        </span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        aria-label="Upload photos of items or property area"
        className={`w-full px-3 py-3 border border-dashed rounded-none cursor-pointer transition-colors duration-state-change flex items-center justify-center gap-gutter-sm text-center ${surfaceClass} ${
          isDragging
            ? 'border-accent bg-accent/10'
            : 'border-outline hover:border-primary'
        }`}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="sr-only"
        />
        <span
          className="material-symbols-outlined text-xl text-accent-text shrink-0"
          aria-hidden="true"
        >
          add_a_photo
        </span>
        <div className="text-left">
          <p className="font-body text-body-sm text-on-surface font-bold">
            Upload or drop photos for a faster quote
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Up to {maxPhotos} images (JPG, PNG, WEBP)
          </p>
        </div>
      </div>

      {uploadNotice && (
        <p role="alert" className="font-body text-body-sm text-error">
          {uploadNotice}
        </p>
      )}

      {photos.length > 0 && (
        <div className="grid grid-cols-3 gap-gutter-xs pt-1">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative aspect-square border border-outline-variant bg-surface-cream overflow-hidden group"
            >
              <img
                src={photo.previewUrl}
                alt={photo.file.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(photo.id);
                }}
                aria-label={`Remove ${photo.file.name}`}
                className="absolute top-1 right-1 w-6 h-6 bg-primary/90 text-on-primary hover:bg-accent hover:text-on-accent flex items-center justify-center cursor-pointer transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
