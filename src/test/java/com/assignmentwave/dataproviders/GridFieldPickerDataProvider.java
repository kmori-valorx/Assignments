package com.assignmentwave.dataproviders;

import org.testng.annotations.DataProvider;

public class GridFieldPickerDataProvider {

    @DataProvider(name = "gridFields")
    public static Object[][] gridFields() {
        return new Object[][]{
                { new String[]{"Test_Age__c", "Test_Company__c"} }
        };
    }
}
