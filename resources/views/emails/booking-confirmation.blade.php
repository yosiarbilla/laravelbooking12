<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Konfirmasi Booking - The Room 19</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8f9fa;
        }
        .container {
            background-color: #ffffff;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #fbbf24, #f59e0b);
            color: #000;
            padding: 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: bold;
        }
        .header p {
            margin: 10px 0 0 0;
            font-size: 16px;
            opacity: 0.9;
        }
        .content {
            padding: 30px;
        }
        .booking-details {
            background-color: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
        }
        .detail-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 12px;
            padding-bottom: 8px;
            border-bottom: 1px solid #e9ecef;
        }
        .detail-row:last-child {
            border-bottom: none;
            margin-bottom: 0;
        }
        .detail-label {
            font-weight: 600;
            color: #495057;
        }
        .detail-value {
            color: #212529;
            text-align: right;
        }
        .status-badge {
            display: inline-block;
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
        }
        .status-pending {
            background-color: #fef3c7;
            color: #92400e;
        }
        .status-confirmed {
            background-color: #d1fae5;
            color: #065f46;
        }
        .cta-button {
            display: inline-block;
            background-color: #fbbf24;
            color: #000;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            margin: 20px 0;
            transition: background-color 0.3s;
        }
        .cta-button:hover {
            background-color: #f59e0b;
        }
        .footer {
            background-color: #f8f9fa;
            padding: 20px;
            text-align: center;
            color: #6c757d;
            font-size: 14px;
        }
        .footer a {
            color: #fbbf24;
            text-decoration: none;
        }
        .divider {
            height: 1px;
            background-color: #e9ecef;
            margin: 20px 0;
        }
        .highlight {
            background-color: #fff3cd;
            border: 1px solid #ffeaa7;
            border-radius: 6px;
            padding: 15px;
            margin: 20px 0;
        }
        .highlight h3 {
            margin: 0 0 10px 0;
            color: #856404;
            font-size: 16px;
        }
        .highlight p {
            margin: 0;
            color: #856404;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎉 Booking Berhasil!</h1>
            <p>Terima kasih telah memilih The Room 19</p>
        </div>
        
        <div class="content">
            <h2>Halo {{ $booking->full_name }}!</h2>
            <p>Booking Anda telah berhasil dibuat. Berikut adalah detail booking Anda:</p>
            
            <div class="booking-details">
                <div class="detail-row">
                    <span class="detail-label">Invoice Number:</span>
                    <span class="detail-value"><strong>{{ $originalInvoiceNumber }}</strong></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Nama:</span>
                    <span class="detail-value">{{ $booking->full_name }}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Email:</span>
                    <span class="detail-value">{{ $booking->email }}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">No. Telepon:</span>
                    <span class="detail-value">{{ $booking->phone_number }}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Tanggal Booking:</span>
                    <span class="detail-value">{{ \Carbon\Carbon::parse($booking->booking_date)->format('d F Y') }}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Shift:</span>
                    <span class="detail-value">
                        @if($isTwoShiftBooking)
                            <strong>{{ implode(' + ', $allShifts) }}</strong>
                        @else
                            <strong>{{ $booking->shift }}</strong>
                        @endif
                    </span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Seat:</span>
                    <span class="detail-value"><strong>{{ $booking->seat_id }}</strong></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Kategori:</span>
                    <span class="detail-value">{{ ucfirst($booking->category) }}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Status:</span>
                    <span class="detail-value">
                        <span class="status-badge status-{{ $booking->status }}">
                            {{ $booking->status === 'pending' ? 'Menunggu Konfirmasi' : 'Dikonfirmasi' }}
                        </span>
                    </span>
                </div>
            </div>

            @if($booking->status === 'pending')
            <div class="highlight">
                <h3>📋 Langkah Selanjutnya:</h3>
                <p>1. Buka link dibawah ini untuk mengecek status booking Anda<br>
                2. Tunggu konfirmasi dari admin<br>
                </p>
            </div>
            @endif

            <div class="divider"></div>
            
            <h3>🔍 Cek Status Booking</h3>
            <p>Anda dapat mengecek status booking Anda kapan saja dengan mengklik tombol di bawah:</p>
            
            <div style="text-align: center;">
                <a href="{{ $statusCheckUrl }}" class="cta-button">
                    Cek Status Booking
                </a>
            </div>
            
            <p style="font-size: 14px; color: #6c757d; text-align: center;">
                Atau kunjungi: <a href="{{ $statusCheckUrl }}">{{ $statusCheckUrl }}</a>
            </p>
        </div>
        
        <div class="footer">
            <p><strong>The Room 19</strong></p>
            <p>Jl. Dipati Ukur No.66C, Lebakgede, Kecamatan Coblong<br>
            Kota Bandung, Jawa Barat 40132</p>
            <p>📞 08534214514 | 📧 lmao@gmail.com</p>
            <p>Jam Operasional: Selasa-Jumat 11:00-19:30, Sabtu 08:00-13:00</p>
            <div class="divider"></div>
            <p>Email ini dikirim secara otomatis. Mohon tidak membalas email ini.</p>
        </div>
    </div>
</body>
</html>