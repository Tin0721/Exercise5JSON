sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sapips/training/JSONBinding/model/formatter.js"
], (Controller, JSONModel, formatter) =>{
    "use strict";

    return Controller.extend("sapips.training.jsonbinding.controller.JSONBinding", {
        formatter: formatter,

        onInit: function () {
            var oData = {
                Eid: "",
                Enabled: false,
                Address: {
                    Street: "",
                    City: "",
                    Zip: "",
                    Country: ""
                },
                SalesAmount: 0,
                CurrencyCode: "USD"
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "Products Model");
        },

        /**
         * Set details in Product Details panel
         */
        onProductSelect: function (oEvent) {
            var oProdSelect = oEvent.getSource().getSelectedItem();
            if (!oProdSelect) {
                return;
            }

            var oContext = oProdSelect.getBindingContext(); //List Model
            var oSelectedData = oContext.getObject();

            // Update the detail model with selected data
            this.getView().getModel("Products Model").setData(oSelectedData);
        }
    });
});
