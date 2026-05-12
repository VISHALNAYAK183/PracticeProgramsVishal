sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/format/DateFormat"
], function (Controller, DateFormat) {
    "use strict";

    return Controller.extend("demo.calculator.calculator.controller.App18", {
        onShowDate: function () {
            var oText = this.byId("dateText");

            var oDate = new Date();

            var oFormatter = DateFormat.getDateInstance({
                pattern: "yyyy-MM-dd"
            });

            var sFormattedDate = oFormatter.format(oDate);

            oText.setText(sFormattedDate);
        }
    });
});