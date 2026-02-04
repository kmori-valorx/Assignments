package com.assignmentwave.steps;

import com.assignmentwave.pages.FieldPickerPage;
import io.qameta.allure.Step;

public class FieldSteps {

    private final FieldPickerPage fieldPickerPage = new FieldPickerPage();

    @Step("Select fields in the field picker")
    public void selectFields(String[] fields) {
        for (String field : fields) {
            fieldPickerPage.checkField(field);
        }
    }

    @Step("Unselect fields in the field picker")
    public void unselectFields(String[] fields) {
        for (String field : fields) {
            fieldPickerPage.uncheckField(field);
        }
    }
}
