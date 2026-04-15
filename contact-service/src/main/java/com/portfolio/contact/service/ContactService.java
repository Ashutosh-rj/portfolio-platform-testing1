//package com.portfolio.contact.service;
//import com.portfolio.contact.dto.request.ContactRequest;
//import com.portfolio.contact.dto.response.ContactResponse;
//import com.portfolio.contact.enums.MessageStatus;
//import org.springframework.data.domain.Page;
//import org.springframework.data.domain.Pageable;
//public interface ContactService {
//    ContactResponse submit(ContactRequest request,String senderIp);
//    Page<ContactResponse> getAll(Pageable pageable);
//    Page<ContactResponse> getByStatus(MessageStatus status,Pageable pageable);
//    Page<ContactResponse> search(String keyword,Pageable pageable);
//    ContactResponse getById(Long id);
//    ContactResponse markAsRead(Long id);
//    ContactResponse reply(Long id,String replyContent);
//    ContactResponse markAsSpam(Long id);
//    ContactResponse archive(Long id);
//    void delete(Long id);
//    long getUnreadCount();
//
//    class EmailNotificationService {
//    }
//}
package com.portfolio.contact.service;

import com.portfolio.contact.dto.request.ContactRequest;
import com.portfolio.contact.dto.response.ContactResponse;
import com.portfolio.contact.enums.MessageStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ContactService {

    ContactResponse submit(ContactRequest request,String senderIp);

    Page<ContactResponse> getAll(Pageable pageable);

    Page<ContactResponse> getByStatus(MessageStatus status,Pageable pageable);

    Page<ContactResponse> search(String keyword,Pageable pageable);

    ContactResponse getById(Long id);

    ContactResponse markAsRead(Long id);

    ContactResponse reply(Long id,String replyContent);

    ContactResponse markAsSpam(Long id);

    ContactResponse archive(Long id);

    void delete(Long id);

    long getUnreadCount();
}