document.getElementById('messageForm').addEventListener('submit', function (e) {
      e.preventDefault();

      const nama = document.getElementById('nama').value.trim();
      const tglLahir = document.getElementById('tglLahir').value.trim();
      const pesan = document.getElementById('pesan').value.trim();
      const genderInput = document.querySelector('input[name="gender"]:checked');

      if (!nama) {
        alert('Nama harus diisi!');
        return;
      }
      if (!tglLahir) {
        alert('Tanggal Lahir harus diisi!');
        return;
      }
      if (!genderInput) {
        alert('Jenis Kelamin harus dipilih!');
        return;
      }
      if (!pesan) {
        alert('Pesan harus diisi!');
        return;
      }

      const gender = genderInput.value;
      const currentTime = new Date().toLocaleString();
      const output = `
        <p><strong>Current time :</strong> ${currentTime}</p>
        <p><strong>Nama :</strong> ${nama}</p>
        <p><strong>Tanggal Lahir :</strong> ${tglLahir}</p>
        <p><strong>Jenis Kelamin :</strong> ${gender}</p>
        <p><strong>Pesan :</strong> ${pesan}</p>
      `;

      document.getElementById('outputBox').innerHTML = output;
    });