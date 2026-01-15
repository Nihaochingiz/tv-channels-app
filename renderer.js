document.addEventListener('DOMContentLoaded', () => {
    const channelsList = document.getElementById('channelsList');
    const searchInput = document.getElementById('searchInput');
    const searchCount = document.getElementById('searchCount');
    const status = document.getElementById('status');
    
    let allChannels = [];
    
    // Загрузка каналов из JSON файла
    function loadChannels() {
        fetch('channels.json')
            .then(response => response.json())
            .then(data => {
                allChannels = data.channels || [];
                displayChannels(allChannels);
                updateSearchCount(allChannels.length);
                status.textContent = `Загружено каналов: ${allChannels.length}`;
            })
            .catch(error => {
                console.error('Error loading channels:', error);
                status.textContent = 'Ошибка загрузки каналов. Проверьте файл channels.json';
                channelsList.innerHTML = '<div class="no-results">Ошибка загрузки списка каналов. Убедитесь что файл channels.json существует.</div>';
            });
    }
    
    // Отображение каналов
    function displayChannels(channels) {
        channelsList.innerHTML = '';
        
        if (channels.length === 0) {
            channelsList.innerHTML = '<div class="no-results">Каналы не найдены</div>';
            return;
        }
        
        channels.forEach(channel => {
            const channelElement = document.createElement('div');
            channelElement.className = 'channel-item';
            channelElement.innerHTML = `
                <div class="channel-number">${channel.number}</div>
                <div class="channel-name">${channel.name}</div>
            `;
            channelsList.appendChild(channelElement);
        });
    }
    
    // Обновление счетчика
    function updateSearchCount(count) {
        searchCount.textContent = `Найдено каналов: ${count}`;
    }
    
    // Поиск каналов
    function searchChannels() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (!searchTerm) {
            displayChannels(allChannels);
            updateSearchCount(allChannels.length);
            return;
        }
        
        const filteredChannels = allChannels.filter(channel => 
            channel.number.toLowerCase().includes(searchTerm) ||
            channel.name.toLowerCase().includes(searchTerm)
        );
        
        displayChannels(filteredChannels);
        updateSearchCount(filteredChannels.length);
    }
    
    // Инициализация
    loadChannels();
    
    // События
    searchInput.addEventListener('input', searchChannels);
    
    // Фокус на поиск при загрузке
    searchInput.focus();
    
    // Обновление каналов каждые 5 секунд (опционально)
    // setInterval(loadChannels, 5000);
});