export interface Network {
  id: number;
  chainId: number;
  name: string;
  icon: string;
}

export interface CurrencyToken {
  id: number;
  name: string;
  icon: string;
}

export interface PresaleStats {
  myTotalMETBalance: number;
  myCoinWorthAtLaunch: number;
  totalMetBalance: string;
  worthAtLaunch: string;
  totalAmountRaised: string;
  totalCoinSold: string;
  remainingCoins: string;
  currentPrice: string;
  nextStagePrice: string;
  stage: {
    current: number;
    total: number;
  };
  progress: number;
  currentStageEndDate: string;
  minPurchaseAmount: number;
  isTGEOccured: boolean;
}
