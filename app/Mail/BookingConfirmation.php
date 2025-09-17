<?php

namespace App\Mail;

use App\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class BookingConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    public $booking;
    public $originalInvoiceNumber;
    public $allShifts;
    public $isTwoShiftBooking;
    public $statusCheckUrl;

    /**
     * Create a new message instance.
     */
    public function __construct(Booking $booking, string $originalInvoiceNumber, array $allShifts = [], bool $isTwoShiftBooking = false)
    {
        $this->booking = $booking;
        $this->originalInvoiceNumber = $originalInvoiceNumber;
        $this->allShifts = $allShifts;
        $this->isTwoShiftBooking = $isTwoShiftBooking;
        $this->statusCheckUrl = url('/status?invoice=' . $originalInvoiceNumber);
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Konfirmasi Booking - The Room 19',
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.booking-confirmation',
            with: [
                'booking' => $this->booking,
                'originalInvoiceNumber' => $this->originalInvoiceNumber,
                'allShifts' => $this->allShifts,
                'isTwoShiftBooking' => $this->isTwoShiftBooking,
                'statusCheckUrl' => $this->statusCheckUrl,
            ]
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}