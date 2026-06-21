package com.campuslostandfound.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.List;

@Service
public class AIEmbeddingService {
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final HttpClient httpClient = HttpClient.newHttpClient();

    @Value("${ai.service.url:http://localhost:5000}")
    private String aiServiceUrl;

    public double[] getTextEmbedding(String text) throws IOException, InterruptedException {
        var payload = objectMapper.writeValueAsString(java.util.Collections.singletonMap("text", text));
        HttpRequest req = HttpRequest.newBuilder()
                .uri(URI.create(aiServiceUrl + "/embed/text"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(payload))
                .build();

        HttpResponse<String> resp = httpClient.send(req, HttpResponse.BodyHandlers.ofString());
        JsonNode node = objectMapper.readTree(resp.body());
        JsonNode emb = node.get("embedding");
        List<Double> values = new ArrayList<>();
        for (JsonNode v : emb) values.add(v.asDouble());
        double[] out = new double[values.size()];
        for (int i = 0; i < values.size(); i++) out[i] = values.get(i);
        return out;
    }

    public String toJson(double[] emb) throws IOException {
        return objectMapper.writeValueAsString(emb);
    }

    public double[] fromJson(String json) throws IOException {
        JsonNode node = objectMapper.readTree(json);
        double[] out = new double[node.size()];
        for (int i = 0; i < node.size(); i++) out[i] = node.get(i).asDouble();
        return out;
    }
}
