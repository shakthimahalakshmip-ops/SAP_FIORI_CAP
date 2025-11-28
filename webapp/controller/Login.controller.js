sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/core/Fragment"
], (Controller, MessageBox,Fragment) => {
    "use strict";

    return Controller.extend("project1.controller.Login", {
        onInit() {
           var orouter= sap.ui.core.UIComponent.getRouterFor(this);
           orouter.getRoute("Routedashboard").attachPatternMatched(this._onObjectMatched,this);
           //initiate the model
           var oUserModel= new sap.ui.model.json.JSONModel();           
           this.getView().setModel(oUserModel,"oUserModel");
            
        },
        _onObjectMatched : function(oEvent){
        var user_name=oEvent.getParameter("arguments").name;
        var pass_word=oEvent.getParameter("arguments").password;
        var oUserModel =this.getView().getModel("oUserModel");
        oUserModel.setProperty("/username",user_name);
        oUserModel.setProperty("/password",pass_word);
        },

        Login: function()
        {
            
            var username=this.getView().byId("t1").getValue() ;
            var password=this.getView().byId("t2").getValue();
            if(username =='' || password=='')
            {
                MessageBox.error("Invalid UserName/Password");
                
            }
            else{   

                //.............start jsut test
                  var rout=sap.ui.core.UIComponent.getRouterFor(this); 
                            rout.navTo("Routedashboard",{
                            name : username,
                            pass: password
                          });
                //...............end
                 let oModel=this.getView().getModel();
                 oModel.read("/Employees",{
                   filters: [
                      new sap.ui.model.Filter("FirstName",sap.ui.model.FilterOperator.EQ,username),
                       new sap.ui.mode.Filter("Extension",sap.ui.model.FilterOperator,EQ,password)

                 ],
                   success: function(oData) {
                    MessageBox.success("Login Successfully");
                       var rout=sap.ui.core.UIComponent.getRouterFor(this); 
                            rout.navTo("Routedashboard",{
                            name : username,
                            pass: password
                          });
                  }
                })

            }
         
        },
         _profile_dropdown : function() {
           // alert("working"); 

              //.............start jsut test
                  // var rout=sap.ui.core.UIComponent.getRouterFor(this); 
                  //           rout.navTo("Routedashboard",{
                  //           name : username,
                  //           pass: password
                  //         });
                // //...............end

         var oView = this.getView(),
         oButton =oView.byId("txt21");
       // alert(oButton);
         if(!this._oMenuFragment){
            this._oMenuFragment =Fragment.load({
                 id:oView.getId(),
                 name:"data.project1.view.Profile_dropdown",
                 Controller: this
             }).then(function(oMenu){
                 oMenu.openBy(oButton);
                 this._oMenuFragment = oMenu;
                 return this._oMenuFragment;
                  }.bind(this));                 
          }
          else{
             this._oMenuFragment.openBy(oButton);
          }
        }

    });
});