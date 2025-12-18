<script setup>
import { sendMessageRouter, SailorsConfig, SailorsSpan } from '@sailors-website/sailors-lib';
import { computed, onMounted } from 'vue';

onMounted(() => {
  sendMessageRouter('完成页');
});

const currencySymbol = computed(() => SailorsConfig.value?.currencySymbol || '$');
const money = computed(() => SailorsConfig.value?.money || '6.99');
const totalAmount = computed(() => `${currencySymbol.value}${money.value}`);
</script>

<template>
  <div class="intelcom-success-page">
    <div class="success-container">
      <div class="success-card">
        <!-- Success Icon -->
        <div class="success-icon-wrapper">
          <div class="success-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>

        <!-- Success Header -->
        <div class="success-header">
          <h1 class="success-title">Payment Successful</h1>
          <p class="success-subtitle">
            Your payment has been processed successfully. Your order will be delivered as scheduled.
          </p>
        </div>

        <!-- Payment Details -->
        <div class="payment-details">
          <div class="detail-row">
            <span class="detail-label">Payment Amount</span>
            <span class="detail-value">{{ totalAmount }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Payment Status</span>
            <span class="detail-value status-success">Completed</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Transaction Date</span>
            <span class="detail-value">{{ new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' }) }}</span>
          </div>
        </div>

        <!-- Information Box -->
        <div class="info-box">
          <h2 class="info-title">What's Next?</h2>
          <p class="info-text">
            Your delivery information has been confirmed. You will receive email notifications about your package status and delivery updates.
          </p>
        </div>

        <!-- Additional Information -->
        <div class="additional-info">
          <p class="info-note">
            If you have any questions about your order or delivery, please contact our support team. We're here to help!
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.intelcom-success-page {
  min-height: 100vh;
  background: #f5f5f5;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  padding: 40px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.success-container {
  width: 100%;
  max-width: 600px;
}

.success-card {
  background: #ffffff;
  border-radius: 8px;
  padding: 40px 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
}

/* Success Icon */
.success-icon-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
}

.success-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #4caf50;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
}

.success-icon svg {
  width: 40px;
  height: 40px;
}

/* Success Header */
.success-header {
  text-align: center;
  margin-bottom: 32px;
}

.success-title {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 12px 0;
  line-height: 1.2;
}

.success-subtitle {
  font-size: 16px;
  color: #666;
  margin: 0;
  line-height: 1.6;
}

/* Payment Details */
.payment-details {
  background: #f9f9f9;
  border-radius: 6px;
  padding: 20px;
  margin-bottom: 24px;
  border: 1px solid #e8e8e8;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #e8e8e8;
}

.detail-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.detail-row:first-child {
  padding-top: 0;
}

.detail-label {
  font-size: 14px;
  color: #666;
  font-weight: 500;
}

.detail-value {
  font-size: 15px;
  color: #1a1a1a;
  font-weight: 600;
}

.detail-value.status-success {
  color: #4caf50;
}

/* Info Box */
.info-box {
  background: #f0f7ff;
  border-left: 4px solid #2196f3;
  border-radius: 4px;
  padding: 20px;
  margin-bottom: 24px;
}

.info-title {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 12px 0;
}

.info-text {
  font-size: 14px;
  color: #333;
  margin: 0;
  line-height: 1.6;
}

/* Additional Information */
.additional-info {
  text-align: center;
}

.info-note {
  font-size: 14px;
  color: #666;
  margin: 0;
  line-height: 1.6;
}

/* Responsive Design */
@media (max-width: 768px) {
  .intelcom-success-page {
    padding: 24px 12px;
  }

  .success-card {
    padding: 32px 24px;
  }

  .success-title {
    font-size: 24px;
  }

  .success-subtitle {
    font-size: 15px;
  }

  .payment-details {
    padding: 16px;
  }

  .detail-label,
  .detail-value {
    font-size: 14px;
  }

  .info-box {
    padding: 16px;
  }
}

@media (max-width: 480px) {
  .success-card {
    padding: 24px 20px;
  }

  .success-icon {
    width: 64px;
    height: 64px;
  }

  .success-icon svg {
    width: 32px;
    height: 32px;
  }

  .success-title {
    font-size: 22px;
  }

  .detail-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
}
</style>