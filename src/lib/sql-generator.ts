export function generateSQL(data: any[], tableName: string) {
  if (!data || data.length === 0) {
    throw new Error("No data provided");
  }

  const columns = analyzeColumns(data);
  const createTable = generateCreateTable(tableName, columns);
  const insertStatements = generateInserts(tableName, columns, data);

  return {
    createTable,
    insertStatements,
    data, 
    analysis: { columns } 
  };
}

function analyzeColumns(data: any[]) {
  const columnMap = new Map<string, { type: string; nullable: boolean }>();

  data.forEach(row => {
    Object.keys(row).forEach(key => {
      const value = row[key];
      const currentType = determineSqlType(value);
      
      const existing = columnMap.get(key);
      if (!existing) {
        columnMap.set(key, { type: currentType, nullable: value === null });
      } else {
        if (existing.type !== "NVARCHAR(MAX)" && currentType === "NVARCHAR(MAX)") {
          existing.type = "NVARCHAR(MAX)";
        }
        if (value === null) existing.nullable = true;
      }
    });
  });

  return Array.from(columnMap.entries()).map(([name, info]) => ({
    name,
    ...info
  }));
}

function determineSqlType(value: any): string {
  if (value === null) return "NVARCHAR(MAX)";
  if (typeof value === "number") {
    return Number.isInteger(value) ? "INT" : "DECIMAL(18,2)";
  }
  if (typeof value === "boolean") return "BIT";
  if (typeof value === "string") {
    if (value.match(/^\d{4}-\d{2}-\d{2}/)) return "DATETIME";
    return "NVARCHAR(MAX)";
  }
  return "NVARCHAR(MAX)";
}

function generateCreateTable(tableName: string, columns: any[]) {
  let sql = `CREATE TABLE [${tableName}] (\n`;
  sql += `    [ID] INT IDENTITY(1,1) PRIMARY KEY,\n`;
  
  columns.forEach(col => {
    sql += `    [${col.name}] ${col.type} ${col.nullable ? 'NULL' : 'NOT NULL'},\n`;
  });

  sql = sql.slice(0, -2);
  sql += `\n);\nGO`;
  return sql;
}

function generateInserts(tableName: string, columns: any[], data: any[]) {
  let sql = "";
  const colNames = columns.map(c => `[${c.name}]`).join(", ");

  data.forEach(row => {
    const values = columns.map(col => {
      const val = row[col.name];
      if (val === null || val === undefined) return "NULL";
      if (typeof val === "string") return `'${val.replace(/'/g, "''")}'`;
      if (typeof val === "boolean") return val ? 1 : 0;
      if (typeof val === "object") return `'${JSON.stringify(val).replace(/'/g, "''")}'`;
      return val;
    });
    sql += `INSERT INTO [${tableName}] (${colNames}) VALUES (${values.join(", ")});\n`;
  });

  return sql;
}