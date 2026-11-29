package kigali.clinic.rw.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import kigali.clinic.rw.domain.Office;
import kigali.clinic.rw.service.OfficeService;

@RestController
@RequestMapping("/api/offices")
public class OfficeController {

    private final OfficeService officeService;

    public OfficeController(OfficeService officeService) {
        this.officeService = officeService;
    }

    @PostMapping
    public ResponseEntity<?> save(@RequestBody Office office) {
        if (office.getName() == null || office.getName().isBlank()) {
            return ResponseEntity.badRequest().body("Office name is required");
        }
        if (officeService.officeNumberExists(office.getOfficeNumber())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("An office with that number already exists");
        }
        Office saved = officeService.saveOffice(office);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping
    public List<Office> getAll() {
        return officeService.getAllOffices();
    }

    // Search by office name or office number: GET /api/offices/search?keyword=101
    @GetMapping("/search")
    public List<Office> search(@RequestParam(defaultValue = "") String keyword) {
        return officeService.searchOffices(keyword);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Office> getById(@PathVariable UUID id) {
        return officeService.getOfficeById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id) {
        officeService.deleteOffice(id);
    }

    // Used by the React "Delete Office" form
    @DeleteMapping("/number/{officeNumber}")
    public ResponseEntity<Void> deleteByNumber(@PathVariable int officeNumber) {
        if (officeService.deleteByOfficeNumber(officeNumber)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    // C3 from quiz1
    @GetMapping("/busiest")
    public Object busiest() {
        return officeService.getBusiestOffice();
    }

    // A3
    @GetMapping("/free")
    public List<Office> free() {
        return officeService.findFreeOffices();
    }
}
