import { toast } from 'sonner';

export const isStaging = process.env.NEXT_PUBLIC_IS_STAGING === 'true';

export const handleStagingClick = (
  originalHandler?: () => void,
  featureName?: string
) => {
  return () => {
    if (isStaging) {
      toast.info(
        featureName
          ? `${featureName} feature is not available in the private session`
          : 'This feature is not available in the private session'
      );
    } else if (originalHandler) {
      originalHandler();
    }
  };
};

export const wrapButtonWithStaging = (
  onClick: (() => void) | undefined,
  featureName?: string
) => {
  if (isStaging) {
    return handleStagingClick(onClick, featureName);
  }
  return onClick;
};
