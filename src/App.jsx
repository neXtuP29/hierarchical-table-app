import React, { useState, useMemo } from 'react';
import './App.css';

const rawData = [
  { id: 1, parentId: 0, isActive: true, balance: "$3,655.34", name: "Yolanda Chavez", email: "yolandachavez@isoplex.com" },
  { id: 2, parentId: 0, isActive: true, balance: "$1,247.87", name: "Navarro Levy", email: "navarrolevy@isoplex.com" },
  { id: 3, parentId: 2, isActive: true, balance: "$2,559.85", name: "Wooten Hartman", email: "wootenhartman@isoplex.com" },
  { id: 4, parentId: 3, isActive: false, balance: "$3,474.20", name: "Mack Hess", email: "mackhess@isoplex.com" },
  { id: 5, parentId: 0, isActive: false, balance: "$2,231.49", name: "Jocelyn Burch", email: "jocelynburch@isoplex.com" },
  { id: 6, parentId: 5, isActive: false, balance: "$3,955.44", name: "Prince Daniel", email: "princedaniel@isoplex.com" },
  { id: 7, parentId: 5, isActive: false, balance: "$1,994.83", name: "Newton Medina", email: "newtonmedina@isoplex.com" },
  { id: 8, parentId: 0, isActive: true, balance: "$1,311.17", name: "Arnold Steele", email: "arnoldsteele@isoplex.com" },
  { id: 9, parentId: 0, isActive: false, balance: "$2,313.46", name: "Kitty Glover", email: "kittyglover@isoplex.com" },
  { id: 10, parentId: 9, isActive: false, balance: "$3,314.14", name: "Pruitt Spencer", email: "pruittspencer@isoplex.com" },
  { id: 11, parentId: 0, isActive: false, balance: "$1,778.44", name: "Stefanie Quinn", email: "stefaniequinn@isoplex.com" },
  { id: 12, parentId: 0, isActive: true, balance: "$1,141.37", name: "Fox Mcpherson", email: "foxmcpherson@isoplex.com" },
  { id: 13, parentId: 0, isActive: false, balance: "$2,662.03", name: "Rodriquez Young", email: "rodriquezyoung@isoplex.com" },
  { id: 14, parentId: 0, isActive: false, balance: "$2,573.84", name: "Love Byers", email: "lovebyers@isoplex.com" },
  { id: 15, parentId: 14, isActive: false, balance: "$1,254.07", name: "Banks Short", email: "banksshort@isoplex.com" },
  { id: 16, parentId: 14, isActive: true, balance: "$3,820.34", name: "Guthrie Brown", email: "guthriebrown@isoplex.com" },
  { id: 17, parentId: 16, isActive: true, balance: "$2,884.74", name: "Kirsten Mcmahon", email: "kirstenmcmahon@isoplex.com" },
  { id: 18, parentId: 1, isActive: false, balance: "$1,694.76", name: "Mcbride Sykes", email: "mcbridesykes@isoplex.com" },
  { id: 19, parentId: 1, isActive: true, balance: "$3,644.56", name: "Juanita Camacho", email: "juanitacamacho@isoplex.com" },
  { id: 20, parentId: 17, isActive: false, balance: "$1,179.25", name: "Carlene Little", email: "carlenelittle@isoplex.com" },
  { id: 21, parentId: 0, isActive: true, balance: "$3,506.90", name: "Caitlin Bernard", email: "caitlinbernard@isoplex.com" },
  { id: 22, parentId: 21, isActive: false, balance: "$2,924.31", name: "Vargas Lowe", email: "vargaslowe@isoplex.com" },
  { id: 23, parentId: 22, isActive: false, balance: "$1,211.95", name: "Mae Santiago", email: "maesantiago@isoplex.com" },
  { id: 24, parentId: 22, isActive: true, balance: "$2,959.37", name: "Gallagher Burnett", email: "gallagherburnett@isoplex.com" },
  { id: 25, parentId: 0, isActive: false, balance: "$1,880.20", name: "Reyna Mayo", email: "reynamayo@isoplex.com" },
  { id: 26, parentId: 0, isActive: false, balance: "$1,639.69", name: "Hardy Townsend", email: "hardytownsend@isoplex.com" },
  { id: 27, parentId: 0, isActive: false, balance: "$3,211.26", name: "Cohen Best", email: "cohenbest@isoplex.com" },
  { id: 28, parentId: 27, isActive: true, balance: "$2,270.94", name: "Sherrie Berger", email: "sherrieberger@isoplex.com" },
  { id: 29, parentId: 27, isActive: false, balance: "$2,049.45", name: "Gentry Robbins", email: "gentryrobbins@isoplex.com" },
  { id: 30, parentId: 0, isActive: true, balance: "$1,177.86", name: "Etta Sampson", email: "ettasampson@isoplex.com" }
];

/**
 * Парсит строку баланса в числовое значение
 * @param {string} balance - Строка баланса в формате "$1,234.56"
 * @returns {number} Числовое значение баланса
 */
const parseBalance = (balance) => {
  return parseFloat(balance.replace(/[$,]/g, ''));
};

/**
 * Строит иерархическую структуру из плоского массива данных
 * @param {Array} data - Плоский массив элементов
 * @returns {Array} Массив корневых элементов с вложенными детьми
 */
const buildHierarchy = (data) => {
  const map = new Map();
  const roots = [];

  // Создаем копии объектов и инициализируем массив детей
  data.forEach(item => {
    map.set(item.id, { ...item, children: [] });
  });

  // Строим иерархию
  map.forEach(item => {
    if (item.parentId === 0) {
      roots.push(item);
    } else {
      const parent = map.get(item.parentId);
      if (parent) {
        parent.children.push(item);
      }
    }
  });

  return roots;
};

/**
 * Рекурсивно сортирует элементы и их детей
 * @param {Array} items - Массив элементов для сортировки
 * @param {string} field - Поле для сортировки ('balance' или 'email')
 * @param {string} direction - Направление сортировки ('asc' или 'desc')
 * @returns {Array} Отсортированный массив
 */
const sortHierarchy = (items, field, direction) => {
  const sorted = [...items].sort((a, b) => {
    let aValue, bValue;

    if (field === 'balance') {
      aValue = parseBalance(a.balance);
      bValue = parseBalance(b.balance);
    } else {
      aValue = a[field].toLowerCase();
      bValue = b[field].toLowerCase();
    }

    if (aValue < bValue) return direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  // Рекурсивно сортируем детей
  return sorted.map(item => ({
    ...item,
    children: item.children.length > 0 
      ? sortHierarchy(item.children, field, direction)
      : item.children
  }));
};

/**
 * Рекурсивно фильтрует элементы по статусу активности
 * @param {Array} items - Массив элементов для фильтрации
 * @param {string|null} filter - Фильтр ('active', 'inactive' или null)
 * @returns {Array} Отфильтрованный массив
 */
const filterHierarchy = (items, filter) => {
  if (!filter) return items;

  return items
    .filter(item => filter === 'active' ? item.isActive : !item.isActive)
    .map(item => ({
      ...item,
      children: filterHierarchy(item.children, filter)
    }));
};

/**
 * Компонент строки таблицы с поддержкой раскрытия
 */
const TableRow = ({ item, level, expandedRows, toggleRow }) => {
  const hasChildren = item.children && item.children.length > 0;
  const isExpanded = expandedRows.has(item.id);

  return (
    <>
      <tr className={`table-row level-${level}`}>
        <td className="cell-name">
          <div className="name-cell" style={{ paddingLeft: `${level * 24}px` }}>
            {hasChildren && (
              <button
                className={`expand-button ${isExpanded ? 'expanded' : ''}`}
                onClick={() => toggleRow(item.id)}
                aria-label={isExpanded ? 'Свернуть' : 'Развернуть'}
              >
                ▶
              </button>
            )}
            <span className={hasChildren ? 'has-children' : 'no-children'}>
              {item.name}
            </span>
          </div>
        </td>
        <td className="cell-email">{item.email}</td>
        <td className="cell-balance">{item.balance}</td>
        <td className="cell-status">
          <span className={`status-badge ${item.isActive ? 'active' : 'inactive'}`}>
            {item.isActive ? 'Активен' : 'Неактивен'}
          </span>
        </td>
      </tr>
      {hasChildren && isExpanded && item.children.map(child => (
        <TableRow
          key={child.id}
          item={child}
          level={level + 1}
          expandedRows={expandedRows}
          toggleRow={toggleRow}
        />
      ))}
    </>
  );
};

/**
 * Основной компонент приложения
 */
const App = () => {
  const [expandedRows, setExpandedRows] = useState(new Set());
  const [filter, setFilter] = useState(null);
  const [sortConfig, setSortConfig] = useState({ field: null, direction: 'asc' });

  /**
   * Переключает состояние раскрытия строки
   */
  const toggleRow = (id) => {
    setExpandedRows(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  /**
   * Обрабатывает сортировку по полю
   */
  const handleSort = (field) => {
    setSortConfig(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  /**
   * Развернуть все строки
   */
  const expandAll = () => {
    const allIds = new Set();
    const collectIds = (items) => {
      items.forEach(item => {
        if (item.children && item.children.length > 0) {
          allIds.add(item.id);
          collectIds(item.children);
        }
      });
    };
    collectIds(processedData);
    setExpandedRows(allIds);
  };

  /**
   * Свернуть все строки
   */
  const collapseAll = () => {
    setExpandedRows(new Set());
  };

  /**
   * Обрабатываем данные: строим иерархию, фильтруем и сортируем
   */
  const processedData = useMemo(() => {
    let data = buildHierarchy(rawData);
    data = filterHierarchy(data, filter);
    
    if (sortConfig.field) {
      data = sortHierarchy(data, sortConfig.field, sortConfig.direction);
    }
    
    return data;
  }, [filter, sortConfig]);

  return (
    <div className="app">
      <header className="header">
        <h1>Иерархическая таблица пользователей</h1>
      </header>

      <div className="controls">
        <div className="filter-group">
          <label>Фильтр по статусу:</label>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === null ? 'active' : ''}`}
              onClick={() => setFilter(null)}
            >
              Все
            </button>
            <button
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Активные
            </button>
            <button
              className={`filter-btn ${filter === 'inactive' ? 'active' : ''}`}
              onClick={() => setFilter('inactive')}
            >
              Неактивные
            </button>
          </div>
        </div>

        <div className="expand-group">
          <button className="action-btn" onClick={expandAll}>
            Развернуть все
          </button>
          <button className="action-btn" onClick={collapseAll}>
            Свернуть все
          </button>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th className="sortable">Имя</th>
              <th 
                className="sortable"
                onClick={() => handleSort('email')}
              >
                Email
                {sortConfig.field === 'email' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? ' ↑' : ' ↓'}
                  </span>
                )}
              </th>
              <th 
                className="sortable"
                onClick={() => handleSort('balance')}
              >
                Баланс
                {sortConfig.field === 'balance' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? ' ↑' : ' ↓'}
                  </span>
                )}
              </th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {processedData.length > 0 ? (
              processedData.map(item => (
                <TableRow
                  key={item.id}
                  item={item}
                  level={0}
                  expandedRows={expandedRows}
                  toggleRow={toggleRow}
                />
              ))
            ) : (
              <tr>
                <td colSpan="4" className="empty-state">
                  Нет данных для отображения
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
