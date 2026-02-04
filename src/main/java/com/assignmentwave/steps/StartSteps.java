package com.assignmentwave.steps;

import com.assignmentwave.pages.GridPage;
import com.assignmentwave.pages.FieldPickerPage;
import io.qameta.allure.Step;

public class StartSteps {

    GridPage gridPage = new GridPage();
    FieldPickerPage fieldPickerPage = new FieldPickerPage();

    @Step("Open field picker")
    public void openFieldPicker() {
        gridPage.openGrid();
        gridPage.hideSidebar();
        gridPage.openViewMenu();
        gridPage.clickAddFields();
        fieldPickerPage.verifyFieldPickerOpen();
    }

}


