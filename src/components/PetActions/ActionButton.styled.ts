import styled from 'styled-components';
import Button from '@mui/material/Button';


interface StyledButtonProps {
  $isDisabled?: boolean;
  $variant?: 'contained' | 'outlined' | 'text';
}

export const FeedButton = styled(Button).attrs<StyledButtonProps>(() => ({
  variant: 'contained' as const,
  color: 'success' as const,
}))`
  && {
    background: linear-gradient(45deg, #4caf50 30%, #81c784 90%);
    margin: 4px;
    border-radius: 8px;
    font-weight: 600;
    text-transform: none;
    padding: 8px 16px;
    transition: all 0.2s ease-in-out;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(76, 175, 80, 0.3);
      background: linear-gradient(45deg, #388e3c 30%, #66bb6a 90%);
    }
    
    &:active {
      transform: translateY(0);
    }
    
    &:disabled {
      background: #e0e0e0 !important;
      color: #9e9e9e !important;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }
  }
`;

export const LevelUpButton = styled(Button).attrs(() => ({
  variant: 'contained' as const,
  color: 'primary' as const,
}))`
  && {
    background: linear-gradient(45deg, #2196f3 30%, #21cbf3 90%);
    margin: 4px;
    border-radius: 8px;
    font-weight: 600;
    text-transform: none;
    padding: 8px 16px;
    transition: all 0.2s ease-in-out;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(33, 150, 243, 0.3);
      background: linear-gradient(45deg, #1976d2 30%, #0288d1 90%);
    }
    
    &:disabled {
      background: #e0e0e0 !important;
      color: #9e9e9e !important;
    }
  }
`;

export const CheerButton = styled(Button).attrs(() => ({
  variant: 'contained' as const,
  color: 'warning' as const,
}))`
  && {
    background: linear-gradient(45deg, #ff9800 30%, #ffb74d 90%);
    margin: 4px;
    border-radius: 8px;
    font-weight: 600;
    text-transform: none;
    padding: 8px 16px;
    transition: all 0.2s ease-in-out;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(255, 152, 0, 0.3);
      background: linear-gradient(45deg, #f57c00 30%, #ffa726 90%);
    }
    
    &:disabled {
      background: #e0e0e0 !important;
      color: #9e9e9e !important;
    }
  }
`;

export const ResetButton = styled(Button).attrs(() => ({
  variant: 'outlined' as const,
  color: 'secondary' as const,
}))`
  && {
    margin: 4px;
    border-radius: 8px;
    border-width: 2px;
    font-weight: 600;
    text-transform: none;
    padding: 8px 16px;
    transition: all 0.2s ease-in-out;
    
    &:hover {
      border-width: 3px;
      background-color: rgba(156, 39, 176, 0.1);
      transform: translateY(-2px);
    }
    
    &:active {
      transform: translateY(0);
    }
    
    &:disabled {
      border-color: #e0e0e0 !important;
      color: #9e9e9e !important;
    }
  }
`;

export const ActionButtonsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
  
  @media (min-width: 600px) {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }
`;

export const ButtonIcon = styled.span`
  margin-right: 8px;
  font-size: 1.2em;
`;