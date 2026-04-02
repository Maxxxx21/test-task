import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faApple,
  faAmazon,
  faUber,
} from '@fortawesome/free-brands-svg-icons';
import {
  faCreditCard,
  faStore,
  faUtensils,
  faShoppingBag,
  faArrowDown,
} from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

interface TransactionIconProps {
  category: string;
  iconBg: string;
  size?: number;
}

function getCategoryIcon(category: string): IconDefinition {
  switch (category) {
    case 'apple': return faApple;
    case 'payment': return faArrowDown;
    case 'food': return faUtensils;
    case 'shopping': return faShoppingBag;
    case 'store': return faStore;
    default: return faCreditCard;
  }
}

const TransactionIcon: React.FC<TransactionIconProps> = ({ category, iconBg, size = 42 }) => {
  const icon = getCategoryIcon(category);

  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: 10,
      backgroundColor: iconBg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}>
      <FontAwesomeIcon icon={icon} style={{ color: '#fff', fontSize: size * 0.45 }} />
    </div>
  );
};

export default TransactionIcon;
