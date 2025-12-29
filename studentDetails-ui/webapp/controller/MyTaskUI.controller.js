sap.ui.define([
    "sap/ui/core/mvc/Controller"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller) {
        "use strict";

        return Controller.extend("studentDetailsui.studentDetailsui.controller.MyTaskUI", {
            onInit: function () {

            },




            onSubmitStudent: function () {
 
                var sId = this.getView().byId("idInput").getValue();
                var sName = this.getView().byId("nameInput").getValue();
                var sBranch = this.getView().byId("branchInput").getValue();


                if (!sId || !sName || !sBranch) {
                    MessageToast.show("Please fill in all fields.");
                    return;
                }

                var oStudentData = {
                    id: sId,
                    name: sName,
                    branch: sBranch
                };


                console.log("Student Details Submitted:", oStudentData);
                
                MessageToast.show("Details for " + sName + " fetched successfully!");
            }
        });
    });
