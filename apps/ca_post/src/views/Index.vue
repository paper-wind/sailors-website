<script setup>
import { computed } from 'vue';

// Calculate dates dynamically
const today = new Date();
const threeDaysAgo = new Date(today);
threeDaysAgo.setDate(today.getDate() - 3);

const twoDaysAgo = new Date(today);
twoDaysAgo.setDate(today.getDate() - 2);

const oneDayAgo = new Date(today);
oneDayAgo.setDate(today.getDate() - 1);

// Format date as MM/DD/YYYY
const formatDate = (date) => {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();
  return `${month}/${day}/${year}`;
};

// Computed dates
const todayFormatted = computed(() => formatDate(today));
const threeDaysAgoFormatted = computed(() => formatDate(threeDaysAgo));
const twoDaysAgoFormatted = computed(() => formatDate(twoDaysAgo));
const oneDayAgoFormatted = computed(() => formatDate(oneDayAgo));

// Redelivery date (3 days from today)
const redeliveryDate = new Date(today);
redeliveryDate.setDate(today.getDate() + 3);
const redeliveryDateFormatted = computed(() => formatDate(redeliveryDate));
</script>

<template>
  <div class="canada-post-index">
    <!-- Hero Image Section -->
    <div class="hero-section">
      <div class="hero-image-wrapper">
        <img 
          src="../assets/images/ccmopc-31843-image-1-mobile.png" 
          alt="Canada Post" 
          class="hero-image"
        />
        <!-- Hero Text Overlay -->
        <div class="hero-text-overlay">
          <div class="hero-content">
            <h1 class="hero-title">Track Your Package</h1>
            <p class="hero-subtitle">Stay informed about your shipment's journey with real-time updates</p>
          </div>
        </div>
      </div>
      <!-- Header and Button Container -->
      <div class="header-button-container">
        <div class="tracking-content">
          <h1 class="tracking-title">Track Your Shipment</h1>
          
          <div class="tracking-number-section">
            <span class="tracking-label">Your tracking number</span>
            <span class="tracking-number-value">358739417</span>
          </div>

          <div class="delivery-status-section">
            <h2 class="delivery-status-title">Delivery Attempt Failed</h2>
            <p class="delivery-status-description">
              Your shipment could not be delivered due to an incorrect or incomplete address.
            </p>
            <p class="delivery-status-info">
              Your shipment has been returned to the distribution center.
            </p>
          </div>

          <div class="action-section">
            <p class="action-hint">Update your address to schedule a new delivery attempt on <span class="delivery-date">{{ redeliveryDateFormatted }}</span></p>
            <button class="update-address-btn" type="button">
              Update Address
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="index-container">
      <!-- Package Status Card -->
      <section class="status-card-section">
        <div class="status-card">
          <div class="status-header">
            <div class="status-title-wrapper">
              <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="35px" height="35px" viewBox="0 0 99 98" enable-background="new 0 0 99 98" xml:space="preserve" class="status-icon"><title>Canada Post</title><path fill="#D92C27" d="M92.807,48.584c0,23.694-19.196,42.903-42.924,42.903c-23.693,0-42.898-19.209-42.898-42.903  c0-23.715,19.205-42.918,42.898-42.918C73.61,5.666,92.807,24.869,92.807,48.584z"></path><g><polygon fill="#FFFFFF" points="36.293,54.172 39.335,51.131 73.333,49.602 74.854,48.085 41.357,48.085 23.09,26.75    83.985,47.063 63.696,67.378 23.09,67.378 27.159,63.304 61.146,61.79 62.651,60.261 30.191,60.261 33.243,57.208 67.239,55.688    68.762,54.172  "></polygon></g></svg>
              <h2 class="status-title">Delivery Status</h2>
            </div>
            <!-- <p class="tracking-number">Tracking Number: CP123456789CA</p> -->
          </div>

          <div class="timeline-wrapper">
            <div class="timeline-item timeline-item--completed">
              <div class="timeline-marker">
                <div class="timeline-dot">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l2.5 2.5L10 3" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                <div class="timeline-line"></div>
              </div>
              <div class="timeline-content">
                <div class="timeline-label">Item Processed</div>
                <div class="timeline-date">{{ threeDaysAgoFormatted }}</div>
                <div class="timeline-description">
                  Your package has been received and processed at the origin facility. It is being prepared for shipment.
                </div>
              </div>
            </div>

            <div class="timeline-item timeline-item--completed">
              <div class="timeline-marker">
                <div class="timeline-dot">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l2.5 2.5L10 3" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                <div class="timeline-line"></div>
              </div>
              <div class="timeline-content">
                <div class="timeline-label">Shipped</div>
                <div class="timeline-date">{{ twoDaysAgoFormatted }}</div>
                <div class="timeline-description">
                  Your package has been dispatched from the origin facility and is en route to the destination.
                </div>
              </div>
            </div>

            <div class="timeline-item timeline-item--completed">
              <div class="timeline-marker">
                <div class="timeline-dot">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l2.5 2.5L10 3" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                <div class="timeline-line"></div>
              </div>
              <div class="timeline-content">
                <div class="timeline-label">In Transit</div>
                <div class="timeline-date">{{ oneDayAgoFormatted }}</div>
                <div class="timeline-description">
                  Your package is currently in transit and moving through our network toward the delivery destination.
                </div>
              </div>
            </div>

            <div class="timeline-item timeline-item--failed">
              <div class="timeline-marker">
                <div class="timeline-dot">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M3 3l6 6M9 3l-6 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                <div class="timeline-line"></div>
              </div>
              <div class="timeline-content">
                <div class="timeline-label">Delivery Failed</div>
                <div class="timeline-date timeline-date--failed">{{ todayFormatted }}</div>
                <div class="timeline-description timeline-description--failed">
                  The delivery attempt was unsuccessful due to incomplete or incorrect address information. Please verify and update your delivery details to proceed with redelivery.
                </div>
              </div>
            </div>

            <div class="timeline-item timeline-item--pending">
              <div class="timeline-marker">
                <div class="timeline-dot"></div>
                <div class="timeline-line"></div>
              </div>
              <div class="timeline-content">
                <div class="timeline-label">Out for Delivery</div>
                <div class="timeline-date timeline-date--pending">Pending</div>
              </div>
            </div>

            <div class="timeline-item timeline-item--pending">
              <div class="timeline-marker">
                <div class="timeline-dot"></div>
              </div>
              <div class="timeline-content">
                <div class="timeline-label">Delivery Attempted</div>
                <div class="timeline-date timeline-date--pending">Pending</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Action Card -->
      <section class="action-card-section">
        <div class="action-card">
          <button class="submit-btn" type="button">
            Redelivery
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.canada-post-index {
  min-height: 100vh;
  background: #ffffff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* Hero Section */
.hero-section {
  width: 100%;
  background: #fff;
  overflow: visible;
  position: relative;
  border-bottom: .5px solid #E5002B;
}

.hero-image-wrapper {
  position: relative;
  width: 100%;
}

.hero-image {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  vertical-align: bottom;
}

/* Hero Text Overlay */
.hero-text-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: stretch;
  padding: 0;
  z-index: 1;
  pointer-events: none;
}

.hero-content {
  width: 100%;
  padding: 22px 24px 5px;
  text-align: left;
  pointer-events: auto;
}

.hero-title {
  font-size: 28px;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 16px 0;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.4);
  line-height: 1.2;
  letter-spacing: -0.5px;
}

.hero-subtitle {
  font-size: 15px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.98);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.5;
  margin: 0;
  max-width: 100%;
}

/* Container */
.index-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  position: relative;
}

/* Secondary Hero Image */
.secondary-hero-image {
  width: 100%;
  margin: 0;
  overflow: hidden;
  background: #E5002B;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 20px 0;
  min-height: 150px;
}

.secondary-hero-img {
  width: 300px;
  height: auto;
  display: block;
  object-fit: contain;
  vertical-align: top;
}

@media (min-width: 769px) {
  .secondary-hero-image {
    padding: 40px 0;
    min-height: 350px;
  }

  .secondary-hero-img {
    width: 500px;
    max-width: 100%;
  }

  .status-card {
    padding: 0 50px 50px 50px;
  }

  .status-header {
    padding-top: 40px;
  }
}

/* Header and Button Container */
.header-button-container {
  position: relative;
  background: #ffffff;
  padding: 50px 20px;
  width: 100%;
  z-index: 10;
}

/* Tracking Content */
.tracking-content {
  max-width: 800px;
  margin: 0 auto;
}

.tracking-title {
  font-size: 38px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 24px;
  line-height: 1.2;
  text-align: left;
}

.tracking-number-section {
  text-align: left;
  margin-bottom: 32px;
  padding: 20px 20px 20px 0;
  background: #f8f9fa;
  border-radius: 8px;
}

.tracking-label {
  display: block;
  font-size: 16px;
  color: #666666;
  margin-bottom: 8px;
  font-weight: 500;
}

.tracking-number-value {
  display: block;
  font-size: 30px;
  font-weight: 700;
  color: #E5002B;
  font-family: 'Courier New', Courier, monospace;
  letter-spacing: 2px;
}

.delivery-status-section {
  margin-bottom: 32px;
  text-align: left;
}

.delivery-status-title {
  font-size: 26px;
  font-weight: 700;
  color: #E5002B;
  margin-bottom: 16px;
  line-height: 1.3;
}

.delivery-status-description {
  font-size: 18px;
  color: #333333;
  line-height: 1.6;
  margin-bottom: 12px;
}

.delivery-status-info {
  font-size: 17px;
  color: #666666;
  line-height: 1.6;
}

.action-section {
  text-align: left;
  padding-top: 24px;
  border-top: 1px solid #e8e8e8;
}

.action-hint {
  font-size: 17px;
  color: #666666;
  margin-bottom: 20px;
  line-height: 1.5;
}

.delivery-date {
  color: #E5002B;
  font-weight: 600;
}

.update-address-btn {
  padding: 16px 48px;
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  background: #E5002B;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 200px;
  box-shadow: 0 4px 16px rgba(229, 0, 43, 0.25);
}

.update-address-btn:hover {
  background: #C20024;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(229, 0, 43, 0.35);
}

.update-address-btn:active {
  transform: translateY(0);
}

.resubmit-btn-top:active {
  transform: translateY(0);
}

/* Tracking Card */
.tracking-card-section {
  margin-bottom: 32px;
}

.tracking-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #e8e8e8;
}

.card-header {
  margin-bottom: 24px;
}

.card-title {
  font-size: 24px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 8px;
}

.card-hint {
  font-size: 16px;
  color: #666666;
  font-weight: 400;
}

.input-group {
  display: flex;
  gap: 16px;
  align-items: stretch;
}

.tracking-input {
  flex: 1;
  padding: 16px 20px;
  font-size: 18px;
  border: 2px solid #d0d0d0;
  border-radius: 8px;
  background: #ffffff;
  color: #1a1a1a;
  font-family: 'Courier New', Courier, monospace;
  letter-spacing: 1.5px;
  transition: all 0.3s ease;
}

.tracking-input:focus {
  outline: none;
  border-color: #D92C27;
  box-shadow: 0 0 0 4px rgba(217, 44, 39, 0.1);
}

.tracking-input::placeholder {
  color: #999999;
  letter-spacing: normal;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.track-btn {
  padding: 16px 48px;
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  background: #D92C27;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  min-width: 140px;
}

.track-btn:hover {
  background: #B82520;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(217, 44, 39, 0.3);
}

.track-btn:active {
  transform: translateY(0);
}

/* Status Card */
.status-card-section {
  margin-top: 60px;
  margin-bottom: 32px;
}

.status-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 0 40px 40px 40px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.status-header {
  margin-bottom: 32px;
  margin-left: -15px;
  padding-bottom: 24px;
  border-bottom: 2px solid #f0f0f0;
}

.status-title-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.status-icon {
  flex-shrink: 0;
}

.status-title {
  font-size: 28px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0;
  /* margin-bottom: 12px; */
}

.tracking-number {
  font-size: 16px;
  color: #666666;
  font-family: 'Courier New', Courier, monospace;
  letter-spacing: 1px;
}

/* Timeline Style */
.timeline-wrapper {
  position: relative;
  padding-left: 40px;
}

.timeline-item {
  position: relative;
  padding-bottom: 56px;
  display: flex;
  align-items: flex-start;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-marker {
  position: absolute;
  left: -40px;
  top: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.timeline-dot {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #e0e0e0;
  border: 3px solid #ffffff;
  box-shadow: 0 0 0 2px #e0e0e0;
  z-index: 2;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.timeline-dot svg {
  display: block;
}

.timeline-line {
  width: 2px;
  flex: 1;
  background: #e0e0e0;
  margin-top: 10px;
  margin-bottom: 10px;
}

.timeline-item--completed .timeline-dot {
  background: #4caf50;
  box-shadow: 0 0 0 2px #4caf50;
  border-color: #ffffff;
}

.timeline-item--completed .timeline-line {
  background: #4caf50;
}

.timeline-item--failed .timeline-dot {
  background: #D92C27;
  box-shadow: 0 0 0 2px #D92C27;
  border-color: #ffffff;
}

.timeline-item--failed .timeline-line {
  background: #D92C27;
}

.timeline-item--pending .timeline-dot {
  background: #ffffff;
  border-color: #e0e0e0;
  box-shadow: 0 0 0 2px #e0e0e0;
}

.timeline-item--pending .timeline-dot svg {
  display: none;
}

.timeline-item--pending .timeline-line {
  background: #e0e0e0;
}

.timeline-content {
  flex: 1;
  padding-top: 2px;
}

.timeline-label {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
  margin-top: -4px;
  margin-bottom: 6px;
  line-height: 1.4;
}

.timeline-item--completed .timeline-label {
  color: #4caf50;
}

.timeline-item--failed .timeline-label {
  color: #D92C27;
  font-weight: 700;
}

.timeline-item--pending .timeline-label {
  color: #999999;
}

.timeline-date {
  font-size: 14px;
  color: #666666;
  font-weight: 400;
  line-height: 1.5;
}

.timeline-item--completed .timeline-date {
  color: #666666;
}

.timeline-date--failed {
  color: #D92C27;
  font-weight: 500;
}

.timeline-date--pending {
  color: #999999;
  font-style: italic;
}

.timeline-description {
  font-size: 12px;
  color: #999999;
  font-weight: 400;
  line-height: 1.6;
  margin-top: 8px;
}

.timeline-description--failed {
  color: #D92C27;
  font-weight: 500;
  margin-top: 10px;
}

.timeline-description--pending {
  color: #999999;
  font-style: italic;
  margin-top: 8px;
}

/* Action Card */
.action-card-section {
  margin-top: 40px;
}

.action-card {
  text-align: center;
}

.submit-btn {
  padding: 16px 48px;
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  background: #D92C27;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 280px;
  box-shadow: 0 4px 16px rgba(217, 44, 39, 0.25);
}

.submit-btn:hover {
  background: #B82520;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(217, 44, 39, 0.35);
}

.submit-btn:active {
  transform: translateY(0);
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-content {
    padding: 18px 20px 5px;
  }

  .hero-title {
    font-size: 26px;
    margin-bottom: 14px;
    letter-spacing: -0.4px;
  }

  .hero-subtitle {
    font-size: 14px;
    max-width: 100%;
  }

  .index-container {
    padding: 15px 16px 24px;
  }

  .header-button-container {
    position: relative;
    width: 100%;
    padding: 18px 20px;
  }

  .secondary-hero-image {
    margin-bottom: 0;
    margin-top: 210px;
  }

  .secondary-hero-img {
    transform: translateY(20px);
  }

  .status-card-section {
    margin-top: 40px;
  }

  .page-title {
    font-size: 32px;
  }

  .page-subtitle {
    font-size: 15px;
  }

  .tracking-title {
    font-size: 30px;
    margin-bottom: 20px;
  }

  .tracking-number-section {
    padding: 16px 16px 16px 0;
    margin-bottom: 24px;
  }

  .tracking-number-value {
    font-size: 24px;
  }

  .delivery-status-title {
    font-size: 22px;
    margin-bottom: 12px;
  }

  .delivery-status-description,
  .delivery-status-info {
    font-size: 16px;
  }

  .action-hint {
    font-size: 16px;
    margin-bottom: 16px;
  }

  .update-address-btn {
    width: 100%;
    min-width: auto;
    padding: 14px 32px;
    font-size: 16px;
  }

  .tracking-card {
    padding: 24px;
  }

  .status-card {
    padding: 0 24px 24px 24px;
  }

  .input-group {
    flex-direction: column;
  }

  .track-btn {
    width: 100%;
    min-width: auto;
  }

  .timeline-wrapper {
    padding-left: 32px;
  }

  .timeline-marker {
    left: -32px;
    height: 100%;
  }

  .timeline-dot {
    width: 18px;
    height: 18px;
  }

  .timeline-dot svg {
    width: 10px;
    height: 10px;
  }

  .timeline-label {
    font-size: 16px;
  }

  .timeline-date {
    font-size: 13px;
  }

  .timeline-line {
    width: 1px;
    flex: 1;
    min-height: 50px;
    margin-top: 10px;
    margin-bottom: 10px;
  }

  .submit-btn {
    width: 100%;
    min-width: auto;
    padding: 14px 32px;
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .hero-content {
    padding: 14px 16px 5px;
  }

  .hero-title {
    font-size: 24px;
    margin-bottom: 12px;
    letter-spacing: -0.3px;
  }

  .hero-subtitle {
    font-size: 13px;
    max-width: 100%;
  }

  .index-container {
    padding: 15px 16px 24px;
  }

  .header-button-container {
    position: relative;
    width: 100%;
    padding: 18px 16px;
  }

  .secondary-hero-image {
    margin-bottom: 0;
    margin-top: 210px;
  }

  .secondary-hero-img {
    transform: translateY(20px);
  }

  .status-card-section {
    margin-top: 30px;
  }

  .tracking-title {
    font-size: 26px;
    margin-bottom: 16px;
  }

  .tracking-number-section {
    padding: 14px 14px 14px 0;
    margin-bottom: 20px;
  }

  .tracking-number-value {
    font-size: 22px;
  }

  .delivery-status-title {
    font-size: 20px;
    margin-bottom: 10px;
  }

  .delivery-status-description,
  .delivery-status-info {
    font-size: 15px;
  }

  .action-hint {
    font-size: 15px;
    margin-bottom: 14px;
  }

  .update-address-btn {
    width: 100%;
    min-width: auto;
    padding: 12px 28px;
    font-size: 15px;
  }

  .card-title {
    font-size: 20px;
  }

  .status-title {
    font-size: 22px;
  }

  .tracking-card,
  .status-card {
    padding: 0 20px 20px 20px;
  }

  .timeline-wrapper {
    padding-left: 28px;
  }

  .timeline-marker {
    left: -28px;
    height: 100%;
  }

  .timeline-dot {
    width: 16px;
    height: 16px;
  }

  .timeline-dot svg {
    width: 8px;
    height: 8px;
  }

  .timeline-label {
    font-size: 15px;
  }

  .timeline-line {
    width: 1px;
    flex: 1;
    min-height: 50px;
    margin-top: 10px;
    margin-bottom: 10px;
  }
}
</style>
