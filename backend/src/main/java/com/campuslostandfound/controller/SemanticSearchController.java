package com.campuslostandfound.controller;

import com.campuslostandfound.ai.AIEmbeddingService;
import com.campuslostandfound.model.ItemEmbedding;
import com.campuslostandfound.model.LostFoundItem;
import com.campuslostandfound.repository.ItemEmbeddingRepository;
import com.campuslostandfound.repository.LostFoundItemRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/items")
public class SemanticSearchController {

    @Autowired
    private AIEmbeddingService aiEmbeddingService;

    @Autowired
    private ItemEmbeddingRepository embeddingRepo;

    @Autowired
    private LostFoundItemRepository itemRepo;

    private double cosine(double[] a, double[] b) {
        double dot = 0.0, na = 0.0, nb = 0.0;
        for (int i = 0; i < a.length; i++) {
            dot += a[i] * b[i];
            na += a[i] * a[i];
            nb += b[i] * b[i];
        }
        return dot / (Math.sqrt(na) * Math.sqrt(nb) + 1e-10);
    }

    @GetMapping("/semantic-search")
    public ResponseEntity<?> semanticSearch(@RequestParam String q) throws Exception {
        double[] qEmb = aiEmbeddingService.getTextEmbedding(q);

        List<ItemEmbedding> allEmb = embeddingRepo.findAll();
        if (allEmb.isEmpty()) return ResponseEntity.ok(Collections.emptyList());

        List<Long> itemIds = allEmb.stream().map(ItemEmbedding::getItemId).distinct().collect(Collectors.toList());
        List<LostFoundItem> items = itemRepo.findAllById(itemIds);
        Map<Long, LostFoundItem> itemMap = items.stream().collect(Collectors.toMap(LostFoundItem::getId, i -> i));

        List<Map<String,Object>> results = new ArrayList<>();
        for (ItemEmbedding ie : allEmb) {
            double[] emb = aiEmbeddingService.fromJson(ie.getEmbeddingJson());
            double score = cosine(qEmb, emb);
            LostFoundItem item = itemMap.get(ie.getItemId());
            if (item == null) continue;
            Map<String,Object> m = new HashMap<>();
            m.putAll(new ObjectMapper().convertValue(item, Map.class));
            m.put("score", score);
            results.add(m);
        }

        results.sort((a,b) -> Double.compare((Double)b.get("score"), (Double)a.get("score")));
        // dedupe by item id, keep highest score
        LinkedHashMap<Object, Map<String,Object>> dedup = new LinkedHashMap<>();
        for (Map<String,Object> r : results) {
            Object id = r.get("id");
            if (!dedup.containsKey(id)) dedup.put(id, r);
        }

        List<Map<String,Object>> out = new ArrayList<>(dedup.values()).stream().limit(50).collect(Collectors.toList());
        return ResponseEntity.ok(out);
    }
}
