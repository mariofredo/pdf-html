const puppeteer = require('puppeteer');
const express = require('express');
const path = require('path');
const fs = require('fs/promises');
const app = express();
const port = 8080;

app.get('/pdf', async (req, res) => {
  try {
    const browser = await puppeteer.launch({
      channel: 'chrome',
    });
    const page = await browser.newPage();
    // const filePath = path.join(__dirname, 'invoice_updated_header.html');
    const filePath = path.join(__dirname, 'test.html');
    const logoPath = path.join(__dirname, 'logo.svg'); // or logo.png
    const logoB64 = await fs.readFile(logoPath, 'base64');
    const logoDataUrl = `data:image/svg+xml;base64,${logoB64}`; // change mime if PNG/JPG
    console.log(filePath, 'filePath');
    console.log(logoPath, 'logoPath');
    await page.goto(`file://${filePath}`, {waitUntil: 'networkidle0'});
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: `
      <div style="width: 100%; padding: 0px 20px; box-sizing: border-box;">
        <div style="width: 100%; display: flex; justify-content: space-between; align-items: center;">
            <div style="width: 169px; height: 37px">
              <img alt="logo" src="${logoDataUrl}" style="width: 100%; height: 100%" />
            </div>
            <div style="display: flex; flex-direction: column; gap: 6px; text-align: right; font-size: 12px;">
              <p style="font-weight: 700; margin: 0px;">World-Link Asia Limited</p>
              <p style="margin: 0px;">3/F, Allied Cargo Centre</p>
              <p style="margin: 0px;">150-164 Texaco Rd, Tsuen Wan</p>
              <p style="margin: 0px;">Tel: +852 2408 0618 Fax: +852 2408 0628</p>
            </div>
          </div>
          <p
          style="
            width: 100%;
            font-size: 16px;
            font-weight: 700;
            text-align: center;
            padding: 14px 0;
          "
        >
          Invoice
          <span
            style="
              font-family: 'Poppins', 'Noto Sans TC', 'Noto Sans SC';
              font-weight: 400;
            "
            >銷售發票</span
          >
        </p>
      <div
        style="display: flex; justify-content: space-between; font-size: 10px"
      >
        <div style="width: 60%">
          <div style="display: grid; grid-template-columns: 0.5fr 1fr">
            <p style="font-weight: 700; margin: 0px;">Customer Code/客戶號碼:</p>
            <div>
              <p style="margin: 0px;">{{ Customer Code }}</p>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 0.5fr 1fr">
            <p style="font-weight: 700; margin: 0;">To/致:</p>
            <div>
              <p style="margin: 0px;">{{ Customer Company Name }}</p>
              <p style="margin: 0px;">{{ Company Headquarters/ Office Address Line 1 }}</p>
              <p style="margin: 0px;">{{ Company Headquarters/ Office Address Line 2 }}</p>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 0.5fr 1fr">
            <p style="font-weight: 700; margin: 0;">Telephone/電話:</p>
            <div>
              <p style="margin: 0px;">{{ Telephone Number }}</p>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 0.5fr 1fr">
            <p style="font-weight: 700; margin: 0;">Delivery Address/地址:</p>
            <div>
              <p style="margin: 0px;">{{ Delivery Address 1 }}</p>
              <p style="margin: 0px;">{{ Delivery Address 2 }}</p>
              <p style="margin: 0px;">{{ Delivery Address 3 }}</p>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 0.5fr 1fr">
            <p style="font-weight: 700; margin: 0;">Route Code/路線:</p>
            <div>
              <p style="margin: 0px;">{{ Route }}</p>
            </div>
          </div>
        </div>
        <div
          style="
            width: 40%;
            display: flex;
            align-items: flex-end;
            flex-direction: column;
            gap: 5px;
          "
        >
          <img
            alt="barcode"
            src="{{ BARCODE_DATA_URL }}"
            style="width: 220px; height: auto"
          />
          <div
            style="display: grid; grid-template-columns: 1fr 1fr; width: 100%"
          >
            <p style="font-weight: 700; text-align: left; margin: 0px;">
              Document Number/文件號碼:
            </p>
            <div>
              <p style="display: flex; justify-content: flex-end; margin: 0px;">
                {{ Invoice Number from BC }}
              </p>
            </div>
          </div>
          <div
            style="display: grid; grid-template-columns: 1fr 1fr; width: 100%"
          >
            <p style="font-weight: 700; text-align: left; margin: 0px;">
              Invoice Date/訂單日期:
            </p>
            <div>
              <p style="display: flex; justify-content: flex-end; margin: 0px;">
                {{ PostingDate from BC }}
              </p>
            </div>
          </div>
          <div
            style="display: grid; grid-template-columns: 1fr 1fr; width: 100%"
          >
            <p style="font-weight: 700; text-align: left; margin: 0px;">
              Delivery Date/運輸日期:
            </p>
            <div>
              <p style="display: flex; justify-content: flex-end; margin: 0px;">
                {{ Shipment Date }}
              </p>
            </div>
          </div>
          <div
            style="display: grid; grid-template-columns: 1fr 1fr; width: 100%"
          >
            <p style="font-weight: 700; text-align: left; margin: 0px;">
              Ext. Doc. No./外部文件編號:
            </p>
            <div>
              <p style="display: flex; justify-content: flex-end; margin: 0px;">
                {{ External Document Number from BC }}
              </p>
            </div>
          </div>
          <div
            style="
              display: grid;
              grid-template-columns: 1fr 1fr;
              width: 100%;
              padding-top: 0px;
            "
          >
            <p style="font-weight: 700; text-align: left; margin: 0px">Staff/職員:</p>
            <div>
              <p style="display: flex; justify-content: flex-end; margin: 0px;">
                {{ Staff Name }}
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>`,
      // footerTemplate: `<div style="width:100%; font-size:10px; text-align:center; padding:5px;">
      // Page <span class="pageNumber"></span> of <span class="totalPages"></span>
      // </div>
      // `,
      margin: {
        top: '360px', // must leave room for header
        left: '20px',
        right: '20px',
        bottom: '60px', // must leave room for footer
      },
    });
    res.type('application/pdf').send(pdf);
  } catch (error) {
    console.log(error, 'error');
    res.status(500).send('Error generating PDF');
  } finally {
    if (browser) await browser.close();
  }
});
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
