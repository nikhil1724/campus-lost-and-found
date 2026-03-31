package com.campuslostandfound.repository;

import com.campuslostandfound.model.Category;
import com.campuslostandfound.model.ItemStatus;
import com.campuslostandfound.model.ItemType;
import com.campuslostandfound.model.LostFoundItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LostFoundItemRepository extends JpaRepository<LostFoundItem, Long> {
    List<LostFoundItem> findByCategory(Category category);
    List<LostFoundItem> findByType(ItemType type);
    List<LostFoundItem> findByTypeAndStatus(ItemType type, ItemStatus status);
    List<LostFoundItem> findByCategoryAndType(Category category, ItemType type);
}
