export function buildTreeData(flatData) {
  const treeMap = new Map();

  flatData.forEach((item) => {
    const category = item.Category || '';
    const subCategory1 = item['Sub Category 1'] || '';
    const subCategory2 = item['Sub Category 2'] || '';
    const itemCode = item['Item Code'] || '';
    const description = item.Description || '';
    const quantity = parseFloat(item.Quantity) || 0;
    const rate = parseFloat(item.Rate) || 0;
    const estRate = quantity * rate;

    if (!treeMap.has(category)) {
      treeMap.set(category, {
        type: 'category',
        name: category,
        children: new Map(),
        items: [],
        estRate: 0,
        qty: 0,
        expanded: true,
      });
    }

    const categoryNode = treeMap.get(category);

    if (!categoryNode.children.has(subCategory1)) {
      categoryNode.children.set(subCategory1, {
        type: 'subCategory1',
        name: subCategory1,
        children: new Map(),
        items: [],
        estRate: 0,
        qty: 0,
        expanded: true,
      });
    }

    const subCategory1Node = categoryNode.children.get(subCategory1);

    if (!subCategory1Node.children.has(subCategory2)) {
      subCategory1Node.children.set(subCategory2, {
        type: 'subCategory2',
        name: subCategory2,
        items: [],
        estRate: 0,
        qty: 0,
        expanded: true,
      });
    }

    const subCategory2Node = subCategory1Node.children.get(subCategory2);

    const itemNode = {
      type: 'item',
      name: itemCode,
      description: description,
      estRate: estRate,
      qty: quantity,
      rate: rate,
    };

    subCategory2Node.items.push(itemNode);
    subCategory2Node.estRate += estRate;
    subCategory2Node.qty += quantity;
  });

  function aggregateUp(node) {
    if (node.type === 'item') {
      return { estRate: node.estRate, qty: node.qty };
    }

    let totalEstRate = 0;
    let totalQty = 0;

    if (node.children) {
      node.children.forEach((child) => {
        const childAgg = aggregateUp(child);
        totalEstRate += childAgg.estRate;
        totalQty += childAgg.qty;
      });
    }

    if (node.items) {
      node.items.forEach((item) => {
        totalEstRate += item.estRate;
        totalQty += item.qty;
      });
    }

    node.estRate = totalEstRate;
    node.qty = totalQty;

    return { estRate: totalEstRate, qty: totalQty };
  }

  function removeParentRefs(node) {
    if (node === null || typeof node !== 'object') {
      return node;
    }

    if (Array.isArray(node)) {
      return node.map((item) => removeParentRefs(item));
    }

    const cleaned = { ...node };
    delete cleaned.parent;

    if (cleaned.children) {
      cleaned.children = cleaned.children.map((child) => removeParentRefs(child));
    }

    if (cleaned.items) {
      cleaned.items = cleaned.items.map((item) => removeParentRefs(item));
    }

    return cleaned;
  }

  const treeArray = [];
  treeMap.forEach((categoryNode) => {
    const subCategory1Array = [];
    categoryNode.children.forEach((subCategory1Node) => {
      const subCategory2Array = [];
      subCategory1Node.children.forEach((subCategory2Node) => {
        subCategory2Array.push(subCategory2Node);
      });
      subCategory1Node.children = subCategory2Array;
      subCategory1Array.push(subCategory1Node);
    });
    categoryNode.children = subCategory1Array;

    aggregateUp(categoryNode);
    const cleanedNode = removeParentRefs(categoryNode);
    treeArray.push(cleanedNode);
  });

  return treeArray;
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value);
}

