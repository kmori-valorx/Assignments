package com.assignmentwave.validators;

import com.assignmentwave.constants.FieldConstants;
import com.assignmentwave.logging.Log;
import com.codeborne.selenide.ElementsCollection;
import com.codeborne.selenide.SelenideElement;
import static com.codeborne.selenide.CollectionCondition.sizeGreaterThan;
import io.qameta.allure.Step;
import org.apache.logging.log4j.Logger;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

import static com.codeborne.selenide.Selenide.*;

public class GridValidator {

    private static final Logger log = Log.getLogger(GridValidator.class);

    private GridValidator() {}

    public static List<String> getGridHeaderTexts() {

        SelenideElement headerViewport = $(".ag-header-viewport");

        executeJavaScript("arguments[0].scrollLeft = 0", headerViewport);

        $$x("//button[@data-testid='grid-column-header']")
                .shouldHave(com.codeborne.selenide.CollectionCondition.sizeGreaterThan(0));

        Set<String> headers = new LinkedHashSet<>();

        int previousSize = -1;

        while (headers.size() != previousSize) {
            previousSize = headers.size();

            List<String> visibleTexts =
                    $$x("//button[@data-testid='grid-column-header']")
                            .texts();

            for (String text : visibleTexts) {
                if (!text.isBlank()) {
                    headers.add(text.trim());
                }
            }

            executeJavaScript("arguments[0].scrollLeft += 300", headerViewport);
            sleep(200);
        }

        List<String> result = new ArrayList<>(headers);
        log.info("All grid headers: {}", result);
        return result;
    }

    @Step("Verify field '{fieldApiName}' is present in grid")
    public static void verifyFieldIsPresent(String fieldApiName) {

        String label = FieldConstants.getLabelFromApi(fieldApiName);
        List<String> headers = getGridHeaderTexts();

        if (headers.contains(label)) {
            log.info("Field '{}' is present in grid", label);
        } else {
            throw new AssertionError("Expected field '" + label + "' not found in grid. Found headers: " + headers);
        }
    }

    @Step("Verify field '{fieldApiName}' is not present in grid")
    public static void verifyFieldIsNotPresent(String fieldApiName) {

        String label = FieldConstants.getLabelFromApi(fieldApiName);
        List<String> headers = getGridHeaderTexts();

        if (!headers.contains(label)) {
            log.info("Field '{}' is NOT present in grid", label);
        } else {
            throw new AssertionError("Field '" + label + "' should NOT be present in grid. Found headers: " + headers);
        }
    }

    @Step("Verify multiple fields are present in grid")
    public static void verifyFieldsPresent(List<String> gridHeaders, String[] apiFields) {

        for (String apiField : apiFields) {

            String expectedLabel = FieldConstants.getLabelFromApi(apiField);

            if (!gridHeaders.contains(expectedLabel)) {
                throw new AssertionError(
                        "Expected field NOT found in grid: " + expectedLabel +
                                " (API: " + apiField + ")"
                );
            }

            log.info("Field '{}' is present in grid", expectedLabel);
        }
    }

    @Step("Verify multiple fields are not present in grid")
    public static void verifyFieldsNotPresent(List<String> gridHeaders, String[] apiFields) {

        for (String apiField : apiFields) {

            String label = FieldConstants.getLabelFromApi(apiField);

            if (gridHeaders.contains(label)) {
                throw new AssertionError(
                        "Removed field STILL present in grid: " + label +
                                " (API: " + apiField + ")"
                );
            }

            log.info("Field '{}' is NOT present in grid (as expected)", label);
        }
    }
}
