package com.assignmentwave.tests;

import com.assignmentwave.base.BaseTest;
import com.assignmentwave.dataproviders.GridFieldPickerDataProvider;
import com.assignmentwave.logging.Log;
import io.qameta.allure.*;
import org.apache.logging.log4j.Logger;
import org.testng.annotations.Test;

@Epic("Grid Management")
@Feature("Field Picker")
public class GridFieldPickerTest2 extends BaseTest {

    private static final Logger log = Log.getLogger(GridFieldPickerTest.class);

    @Test(dataProvider = "gridFields",dataProviderClass = GridFieldPickerDataProvider.class, priority = 1)
    @Story("Add fields to grid with steps")
    @Description("User can add custom fields to the grid view using structured steps approach")
    @AllureId("TC-001")
    public void addFieldToGrid(String[] fields) {

        log.info("===== START TEST: Add Field(s) =====");
        log.info("Fields to add: {}", (Object) fields);

        startSteps.openFieldPicker();
        fieldSteps.selectFields(fields);

        fieldPickerPage.clickUpdateFields();
        fieldPickerPage.verifyFieldPickerClosed();

        verificationSteps.verifyFieldsAreVisibleInGrid(fields);

        log.info("===== END TEST: Add Field(s) =====");
    }

    @Test(dataProvider = "gridFields",dataProviderClass = GridFieldPickerDataProvider.class, priority = 2)
    @Story("Remove fields from grid with steps")
    @Description("User can remove custom fields from the grid view using structured steps approach")
    @AllureId("TC-002")
    public void removeFieldFromGrid(String[] fields) {

        log.info("===== START TEST: Remove Field(s) =====");
        log.info("Fields to remove: {}", (Object) fields);

        startSteps.openFieldPicker();
        fieldSteps.unselectFields(fields);

        fieldPickerPage.clickUpdateFields();
        fieldPickerPage.verifyFieldPickerClosed();

        verificationSteps.verifyFieldsAreNotVisibleInGrid(fields);
        log.info("===== END TEST: Remove Field(s) =====");
    }

}

//StartSteps Done
//DatProvider Done
//Verification Done
//Header Field Locator Done
//Make More Readable Done