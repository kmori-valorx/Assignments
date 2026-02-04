package com.assignmentwave.steps;
import com.assignmentwave.validators.GridValidator;
import io.qameta.allure.Step;

import java.util.List;

public class VerificationSteps {

    @Step("Verify that fields are visible in the grid")
    public void verifyFieldsAreVisibleInGrid(String[] fields) {
        List<String> gridHeaders = GridValidator.getGridHeaderTexts();
        GridValidator.verifyFieldsPresent(gridHeaders, fields);
    }

    @Step("Verify that fields are not visible in the grid")
    public void verifyFieldsAreNotVisibleInGrid(String[] fields) {
        List<String> gridHeaders = GridValidator.getGridHeaderTexts();
        GridValidator.verifyFieldsNotPresent(gridHeaders, fields);
    }
}
