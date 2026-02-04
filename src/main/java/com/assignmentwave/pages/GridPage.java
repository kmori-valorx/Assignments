package com.assignmentwave.pages;

import com.assignmentwave.logging.Log;
import com.codeborne.selenide.SelenideElement;
import io.qameta.allure.Step;
import org.apache.logging.log4j.Logger;

import static com.codeborne.selenide.Condition.visible;
import static com.codeborne.selenide.Selenide.$;
import static com.codeborne.selenide.Selenide.$x;

public class GridPage {

    private static final Logger log = Log.getLogger(GridPage.class);

    private final SelenideElement gridButton = $("div.menu__item-icon--views");
    private final SelenideElement sidebarToggleButton = $("button.sidebar-toggle");
    private final SelenideElement viewMenuButton = $x("//button[.//img[@alt='view menu options']]");
    private final SelenideElement addFieldsButton = $x("//button[.//img[@alt='Add Fields icon']]");

    @Step("Open grid view")
    public void openGrid() {
        log.info("Clicking on Grid button");
        gridButton.shouldBe(visible).click();
    }

    @Step("Hide sidebar")
    public void hideSidebar() {
        log.info("Clicking on Sidebar toggle to hide sidebar");
        sidebarToggleButton.shouldBe(visible).click();
    }

    @Step("Open view menu")
    public void openViewMenu() {
        log.info("Opening view menu (three dots)");
        viewMenuButton.shouldBe(visible).click();
    }

    @Step("Click Add Fields button")
    public void clickAddFields() {
        log.info("Clicking on Add Fields button");
        addFieldsButton.shouldBe(visible).click();
    }
}
