import { toast } from 'sonner';

export const isPublicLocked =
  process.env.NEXT_PUBLIC_IS_PUBLIC_LOCKED === 'true';

export const handlePublicLockedClick = (
  originalHandler?: () => void,
  featureName?: string
) => {
  return () => {
    if (isPublicLocked) {
      toast.info(
        featureName
          ? `${featureName} feature will be available soon`
          : 'This feature will be available soon'
      );
    } else if (originalHandler) {
      originalHandler();
    }
  };
};

export const wrapButtonWithPublicLocked = (
  onClick: (() => void) | undefined,
  featureName?: string
) => {
  if (isPublicLocked) {
    return handlePublicLockedClick(onClick, featureName);
  }
  return onClick;
};
