sap.ui.define([
    "sap/m/library",
    "sap/ui/core/format/Currency"
], function (mobileLibrary, Currency) {
    "use strict";

    return {
        /**
         * Format an email Href using the Eid and i18n bundle
         * @param {string} sEid
         * @returns {string} - mailto: link
         */
        formatMail: function (sEid) {
            var oBundle = this.getView().getModel("i18n").getResourceBundle();
            return mobileLibrary.URLHelper.normalizeEmail(
                sEid + oBundle.getText("domain"),
                oBundle.getText("mailSubject", [sEid]),
                oBundle.getText("mailBody")
            );
        },

        /**
         * @param {number} fUnitPrice
         * @param {number} iStockLevel
         * @param {string} sCurrCode
         * @returns {string} formatted value (e.g. "2,000.00 USD")
         */
        formatStockValue: function (fUnitPrice, iStockLevel, sCurrCode) {
            var oCurrency = new Currency();
            return oCurrency.formatValue( [fUnitPrice * iStockLevel, sCurrCode],
                "string" );
        }
    };
});
