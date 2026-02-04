package com.assignmentwave.pages;

import com.assignmentwave.logging.Log;
import com.codeborne.selenide.SelenideElement;
import io.qameta.allure.Step;
import org.apache.logging.log4j.Logger;

import static com.codeborne.selenide.Condition.*;
import static com.codeborne.selenide.Selenide.$;
import static com.codeborne.selenide.Selenide.$x;
import com.assignmentwave.utils.ElementUtils;
import com.assignmentwave.utils.ActionUtils;

public class FieldPickerPage {

    private static final Logger log = Log.getLogger(FieldPickerPage.class);

    private final SelenideElement fieldPicker = $("vx-field-picker");
    private final SelenideElement updateFieldsButton = $x("//button[.//span[normalize-space()='Update Fields']]");

    @Step("Verify field picker dialog is open")
    public void verifyFieldPickerOpen() {
        log.info("Verifying Field Picker is open");
        fieldPicker.shouldBe(visible);
    }

    @Step("Verify field picker dialog is closed")
    public void verifyFieldPickerClosed() {
        log.info("Verifying Field Picker is closed");
        fieldPicker.shouldNotBe(visible);
    }

//    public boolean isFieldChecked(String fieldId) {
//        boolean checked = ActionUtils.isChecked(ElementUtils.checkboxByFieldId(fieldId).shouldBe(exist));
//        log.debug("Field '{}' checked state: {}", fieldId, checked);
//        return checked;
//    }

    @Step("Check field '{fieldId}' in field picker")
    public void checkField(String fieldId) {
        log.info("Ensuring field '{}' is checked", fieldId);
        ActionUtils.check(ElementUtils.checkboxByFieldId(fieldId).shouldBe(exist));
    }

    @Step("Uncheck field '{fieldId}' in field picker")
    public void uncheckField(String fieldId) {
        log.info("Ensuring field '{}' is unchecked", fieldId);
        ActionUtils.uncheck(ElementUtils.checkboxByFieldId(fieldId).shouldBe(exist));
    }

    @Step("Click Update Fields button")
    public void clickUpdateFields() {
        log.info("Clicking Update Fields button");
        updateFieldsButton.shouldBe(enabled).click();
    }
}
