import fs from "fs";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import { lock, waitForUnlock } from "./lock.js";
import { WordToPDF } from "./DocxToPdf.js";
import { sendDocumentsToGroup } from "./botSendingFunc.js";
import getTheDate from "./getTheDate.js";
import priceToWords from "./priceToWord.js";
import { incrementCounter } from "./counter.js";

export default async function legalEntityAgreement(req, res) {
  try {
    await waitForUnlock(); // ждём, пока другой запрос закончит запись
    lock.isLocked = true;

    const agreementCount = await incrementCounter();

    const requestBody = req.body;
    let totalTax = 0;
    const allDataInOneOBJ = { ...requestBody.formData, ...requestBody.basket };

    for (let i = 0; i < allDataInOneOBJ.items.length; i++) {
      const element = allDataInOneOBJ.items[i];
      element.totalPriceOfProd = (
        element.quantity * parseFloat(element.price)
      ).toFixed(2);
      element.vat = ((element.totalPriceOfProd * 12) / 112).toFixed(2);
      totalTax += Number(element.vat);
      element.sum = (element.totalPriceOfProd - element.vat).toFixed(2);
      element.realPrice = (element.sum / element.quantity).toFixed(2);
    }
    const { day, month, year } = getTheDate();

    const filesName = `PROTW-${agreementCount}-${year}.docx`;

    const template = fs.readFileSync("Sample_of_Agreement.docx", "binary");
    const zip = PizZip(template);

    const doc = new Docxtemplater(zip, {
      paragraphLoop: true,
      linebreaks: true,
      delimiters: { start: "[[", end: "]]" },
    });

    const data = {
      day,
      month,
      year,
      totalTax: parseFloat(totalTax).toFixed(2),
      ...allDataInOneOBJ,
      wordPrice: priceToWords(allDataInOneOBJ.totalPrice),
      agreementCount,
    };

    doc.render(data);

    const buffer = doc.getZip().generate({ type: "nodebuffer" });

    const filePath = `./${filesName}`;

    fs.writeFileSync(filePath, buffer);

    const pdfPath = await WordToPDF(filePath, filesName);

    await sendDocumentsToGroup(filePath, data.telegramUser);
    await sendDocumentsToGroup(pdfPath, data.telegramUser);

    // Вариант для старых браузеров — безопасное экранирование кавычек
    // const safeFileName = filesName.replace(/[\/\\?%*:|"<>']/g, "_").trim();
    // console.log(safeFileName);

    const docxBuffer = fs.readFileSync(filePath);
    const pdfBuffer = fs.readFileSync(pdfPath);

    res.status(200).json({
      docx: docxBuffer.toString("base64"),
      pdf: pdfBuffer.toString("base64"),
      filesName,
    });

    fs.unlinkSync(filePath);
    fs.unlinkSync(pdfPath);
  } catch (e) {
    console.error("Failed to generate agreement", e);
  } finally {
    lock.isLocked = false; // снимаем блокировку
  }
}
