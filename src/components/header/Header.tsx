import React, { useState } from "react";
import { useThemeStore } from "../../hooks/useThemeStore";
import { AI_MODELS, type AIModel } from "../../services/fakeApi";
import styles from "./Header.module.css";

interface HeaderProps {
  onMenuClick: () => void;
  selectedModel: AIModel;
  onModelChange: (model: AIModel) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  selectedModel,
  onModelChange,
}) => {
  const { theme, toggleTheme } = useThemeStore();
  const [showModelDropdown, setShowModelDropdown] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const handleModelSelect = (model: AIModel) => {
    onModelChange(model);
    setShowModelDropdown(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        <button className={styles.menuButton} onClick={onMenuClick}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>

        <div className={styles.modelSelector}>
          <button
            className={styles.modelButton}
            onClick={() => setShowModelDropdown(!showModelDropdown)}
          >
            <span className={styles.modelName}>{selectedModel.name}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={`${styles.chevron} ${
                showModelDropdown ? styles.rotated : ""
              }`}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {showModelDropdown && (
            <div className={styles.modelDropdown}>
              {AI_MODELS.map((model) => (
                <button
                  key={model.id}
                  className={`${styles.modelOption} ${
                    selectedModel.id === model.id ? styles.selected : ""
                  }`}
                  onClick={() => handleModelSelect(model)}
                >
                  <div className={styles.modelInfo}>
                    <span className={styles.modelName}>{model.name}</span>
                    <span className={styles.modelDescription}>
                      {model.description}
                    </span>
                  </div>
                  {selectedModel.id === model.id && (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={styles.rightSection}>
        <button
          className={styles.themeButton}
          onClick={toggleTheme}
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          )}
        </button>

        <div className={styles.settingsContainer}>
          <button
            className={styles.settingsButton}
            onClick={() => setShowSettings(!showSettings)}
            title="Settings"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>

          {showSettings && (
            <div className={styles.settingsDropdown}>
              <div className={styles.settingsItem}>
                <label className={styles.settingsLabel}>
                  <span>Theme</span>
                  <button className={styles.themeToggle} onClick={toggleTheme}>
                    {theme === "light" ? "Dark" : "Light"} Mode
                  </button>
                </label>
              </div>
              <div className={styles.settingsItem}>
                <label className={styles.settingsLabel}>
                  <span>Model</span>
                  <span className={styles.modelInfo}>{selectedModel.name}</span>
                </label>
              </div>
            </div>
          )}
        </div>

        <div className={styles.profile}>
          <div className={styles.avatar}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {(showModelDropdown || showSettings) && (
        <div
          className={styles.overlay}
          onClick={() => {
            setShowModelDropdown(false);
            setShowSettings(false);
          }}
        />
      )}
    </header>
  );
};
