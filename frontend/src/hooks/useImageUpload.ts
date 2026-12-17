import { useState, useRef, useEffect, useCallback } from 'react';
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE } from '../constants';

function validateImage(file: File): string | null {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return 'Only JPG, PNG, and WEBP files are allowed';
  }
  if (file.size > MAX_FILE_SIZE) {
    return `File is too large (max ${MAX_FILE_SIZE / 1024 / 1024} MB)`;
  }
  return null;
}

export function useImageUpload(file: File | null, onFileChange: (file: File | null) => void) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragCounter = useRef(0);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  useEffect(() => {
    if (!file && preview) {
      URL.revokeObjectURL(preview);
      setPreview(null);
    }
  }, [file, preview]);

  const acceptFile = useCallback(
    (file: File) => {
      const validationError = validateImage(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      setError(null);
      setPreview((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(file);
      });
      onFileChange(file);
    },
    [onFileChange],
  );

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current === 0) setIsDragOver(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounter.current = 0;
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) acceptFile(file);
    },
    [acceptFile],
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) acceptFile(file);
      e.target.value = '';
    },
    [acceptFile],
  );

  const handleClear = useCallback(() => {
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    onFileChange(null);
  }, [onFileChange]);

  const triggerFileDialog = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return {
    preview,
    isDragOver,
    error,
    fileInputRef,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    handleFileSelect,
    handleClear,
    triggerFileDialog,
  };
}
