package kigali.clinic.rw.service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.stereotype.Service;
import kigali.clinic.rw.domain.Office;
import kigali.clinic.rw.domain.repository.OfficeRepository;

@Service
public class OfficeService {

    private final OfficeRepository officeRepository;

    public OfficeService(OfficeRepository officeRepository) {
        this.officeRepository = officeRepository;
    }

    public Office saveOffice(Office office) {
        return officeRepository.save(office);
    }

    public List<Office> getAllOffices() {
        return officeRepository.findAll();
    }

    public Optional<Office> getOfficeById(UUID id) {
        return officeRepository.findById(id);
    }

    public void deleteOffice(UUID id) {
        officeRepository.deleteById(id);
    }

    /** Case-insensitive search by office name or office number (partial match). */
    public List<Office> searchOffices(String keyword) {
        String k = keyword == null ? "" : keyword.trim().toLowerCase();
        if (k.isEmpty()) {
            return officeRepository.findAll();
        }
        return officeRepository.findAll().stream()
                .filter(o -> (o.getName() != null && o.getName().toLowerCase().contains(k))
                        || String.valueOf(o.getOfficeNumber()).contains(k))
                .toList();
    }

    public boolean officeNumberExists(int officeNumber) {
        return officeRepository.existsByOfficeNumber(officeNumber);
    }

    /** Deletes the office with the given office number. Returns false if none exists. */
    public boolean deleteByOfficeNumber(int officeNumber) {
        Optional<Office> office = officeRepository.findByOfficeNumber(officeNumber);
        if (office.isEmpty()) {
            return false;
        }
        officeRepository.delete(office.get());
        return true;
    }

    // C3 from quiz1
    public Object getBusiestOffice() {
        List<Object[]> result = officeRepository.findBusiestOffice();
        if (result.isEmpty()) {
            return "No appointments yet";
        }
        return result.get(0);
    }

    // A3
    public List<Office> findFreeOffices() {
        return officeRepository.findFreeOffices();
    }
}
