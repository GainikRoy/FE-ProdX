import React from 'react';
import './Button.css';

type ButtonProps = {
  variant?: 'primary' | 'outline';
  className?: string;
  children: React.ReactNode;
} & (
  | ({ as?: 'a' } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ as: 'button' } & React.ButtonHTMLAttributes<HTMLButtonElement>)
);

const Button: React.FC<ButtonProps> = ({ variant = 'primary', as = 'a', className = '', children, ...rest }) => {
  const Tag = as as any;
  return (
    <Tag className={`ui-btn ui-btn-${variant} ${className}`} {...rest}>
      {children}
    </Tag>
  );
};

export default Button;
