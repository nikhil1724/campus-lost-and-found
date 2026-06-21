package com.campuslostandfound.controller;

import com.campuslostandfound.ai.AIEmbeddingService;
import com.campuslostandfound.model.ItemEmbedding;
import com.campuslostandfound.model.LostFoundItem;
import com.campuslostandfound.repository.ItemEmbeddingRepository;
import com.campuslostandfound.repository.LostFoundItemRepository;
import com.campuslostandfound.repository.MatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    @Autowired
    private LostFoundItemRepository itemRepo;

    @Autowired
    private ItemEmbeddingRepository embeddingRepo;

    @Autowired
    private MatchRepository matchRepository;

    @Autowired
    private AIEmbeddingService aiEmbeddingService;

    @PostMapping("/index-items")
    public ResponseEntity<?> indexAllItems() throws Exception {
        List<LostFoundItem> items = itemRepo.findAll();
        int created = 0;
        for (LostFoundItem item : items) {
            String text = (item.getTitle() == null ? "" : item.getTitle()) + " " + (item.getDescription() == null ? "" : item.getDescription()) + " " + (item.getTags() == null ? "" : item.getTags());
            double[] emb = aiEmbeddingService.getTextEmbedding(text);
            ItemEmbedding ie = new ItemEmbedding();
            ie.setItemId(item.getId());
            ie.setEmbeddingJson(aiEmbeddingService.toJson(emb));
            ie.setModel("all-MiniLM-L6-v2");
            embeddingRepo.save(ie);
            created++;
        }
        return ResponseEntity.ok(java.util.Map.of("indexed", created));
    }

    @GetMapping("/matches")
    public ResponseEntity<?> getAIMatches() {
        List<com.campuslostandfound.model.Match> matches = matchRepository.findAll();
        List<java.util.Map<String,Object>> out = matches.stream().map(m -> {
            java.util.Map<String,Object> map = new java.util.HashMap<>();
            map.put("id", m.getId());
            map.put("lostItemId", m.getLostItem().getId());
            map.put("lostTitle", m.getLostItem().getTitle());
            map.put("foundItemId", m.getFoundItem().getId());
            map.put("foundTitle", m.getFoundItem().getTitle());
            map.put("matchScore", m.getMatchScore());
            map.put("embeddingScore", m.getEmbeddingScore());
            map.put("explanation", m.getExplanationJson());
            map.put("status", m.getStatus());
            map.put("createdAt", m.getCreatedAt());
            return map;
        }).toList();
        return ResponseEntity.ok(out);
    }
}
