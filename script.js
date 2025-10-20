// Investe.ai - Assessor Virtual XP
// Sistema JavaScript para assessoria inteligente de investimentos

// ========== DADOS FICTÍCIOS - INVESTIMENTOS ==========
const INVESTMENT_DATA = {
    currentUser: {
        id: 'user001',
        name: 'João Silva',
        cpf: '123.456.789-00',
        email: 'joao.silva@email.com',
        age: 35,
        income: 8500.00,
        totalPortfolio: 47850.00,
        availableLiquidity: 15000.00,
        investorProfile: 'moderado',
        experience: 'intermediario',
        objective: 'aposentadoria',
        timeframe: 'longo',
        preferences: ['renda-fixa', 'acoes', 'fundos'],
        createdAt: new Date('2023-01-15')
    },
    
    assets: [
        {
            id: 'asset001',
            type: 'renda-fixa',
            category: 'CDB',
            name: 'CDB XP 100% CDI',
            ticker: 'CDB001',
            currentValue: 12500.00,
            purchaseValue: 12000.00,
            quantity: 1,
            yield: 11.25,
            maturity: '2025-12-15',
            riskLevel: 'Baixo',
            liquidity: 'D+1'
        },
        {
            id: 'asset002',
            type: 'renda-variavel',
            category: 'Ações',
            name: 'ITAU UNIBANCO',
            ticker: 'ITUB4',
            currentValue: 8950.00,
            purchaseValue: 8200.00,
            quantity: 250,
            yield: 9.15,
            riskLevel: 'Médio',
            liquidity: 'D+2'
        },
        {
            id: 'asset003',
            type: 'renda-variavel',
            category: 'FII',
            name: 'BTLG11 - BTG Logística',
            ticker: 'BTLG11',
            currentValue: 6800.00,
            purchaseValue: 6500.00,
            quantity: 65,
            yield: 4.62,
            riskLevel: 'Médio',
            liquidity: 'D+2'
        },
        {
            id: 'asset004',
            type: 'renda-fixa',
            category: 'Tesouro',
            name: 'Tesouro IPCA+ 2035',
            ticker: 'NTNB Principal',
            currentValue: 19600.00,
            purchaseValue: 18500.00,
            quantity: 5.7,
            yield: 5.94,
            maturity: '2035-05-15',
            riskLevel: 'Baixo',
            liquidity: 'D+1'
        }
    ],

    marketData: {
        indices: {
            ibovespa: { value: 127850, change: 0.85, changeAbs: 1085 },
            cdi: { value: 11.25, change: 0.00, changeAbs: 0 },
            usdBrl: { value: 5.1245, change: -0.12, changeAbs: -0.0062 },
            ipca: { value: 4.87, change: 0.00, changeAbs: 0 }
        },
        news: [
            {
                id: 'news001',
                title: 'Selic sobe para 11.25% e impacta investimentos',
                summary: 'Entenda como a alta da taxa básica afeta sua carteira',
                time: '2h atrás',
                impact: 'high'
            },
            {
                id: 'news002',
                title: 'Ibovespa registra alta de 0.85% no dia',
                summary: 'Setor financeiro impulsiona o índice',
                time: '4h atrás',
                impact: 'medium'
            }
        ]
    },

    availableAssets: {
        'renda-fixa': [
            {
                id: 'rf001',
                name: 'CDB XP 110% CDI',
                bank: 'XP Investimentos',
                yield: 12.38,
                minInvestment: 1000,
                liquidity: 'D+1',
                rating: 'AAA',
                riskLevel: 'Baixo'
            },
            {
                id: 'rf002', 
                name: 'LCI Banco Inter 95% CDI',
                bank: 'Banco Inter',
                yield: 10.69,
                minInvestment: 500,
                liquidity: 'D+90',
                rating: 'AA',
                riskLevel: 'Baixo',
                taxFree: true
            },
            {
                id: 'rf003',
                name: 'Tesouro SELIC 2029',
                bank: 'Tesouro Nacional',
                yield: 11.25,
                minInvestment: 100,
                liquidity: 'D+1',
                rating: 'AAA',
                riskLevel: 'Muito Baixo'
            }
        ],
        'renda-variavel': [
            {
                id: 'rv001',
                name: 'VALE3 - Vale S.A.',
                sector: 'Mineração',
                price: 65.45,
                change: 2.15,
                volume: 1250000,
                marketCap: 311000000000,
                riskLevel: 'Alto'
            },
            {
                id: 'rv002',
                name: 'PETR4 - Petrobras',
                sector: 'Petróleo',
                price: 38.92,
                change: -0.85,
                volume: 890000,
                marketCap: 507000000000,
                riskLevel: 'Alto'
            }
        ],
        'fundos': [
            {
                id: 'fund001',
                name: 'XP Allocation FIC FIM',
                category: 'Multimercado',
                yield12m: 15.2,
                minInvestment: 500,
                managementFee: 2.0,
                riskLevel: 'Médio'
            },
            {
                id: 'fund002',
                name: 'XP Corporate FIC FIM',
                category: 'Renda Fixa',
                yield12m: 12.8,
                minInvestment: 1000,
                managementFee: 1.5,
                riskLevel: 'Baixo'
            }
        ]
    },

    activities: [
        {
            id: 'act001',
            type: 'investment',
            action: 'buy',
            asset: 'ITUB4',
            amount: 2500.00,
            quantity: 70,
            description: 'Compra de ITUB4 - Estratégia dividendos',
            timestamp: new Date('2024-01-15T14:30:00'),
            status: 'completed'
        },
        {
            id: 'act002', 
            type: 'recommendation',
            action: 'ai_analysis',
            description: 'IA recomendou aumento em renda fixa',
            details: 'Com alta da SELIC, sugerido 60% em RF',
            timestamp: new Date('2024-01-15T10:15:00'),
            status: 'viewed'
        },
        {
            id: 'act003',
            type: 'dividend',
            action: 'received',
            asset: 'BTLG11',
            amount: 156.80,
            description: 'Dividendos recebidos - BTLG11',
            timestamp: new Date('2024-01-14T16:45:00'),
            status: 'completed'
        }
    ]
};

// ========== ESTADO DA APLICAÇÃO ==========
let appState = {
    currentPage: 'dashboard',
    isLoggedIn: false,
    portfolioVisible: true,
    selectedAssetType: 'all',
    aiAnalysisInProgress: false,
    currentRecommendations: null,
    userProfile: null,
    notifications: []
};

// ========== INICIALIZAÇÃO ==========
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Simular carregamento
    setTimeout(() => {
        document.getElementById('loading-screen').style.display = 'none';
        document.getElementById('login-screen').style.display = 'block';
    }, 2000);

    // Event listeners
    setupEventListeners();
    
    // Carregar dados mock
    loadMockData();
}

function setupEventListeners() {
    // Formulário de login
    const loginButton = document.querySelector('.btn-primary');
    if (loginButton) {
        loginButton.addEventListener('click', login);
    }

    // Navegação
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const page = item.getAttribute('onclick').match(/'([^']+)'/)[1];
            showPage(page);
        });
    });
}

// ========== AUTENTICAÇÃO ==========
function login() {
    const user = document.getElementById('login-user').value;
    const password = document.getElementById('login-password').value;

    // Simular validação (em produção seria uma API)
    if (user && password) {
        appState.isLoggedIn = true;
        showMainApp();
        showNotification('Login realizado com sucesso!', 'success');
    } else {
        showNotification('Por favor, preencha todos os campos', 'error');
    }
}

function showDemo() {
    appState.isLoggedIn = true;
    showMainApp();
    showNotification('Modo demonstração ativado', 'info');
}

function showMainApp() {
    console.log('[showMainApp] Iniciando...');
    
    var loginScreen = document.getElementById('login-screen');
    var mainApp = document.getElementById('main-app');
    var loadingScreen = document.getElementById('loading-screen');
    
    console.log('[showMainApp] login-screen encontrado?', loginScreen !== null);
    console.log('[showMainApp] main-app encontrado?', mainApp !== null);
    
    // Esconder loading se ainda estiver visivel
    if (loadingScreen) {
        loadingScreen.style.display = 'none';
        console.log('[showMainApp] Tela de loading ocultada');
    }
    
    if (loginScreen) {
        loginScreen.style.display = 'none';
        loginScreen.style.visibility = 'hidden';
        console.log('[showMainApp] Tela de login ocultada');
    } else {
        console.error('[showMainApp] Elemento login-screen NAO encontrado!');
    }
    
    if (mainApp) {
        mainApp.style.display = 'block';
        mainApp.style.visibility = 'visible';
        mainApp.style.opacity = '1';
        console.log('[showMainApp] Aplicacao principal exibida');
        console.log('[showMainApp] main-app display:', mainApp.style.display);
        console.log('[showMainApp] main-app visibility:', mainApp.style.visibility);
    } else {
        console.error('[showMainApp] Elemento main-app NAO encontrado!');
    }
    
    // Carregar dashboard
    console.log('[showMainApp] Carregando dashboard...');
    try {
        showPage('dashboard');
        loadDashboardData();
    } catch (error) {
        console.error('[showMainApp] Erro ao carregar dashboard:', error);
    }
    console.log('[showMainApp] Concluido');
}

// ========== NAVEGAÇÃO ==========
function showPage(pageName) {
    // Atualizar estado
    appState.currentPage = pageName;
    
    // Esconder todas as páginas
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Mostrar página selecionada
    const targetPage = document.getElementById(pageName + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Atualizar navegação
    updateNavigation(pageName);
    
    // Carregar dados específicos da página
    switch(pageName) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'profile':
            loadProfilePage();
            break;
        case 'recommendation':
            loadRecommendationPage();
            break;
        case 'portfolio':
            loadPortfolioPage();
            break;
        case 'education':
            loadEducationPage();
            break;
    }
}

function updateNavigation(activePage) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        const onclick = item.getAttribute('onclick');
        if (onclick && onclick.includes(activePage)) {
            item.classList.add('active');
        }
    });
}

// ========== DASHBOARD ==========
function loadDashboardData() {
    // Atualizar patrimônio total
    const portfolioElement = document.getElementById('portfolio-value');
    if (portfolioElement) {
        portfolioElement.textContent = formatCurrency(INVESTMENT_DATA.currentUser.totalPortfolio);
    }
    
    // Carregar indicadores de mercado
    loadMarketIndicators();
    
    // Carregar atividades recentes
    loadRecentActivities();
    
    // Atualizar nome do usuário
    const userNameElement = document.getElementById('user-name');
    if (userNameElement) {
        userNameElement.textContent = INVESTMENT_DATA.currentUser.name;
    }
}

function loadRecentTransactions() {
    const recentList = document.getElementById('recent-list');
    if (!recentList) return;
    
    const recentTransactions = MOCK_DATA.transactions
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 5);
    
    recentList.innerHTML = '';
    
    recentTransactions.forEach(transaction => {
        const transactionElement = createTransactionElement(transaction);
        recentList.appendChild(transactionElement);
    });
}

function createTransactionElement(transaction) {
    const div = document.createElement('div');
    div.className = 'transaction-item';
    
    const iconClass = getTransactionIcon(transaction);
    const name = getTransactionName(transaction);
    const time = formatTime(transaction.timestamp);
    const amount = formatCurrency(Math.abs(transaction.amount));
    const amountClass = transaction.amount > 0 ? 'positive' : 'negative';
    const sign = transaction.amount > 0 ? '+' : '-';
    
    div.innerHTML = `
        <div class="transaction-icon ${iconClass}">
            <i class="fas ${getTransactionIconSymbol(transaction)}"></i>
        </div>
        <div class="transaction-details">
            <div class="transaction-name">${name}</div>
            <div class="transaction-time">${time}</div>
        </div>
        <div class="transaction-amount ${amountClass}">
            ${sign}${amount}
        </div>
    `;
    
    return div;
}

function getTransactionIcon(transaction) {
    if (transaction.type === 'loan') return 'loan';
    return transaction.subtype;
}

function getTransactionIconSymbol(transaction) {
    switch(transaction.type) {
        case 'transfer':
            return transaction.subtype === 'sent' ? 'fa-arrow-up' : 'fa-arrow-down';
        case 'loan':
            return 'fa-handshake';
        default:
            return 'fa-exchange-alt';
    }
}

function getTransactionName(transaction) {
    switch(transaction.type) {
        case 'transfer':
            return transaction.subtype === 'sent' 
                ? transaction.recipient 
                : transaction.sender;
        case 'loan':
            return transaction.borrower || transaction.description;
        default:
            return transaction.description;
    }
}

function toggleBalance() {
    appState.balanceVisible = !appState.balanceVisible;
    const balanceValue = document.getElementById('balance-value');
    const toggleIcon = document.getElementById('balance-toggle');
    
    if (appState.balanceVisible) {
        balanceValue.textContent = formatCurrency(MOCK_DATA.currentUser.balance);
        toggleIcon.className = 'fas fa-eye';
    } else {
        balanceValue.textContent = '••••••';
        toggleIcon.className = 'fas fa-eye-slash';
    }
}

// ========== TRANSFERÊNCIAS ==========
function loadTransferPage() {
    // Reset do formulário
    appState.currentTransfer = null;
    document.getElementById('transfer-form').style.display = 'none';
    
    // Mostrar método PIX por padrão
    selectMethod('pix');
}

function selectMethod(method) {
    appState.selectedTransferMethod = method;
    
    // Atualizar botões
    const methodButtons = document.querySelectorAll('.method-btn');
    methodButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(method)) {
            btn.classList.add('active');
        }
    });
    
    // Mostrar método selecionado
    const methods = document.querySelectorAll('.transfer-method');
    methods.forEach(m => m.classList.remove('active'));
    
    document.getElementById(method + '-method').classList.add('active');
}

function scanQR() {
    // Simular escaneamento de QR Code
    showNotification('Função de câmera não disponível na demonstração', 'info');
    
    // Simular QR Code válido
    setTimeout(() => {
        document.getElementById('pix-key').value = 'maria.santos@email.com';
        verifyPixKey();
    }, 1000);
}

function verifyPixKey() {
    const pixKey = document.getElementById('pix-key').value;
    if (!pixKey) {
        showNotification('Digite uma chave PIX válida', 'error');
        return;
    }
    
    // Simular verificação (em produção seria uma API)
    const user = findUserByPixKey(pixKey);
    if (user) {
        showTransferForm(user);
    } else {
        showNotification('Chave PIX não encontrada', 'error');
    }
}

function findUserByPixKey(pixKey) {
    // Simulação: procurar por email ou CPF
    for (const key in MOCK_DATA.users) {
        const user = MOCK_DATA.users[key];
        if (pixKey.includes(user.name.split(' ')[0].toLowerCase()) || 
            pixKey.includes(user.cpf)) {
            return user;
        }
    }
    return null;
}

function selectContact(name, cpf) {
    const user = Object.values(MOCK_DATA.users).find(u => u.name === name);
    if (user) {
        showTransferForm(user);
    }
}

function verifyAccount() {
    const recipientId = document.getElementById('recipient-id').value;
    if (!recipientId) {
        showNotification('Digite um CPF ou dados bancários', 'error');
        return;
    }
    
    // Simular verificação
    const user = Object.values(MOCK_DATA.users).find(u => 
        u.cpf === recipientId || recipientId.includes(u.name.toLowerCase())
    );
    
    if (user) {
        showTransferForm(user);
    } else {
        showNotification('Destinatário não encontrado', 'error');
    }
}

function showTransferForm(user) {
    appState.currentTransfer = { recipient: user };
    
    // Atualizar informações do destinatário
    document.getElementById('recipient-name').textContent = user.name;
    document.getElementById('recipient-score').textContent = 
        `Score QI: ${user.creditScore} - ${getScoreLabel(user.creditScore)}`;
    
    // Mostrar formulário
    document.getElementById('transfer-form').style.display = 'block';
    document.getElementById('transfer-form').scrollIntoView({ behavior: 'smooth' });
}

function confirmTransfer() {
    const amount = parseFloat(document.getElementById('transfer-amount').value);
    const description = document.getElementById('transfer-description').value;
    
    if (!amount || amount <= 0) {
        showNotification('Digite um valor válido', 'error');
        return;
    }
    
    if (amount > MOCK_DATA.currentUser.balance) {
        showNotification('Saldo insuficiente', 'error');
        return;
    }
    
    // Simular verificação antifraude
    performAntifraudCheck(amount, appState.currentTransfer.recipient)
        .then(() => {
            // Processar transferência
            processTransfer(amount, description);
        })
        .catch(error => {
            showNotification(error.message, 'error');
        });
}

function performAntifraudCheck(amount, recipient) {
    return new Promise((resolve, reject) => {
        // Simular verificação antifraude
        setTimeout(() => {
            // Regras simples de exemplo
            if (amount > 5000) {
                reject(new Error('Valor muito alto. Entre em contato conosco.'));
                return;
            }
            
            if (recipient.creditScore < 600) {
                reject(new Error('Destinatário com score baixo. Transferência bloqueada por segurança.'));
                return;
            }
            
            resolve();
        }, 1000);
    });
}

function processTransfer(amount, description) {
    // Criar nova transação
    const newTransaction = {
        id: 'tx' + Date.now(),
        type: 'transfer',
        subtype: 'sent',
        amount: -amount,
        recipient: appState.currentTransfer.recipient.name,
        description: description || 'Transferência PIX',
        timestamp: new Date(),
        status: 'completed'
    };
    
    // Atualizar dados
    MOCK_DATA.transactions.unshift(newTransaction);
    MOCK_DATA.currentUser.balance -= amount;
    
    // Atualizar interface
    loadDashboardData();
    
    // Mostrar confirmação
    showTransferSuccess(amount, appState.currentTransfer.recipient);
    
    // Voltar para dashboard
    setTimeout(() => {
        showPage('dashboard');
    }, 3000);
}

function showTransferSuccess(amount, recipient) {
    showModal('Transferência Realizada!', `
        <div style="text-align: center; padding: 1rem;">
            <div style="font-size: 4rem; color: var(--success); margin-bottom: 1rem;">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>Transferência concluída com sucesso!</h3>
            <p style="margin: 1rem 0; color: var(--text-secondary);">
                ${formatCurrency(amount)} enviado para<br>
                <strong>${recipient.name}</strong>
            </p>
            <div style="background: var(--light-blue); padding: 1rem; border-radius: 8px; margin-top: 1rem;">
                <small>Comprovante: ${Date.now()}</small>
            </div>
        </div>
    `, [
        { text: 'Fechar', action: 'closeModal()', class: 'btn-primary' }
    ]);
}

// ========== EMPRÉSTIMOS ==========
function loadLoanPage() {
    showLoanTab('request');
    calculateLoan();
}

function showLoanTab(tab) {
    appState.selectedLoanTab = tab;
    
    // Atualizar abas
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(tab)) {
            btn.classList.add('active');
        }
    });
    
    // Mostrar conteúdo da aba
    const tabs = document.querySelectorAll('.loan-tab');
    tabs.forEach(t => t.classList.remove('active'));
    
    document.getElementById(tab + '-tab').classList.add('active');
}

function calculateLoan() {
    const amount = parseFloat(document.getElementById('loan-amount').value) || 1000;
    const term = parseInt(document.getElementById('loan-term').value) || 12;
    
    // Calcular juros baseado no score
    const interestRate = calculateInterestRate(MOCK_DATA.currentUser.creditScore);
    
    // Calcular parcela (fórmula simplificada)
    const monthlyRate = interestRate / 100;
    const monthlyPayment = (amount * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
                          (Math.pow(1 + monthlyRate, term) - 1);
    const totalPayment = monthlyPayment * term;
    
    // Atualizar interface
    document.getElementById('interest-rate').textContent = interestRate.toFixed(1) + '%';
    document.getElementById('monthly-payment').textContent = formatCurrency(monthlyPayment);
    document.getElementById('total-payment').textContent = formatCurrency(totalPayment);
}

function calculateInterestRate(score) {
    // Taxa baseada no score de crédito
    if (score >= 800) return 1.2;
    if (score >= 700) return 1.5;
    if (score >= 600) return 1.8;
    return 2.2;
}

function requestLoan() {
    const amount = parseFloat(document.getElementById('loan-amount').value) || 1000;
    const term = parseInt(document.getElementById('loan-term').value) || 12;
    
    // Simular análise de crédito
    performCreditAnalysis(amount, term)
        .then((result) => {
            showLoanApproval(result);
        })
        .catch((error) => {
            showNotification(error.message, 'error');
        });
}

function performCreditAnalysis(amount, term) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const score = MOCK_DATA.currentUser.creditScore;
            
            // Limites baseados no score
            let maxAmount;
            if (score >= 800) maxAmount = 50000;
            else if (score >= 700) maxAmount = 25000;
            else if (score >= 600) maxAmount = 10000;
            else maxAmount = 5000;
            
            if (amount > maxAmount) {
                reject(new Error(`Valor máximo para seu score: ${formatCurrency(maxAmount)}`));
                return;
            }
            
            const interestRate = calculateInterestRate(score);
            const monthlyRate = interestRate / 100;
            const monthlyPayment = (amount * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
                                  (Math.pow(1 + monthlyRate, term) - 1);
            
            resolve({
                approved: true,
                amount: amount,
                term: term,
                interestRate: interestRate,
                monthlyPayment: monthlyPayment,
                totalPayment: monthlyPayment * term
            });
        }, 2000);
    });
}

function showLoanApproval(result) {
    showModal('Empréstimo Pré-Aprovado!', `
        <div style="text-align: center; padding: 1rem;">
            <div style="font-size: 4rem; color: var(--success); margin-bottom: 1rem;">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>Parabéns! Seu empréstimo foi pré-aprovado</h3>
            <div style="background: var(--light-blue); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>Valor:</span>
                    <strong>${formatCurrency(result.amount)}</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>Taxa mensal:</span>
                    <strong>${result.interestRate.toFixed(1)}%</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>Parcela:</span>
                    <strong>${formatCurrency(result.monthlyPayment)}</strong>
                </div>
                <div style="display: flex; justify-content: space-between; border-top: 1px solid var(--border); padding-top: 0.5rem;">
                    <span>Total:</span>
                    <strong>${formatCurrency(result.totalPayment)}</strong>
                </div>
            </div>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
                O dinheiro será depositado em sua conta em até 24 horas após a confirmação.
            </p>
        </div>
    `, [
        { text: 'Cancelar', action: 'closeModal()', class: 'btn-secondary' },
        { text: 'Confirmar Empréstimo', action: 'confirmLoan(' + JSON.stringify(result) + ')', class: 'btn-primary' }
    ]);
}

function confirmLoan(result) {
    // Simular processamento do empréstimo
    const newTransaction = {
        id: 'tx' + Date.now(),
        type: 'loan',
        subtype: 'received',
        amount: result.amount,
        description: `Empréstimo aprovado - ${result.term}x`,
        timestamp: new Date(),
        status: 'processing',
        interestRate: result.interestRate,
        monthlyPayment: result.monthlyPayment,
        remainingPayments: result.term
    };
    
    MOCK_DATA.transactions.unshift(newTransaction);
    MOCK_DATA.currentUser.balance += result.amount;
    
    closeModal();
    loadDashboardData();
    showNotification('Empréstimo processado! Valor será creditado em até 24h.', 'success');
    showPage('dashboard');
}

function investInLoan(borrowerId) {
    const offer = MOCK_DATA.loanOffers.find(o => 
        o.borrowerName.toLowerCase().replace(' ', '-') === borrowerId
    );
    
    if (!offer) return;
    
    showModal('Investir em Empréstimo', `
        <div style="padding: 1rem;">
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem;">
                <div style="width: 50px; height: 50px; border-radius: 50%; background: var(--accent-blue); color: white; display: flex; align-items: center; justify-content: center; font-weight: 600;">
                    ${offer.borrowerName.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                    <div style="font-weight: 600;">${offer.borrowerName}</div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem;">Score QI: ${offer.borrowerScore}</div>
                </div>
            </div>
            
            <div style="background: var(--background); padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>Valor do empréstimo:</span>
                    <strong>${formatCurrency(offer.amount)}</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>Taxa de juros (a.m.):</span>
                    <strong>${offer.interestRate}%</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>Prazo:</span>
                    <strong>${offer.term} meses</strong>
                </div>
                <div style="display: flex; justify-content: space-between; border-top: 1px solid var(--border); padding-top: 0.5rem;">
                    <span>Retorno total estimado:</span>
                    <strong>${formatCurrency(offer.amount * (1 + (offer.interestRate/100) * offer.term))}</strong>
                </div>
            </div>
            
            <div style="background: rgba(16, 185, 129, 0.1); padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                <h4 style="color: var(--success); margin-bottom: 0.5rem;">Análise de Risco: ${offer.riskLevel}</h4>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin: 0;">
                    Baseado no histórico de pagamentos e score de crédito do tomador.
                </p>
            </div>
            
            <div style="font-size: 0.85rem; color: var(--text-secondary);">
                <p>⚠️ <strong>Atenção:</strong> Investimentos em empréstimos P2P possuem riscos. O valor investido poderá não ser recuperado em caso de inadimplência.</p>
            </div>
        </div>
    `, [
        { text: 'Cancelar', action: 'closeModal()', class: 'btn-secondary' },
        { text: 'Confirmar Investimento', action: 'confirmInvestment("' + offer.id + '")', class: 'btn-primary' }
    ]);
}

function confirmInvestment(offerId) {
    const offer = MOCK_DATA.loanOffers.find(o => o.id === offerId);
    
    if (offer.amount > MOCK_DATA.currentUser.balance) {
        showNotification('Saldo insuficiente para investimento', 'error');
        return;
    }
    
    // Processar investimento
    const newTransaction = {
        id: 'tx' + Date.now(),
        type: 'loan',
        subtype: 'invested',
        amount: -offer.amount,
        borrower: offer.borrowerName,
        description: `Investimento P2P - ${offer.term}x`,
        timestamp: new Date(),
        status: 'active',
        interestRate: offer.interestRate,
        expectedReturn: offer.amount * (1 + (offer.interestRate/100) * offer.term)
    };
    
    MOCK_DATA.transactions.unshift(newTransaction);
    MOCK_DATA.currentUser.balance -= offer.amount;
    
    // Remover oferta
    const index = MOCK_DATA.loanOffers.findIndex(o => o.id === offerId);
    MOCK_DATA.loanOffers.splice(index, 1);
    
    closeModal();
    loadDashboardData();
    loadLoanPage();
    showNotification('Investimento realizado com sucesso!', 'success');
}

// ========== HISTÓRICO ==========
function loadHistoryPage() {
    filterHistory('all');
}

function filterHistory(type) {
    // Atualizar filtros
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(type)) {
            btn.classList.add('active');
        }
    });
    
    // Filtrar transações
    let filteredTransactions = MOCK_DATA.transactions;
    
    if (type !== 'all') {
        filteredTransactions = MOCK_DATA.transactions.filter(t => t.type === type);
    }
    
    // Renderizar histórico
    renderHistory(filteredTransactions);
}

function renderHistory(transactions) {
    const historyList = document.getElementById('history-list');
    if (!historyList) return;
    
    historyList.innerHTML = '';
    
    if (transactions.length === 0) {
        historyList.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--text-secondary);">
                <i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>Nenhuma transação encontrada</p>
            </div>
        `;
        return;
    }
    
    transactions.forEach(transaction => {
        const element = createHistoryTransactionElement(transaction);
        historyList.appendChild(element);
    });
}

function createHistoryTransactionElement(transaction) {
    const div = document.createElement('div');
    div.className = 'transaction-item';
    
    const iconClass = getTransactionIcon(transaction);
    const name = getTransactionName(transaction);
    const date = formatDate(transaction.timestamp);
    const time = formatTime(transaction.timestamp);
    const amount = formatCurrency(Math.abs(transaction.amount));
    const amountClass = transaction.amount > 0 ? 'positive' : 'negative';
    const sign = transaction.amount > 0 ? '+' : '-';
    const status = getStatusBadge(transaction.status);
    
    div.innerHTML = `
        <div class="transaction-icon ${iconClass}">
            <i class="fas ${getTransactionIconSymbol(transaction)}"></i>
        </div>
        <div class="transaction-details">
            <div class="transaction-name">${name}</div>
            <div class="transaction-time">${date} às ${time} ${status}</div>
            <div style="font-size: 0.8rem; color: var(--text-light); margin-top: 0.25rem;">
                ${transaction.description || ''}
            </div>
        </div>
        <div class="transaction-amount ${amountClass}">
            ${sign}${amount}
        </div>
    `;
    
    // Adicionar click para detalhes
    div.addEventListener('click', () => showTransactionDetails(transaction));
    
    return div;
}

function getStatusBadge(status) {
    const badges = {
        'completed': '<span style="background: var(--success); color: white; padding: 0.2rem 0.5rem; border-radius: 12px; font-size: 0.7rem;">Concluída</span>',
        'processing': '<span style="background: var(--warning); color: white; padding: 0.2rem 0.5rem; border-radius: 12px; font-size: 0.7rem;">Processando</span>',
        'active': '<span style="background: var(--accent-blue); color: white; padding: 0.2rem 0.5rem; border-radius: 12px; font-size: 0.7rem;">Ativo</span>',
        'failed': '<span style="background: var(--error); color: white; padding: 0.2rem 0.5rem; border-radius: 12px; font-size: 0.7rem;">Falhou</span>'
    };
    return badges[status] || '';
}

function showTransactionDetails(transaction) {
    const details = generateTransactionDetails(transaction);
    
    showModal('Detalhes da Transação', details, [
        { text: 'Fechar', action: 'closeModal()', class: 'btn-primary' }
    ]);
}

function generateTransactionDetails(transaction) {
    const amount = formatCurrency(Math.abs(transaction.amount));
    const sign = transaction.amount > 0 ? '+' : '-';
    const date = formatDateTime(transaction.timestamp);
    
    let details = `
        <div style="padding: 1rem;">
            <div style="text-align: center; margin-bottom: 2rem;">
                <div style="font-size: 3rem; margin-bottom: 0.5rem;">
                    <i class="fas ${getTransactionIconSymbol(transaction)}" style="color: ${transaction.amount > 0 ? 'var(--success)' : 'var(--error)'};"></i>
                </div>
                <div style="font-size: 2rem; font-weight: 700; color: ${transaction.amount > 0 ? 'var(--success)' : 'var(--error)'};">
                    ${sign}${amount}
                </div>
            </div>
            
            <div style="background: var(--background); padding: 1rem; border-radius: 8px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem;">
                    <span style="color: var(--text-secondary);">ID da Transação:</span>
                    <span style="font-family: monospace; font-size: 0.9rem;">${transaction.id.toUpperCase()}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem;">
                    <span style="color: var(--text-secondary);">Data/Hora:</span>
                    <span>${date}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem;">
                    <span style="color: var(--text-secondary);">Status:</span>
                    ${getStatusBadge(transaction.status)}
                </div>
    `;
    
    if (transaction.type === 'transfer') {
        const contact = transaction.subtype === 'sent' ? transaction.recipient : transaction.sender;
        details += `
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem;">
                    <span style="color: var(--text-secondary);">${transaction.subtype === 'sent' ? 'Para:' : 'De:'}</span>
                    <span>${contact}</span>
                </div>
        `;
    }
    
    if (transaction.type === 'loan') {
        details += `
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem;">
                    <span style="color: var(--text-secondary);">Taxa de Juros:</span>
                    <span>${transaction.interestRate}% a.m.</span>
                </div>
        `;
        
        if (transaction.expectedReturn) {
            details += `
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem;">
                    <span style="color: var(--text-secondary);">Retorno Esperado:</span>
                    <span style="color: var(--success);">${formatCurrency(transaction.expectedReturn)}</span>
                </div>
            `;
        }
    }
    
    if (transaction.description) {
        details += `
                <div style="margin-bottom: 0.75rem;">
                    <div style="color: var(--text-secondary); margin-bottom: 0.25rem;">Descrição:</div>
                    <div>${transaction.description}</div>
                </div>
        `;
    }
    
    details += `
            </div>
        </div>
    `;
    
    return details;
}

// ========== UTILITÁRIOS ==========
function formatCurrency(value) {
    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2
    });
}

function formatDate(date) {
    return date.toLocaleDateString('pt-BR');
}

function formatTime(date) {
    return date.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function formatDateTime(date) {
    return `${formatDate(date)} às ${formatTime(date)}`;
}

function getScoreLabel(score) {
    if (score >= 800) return 'Excelente';
    if (score >= 700) return 'Bom';
    if (score >= 600) return 'Regular';
    return 'Baixo';
}

function loadMockData() {
    // Função desabilitada - dados mock não são necessários para o reconhecimento facial
    console.log('Sistema iniciado - modo reconhecimento facial ativo');
}

// ========== MODAIS ==========
function showModal(title, content, actions = []) {
    const overlay = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalContent = document.getElementById('modal-content');
    const modalActions = document.getElementById('modal-actions');
    
    modalTitle.textContent = title;
    modalContent.innerHTML = content;
    
    // Renderizar ações
    modalActions.innerHTML = '';
    actions.forEach(action => {
        const button = document.createElement('button');
        button.className = action.class || 'btn-primary';
        button.textContent = action.text;
        button.onclick = new Function(action.action);
        modalActions.appendChild(button);
    });
    
    overlay.classList.add('active');
}

function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.remove('active');
}

// ========== NOTIFICAÇÕES ==========
function showNotification(message, type = 'info', duration = 4000) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Adicionar estilos se não existirem
    if (!document.querySelector('.notification-styles')) {
        const styles = document.createElement('style');
        styles.className = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 1rem;
                right: 1rem;
                background: var(--surface);
                border-radius: var(--border-radius);
                padding: 1rem;
                box-shadow: 0 4px 20px var(--shadow);
                z-index: 10000;
                display: flex;
                align-items: center;
                gap: 1rem;
                max-width: 400px;
                animation: slideInRight 0.3s ease;
                border-left: 4px solid var(--primary-blue);
            }
            .notification-success { border-left-color: var(--success); }
            .notification-error { border-left-color: var(--error); }
            .notification-warning { border-left-color: var(--warning); }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                flex: 1;
            }
            .notification-close {
                background: none;
                border: none;
                cursor: pointer;
                color: var(--text-light);
                padding: 0.25rem;
                border-radius: 50%;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .notification-close:hover {
                background: var(--light-blue);
                color: var(--primary-blue);
            }
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Adicionar ao DOM
    document.body.appendChild(notification);
    
    // Remover automaticamente
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, duration);
    
    // Adicionar ao estado
    appState.notifications.push({
        message,
        type,
        timestamp: new Date()
    });
}

function getNotificationIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

// ========== FUNCIONALIDADES EXTRAS ==========
function requestMoney() {
    showModal('Solicitar Dinheiro', `
        <div style="padding: 1rem;">
            <p style="margin-bottom: 1.5rem; color: var(--text-secondary);">
                Solicite dinheiro de amigos e familiares através do QIPay
            </p>
            
            <div class="input-group" style="margin-bottom: 1rem;">
                <label>Para quem você quer solicitar?</label>
                <input type="text" placeholder="Nome ou CPF" style="width: 100%; padding: 0.75rem; border: 2px solid var(--border); border-radius: 8px;">
            </div>
            
            <div class="input-group" style="margin-bottom: 1rem;">
                <label>Valor</label>
                <div class="currency-input" style="display: flex; align-items: center; border: 2px solid var(--border); border-radius: 8px; padding: 0.25rem 1rem;">
                    <span>R$</span>
                    <input type="number" placeholder="0,00" step="0.01" style="border: none; padding: 0.75rem 0.5rem; flex: 1;">
                </div>
            </div>
            
            <div class="input-group">
                <label>Motivo (opcional)</label>
                <textarea placeholder="Para que você precisa deste valor?" style="width: 100%; padding: 0.75rem; border: 2px solid var(--border); border-radius: 8px; min-height: 80px; resize: vertical;"></textarea>
            </div>
        </div>
    `, [
        { text: 'Cancelar', action: 'closeModal()', class: 'btn-secondary' },
        { text: 'Enviar Solicitação', action: 'sendMoneyRequest()', class: 'btn-primary' }
    ]);
}

function sendMoneyRequest() {
    showNotification('Solicitação enviada com sucesso!', 'success');
    closeModal();
}

function showScoreInfo() {
    showModal('Score QI - Sistema de Crédito', `
        <div style="padding: 1rem;">
            <div style="text-align: center; margin-bottom: 2rem;">
                <div style="font-size: 4rem; color: var(--success); margin-bottom: 0.5rem;">
                    ${MOCK_DATA.currentUser.creditScore}
                </div>
                <div style="color: var(--success); font-weight: 600; font-size: 1.25rem;">
                    ${MOCK_DATA.currentUser.scoreLevel}
                </div>
            </div>
            
            <div style="background: var(--light-blue); padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 1rem; color: var(--primary-blue);">Como funciona o Score QI:</h4>
                <ul style="margin: 0; padding-left: 1.5rem; color: var(--text-secondary);">
                    <li style="margin-bottom: 0.5rem;">Analisamos seu histórico de pagamentos</li>
                    <li style="margin-bottom: 0.5rem;">Consideramos seu relacionamento bancário</li>
                    <li style="margin-bottom: 0.5rem;">Avaliamos seu comportamento financeiro</li>
                    <li>Utilizamos IA para prevenção de fraudes</li>
                </ul>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 1rem;">Faixas de Score:</h4>
                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: var(--error);">Baixo (0-599)</span>
                        <span style="font-size: 0.9rem; color: var(--text-secondary);">Taxa: 2.2% a.m.</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: var(--warning);">Regular (600-699)</span>
                        <span style="font-size: 0.9rem; color: var(--text-secondary);">Taxa: 1.8% a.m.</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: var(--accent-blue);">Bom (700-799)</span>
                        <span style="font-size: 0.9rem; color: var(--text-secondary);">Taxa: 1.5% a.m.</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: var(--success);">Excelente (800+)</span>
                        <span style="font-size: 0.9rem; color: var(--text-secondary);">Taxa: 1.2% a.m.</span>
                    </div>
                </div>
            </div>
            
            <div style="background: rgba(16, 185, 129, 0.1); padding: 1rem; border-radius: 8px;">
                <h4 style="color: var(--success); margin-bottom: 0.5rem;">Seus Benefícios:</h4>
                <ul style="margin: 0; padding-left: 1.5rem; color: var(--text-secondary); font-size: 0.9rem;">
                    <li>✓ Empréstimos até R$ 50.000</li>
                    <li>✓ Taxa de juros reduzida</li>
                    <li>✓ Aprovação automática</li>
                    <li>✓ Limite aumentado para transferências</li>
                </ul>
            </div>
        </div>
    `, [
        { text: 'Fechar', action: 'closeModal()', class: 'btn-primary' }
    ]);
}

function showInvestments() {
    showNotification('Funcionalidade de investimentos em desenvolvimento', 'info');
}

function showSettings() {
    showModal('Configurações', `
        <div style="padding: 1rem;">
            <div style="margin-bottom: 2rem;">
                <h4 style="margin-bottom: 1rem; color: var(--primary-blue);">Perfil</h4>
                <div style="background: var(--background); padding: 1rem; border-radius: 8px;">
                    <div style="margin-bottom: 0.75rem;">
                        <strong>Nome:</strong> ${MOCK_DATA.currentUser.name}
                    </div>
                    <div style="margin-bottom: 0.75rem;">
                        <strong>CPF:</strong> ${MOCK_DATA.currentUser.cpf}
                    </div>
                    <div style="margin-bottom: 0.75rem;">
                        <strong>E-mail:</strong> ${MOCK_DATA.currentUser.email}
                    </div>
                    <div>
                        <strong>Telefone:</strong> ${MOCK_DATA.currentUser.phone}
                    </div>
                </div>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h4 style="margin-bottom: 1rem; color: var(--primary-blue);">Segurança</h4>
                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                    <button class="btn-secondary" style="text-align: left; padding: 0.75rem;">
                        <i class="fas fa-key" style="margin-right: 0.5rem;"></i>
                        Alterar senha
                    </button>
                    <button class="btn-secondary" style="text-align: left; padding: 0.75rem;">
                        <i class="fas fa-fingerprint" style="margin-right: 0.5rem;"></i>
                        Configurar biometria
                    </button>
                    <button class="btn-secondary" style="text-align: left; padding: 0.75rem;">
                        <i class="fas fa-mobile-alt" style="margin-right: 0.5rem;"></i>
                        Autenticação em dois fatores
                    </button>
                </div>
            </div>
            
            <div>
                <h4 style="margin-bottom: 1rem; color: var(--primary-blue);">Notificações</h4>
                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                    <label style="display: flex; align-items: center; gap: 0.5rem;">
                        <input type="checkbox" checked>
                        <span>Transações recebidas</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.5rem;">
                        <input type="checkbox" checked>
                        <span>Lembretes de pagamento</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.5rem;">
                        <input type="checkbox">
                        <span>Ofertas de empréstimo</span>
                    </label>
                </div>
            </div>
        </div>
    `, [
        { text: 'Fechar', action: 'closeModal()', class: 'btn-primary' }
    ]);
}

// ========== SIMULAÇÃO DE EVENTOS EM TEMPO REAL ==========
function startRealTimeSimulation() {
    // Simular notificações periódicas
    setInterval(() => {
        if (Math.random() > 0.95) { // 5% de chance a cada check
            simulateIncomingTransaction();
        }
    }, 5000);
    
    // Simular flutuações no score
    setInterval(() => {
        if (Math.random() > 0.99) { // 1% de chance
            simulateScoreUpdate();
        }
    }, 10000);
}

function simulateIncomingTransaction() {
    const randomTransactions = [
        {
            type: 'transfer',
            subtype: 'received',
            amount: Math.random() * 200 + 50,
            sender: 'Maria Santos',
            description: 'PIX recebido'
        },
        {
            type: 'loan',
            subtype: 'payment',
            amount: Math.random() * 50 + 10,
            description: 'Juros recebidos'
        }
    ];
    
    const transaction = randomTransactions[Math.floor(Math.random() * randomTransactions.length)];
    transaction.id = 'tx' + Date.now();
    transaction.timestamp = new Date();
    transaction.status = 'completed';
    
    // Adicionar à lista
    MOCK_DATA.transactions.unshift(transaction);
    MOCK_DATA.currentUser.balance += transaction.amount;
    
    // Atualizar interface se estiver na página correta
    if (appState.currentPage === 'dashboard') {
        loadDashboardData();
    }
    
    // Mostrar notificação
    showNotification(
        `${formatCurrency(transaction.amount)} recebido de ${transaction.sender || 'investimento'}`,
        'success'
    );
}

function simulateScoreUpdate() {
    const oldScore = MOCK_DATA.currentUser.creditScore;
    const change = Math.floor(Math.random() * 10) - 5; // -5 a +5
    MOCK_DATA.currentUser.creditScore = Math.min(999, Math.max(0, oldScore + change));
    INVESTMENT_DATA.currentUser.investorProfile = getInvestorProfile(INVESTMENT_DATA.currentUser);
    
    if (change !== 0) {
        showNotification(
            `Seu patrimônio foi ${change > 0 ? 'aumentado' : 'reduzido'} para ${formatCurrency(INVESTMENT_DATA.currentUser.totalPortfolio)}`,
            change > 0 ? 'success' : 'warning'
        );
    }
}

// ========== FUNÇÕES ESPECÍFICAS DO INVESTE.AI ==========

// Carregar indicadores de mercado
function loadMarketIndicators() {
    const indicators = INVESTMENT_DATA.marketData.indices;
    
    updateIndicator('ibovespa', indicators.ibovespa);
    updateIndicator('cdi', indicators.cdi);
    updateIndicator('usd', indicators.usdBrl);
    updateIndicator('ipca', indicators.ipca);
}

function updateIndicator(name, data) {
    const indicator = document.querySelector(`[data-indicator="${name}"]`);
    if (indicator) {
        const valueElement = indicator.querySelector('.value');
        const changeClass = data.change > 0 ? 'positive' : data.change < 0 ? 'negative' : '';
        
        if (valueElement) {
            valueElement.textContent = formatIndicatorValue(name, data);
            valueElement.className = `value ${changeClass}`;
        }
    }
}

function formatIndicatorValue(name, data) {
    switch(name) {
        case 'ibovespa':
            return `${data.change > 0 ? '+' : ''}${data.change.toFixed(2)}%`;
        case 'cdi':
            return `${data.value.toFixed(2)}%`;
        case 'usd':
            return `${data.change > 0 ? '+' : ''}${data.change.toFixed(2)}%`;
        case 'ipca':
            return `${data.value.toFixed(2)}%`;
        default:
            return `${data.value}`;
    }
}

// Carregar atividades recentes
function loadRecentActivities() {
    const recentList = document.getElementById('recent-list');
    if (!recentList) return;
    
    const recentActivities = INVESTMENT_DATA.activities
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 5);
    
    recentList.innerHTML = '';
    
    recentActivities.forEach(activity => {
        const activityElement = createActivityElement(activity);
        recentList.appendChild(activityElement);
    });
}

function createActivityElement(activity) {
    const div = document.createElement('div');
    div.className = 'activity-item';
    
    const iconClass = getActivityIcon(activity);
    const description = activity.description;
    const time = formatTime(activity.timestamp);
    const amount = activity.amount ? formatCurrency(Math.abs(activity.amount)) : '';
    const amountClass = activity.amount > 0 ? 'positive' : 'negative';
    const sign = activity.amount > 0 ? '+' : '-';
    
    div.innerHTML = `
        <div class="activity-icon ${iconClass}">
            <i class="fas ${getActivityIconSymbol(activity)}"></i>
        </div>
        <div class="activity-details">
            <div class="activity-description">${description}</div>
            <div class="activity-time">${time}</div>
        </div>
        ${amount ? `<div class="activity-amount ${amountClass}">${sign}${amount}</div>` : ''}
    `;
    
    return div;
}

function getActivityIcon(activity) {
    switch(activity.type) {
        case 'investment': return 'investment';
        case 'recommendation': return 'ai';
        case 'dividend': return 'dividend';
        default: return 'default';
    }
}

function getActivityIconSymbol(activity) {
    switch(activity.type) {
        case 'investment': return 'fa-chart-line';
        case 'recommendation': return 'fa-robot';
        case 'dividend': return 'fa-coins';
        default: return 'fa-info-circle';
    }
}

// ========== PERFIL DO INVESTIDOR ==========
function loadProfilePage() {
    const user = INVESTMENT_DATA.currentUser;
    
    // Preencher dados existentes
    fillFormField('user-age', user.age);
    fillFormField('user-income', user.income);
    fillFormField('available-liquidity', user.availableLiquidity);
    fillFormField('investor-profile', user.investorProfile);
    fillFormField('investor-experience', user.experience);
    fillFormField('investment-objective', user.objective);
    fillFormField('investment-timeframe', user.timeframe);
    
    // Marcar preferências
    user.preferences.forEach(pref => {
        const checkbox = document.getElementById(`pref-${pref}`);
        if (checkbox) checkbox.checked = true;
    });
}

function saveProfile() {
    const user = INVESTMENT_DATA.currentUser;
    
    // Coletar dados do formulário
    user.age = getFormValue('user-age');
    user.income = getFormValue('user-income');
    user.availableLiquidity = getFormValue('available-liquidity');
    user.investorProfile = getFormValue('investor-profile');
    user.experience = getFormValue('investor-experience');
    user.objective = getFormValue('investment-objective');
    user.timeframe = getFormValue('investment-timeframe');
    
    // Coletar preferências
    user.preferences = [];
    const checkboxes = document.querySelectorAll('[id^="pref-"]:checked');
    checkboxes.forEach(checkbox => {
        const pref = checkbox.id.replace('pref-', '');
        user.preferences.push(pref);
    });
    
    // Validar dados
    if (!user.investorProfile || !user.experience || !user.objective) {
        showNotification('Por favor, preencha todos os campos obrigatórios', 'error');
        return;
    }
    
    showNotification('Perfil salvo com sucesso!', 'success');
    appState.userProfile = user;
}

function fillFormField(id, value) {
    const field = document.getElementById(id);
    if (field && value !== undefined) {
        field.value = value;
    }
}

function getFormValue(id) {
    const field = document.getElementById(id);
    return field ? field.value : null;
}

// ========== SISTEMA DE RECOMENDAÇÃO IA ==========
function loadRecommendationPage() {
    // Verificar se há perfil salvo
    if (!appState.userProfile) {
        showNotification('Complete seu perfil primeiro na aba Perfil', 'warning');
        showPage('profile');
        return;
    }
    
    // Mostrar resultados se já existirem
    if (appState.currentRecommendations) {
        displayRecommendations(appState.currentRecommendations);
    }
}

function generateRecommendations() {
    if (!INVESTMENT_DATA.currentUser.investorProfile) {
        showNotification('Complete seu perfil primeiro', 'warning');
        showPage('profile');
        return;
    }
    
    // Mostrar loading
    showAnalysisLoading();
    
    // Simular análise da IA
    setTimeout(() => {
        const recommendations = performAIAnalysis();
        appState.currentRecommendations = recommendations;
        displayRecommendations(recommendations);
    }, 3000);
}

function showAnalysisLoading() {
    const loading = document.getElementById('analysis-loading');
    const results = document.getElementById('analysis-results');
    
    if (loading) loading.style.display = 'block';
    if (results) results.style.display = 'none';
    
    appState.aiAnalysisInProgress = true;
}

function performAIAnalysis() {
    const user = INVESTMENT_DATA.currentUser;
    const marketData = INVESTMENT_DATA.marketData;
    
    // Algoritmo simplificado de recomendação baseado no perfil
    let recommendations = [];
    
    if (user.investorProfile === 'conservador') {
        recommendations = generateConservativePortfolio(user);
    } else if (user.investorProfile === 'moderado') {
        recommendations = generateModeratePortfolio(user);
    } else if (user.investorProfile === 'agressivo') {
        recommendations = generateAggressivePortfolio(user);
    }
    
    return {
        confidence: 94,
        portfolios: recommendations,
        explanation: generateExplanation(user, recommendations),
        marketContext: generateMarketContext(marketData)
    };
}

function generateConservativePortfolio(user) {
    return [
        {
            name: 'Carteira Conservadora',
            allocation: {
                'Renda Fixa': 70,
                'Fundos DI': 20,
                'Reserva Emergência': 10
            },
            expectedReturn: 11.8,
            risk: 'Baixo',
            assets: [
                { name: 'CDB XP 110% CDI', allocation: 40, amount: user.availableLiquidity * 0.4 },
                { name: 'Tesouro SELIC 2029', allocation: 30, amount: user.availableLiquidity * 0.3 },
                { name: 'Fundo XP Corporate', allocation: 20, amount: user.availableLiquidity * 0.2 },
                { name: 'Conta Remunerada', allocation: 10, amount: user.availableLiquidity * 0.1 }
            ]
        }
    ];
}

function generateModeratePortfolio(user) {
    return [
        {
            name: 'Carteira Moderada',
            allocation: {
                'Renda Fixa': 50,
                'Ações': 30,
                'Fundos': 15,
                'FIIs': 5
            },
            expectedReturn: 15.2,
            risk: 'Médio',
            assets: [
                { name: 'CDB XP 110% CDI', allocation: 30, amount: user.availableLiquidity * 0.3 },
                { name: 'Tesouro IPCA+ 2035', allocation: 20, amount: user.availableLiquidity * 0.2 },
                { name: 'ITUB4 - Itaú Unibanco', allocation: 15, amount: user.availableLiquidity * 0.15 },
                { name: 'VALE3 - Vale S.A.', allocation: 15, amount: user.availableLiquidity * 0.15 },
                { name: 'XP Allocation FIC', allocation: 15, amount: user.availableLiquidity * 0.15 },
                { name: 'BTLG11 - BTG Logística', allocation: 5, amount: user.availableLiquidity * 0.05 }
            ]
        }
    ];
}

function generateAggressivePortfolio(user) {
    return [
        {
            name: 'Carteira Agressiva',
            allocation: {
                'Ações': 50,
                'Fundos Multimercado': 25,
                'FIIs': 15,
                'Renda Fixa': 10
            },
            expectedReturn: 22.5,
            risk: 'Alto',
            assets: [
                { name: 'VALE3 - Vale S.A.', allocation: 25, amount: user.availableLiquidity * 0.25 },
                { name: 'PETR4 - Petrobras', allocation: 25, amount: user.availableLiquidity * 0.25 },
                { name: 'XP Allocation FIC', allocation: 25, amount: user.availableLiquidity * 0.25 },
                { name: 'BTLG11 - BTG Logística', allocation: 15, amount: user.availableLiquidity * 0.15 },
                { name: 'CDB XP 110% CDI', allocation: 10, amount: user.availableLiquidity * 0.1 }
            ]
        }
    ];
}

function generateExplanation(user, recommendations) {
    const portfolio = recommendations[0];
    let explanation = `Baseado no seu perfil ${user.investorProfile} e objetivo de ${user.objective}, `;
    
    if (user.investorProfile === 'conservador') {
        explanation += `recomendamos uma carteira focada em renda fixa (70%) para preservar seu capital. `;
        explanation += `Com a Selic em alta (11.25%), é um bom momento para investir em produtos atrelados ao CDI.`;
    } else if (user.investorProfile === 'moderado') {
        explanation += `sugerimos uma carteira balanceada com 50% em renda fixa e 30% em ações. `;
        explanation += `Esta alocação busca equilibrar segurança e crescimento, ideal para objetivos de médio/longo prazo.`;
    } else {
        explanation += `indicamos uma carteira com maior exposição em ações (50%) para maximizar o potencial de crescimento. `;
        explanation += `Apesar do maior risco, esta estratégia é adequada para investidores com horizonte de longo prazo.`;
    }
    
    return explanation;
}

function generateMarketContext(marketData) {
    return `Com o Ibovespa em alta de ${marketData.indices.ibovespa.change}% e a Selic em ${marketData.indices.cdi.value}%, ` +
           `o cenário atual favorece tanto renda fixa quanto seleção criteriosa em renda variável.`;
}

function displayRecommendations(recommendations) {
    const loading = document.getElementById('analysis-loading');
    const results = document.getElementById('analysis-results');
    const portfolios = document.getElementById('recommended-portfolios');
    const confidence = document.getElementById('confidence-level');
    
    if (loading) loading.style.display = 'none';
    if (results) results.style.display = 'block';
    if (confidence) confidence.textContent = `${recommendations.confidence}%`;
    
    if (portfolios) {
        portfolios.innerHTML = '';
        
        recommendations.portfolios.forEach(portfolio => {
            const portfolioCard = createPortfolioCard(portfolio, recommendations.explanation);
            portfolios.appendChild(portfolioCard);
        });
    }
    
    appState.aiAnalysisInProgress = false;
}

function createPortfolioCard(portfolio, explanation) {
    const div = document.createElement('div');
    div.className = 'portfolio-card';
    
    // Criar gráfico de alocação
    const allocationHtml = Object.entries(portfolio.allocation)
        .map(([asset, percentage]) => `
            <div class="allocation-item">
                <span class="asset-name">${asset}</span>
                <span class="asset-percentage">${percentage}%</span>
                <div class="allocation-bar">
                    <div class="allocation-fill" style="width: ${percentage}%"></div>
                </div>
            </div>
        `).join('');
    
    // Lista de ativos detalhada
    const assetsHtml = portfolio.assets
        .map(asset => `
            <div class="asset-detail">
                <span class="asset-name">${asset.name}</span>
                <span class="asset-allocation">${asset.allocation}%</span>
                <span class="asset-amount">${formatCurrency(asset.amount)}</span>
            </div>
        `).join('');
    
    div.innerHTML = `
        <div class="portfolio-header">
            <h3>${portfolio.name}</h3>
            <div class="portfolio-metrics">
                <div class="metric">
                    <span class="label">Retorno Esperado</span>
                    <span class="value">${portfolio.expectedReturn}% a.a.</span>
                </div>
                <div class="metric">
                    <span class="label">Risco</span>
                    <span class="value">${portfolio.risk}</span>
                </div>
            </div>
        </div>
        
        <div class="portfolio-allocation">
            <h4>Alocação Recomendada</h4>
            ${allocationHtml}
        </div>
        
        <div class="portfolio-assets">
            <h4>Ativos Sugeridos</h4>
            ${assetsHtml}
        </div>
        
        <div class="portfolio-explanation">
            <h4>Por que esta carteira?</h4>
            <p>${explanation}</p>
        </div>
        
        <button class="btn-primary" onclick="implementPortfolio('${portfolio.name}')">
            Implementar Carteira
        </button>
    `;
    
    return div;
}

function implementPortfolio(portfolioName) {
    showNotification(`Implementação da ${portfolioName} iniciada!`, 'success');
    // Aqui seria integrada com a API de investimentos real
}

// ========== CARTEIRA/PORTFOLIO ==========
function loadPortfolioPage() {
    updatePortfolioValue();
    createAllocationChart();
    loadAssetsList();
}

function updatePortfolioValue() {
    const totalValue = INVESTMENT_DATA.assets.reduce((sum, asset) => sum + asset.currentValue, 0);
    const totalPurchase = INVESTMENT_DATA.assets.reduce((sum, asset) => sum + asset.purchaseValue, 0);
    const growth = totalValue - totalPurchase;
    const growthPercent = ((growth / totalPurchase) * 100).toFixed(1);
    
    const valueElement = document.querySelector('.current-value');
    const growthElement = document.querySelector('.growth');
    
    if (valueElement) valueElement.textContent = formatCurrency(totalValue);
    if (growthElement) {
        growthElement.textContent = `+${formatCurrency(growth)} (+${growthPercent}%)`;
        growthElement.className = `growth ${growth > 0 ? 'positive' : 'negative'}`;
    }
}

function createAllocationChart() {
    const canvas = document.getElementById('allocation-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const data = calculateAllocation();
    
    // Criar gráfico de pizza simples (sem Chart.js por simplicidade)
    drawPieChart(ctx, data);
}

function calculateAllocation() {
    const totalValue = INVESTMENT_DATA.assets.reduce((sum, asset) => sum + asset.currentValue, 0);
    const allocation = {};
    
    INVESTMENT_DATA.assets.forEach(asset => {
        const category = asset.type === 'renda-fixa' ? 'Renda Fixa' : 
                        asset.type === 'renda-variavel' ? 'Renda Variável' : 'Outros';
        allocation[category] = (allocation[category] || 0) + asset.currentValue;
    });
    
    // Converter para percentuais
    Object.keys(allocation).forEach(key => {
        allocation[key] = (allocation[key] / totalValue * 100).toFixed(1);
    });
    
    return allocation;
}

function drawPieChart(ctx, data) {
    const centerX = 150;
    const centerY = 150;
    const radius = 120;
    const colors = ['#FFD700', '#FF8F00', '#FFC107', '#FFEB3B'];
    
    let currentAngle = 0;
    let colorIndex = 0;
    
    Object.entries(data).forEach(([label, percentage]) => {
        const sliceAngle = (percentage / 100) * 2 * Math.PI;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = colors[colorIndex % colors.length];
        ctx.fill();
        
        // Adicionar label
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
        const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);
        
        ctx.fillStyle = '#000';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`${label}: ${percentage}%`, labelX, labelY);
        
        currentAngle += sliceAngle;
        colorIndex++;
    });
}

function loadAssetsList() {
    const assetsList = document.getElementById('assets-list');
    if (!assetsList) return;
    
    assetsList.innerHTML = '';
    
    INVESTMENT_DATA.assets.forEach(asset => {
        const assetElement = createAssetElement(asset);
        assetsList.appendChild(assetElement);
    });
}

function createAssetElement(asset) {
    const div = document.createElement('div');
    div.className = 'asset-item';
    
    const growth = asset.currentValue - asset.purchaseValue;
    const growthPercent = ((growth / asset.purchaseValue) * 100).toFixed(2);
    const growthClass = growth > 0 ? 'positive' : 'negative';
    
    div.innerHTML = `
        <div class="asset-info">
            <div class="asset-name">${asset.name}</div>
            <div class="asset-ticker">${asset.ticker}</div>
            <div class="asset-category">${asset.category}</div>
        </div>
        <div class="asset-values">
            <div class="current-value">${formatCurrency(asset.currentValue)}</div>
            <div class="asset-growth ${growthClass}">
                ${growth > 0 ? '+' : ''}${formatCurrency(growth)} (${growthPercent}%)
            </div>
        </div>
        <div class="asset-metrics">
            <div class="metric">
                <span>Yield:</span>
                <span>${asset.yield}%</span>
            </div>
            <div class="metric">
                <span>Risco:</span>
                <span>${asset.riskLevel}</span>
            </div>
        </div>
    `;
    
    return div;
}

// ========== EDUCAÇÃO ==========
function loadEducationPage() {
    // Dados já estão no HTML, apenas funcionalidades interativas se necessário
}

// ========== FUNÇÕES AUXILIARES ==========
function getInvestorProfile(user) {
    // Lógica simplificada para determinar perfil baseado em dados
    if (user.age > 50 || user.objective === 'reserva-emergencia') return 'conservador';
    if (user.experience === 'avancado' && user.timeframe === 'longo') return 'agressivo';
    return 'moderado';
}

function showMarketAnalysis() {
    showNotification('Funcionalidade em desenvolvimento', 'info');
}

// Sobrescrever algumas funções existentes para compatibilidade
function toggleBalance() {
    // Renomeado para togglePortfolio
    togglePortfolio();
}

function togglePortfolio() {
    appState.portfolioVisible = !appState.portfolioVisible;
    const valueElement = document.getElementById('portfolio-value');
    const toggleIcon = document.getElementById('balance-toggle');
    
    if (valueElement) {
        if (appState.portfolioVisible) {
            valueElement.textContent = formatCurrency(INVESTMENT_DATA.currentUser.totalPortfolio);
            if (toggleIcon) toggleIcon.className = 'fas fa-eye';
        } else {
            valueElement.textContent = '••••••';
            if (toggleIcon) toggleIcon.className = 'fas fa-eye-slash';
        }
    }
}

// Iniciar simulação quando o app estiver carregado
setTimeout(() => {
    if (appState.isLoggedIn) {
        startRealTimeSimulation();
    }
}, 5000);