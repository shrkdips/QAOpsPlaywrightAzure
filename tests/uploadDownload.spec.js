const ExcelJS = require('exceljs');
import {test, expect} from '@playwright/test'

async function writeExcelTest(filePath, sheetName, searchedText, replacedText, change) {
    const workBook = new ExcelJS.Workbook();
    await workBook.xlsx.readFile(filePath);
    const workSheet = workBook.getWorksheet(sheetName);
    if (!workSheet) {
        throw new Error(`Worksheet "${sheetName}" was not found in ${filePath}`);
    }
    const output = await readExcel(workSheet, searchedText);
    if (output.row === -1 || output.column === -1) {
        throw new Error(`"${searchedText}" was not found in worksheet "${sheetName}"`);
    }
    const cell = workSheet.getCell(output.row, output.column + change.colChange);
    cell.value = replacedText;
    await workBook.xlsx.writeFile(filePath);
}

async function readExcel(workSheet, searchText) {
    const output = { row: -1, column: -1 };
    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = colNumber;
                console.log(rowNumber, colNumber);
            }
        });
    });
    return output;
}

test('Upload Download Excel Validation', async ({ page }, testInfo) => {
    const textSearch = 'Mango';
    const updatedValue = '350';
    await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    const download = await downloadPromise;
    const downloadPath = testInfo.outputPath('downloads.xlsx');
    await download.saveAs(downloadPath);
    await writeExcelTest(downloadPath, 'Sheet1', textSearch, updatedValue, { rowChange: 0, colChange: 2 });
    await page.locator('#fileinput').setInputFiles(downloadPath);
    const textLocator = page.getByText(textSearch);
    const desiredRow = page.getByRole('row').filter({has: textLocator});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updatedValue);
});

//instructor code for reference:
// const ExcelJs = require('exceljs');
// const { test, expect } = require('@playwright/test');
 
// async function writeExcelTest(searchText, replaceText, change, filePath) {
//   const workbook = new ExcelJs.Workbook();
//   await workbook.xlsx.readFile(filePath);
//   const worksheet = workbook.getWorksheet('Sheet1');
//   const output = readExcel(worksheet, searchText); // not async
 
//   const cell = worksheet.getCell(output.row, output.column + change.colChange);
//   cell.value = replaceText;
//   await workbook.xlsx.writeFile(filePath);
// }
 
// // This does no async work, so don't mark it async.
// function readExcel(worksheet, searchText) {
//   let output = { row: -1, column: -1 };
//   worksheet.eachRow((row, rowNumber) => {
//     row.eachCell((cell, colNumber) => {
//       if (cell.value === searchText) {
//         output = { row: rowNumber, column: colNumber };
//       }
//     });
//   });
//   return output;
// }
 
// //update Mango Price to 350. 
// //writeExcelTest("Mango",350,{rowChange:0,colChange:2},"/Users/rahulshetty/downloads/excelTest.xlsx");
 
// test('Upload download excel validation', async ({ page }) => {
//   const textSearch = 'Mango';
//   const updateValue = '350';
 
//   await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
 
//   const download = page.waitForEvent('download');
//   await page.getByRole('button', { name: 'Download' }).click();
//   const dl = await download;
//   const filePath = '/Users/rahulshetty/downloads/download.xlsx'; // or await dl.path()
 
//   // ✅ Ensure the edit finishes before upload
//   await writeExcelTest(textSearch, updateValue, { rowChange: 0, colChange: 2 }, filePath);
 
//   await page.locator('#fileinput').setInputFiles(filePath);
 
//   const desiredRow = await page.getByRole('row').filter({ has: page.getByText(textSearch) });
//   await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);
// });