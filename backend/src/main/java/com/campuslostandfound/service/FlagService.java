package com.campuslostandfound.service;

import com.campuslostandfound.dto.FlagRequest;
import com.campuslostandfound.dto.FlagResponse;
import com.campuslostandfound.model.Flag;
import com.campuslostandfound.model.LostFoundItem;
import com.campuslostandfound.model.User;
import com.campuslostandfound.repository.FlagRepository;
import com.campuslostandfound.repository.LostFoundItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class FlagService {

    private final FlagRepository flagRepository;
    private final LostFoundItemRepository itemRepository;

    @Autowired
    public FlagService(FlagRepository flagRepository, LostFoundItemRepository itemRepository) {
        this.flagRepository = flagRepository;
        this.itemRepository = itemRepository;
    }

    public FlagResponse flagItem(Long itemId, User reportedBy, FlagRequest request) {
        LostFoundItem item = itemRepository.findById(itemId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Item not found"));

        if (flagRepository.existsByItemIdAndReportedById(itemId, reportedBy.getId())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "You have already flagged this item");
        }

        Flag flag = new Flag();
        flag.setItem(item);
        flag.setReportedBy(reportedBy);
        flag.setReason(request.getReason());
        flag.setReviewed(false);

        return toResponse(flagRepository.save(flag));
    }

    public List<FlagResponse> getAllFlags() {
        return flagRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public FlagResponse reviewFlag(Long flagId) {
        Flag flag = flagRepository.findById(flagId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Flag not found"));
        flag.setReviewed(true);
        return toResponse(flagRepository.save(flag));
    }

    private FlagResponse toResponse(Flag flag) {
        FlagResponse r = new FlagResponse();
        r.setId(flag.getId());
        r.setItemId(flag.getItem().getId());
        r.setItemTitle(flag.getItem().getTitle());
        r.setReportedById(flag.getReportedBy().getId());
        String name = flag.getReportedBy().getName();
        r.setReportedByName(name != null && !name.isBlank() ? name : flag.getReportedBy().getRollNo());
        r.setReason(flag.getReason());
        r.setReviewed(flag.isReviewed());
        r.setCreatedAt(flag.getCreatedAt());
        return r;
    }
}
