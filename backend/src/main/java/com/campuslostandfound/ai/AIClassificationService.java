package com.campuslostandfound.ai;

import com.campuslostandfound.model.Category;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.EnumMap;
import java.util.Map;

@Service
public class AIClassificationService {

    @Autowired
    private AIEmbeddingService embeddingService;

    private final Map<Category, double[]> prototypes = new EnumMap<>(Category.class);

    @PostConstruct
    public void init() {
        try {
            for (Category c : Category.values()) {
                String label = c.name().toLowerCase();
                double[] emb = embeddingService.getTextEmbedding(label);
                prototypes.put(c, emb);
            }
        } catch (Exception e) {
            prototypes.clear();
        }
    }

    private double cosine(double[] a, double[] b) {
        double dot = 0, na = 0, nb = 0;
        for (int i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i]*a[i]; nb += b[i]*b[i]; }
        return dot / (Math.sqrt(na) * Math.sqrt(nb) + 1e-10);
    }

    public Category predictCategory(String text) {
        if (text == null || text.isBlank()) return Category.OTHERS;
        try {
            double[] emb = embeddingService.getTextEmbedding(text);
            Category best = Category.OTHERS;
            double bestScore = -1;
            for (Map.Entry<Category,double[]> e : prototypes.entrySet()) {
                double s = cosine(emb, e.getValue());
                if (s > bestScore) { bestScore = s; best = e.getKey(); }
            }
            return best;
        } catch (Exception ex) {
            return Category.OTHERS;
        }
    }
}
