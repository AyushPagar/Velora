.dashboardContainer {
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  min-height: calc(100vh - 200px);
}

.dashboardHeader {
  text-align: center;
  margin-bottom: 3rem;
}

.dashboardHeader h2 {
  font-size: 2.5rem;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.dashboardHeader p {
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.dashboardContent {
  display: grid;
  gap: 2rem;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .dashboardContent {
    grid-template-columns: 1fr 2fr;
  }
}

.card {
  background-color: var(--card-bg);
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-md);
}

.card h3 {
  font-size: 1.5rem;
  color: var(--text-primary);
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-color);
}

.card p {
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
}

.emptyOrders {
  text-align: center;
  padding: 2rem;
  color: var(--text-secondary);
  background-color: var(--bg-color);
  border-radius: var(--border-radius);
  border: 1px dashed var(--border-color);
}

.actions {
  grid-column: 1 / -1;
  display: flex;
  justify-content: flex-start;
  margin-top: 1rem;
}

.logoutBtn {
  background-color: var(--danger-color, #ef4444);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--border-radius);
  cursor: pointer;
  font-weight: 500;
  transition: opacity 0.2s;
}

.logoutBtn:hover {
  opacity: 0.9;
}
