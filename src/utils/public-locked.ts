import { toast } from 'sonner';
import axios from 'axios';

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
  featureName?: string,
  metAmount?: string | number
) => {
  return async () => {
    // Validate stage supply before opening transaction dialog
    if (metAmount !== undefined && metAmount !== '' && String(metAmount) !== '0') {
      try {
        const stagesResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/api/stages`
        );
        const stages = stagesResponse.data.data || [];
        const currentStage = stages.find((stage: any) => stage.isActive) || stages[0];
        
        if (currentStage) {
          const stageRemaining = currentStage.supply - currentStage.sold;
          const metAmountNum = typeof metAmount === 'string' 
            ? parseFloat(metAmount.replace(/,/g, '')) 
            : metAmount;
          
          if (!isNaN(metAmountNum) && metAmountNum > 0 && metAmountNum > stageRemaining) {
            toast.error(
              `Cannot purchase more than available stage supply. Remaining: ${stageRemaining.toLocaleString()} MET`
            );
            return;
          }
        }
      } catch (error) {
        console.error('Error validating stage supply:', error);
        // Continue if validation fails - allow transaction to proceed
      }
    }

    // Check if feature is publicly locked
    if (isPublicLocked) {
      if (onClick) {
        handlePublicLockedClick(onClick, featureName)();
      }
      return;
    }

    // Execute original handler (transaction dialog will open)
    if (onClick) {
      onClick();
    }
  };
};
