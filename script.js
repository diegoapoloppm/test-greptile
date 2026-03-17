class CardGenerator {
  constructor() {
    this.cards = [];
    this.cardIdCounter = 0;
    this.initializeElements();
    this.bindEvents();
    this.loadCardsFromStorage();
    this.updateStats();
  }

  initializeElements() {
    this.titleInput = document.getElementById("cardTitle");
    this.contentInput = document.getElementById("cardContent");
    this.bgColorInput = document.getElementById("bgColor");
    this.textColorInput = document.getElementById("textColor");
    this.createButton = document.getElementById("createCard");
    this.clearButton = document.getElementById("clearAll");
    this.cardsGrid = document.getElementById("cardsGrid");
    this.cardCountElement = document.getElementById("cardCount");

    // Calculadora
    this.num1Input = document.getElementById("num1");
    this.num2Input = document.getElementById("num2");
    this.sumButton = document.getElementById("sumBtn");
    this.resultElement = document.getElementById("result");

    // Galería de imágenes
    this.galleryImage = document.getElementById("galleryImage");
    this.changeImageBtn = document.getElementById("changeImageBtn");
    this.currentImageIndex = 1;
  }

  bindEvents() {
    this.createButton.addEventListener("click", () => this.createCard());
    this.clearButton.addEventListener("click", () => this.clearAllCards());

    // Calculadora
    this.sumButton.addEventListener("click", () => this.sumNumbers());
    this.num1Input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.num2Input.focus();
    });
    this.num2Input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.sumNumbers();
    });

    // Galería de imágenes
    this.changeImageBtn.addEventListener("click", () => this.changeImage());

    // Eventos para validación en tiempo real
    this.titleInput.addEventListener("input", () => this.validateInputs());
    this.contentInput.addEventListener("input", () => this.validateInputs());

    // Eventos de teclado
    this.titleInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        this.contentInput.focus();
      }
    });

    this.contentInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter" && e.ctrlKey) {
        e.preventDefault();
        this.createCard();
      }
    });

    // Eventos de cambio de color
    this.bgColorInput.addEventListener("change", () =>
      this.updateColorPreview(),
    );
    this.textColorInput.addEventListener("change", () =>
      this.updateColorPreview(),
    );
  }

  validateInputs() {
    const title = this.titleInput.value.trim();
    const content = this.contentInput.value.trim();

    this.createButton.disabled = !title || !content;

    if (title && content) {
      this.createButton.style.opacity = "1";
    } else {
      this.createButton.style.opacity = "0.6";
    }
  }

  updateColorPreview() {
    // Esta función puede ser extendida para mostrar una vista previa de los colores
    console.log("Colores actualizados");
  }

  createCard() {
    const title = this.titleInput.value.trim();
    const content = this.contentInput.value.trim();
    const bgColor = this.bgColorInput.value;
    const textColor = this.textColorInput.value;

    if (!title || !content) {
      this.showMessage("Por favor, completa todos los campos", "error");
      return;
    }

    const card = {
      id: ++this.cardIdCounter,
      title,
      content,
      bgColor,
      textColor,
      createdAt: new Date().toISOString(),
    };

    this.cards.push(card);
    this.renderCard(card);
    this.saveCardsToStorage();
    this.clearInputs();
    this.updateStats();
    this.showMessage("¡Tarjeta creada exitosamente!", "success");
  }

  renderCard(card) {
    const cardElement = document.createElement("div");
    cardElement.className = "card";
    cardElement.dataset.cardId = card.id;
    cardElement.style.backgroundColor = card.bgColor;
    cardElement.style.color = card.textColor;

    cardElement.innerHTML = `
            <button class="card-delete" onclick="cardGenerator.deleteCard(${card.id})" title="Eliminar tarjeta">×</button>
            <button class="card-duplicate" onclick="cardGenerator.duplicateCard(${card.id})" title="Duplicar tarjeta">📋</button>
            <h3>${this.escapeHtml(card.title)}</h3>
            <p>${this.escapeHtml(card.content)}</p>
            <small style="opacity: 0.7; font-size: 0.8rem;">
                ${this.formatDate(card.createdAt)}
            </small>
        `;

    // Añadir evento de clic para copiar contenido
    cardElement.addEventListener("click", (e) => {
      if (
        !e.target.classList.contains("card-delete") &&
        !e.target.classList.contains("card-duplicate")
      ) {
        this.copyCardContent(card);
      }
    });

    // Si no hay tarjetas, eliminar el estado vacío
    const emptyState = this.cardsGrid.querySelector(".empty-state");
    if (emptyState) {
      emptyState.remove();
    }

    this.cardsGrid.appendChild(cardElement);
  }

  deleteCard(cardId) {
    const cardElement = document.querySelector(`[data-card-id="${cardId}"]`);
    if (cardElement) {
      cardElement.style.animation = "cardDisappear 0.3s ease-out";
      setTimeout(() => {
        cardElement.remove();
        this.cards = this.cards.filter((card) => card.id !== cardId);
        this.saveCardsToStorage();
        this.updateStats();
        this.checkEmptyState();
        this.showMessage("Tarjeta eliminada", "info");
      }, 300);
    }
  }

  clearAllCards() {
    if (this.cards.length === 0) {
      this.showMessage("No hay tarjetas para eliminar", "info");
      return;
    }

    if (
      confirm(
        `¿Estás seguro de que quieres eliminar las ${this.cards.length} tarjetas?`,
      )
    ) {
      this.cards = [];
      this.cardsGrid.innerHTML = "";
      this.saveCardsToStorage();
      this.updateStats();
      this.checkEmptyState();
      this.showMessage("Todas las tarjetas han sido eliminadas", "success");
    }
  }

  checkEmptyState() {
    if (this.cards.length === 0) {
      this.cardsGrid.innerHTML = `
                <div class="empty-state">
                    <h2>📝 No hay tarjetas aún</h2>
                    <p>Crea tu primera tarjeta usando el formulario de arriba</p>
                </div>
            `;
    }
  }

  copyCardContent(card) {
    const text = `📌 ${card.title}\n\n${card.content}`;

    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          this.showMessage("¡Contenido copiado al portapapeles!", "success");
        })
        .catch(() => {
          this.fallbackCopyToClipboard(text);
        });
    } else {
      this.fallbackCopyToClipboard(text);
    }
  }

  duplicateCard(cardId) {
    const card = this.cards.find((card) => card.id === cardId);
    const newCard = {
      id: ++this.cardIdCounter,
      title: `${card.title} (copia)`,
      content: card.content,
      bgColor: card.bgColor,
      textColor: card.textColor,
      createdAt: new Date().toISOString(),
    };

    this.cards.push(newCard);
    this.renderCard(newCard);
    this.saveCardsToStorage();
    this.updateStats();
    this.showMessage("¡Tarjeta duplicada!", "success");
  }

  fallbackCopyToClipboard(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    try {
      document.execCommand("copy");
      this.showMessage("¡Contenido copiado al portapapeles!", "success");
    } catch (err) {
      this.showMessage("No se pudo copiar el contenido", "error");
    }

    document.body.removeChild(textarea);
  }

  clearInputs() {
    this.titleInput.value = "";
    this.contentInput.value = "";
    this.titleInput.focus();
    this.validateInputs();
  }

  updateStats() {
    this.cardCountElement.textContent = this.cards.length;

    // Animar el contador
    this.cardCountElement.style.animation = "none";
    setTimeout(() => {
      this.cardCountElement.style.animation = "pulse 0.3s ease-out";
    }, 10);
  }

  saveCardsToStorage() {
    try {
      localStorage.setItem("interactiveCards", JSON.stringify(this.cards));
      localStorage.setItem("cardIdCounter", this.cardIdCounter.toString());
    } catch (error) {
      console.error("Error al guardar en localStorage:", error);
      this.showMessage("No se pudieron guardar las tarjetas", "error");
    }
  }

  loadCardsFromStorage() {
    try {
      const savedCards = localStorage.getItem("interactiveCards");
      const savedCounter = localStorage.getItem("cardIdCounter");

      if (savedCards) {
        this.cards = JSON.parse(savedCards);
        this.cardIdCounter = savedCounter
          ? parseInt(savedCounter)
          : this.cards.length;

        // Renderizar tarjetas guardadas
        this.cards.forEach((card) => this.renderCard(card));
      }

      this.checkEmptyState();
    } catch (error) {
      console.error("Error al cargar desde localStorage:", error);
      this.cards = [];
      this.checkEmptyState();
    }
  }

  showMessage(message, type = "info") {
    const messageElement = document.createElement("div");
    messageElement.className = `message message-${type}`;
    messageElement.textContent = message;
    messageElement.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 20px;
      border-radius: 8px;
      color: white;
      font-weight: 500;
      z-index: 1000;
      animation: slideInRight 0.3s ease-out;
      max-width: 300px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;

    // Colores según el tipo
    const colors = {
      success: "#10b981",
      error: "#ef4444",
      info: "#3b82f6",
    };

    messageElement.style.backgroundColor = colors[type] || colors.info;

    document.body.appendChild(messageElement);

    setTimeout(() => {
      messageElement.style.animation = "slideOutRight 0.3s ease-out";
      setTimeout(() => {
        if (messageElement.parentNode) {
          messageElement.parentNode.removeChild(messageElement);
        }
      }, 300);
    }, 3000);
  }

  this.checkEmptyState();
} catch (error) {
  console.error("Error al cargar desde localStorage:", error);
  this.cards = [];
  this.checkEmptyState();
}
}

showMessage(message, type = "info") {
const messageElement = document.createElement("div");
messageElement.className = `message message-${type}`;
messageElement.textContent = message;
messageElement.style.cssText = `
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 15px 20px;
  border-radius: 8px;
  color: white;
  font-weight: 500;
  z-index: 1000;
  animation: slideInRight 0.3s ease-out;
  max-width: 300px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
`;

// Colores según el tipo
const colors = {
  success: "#10b981",
  error: "#ef4444",
  info: "#3b82f6",
};

messageElement.style.backgroundColor = colors[type] || colors.info;

document.body.appendChild(messageElement);

setTimeout(() => {
  messageElement.style.animation = "slideOutRight 0.3s ease-out";
  setTimeout(() => {
    if (messageElement.parentNode) {
      messageElement.parentNode.removeChild(messageElement);
    if (diffDays === 0) {
      const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
      if (diffHours === 0) {
        const diffMinutes = Math.floor(diffTime / (1000 * 60));
        return diffMinutes === 0 ? "Ahora" : `Hace ${diffMinutes} min`;
      }
      return `Hace ${diffHours} h`;
    } else if (diffDays === 1) {
      return "Ayer";
    } else if (diffDays < 7) {
      return `Hace ${diffDays} días`;
    } else {
      return date.toLocaleDateString("es-ES");
    }
  }

  duplicateCard(cardId) {
    const card = this.cards.find((card) => card.id === cardId);
    const newCard = {
      id: ++this.cardIdCounter,
      title: `${card.title} (copia)`,
      content: card.content,
      bgColor: card.bgColor,
      textColor: card.textColor,
      createdAt: new Date().toISOString(),
    };

    this.cards.push(newCard);
    this.renderCard(newCard);
    this.saveCardsToStorage();
    this.updateStats();
    this.showMessage("¡Tarjeta duplicada!", "success");
  }
}

// Añadir animaciones CSS adicionales
const additionalStyles = document.createElement("style");
additionalStyles.textContent = `
    @keyframes cardDisappear {
        to {
            opacity: 0;
            transform: scale(0.8) rotate(10deg);
        }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;

document.head.appendChild(additionalStyles);

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  window.cardGenerator = new CardGenerator();

  // Poner el foco en el primer input
  document.getElementById("cardTitle").focus();

  // Mostrar mensaje de bienvenida
  setTimeout(() => {
    cardGenerator.showMessage("¡Bienvenido! Crea tu primera tarjeta", "info");
  }, 500);
});

// Prevenir errores globales
window.addEventListener("error", (e) => {
  console.error("Error en la aplicación:", e.error);
});

window.addEventListener("unhandledrejection", (e) => {
  console.error("Promesa rechazada no manejada:", e.reason);
});
