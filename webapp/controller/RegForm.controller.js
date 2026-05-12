sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/ValueState",
    "sap/m/MessageToast"
], function (Controller, JSONModel, ValueState, MessageToast) {

    "use strict";

    return Controller.extend("demo.calculator.calculator.controller.RegForm", {

        onInit: function () {

            var oModel = new JSONModel({

                inputText: "",
                surnameText: "",
                mobileNumber: "",
                email: "",
                address: ""

            });

            this.getView().setModel(oModel);
        },

        onSubmit: function () {

            var oModel = this.getView().getModel();

            var sFirstName = oModel.getProperty("/inputText");


            var sSurname = oModel.getProperty("/surnameText");

            var sMobile = oModel.getProperty("/mobileNumber");

            if(sMobile.length<10){
                MessageToast.show("Mobile Number should be 10");
            }

           // var sEmail = 

             var sEmail = oModel.getProperty("/email").trim();
            var bEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sEmail);
             oEmailInput.setValueState(ValueState.None);
            oEmailInput.setValueStateText("");
            
            var sAddress = oModel.getProperty("/address");

            var sGender = this.byId("genderSelect").getSelectedKey();
             if (!sEmail) {
                oEmailInput.setValueState(ValueState.Error);
                oEmailInput.setValueStateText("Email is required");
                bValid = false;
            } else if (!bEmailValid) {
                oEmailInput.setValueState(ValueState.Error);
                oEmailInput.setValueStateText("Enter a valid email");
                bValid = false;
            } else {
                oEmailInput.setValueState(ValueState.Success);
                oEmailInput.setValueStateText("Valid email");
            }
            if(!bValid){
                MessageToast.show("Email Format is not correct");

            }
            if (
                sFirstName === "" ||
                sSurname === "" ||
                sMobile === "" ||
                sEmail === "" ||
                sAddress === "" ||
                sGender === ""
            ) {

                MessageToast.show("Please fill all fields");

            } else {

               // MessageToast.show("Registration Successful");
            }

        }

    });
});