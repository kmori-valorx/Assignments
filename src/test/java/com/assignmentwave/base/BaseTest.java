package com.assignmentwave.base;

import com.assignmentwave.browser.BrowserManager;
import com.assignmentwave.pages.*;
import com.assignmentwave.steps.FieldSteps;
import com.assignmentwave.steps.VerificationSteps;
import io.qameta.allure.selenide.AllureSelenide;
import org.testng.annotations.AfterClass;
import org.testng.annotations.BeforeClass;
import com.assignmentwave.steps.StartSteps;
import com.codeborne.selenide.logevents.SelenideLogger;

import static com.codeborne.selenide.Selenide.closeWebDriver;

public class BaseTest {

    protected GridPage gridPage;
    protected FieldPickerPage fieldPickerPage;
    protected StartSteps startSteps;
    protected FieldSteps fieldSteps;
    protected VerificationSteps verificationSteps;

    @BeforeClass
    public void setUp() {
        SelenideLogger.addListener("AllureSelenide", new AllureSelenide().screenshots(true).savePageSource(true));
        BrowserManager.openBrowser();
        gridPage = new GridPage();
        fieldPickerPage = new FieldPickerPage();
        startSteps = new StartSteps();
        fieldSteps = new FieldSteps();
        verificationSteps = new VerificationSteps();
    }

    @AfterClass
    public void tearDown() {
        SelenideLogger.removeListener("AllureSelenide");
         closeWebDriver();
    }
}