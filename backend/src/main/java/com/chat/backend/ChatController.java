package com.chat.backend;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*")
public class ChatController {

    @PostMapping
    public ChatResponse chat(@RequestBody ChatRequest request) {
        String reply = "You said: " + request.getQuery();
        return new ChatResponse(reply);
    }
}
