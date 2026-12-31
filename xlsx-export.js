(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.ClassAttendanceExcel = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const encoder = new TextEncoder();

  const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let j = 0; j < 8; j++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function escapeXml(value) {
    return String(value ?? '')
      .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function columnName(index) {
    let n = index + 1;
    let name = '';
    while (n > 0) {
      const rem = (n - 1) % 26;
      name = String.fromCharCode(65 + rem) + name;
      n = Math.floor((n - 1) / 26);
    }
    return name;
  }

  function formatLocalDateTime(value) {
    if (!value) return '';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '';
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function classifyAttendance(row) {
    const k = row.attendanceKey || row.attendance || '';
    if (k === 'present' || k === '출석') return 'present';
    if (k === 'absent' || k === '결석') return 'absent';
    if (k === 'late' || k === '지각') return 'late';
    if (k === 'early' || k === '조퇴') return 'early';
    return '';
  }

  function cellXml(colIdx, rowNum, value, styleId) {
    const ref = `${columnName(colIdx)}${rowNum}`;
    const styleAttr = styleId ? ` s="${styleId}"` : '';
    if (typeof value === 'number' && Number.isFinite(value)) {
      return `<c r="${ref}"${styleAttr} t="n"><v>${value}</v></c>`;
    }
    const text = String(value ?? '');
    if (text === '') {
      return styleId ? `<c r="${ref}"${styleAttr}/>` : '';
    }
    return `<c r="${ref}"${styleAttr} t="inlineStr"><is><t xml:space="preserve">${escapeXml(text)}</t></is></c>`;
  }

  function rowXml(rowNum, values, styleForCell, height) {
    const cells = [];
    for (let c = 0; c < values.length; c++) {
      const sId = typeof styleForCell === 'function' ? styleForCell(c) : styleForCell;
      const cell = cellXml(c, rowNum, values[c], sId);
      if (cell) cells.push(cell);
    }
    const htAttr = height ? ` ht="${height}" customHeight="1"` : '';
    return `<row r="${rowNum}"${htAttr}>${cells.join('')}</row>`;
  }

  function buildWorksheetXml({ title, subtitle, headers, dataRows, colWidths, centerCols }) {
    const lastCol = columnName(headers.length - 1);
    const colsXml = colWidths
      .map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`)
      .join('');

    const rowsXml = [];
    const titleCells = [title, ...new Array(headers.length - 1).fill('')];
    rowsXml.push(rowXml(1, titleCells, 1, 28));
    rowsXml.push(rowXml(2, [subtitle], 2, 20));
    rowsXml.push(`<row r="3" ht="10" customHeight="1"/>`);
    rowsXml.push(rowXml(4, headers, 3, 24));

    const centerSet = new Set(centerCols || []);
    for (let i = 0; i < dataRows.length; i++) {
      rowsXml.push(rowXml(5 + i, dataRows[i], col => (centerSet.has(col) ? 5 : 4), 21));
    }

    return [
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
      '<sheetViews><sheetView workbookViewId="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>',
      '<sheetFormatPr defaultRowHeight="20"/>',
      `<cols>${colsXml}</cols>`,
      `<sheetData>${rowsXml.join('')}</sheetData>`,
      `<mergeCells count="1"><mergeCell ref="A1:${lastCol}1"/></mergeCells>`,
      '</worksheet>'
    ].join('');
  }

  function createStyleRegistry() {
    const fonts = [
      '<font><sz val="11"/><color rgb="FF1E293B"/><name val="Malgun Gothic"/></font>',
      '<font><b/><sz val="14"/><color rgb="FFFFFFFF"/><name val="Malgun Gothic"/></font>',
      '<font><i/><sz val="10"/><color rgb="FF526071"/><name val="Malgun Gothic"/></font>',
      '<font><b/><sz val="11"/><color rgb="FF1E293B"/><name val="Malgun Gothic"/></font>'
    ];
    const fills = [
      '<fill><patternFill patternType="none"/></fill>',
      '<fill><patternFill patternType="gray125"/></fill>',
      '<fill><patternFill patternType="solid"><fgColor rgb="FF4F46E5"/><bgColor indexed="64"/></patternFill></fill>',
      '<fill><patternFill patternType="solid"><fgColor rgb="FFEEF0FF"/><bgColor indexed="64"/></patternFill></fill>'
    ];
    const borders = [
      '<border><left/><right/><top/><bottom/><diagonal/></border>',
      '<border><left style="thin"><color rgb="FFE2E8F0"/></left><right style="thin"><color rgb="FFE2E8F0"/></right><top style="thin"><color rgb="FFE2E8F0"/></top><bottom style="thin"><color rgb="FFE2E8F0"/></bottom><diagonal/></border>'
    ];
    const cellXfs = [
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>',
      '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>',
      '<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>',
      '<xf numFmtId="0" fontId="3" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>',
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>',
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'
    ];

    const fontMap = new Map(fonts.map((xml, idx) => [xml, idx]));
    const fillMap = new Map(fills.map((xml, idx) => [xml, idx]));
    const borderMap = new Map(borders.map((xml, idx) => [xml, idx]));
    const xfMap = new Map(cellXfs.map((xml, idx) => [xml, idx]));

    function register(list, map, xml) {
      if (map.has(xml)) return map.get(xml);
      const idx = list.length;
      list.push(xml);
      map.set(xml, idx);
      return idx;
    }

    function addFont(xml) {
      return register(fonts, fontMap, xml);
    }

    function addSolidFill(argb) {
      const xml = `<fill><patternFill patternType="solid"><fgColor rgb="${argb}"/><bgColor indexed="64"/></patternFill></fill>`;
      return register(fills, fillMap, xml);
    }

    function sideXml(tag, style, color) {
      return style ? `<${tag} style="${style}"><color rgb="${color}"/></${tag}>` : `<${tag}/>`;
    }

    function addBorder({ left, right, top, bottom, diagonalUp, color = 'FF1E293B' } = {}) {
      const diagAttr = diagonalUp ? ' diagonalUp="1"' : '';
      const diagStyle = diagonalUp ? (typeof diagonalUp === 'string' ? diagonalUp : 'thin') : null;
      const xml = `<border${diagAttr}>${sideXml('left', left, color)}${sideXml('right', right, color)}${sideXml('top', top, color)}${sideXml('bottom', bottom, color)}${sideXml('diagonal', diagStyle, color)}</border>`;
      return register(borders, borderMap, xml);
    }

    function addXf({ fontId = 0, fillId = 0, borderId = 0, horizontal = 'center', vertical = 'center', wrapText = false, shrinkToFit = false } = {}) {
      const applyFont = fontId ? ' applyFont="1"' : '';
      const applyFill = fillId ? ' applyFill="1"' : '';
      const applyBorder = borderId ? ' applyBorder="1"' : '';
      const fitAttr = wrapText ? ' wrapText="1"' : (shrinkToFit ? ' shrinkToFit="1"' : '');
      const xml = `<xf numFmtId="0" fontId="${fontId}" fillId="${fillId}" borderId="${borderId}" xfId="0"${applyFont}${applyFill}${applyBorder} applyAlignment="1"><alignment horizontal="${horizontal}" vertical="${vertical}"${fitAttr}/></xf>`;
      return register(cellXfs, xfMap, xml);
    }

    function toXml() {
      return [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
        `<fonts count="${fonts.length}">${fonts.join('')}</fonts>`,
        `<fills count="${fills.length}">${fills.join('')}</fills>`,
        `<borders count="${borders.length}">${borders.join('')}</borders>`,
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>',
        `<cellXfs count="${cellXfs.length}">${cellXfs.join('')}</cellXfs>`,
        '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>',
        '</styleSheet>'
      ].join('');
    }

    return { addFont, addSolidFill, addBorder, addXf, toXml };
  }

  function formatMonthDay(dateStr) {
    const match = String(dateStr || '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (match) return `${Number(match[2])}/${Number(match[3])}`;
    return String(dateStr || '');
  }

  function formatClassHour(raw) {
    return String(raw ?? '').trim().replace(/\s*교시$/u, '').trim();
  }

  function resolveStudentRows(students) {
    const safeStudents = Array.isArray(students) ? students.filter(s => s && typeof s === 'object') : [];
    const byRowNo = new Map();
    const parsedNums = safeStudents.map(s => {
      const str = String(s.number || '').trim();
      if (!str) return NaN;
      const tail = str.length >= 2 ? str.slice(-2) : str;
      return /^\d+$/.test(tail) ? parseInt(tail, 10) : NaN;
    });
    const allValidUnique =
      safeStudents.length > 0 &&
      parsedNums.every(n => Number.isInteger(n) && n >= 1 && n <= 99) &&
      new Set(parsedNums).size === safeStudents.length;

    let maxNo = 0;
    if (allValidUnique) {
      safeStudents.forEach((s, idx) => {
        const no = parsedNums[idx];
        byRowNo.set(no, s);
        if (no > maxNo) maxNo = no;
      });
    } else {
      const sorted = safeStudents.slice().sort(
        (a, b) => String(a.number || '').localeCompare(String(b.number || '')) || String(a.name || '').localeCompare(String(b.name || ''), 'ko')
      );
      sorted.forEach((s, idx) => {
        const no = idx + 1;
        byRowNo.set(no, s);
      });
      maxNo = sorted.length;
    }

    const totalStudentRows = Math.max(20, Math.ceil(Math.max(maxNo, 1) / 5) * 5);
    return { byRowNo, totalStudentRows };
  }

  function deriveAttendanceSheetsFromRows(safeRows, fallbackClassName) {
    const classMap = new Map();
    for (const row of safeRows) {
      if (!row || typeof row !== 'object') continue;
      const classKey = String(row.classId || row.className || fallbackClassName || '학급');
      let entry = classMap.get(classKey);
      if (!entry) {
        entry = {
          classId: String(row.classId || ''),
          className: String(row.className || fallbackClassName || '출석부'),
          studentsMap: new Map(),
          lessonsMap: new Map()
        };
        classMap.set(classKey, entry);
      }
      const studentId = String(row.studentId || row.number || row.name || '');
      if (studentId && !entry.studentsMap.has(studentId)) {
        entry.studentsMap.set(studentId, {
          id: studentId,
          number: String(row.number || ''),
          name: String(row.name || '')
        });
      }
      const date = String(row.date || '');
      if (date) {
        let lesson = entry.lessonsMap.get(date);
        if (!lesson) {
          lesson = { date, classHour: '', attendance: {}, deletedAttendance: {} };
          entry.lessonsMap.set(date, lesson);
        }
        const attKey = classifyAttendance(row);
        if (studentId && attKey) {
          lesson.attendance[studentId] = attKey;
        }
      }
    }

    if (!classMap.size) {
      return [{ classId: '', className: fallbackClassName || '출석부', students: [], lessons: [] }];
    }

    return [...classMap.values()].map(entry => ({
      classId: entry.classId,
      className: entry.className,
      students: [...entry.studentsMap.values()],
      lessons: [...entry.lessonsMap.values()].sort((a, b) => a.date.localeCompare(b.date))
    }));
  }

  function buildAttendanceRegisterSheetXml({ sheets, fallbackClassName, startDate, endDate, styles }) {
    const HEADER_BLUE = 'FFBDD7EE';
    const HEADER_YELLOW = 'FFE8E6BE';
    const HEADER_WHITE = 'FFF1F5F9';
    const NUMBER_CREAM = 'FFECEAD0';
    const BLOCK_FILLS = ['FFC9D9C8', 'FFE9E7C9', 'FFE2C8E4', 'FFCBE1CE', 'FFEAD6CA', 'FFC3DDF2'];
    const BORDER_DARK = 'FF1E293B';

    const regLabelFont = styles.addFont('<font><b/><sz val="9"/><color rgb="FF1E293B"/><name val="Malgun Gothic"/></font>');
    const regDateFont = styles.addFont('<font><b/><sz val="8.5"/><color rgb="FF1E293B"/><name val="Malgun Gothic"/></font>');
    const regNumFont = styles.addFont('<font><b/><sz val="9"/><color rgb="FF1E293B"/><name val="Malgun Gothic"/></font>');
    const regMarkFont = styles.addFont('<font><b/><sz val="10"/><color rgb="FF1E293B"/><name val="Malgun Gothic"/></font>');
    const regTitleFont = styles.addFont('<font><b/><sz val="9"/><color rgb="FF1E293B"/><name val="Malgun Gothic"/></font>');

    const headerBlueFill = styles.addSolidFill(HEADER_BLUE);
    const headerYellowFill = styles.addSolidFill(HEADER_YELLOW);
    const headerWhiteFill = styles.addSolidFill(HEADER_WHITE);
    const numberCreamFill = styles.addSolidFill(NUMBER_CREAM);
    const blockFills = BLOCK_FILLS.map(argb => styles.addSolidFill(argb));

    const titleXf = styles.addXf({
      fontId: regTitleFont,
      fillId: 0,
      borderId: 0,
      horizontal: 'left',
      vertical: 'center',
      shrinkToFit: true
    });

    const diagBorder = styles.addBorder({
      left: 'medium',
      right: 'medium',
      top: 'medium',
      bottom: 'medium',
      diagonalUp: true,
      color: BORDER_DARK
    });
    const diagXf = styles.addXf({
      fontId: regLabelFont,
      fillId: headerBlueFill,
      borderId: diagBorder,
      horizontal: 'center',
      vertical: 'center',
      wrapText: true
    });

    function gridXf(fontId, fillId, borderOpts, shrinkToFit = false) {
      const borderId = styles.addBorder({ ...borderOpts, color: BORDER_DARK });
      return styles.addXf({ fontId, fillId, borderId, horizontal: 'center', vertical: 'center', shrinkToFit });
    }

    const safeSheets = Array.isArray(sheets) && sheets.length
      ? sheets
      : [{ classId: '', className: fallbackClassName || '출석부', students: [], lessons: [] }];

    const SLOTS_PER_PAGE = 20;
    const lastColName = columnName(SLOTS_PER_PAGE);

    const pageBlocks = [];
    safeSheets.forEach(sheet => {
      const lessons = Array.isArray(sheet.lessons)
        ? sheet.lessons.slice().sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')))
        : [];
      const { byRowNo, totalStudentRows } = resolveStudentRows(sheet.students);
      const pageCount = Math.max(1, Math.ceil(lessons.length / SLOTS_PER_PAGE));

      for (let pageIdx = 0; pageIdx < pageCount; pageIdx++) {
        const chunkLessons = lessons.slice(pageIdx * SLOTS_PER_PAGE, (pageIdx + 1) * SLOTS_PER_PAGE);
        pageBlocks.push({ sheet, chunkLessons, pageIdx, pageCount, byRowNo, totalStudentRows });
      }
    });

    const rowsXml = [];
    const mergeRefs = [];
    const rowBreakIds = [];
    let currentRow = 1;

    pageBlocks.forEach(({ sheet, chunkLessons, pageIdx, pageCount, byRowNo, totalStudentRows }, blockIdx) => {
      // Title row
      const baseTitle = `${sheet.className || fallbackClassName || '학급'} 출석부`;
      let titleText;
      if (pageCount > 1) {
        const firstMD = chunkLessons[0] ? formatMonthDay(chunkLessons[0].date) : '';
        const lastMD = chunkLessons[chunkLessons.length - 1] ? formatMonthDay(chunkLessons[chunkLessons.length - 1].date) : '';
        const rangeLabel = firstMD ? (firstMD === lastMD ? ` · ${firstMD}` : ` · ${firstMD}~${lastMD}`) : '';
        titleText = `${baseTitle} (${pageIdx + 1}/${pageCount}쪽${rangeLabel}) · 조회 기간: ${startDate || '-'} ~ ${endDate || '-'} (○ 결석)`;
      } else {
        titleText = `${baseTitle} · 조회 기간: ${startDate || '-'} ~ ${endDate || '-'} (○ 결석)`;
      }
      rowsXml.push(rowXml(currentRow, [titleText], titleXf, 18));
      mergeRefs.push(`A${currentRow}:${lastColName}${currentRow}`);
      currentRow += 1;

      // Header Row 1: 월/일
      const dateRowValues = ['월   \n   일'];
      for (let j = 0; j < SLOTS_PER_PAGE; j++) {
        dateRowValues.push(chunkLessons[j] ? formatMonthDay(chunkLessons[j].date) : '/');
      }
      rowsXml.push(rowXml(currentRow, dateRowValues, col => {
        if (col === 0) return diagXf;
        const j = col - 1;
        return gridXf(regDateFont, headerBlueFill, {
          left: j % 5 === 0 ? 'medium' : 'thin',
          right: (j + 1) % 5 === 0 ? 'medium' : 'thin',
          top: 'medium',
          bottom: 'medium'
        }, true);
      }, 24));
      currentRow += 1;

      // Header Row 2: 교시
      const hourRowValues = ['교시'];
      for (let j = 0; j < SLOTS_PER_PAGE; j++) {
        hourRowValues.push(chunkLessons[j] ? formatClassHour(chunkLessons[j].classHour) : '');
      }
      rowsXml.push(rowXml(currentRow, hourRowValues, col => {
        if (col === 0) {
          return gridXf(regLabelFont, headerBlueFill, {
            left: 'medium',
            right: 'medium',
            top: 'medium',
            bottom: 'thin'
          });
        }
        const j = col - 1;
        return gridXf(regDateFont, headerYellowFill, {
          left: j % 5 === 0 ? 'medium' : 'thin',
          right: (j + 1) % 5 === 0 ? 'medium' : 'thin',
          top: 'medium',
          bottom: 'thin'
        }, true);
      }, 18));
      currentRow += 1;

      // Header Row 3: 교과 (빈칸 유지)
      const subjectRowValues = ['교과', ...new Array(SLOTS_PER_PAGE).fill('')];
      rowsXml.push(rowXml(currentRow, subjectRowValues, col => {
        if (col === 0) {
          return gridXf(regLabelFont, headerBlueFill, {
            left: 'medium',
            right: 'medium',
            top: 'thin',
            bottom: 'thin'
          });
        }
        const j = col - 1;
        return gridXf(regDateFont, headerYellowFill, {
          left: j % 5 === 0 ? 'medium' : 'thin',
          right: (j + 1) % 5 === 0 ? 'medium' : 'thin',
          top: 'thin',
          bottom: 'thin'
        });
      }, 17));
      currentRow += 1;

      // Header Row 4: 교사 (빈칸 유지)
      const teacherRowValues = ['교사', ...new Array(SLOTS_PER_PAGE).fill('')];
      rowsXml.push(rowXml(currentRow, teacherRowValues, col => {
        if (col === 0) {
          return gridXf(regLabelFont, headerBlueFill, {
            left: 'medium',
            right: 'medium',
            top: 'thin',
            bottom: 'medium'
          });
        }
        const j = col - 1;
        return gridXf(regDateFont, headerWhiteFill, {
          left: j % 5 === 0 ? 'medium' : 'thin',
          right: (j + 1) % 5 === 0 ? 'medium' : 'thin',
          top: 'thin',
          bottom: 'medium'
        });
      }, 17));
      currentRow += 1;

      // Student rows 1..totalStudentRows
      for (let i = 1; i <= totalStudentRows; i++) {
        const topStyle = (i === 1 || (i - 1) % 5 === 0) ? 'medium' : 'thin';
        const bottomStyle = (i % 5 === 0 || i === totalStudentRows) ? 'medium' : 'thin';
        const student = byRowNo.get(i);
        const studentRowValues = [i];

        for (let j = 0; j < SLOTS_PER_PAGE; j++) {
          const lesson = chunkLessons[j];
          let mark = '';
          if (student && lesson && !lesson.deletedAttendance?.[student.id]) {
            const attKey = classifyAttendance({ attendanceKey: lesson.attendance?.[student.id] });
            if (attKey === 'absent') mark = '○';
          }
          studentRowValues.push(mark);
        }

        rowsXml.push(rowXml(currentRow, studentRowValues, col => {
          if (col === 0) {
            return gridXf(regNumFont, numberCreamFill, {
              left: 'medium',
              right: 'medium',
              top: topStyle,
              bottom: bottomStyle
            });
          }
          const j = col - 1;
          const blockFillId = blockFills[Math.floor(j / 5) % blockFills.length];
          return gridXf(regMarkFont, blockFillId, {
            left: j % 5 === 0 ? 'medium' : 'thin',
            right: (j + 1) % 5 === 0 ? 'medium' : 'thin',
            top: topStyle,
            bottom: bottomStyle
          });
        }, 15.5));
        currentRow += 1;
      }

      if (blockIdx < pageBlocks.length - 1) {
        rowBreakIds.push(currentRow - 1);
      }
    });

    const paneXml = pageBlocks.length === 1
      ? '<pane xSplit="1" ySplit="5" topLeftCell="B6" activePane="bottomRight" state="frozen"/>'
      : '<pane xSplit="1" topLeftCell="B1" activePane="topRight" state="frozen"/>';

    const mergeCellsXml = mergeRefs.length
      ? `<mergeCells count="${mergeRefs.length}">${mergeRefs.map(ref => `<mergeCell ref="${ref}"/>`).join('')}</mergeCells>`
      : '';

    const rowBreaksXml = rowBreakIds.length
      ? `<rowBreaks count="${rowBreakIds.length}" manualBreakCount="${rowBreakIds.length}">${rowBreakIds.map(id => `<brk id="${id}" max="16383" man="1"/>`).join('')}</rowBreaks>`
      : '';

    return [
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
      `<sheetViews><sheetView workbookViewId="0">${paneXml}</sheetView></sheetViews>`,
      '<sheetFormatPr defaultRowHeight="15.5"/>',
      `<cols><col min="1" max="1" width="4.5" customWidth="1"/><col min="2" max="${SLOTS_PER_PAGE + 1}" width="2.9" customWidth="1"/></cols>`,
      `<sheetData>${rowsXml.join('')}</sheetData>`,
      mergeCellsXml,
      '<pageMargins left="0.3" right="0.3" top="0.3" bottom="0.3" header="0.2" footer="0.2"/>',
      '<pageSetup paperSize="9" orientation="portrait" scale="100"/>',
      rowBreaksXml,
      '</worksheet>'
    ].join('');
  }

  function createZip(entries) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    const now = new Date();
    const dosTime = ((now.getHours() & 0x1f) << 11) | ((now.getMinutes() & 0x3f) << 5) | ((now.getSeconds() >> 1) & 0x1f);
    const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) | (((now.getMonth() + 1) & 0x0f) << 5) | (now.getDate() & 0x1f);

    for (const entry of entries) {
      const nameBytes = encoder.encode(entry.name);
      const dataBytes = typeof entry.data === 'string' ? encoder.encode(entry.data) : entry.data;
      const crc = crc32(dataBytes);
      const size = dataBytes.length;

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      localParts.push(localHeader, dataBytes);
      centralParts.push(centralHeader);
      offset += localHeader.length + size;
    }

    const cdSize = centralParts.reduce((sum, part) => sum + part.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    const totalSize = offset + cdSize + eocd.length;
    const output = new Uint8Array(totalSize);
    let cursor = 0;
    for (const part of localParts) {
      output.set(part, cursor);
      cursor += part.length;
    }
    for (const part of centralParts) {
      output.set(part, cursor);
      cursor += part.length;
    }
    output.set(eocd, cursor);
    return output;
  }

  function buildAttendanceWorkbookBytes({ className = '', startDate = '', endDate = '', rows = [], attendanceSheets = null } = {}) {
    const safeRows = Array.isArray(rows) ? rows : [];
    const byStudent = new Map();
    const seenLegacyAttendance = new Set();

    for (const row of safeRows) {
      if (!row || typeof row !== 'object') continue;
      const rowClassName = String(row.className || className || '');
      const studentKey = `${row.classId || rowClassName}::${row.studentId || row.number || row.name || ''}`;
      let item = byStudent.get(studentKey);
      if (!item) {
        item = {
          className: rowClassName,
          number: String(row.number || ''),
          name: String(row.name || ''),
          present: 0,
          absent: 0,
          late: 0,
          early: 0,
          totalScore: 0
        };
        byStudent.set(studentKey, item);
      }

      const attKey = classifyAttendance(row);
      if (row.recordType === 'attendance') {
        if (attKey) item[attKey] += 1;
      } else if (!row.recordType && attKey) {
        const dedupeKey = `${studentKey}::${row.date || ''}`;
        if (!seenLegacyAttendance.has(dedupeKey)) {
          seenLegacyAttendance.add(dedupeKey);
          item[attKey] += 1;
        }
      }

      if ((row.recordType === 'attitude' || !row.recordType) && typeof row.score === 'number' && Number.isFinite(row.score) && row.score !== 0) {
        item.totalScore += row.score;
      }
    }

    const summaryItems = [...byStudent.values()].sort(
      (a, b) => a.className.localeCompare(b.className, 'ko') || a.number.localeCompare(b.number) || a.name.localeCompare(b.name, 'ko')
    );

    const summaryRows = summaryItems.map(item => [
      item.className,
      item.number,
      item.name,
      item.present,
      item.absent,
      item.late,
      item.early,
      item.totalScore
    ]);

    const detailRows = safeRows.map(row => [
      String(row.className || className || ''),
      String(row.number || ''),
      String(row.name || ''),
      String(row.date || ''),
      String(row.attendance || ''),
      typeof row.score === 'number' && Number.isFinite(row.score) ? row.score : '',
      String(row.note || ''),
      formatLocalDateTime(row.recordedAt)
    ]);

    const titlePrefix = className ? `${className} · ` : '';
    const periodSubtitle = `조회 기간: ${startDate || '-'} ~ ${endDate || '-'}`;

    const sheet1Xml = buildWorksheetXml({
      title: `${titlePrefix}수업 기록`,
      subtitle: periodSubtitle,
      headers: ['학급', '학번', '이름', '출석', '결석', '지각', '조퇴', '총 태도 점수'],
      dataRows: summaryRows,
      colWidths: [16, 12, 14, 10, 10, 10, 10, 14],
      centerCols: [0, 1, 2, 3, 4, 5, 6, 7]
    });

    const sheet2Xml = buildWorksheetXml({
      title: `${titlePrefix}학생별 날짜 상세 기록`,
      subtitle: periodSubtitle,
      headers: ['학급', '학번', '이름', '날짜', '출결', '태도 점수', '태도 메모', '기록 시각'],
      dataRows: detailRows,
      colWidths: [16, 12, 14, 13, 10, 12, 42, 18],
      centerCols: [0, 1, 2, 3, 4, 5, 7]
    });

    const styles = createStyleRegistry();
    const registerSheets = Array.isArray(attendanceSheets) && attendanceSheets.length
      ? attendanceSheets
      : deriveAttendanceSheetsFromRows(safeRows, className);

    const sheet3Xml = buildAttendanceRegisterSheetXml({
      sheets: registerSheets,
      fallbackClassName: className,
      startDate,
      endDate,
      styles
    });

    const contentTypesXml = [
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">',
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
      '<Default Extension="xml" ContentType="application/xml"/>',
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>',
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>',
      '<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>',
      '<Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>',
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>',
      '</Types>'
    ].join('');

    const rootRelsXml = [
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">',
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>',
      '</Relationships>'
    ].join('');

    const workbookXml = [
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">',
      '<sheets>',
      '<sheet name="기간 요약" sheetId="1" r:id="rId1"/>',
      '<sheet name="학생별 상세 기록" sheetId="2" r:id="rId2"/>',
      '<sheet name="출석부 출력" sheetId="3" r:id="rId3"/>',
      '</sheets>',
      '</workbook>'
    ].join('');

    const workbookRelsXml = [
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">',
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>',
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>',
      '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>',
      '<Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>',
      '</Relationships>'
    ].join('');

    return createZip([
      { name: '[Content_Types].xml', data: contentTypesXml },
      { name: '_rels/.rels', data: rootRelsXml },
      { name: 'xl/workbook.xml', data: workbookXml },
      { name: 'xl/_rels/workbook.xml.rels', data: workbookRelsXml },
      { name: 'xl/styles.xml', data: styles.toXml() },
      { name: 'xl/worksheets/sheet1.xml', data: sheet1Xml },
      { name: 'xl/worksheets/sheet2.xml', data: sheet2Xml },
      { name: 'xl/worksheets/sheet3.xml', data: sheet3Xml }
    ]);
  }

  return { buildAttendanceWorkbookBytes };
});
