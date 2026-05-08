/**
 * Customer Information สำหรับขั้นตอน Checkout
 */

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const customer: CustomerInfo = {
  firstName: 'Sophanut',
  lastName: 'Kocheensakool',
  postalCode: '83000',
};
