package com.campuslostandfound.repository;

import com.campuslostandfound.model.ItemEmbedding;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ItemEmbeddingRepository extends JpaRepository<ItemEmbedding, Long> {
    List<ItemEmbedding> findByItemId(Long itemId);
}
