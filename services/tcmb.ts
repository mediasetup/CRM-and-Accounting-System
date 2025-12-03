
export interface ExchangeRates {
    USD: number;
    EUR: number;
    date: string;
}

export const fetchTCMBRates = async (): Promise<ExchangeRates> => {
    try {
        // TCMB does not support CORS for browser requests, so we use a proxy for the frontend-only demo.
        // In a production backend environment, you would fetch 'https://www.tcmb.gov.tr/kurlar/today.xml' directly.
        const response = await fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent('https://www.tcmb.gov.tr/kurlar/today.xml'));
        
        if (!response.ok) {
            throw new Error('TCMB verisine erişilemedi.');
        }

        const xmlText = await response.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "text/xml");

        const getDate = () => {
            const dateAttr = xmlDoc.getElementsByTagName("Tarih_Date")[0]?.getAttribute("Date");
            return dateAttr || new Date().toLocaleDateString('tr-TR');
        };

        const getRate = (code: string) => {
            const currencyNode = xmlDoc.querySelector(`Currency[CurrencyCode="${code}"]`);
            if (!currencyNode) return 0;
            // Requirement: Use "ForexSelling" (Döviz Satış)
            const rateStr = currencyNode.querySelector("ForexSelling")?.textContent;
            return rateStr ? parseFloat(rateStr.replace(',', '.')) : 0;
        };

        return {
            USD: getRate("USD"),
            EUR: getRate("EUR"),
            date: getDate()
        };

    } catch (error) {
        console.error("TCMB Kur Çekme Hatası:", error);
        throw error;
    }
};
