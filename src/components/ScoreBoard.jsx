const InfoBox = ({ label, value }) => (
  <div style={{ padding: '10px', borderRadius: '5px', minWidth: '100px' }}
  className="bg-[#E3EE26] text-[#262626] p-2.5 rounded-[5px] w-min-[100px]"
  >
    <strong>{label}:</strong> {value}
  </div>
);

export default function ScoreBoard({ balance, hits, timeLeft }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
      <InfoBox label="Win" value={`₹${balance}`} />
      <InfoBox label="Hits" value={hits} />
      <InfoBox label="Time Left" value={`${timeLeft}s`} />
    </div>
  );
}
