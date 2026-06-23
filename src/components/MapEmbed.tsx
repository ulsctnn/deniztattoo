export default function MapEmbed() {
  return (
    <div className="w-full rounded-2xl overflow-hidden shadow-sm shadow-[#EC7FA9]/20 border border-[#FFB8E0]/60">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3191.7635863853266!2d30.629778875648704!3d36.8720772722267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14c3915fe20701c3%3A0x390381da06825746!2sVeys%20Art%20Tattoo%20Studio!5e0!3m2!1str!2str!4v1782075193812!5m2!1str!2str"
        width="100%"
        height="180"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Veys Art Tattoo Studio - Antalya"
      />
    </div>
  );
}
