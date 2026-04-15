package com.portfolio.contact.exception.custom;
public class SpamDetectedException extends RuntimeException {
    public SpamDetectedException() { super("Too many messages sent. Please wait before sending again."); }
}
