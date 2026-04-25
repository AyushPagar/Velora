.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 1050;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.overlay.open {
  opacity: 1;
  pointer-events: all;
}

.cartPanel {
  position: fixed;
  top: 0;
  right: -400px;
  width: 400px;
  max-width: 100vw;
  height: 100vh;
  background-color: var(--surface);
  z-index: 1100;
  box-shadow: -5px 0 30px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.cartPanel.open {
  right: 0;
}

.header {
  padding: 24px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header h2 {
  font-size: 1.5rem;
  margin: 0;
}

.closeBtn {
  color: var(--text-muted);
  padding: 8px;
}

.closeBtn:hover {
  color: var(--text-main);
}

.items {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.empty {
  text-align: center;
  color: var(--text-muted);
  margin-top: 48px;
}

.item {
  display: flex;
  align-items: center;
  gap: 16px;
}

.itemImage {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: var(--radius-sm);
}

.itemDetails {
  flex: 1;
}

.itemDetails h4 {
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  margin-bottom: 4px;
}

.itemPrice {
  color: var(--primary);
  font-weight: 700;
  margin-bottom: 8px;
}

.quantityControls {
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: var(--background);
  padding: 4px 8px;
  border-radius: var(--radius-full);
  width: fit-content;
}

.quantityControls button {
  color: var(--text-main);
  display: flex;
  align-items: center;
  justify-content: center;
}

.quantityControls span {
  font-weight: 600;
  font-size: 0.9rem;
  min-width: 16px;
  text-align: center;
}

.removeBtn {
  color: #ff4d4f;
  padding: 8px;
}

.removeBtn:hover {
  background-color: rgba(255, 77, 79, 0.1);
  border-radius: 50%;
}

.footer {
  padding: 24px;
  border-top: 1px solid var(--border);
  background-color: var(--surface);
}

.total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 24px;
}

.checkoutBtn {
  width: 100%;
}

@media (max-width: 480px) {
  .cartPanel {
    width: 100vw;
  }
}
