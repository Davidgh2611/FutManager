package com.futmanager.backend.controller;

import org.junit.platform.engine.discovery.DiscoverySelectors;
import org.junit.platform.launcher.Launcher;
import org.junit.platform.launcher.LauncherDiscoveryRequest;
import org.junit.platform.launcher.core.LauncherDiscoveryRequestBuilder;
import org.junit.platform.launcher.core.LauncherFactory;
import org.junit.platform.launcher.listeners.SummaryGeneratingListener;
import org.junit.platform.launcher.listeners.TestExecutionSummary;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/test-results")
public class TestResultsController {

    @GetMapping
    public ResponseEntity<Map<String, Object>> runTests() {
        LauncherDiscoveryRequest request = LauncherDiscoveryRequestBuilder.request()
                .selectors(DiscoverySelectors.selectPackage("com.futmanager.backend.tests"))
                .build();

        Launcher launcher = LauncherFactory.create();
        SummaryGeneratingListener listener = new SummaryGeneratingListener();
        launcher.registerTestExecutionListeners(listener);
        launcher.execute(request);

        TestExecutionSummary summary = listener.getSummary();

        Map<String, Object> result = new HashMap<>();
        result.put("total", summary.getTestsFoundCount());
        result.put("success", summary.getTestsSucceededCount());
        result.put("failed", summary.getTestsFailedCount());

        List<Map<String, String>> failuresDetails = new ArrayList<>();
        for (TestExecutionSummary.Failure failure : summary.getFailures()) {
            Map<String, String> failureMap = new HashMap<>();
            failureMap.put("test", failure.getTestIdentifier().getDisplayName());
            failureMap.put("message", failure.getException().getMessage());
            failuresDetails.add(failureMap);
        }
        result.put("failuresDetails", failuresDetails);

        return ResponseEntity.ok(result);
    }
}
