from django.core.management.base import BaseCommand
from django.core.files import File
from django.conf import settings
from poojas.models import Pooja


POOJA_DATA = [
    {
        "name": "Griha Pravesh Pooja",
        "description": "Griha Pravesh (house warming) ceremony invokes divine blessings for your new home. This sacred ritual purifies the space, removes negative energies, and ensures prosperity, health, and happiness for the family. Performed at an auspicious time, it includes Vastu puja, Ganesh puja, and Havan.",
        "duration_minutes": 120,
        "base_price": 3500,
        "category": "GRIHA_PRAVESH",
        "requires_samagri": True,
    },
    {
        "name": "Satyanarayan Pooja",
        "description": "Satyanarayan Pooja is one of the most popular Hindu rituals performed for prosperity and fulfillment of wishes. It is offered to Lord Satyanarayan (Vishnu) and includes the recitation of the Satyanarayan Katha. Ideal for birthdays, new ventures, or thanksgiving.",
        "duration_minutes": 90,
        "base_price": 1500,
        "category": "GENERAL",
        "requires_samagri": True,
    },
    {
        "name": "Lakshmi Kuber Pooja",
        "description": "Lakshmi Kuber Pooja is performed to invoke the blessings of Goddess Lakshmi (wealth) and Lord Kuber (treasury). It is believed to attract wealth, remove financial obstacles, and bring stability. Often done on Diwali, Fridays, or at the start of the financial year.",
        "duration_minutes": 75,
        "base_price": 2500,
        "category": "FESTIVAL",
        "requires_samagri": True,
    },
    {
        "name": "Mundan / Chudakarana",
        "description": "Mundan (Chudakarana) is the sacred ritual of a child's first haircut. It is performed for spiritual purification and to rid the child of past-life influences. The ceremony is conducted with Vedic mantras and is often done at temples or at home on an auspicious day.",
        "duration_minutes": 60,
        "base_price": 2000,
        "category": "GENERAL",
        "requires_samagri": True,
    },
    {
        "name": "Shraddha / Pitru Tarpan",
        "description": "Shraddha and Pitru Tarpan are ancestral rites performed to offer peace to departed souls and seek their blessings. Done during Pitru Paksha or on death anniversaries, these rituals include Pinda Daan, Tarpan, and feeding Brahmins. They ensure the ancestors are satisfied and bless the family.",
        "duration_minutes": 90,
        "base_price": 3000,
        "category": "ANCESTRAL",
        "requires_samagri": True,
    },
    {
        "name": "Ganesh Chaturthi Pooja",
        "description": "Ganesh Chaturthi Pooja celebrates the birth of Lord Ganesh, the remover of obstacles. The ritual includes Ganesh Sthapana, Shodashopachar puja, and Aarti. It brings wisdom, success, and removes hurdles from life. Can be performed at home or with a community idol.",
        "duration_minutes": 60,
        "base_price": 1800,
        "category": "FESTIVAL",
        "requires_samagri": True,
    },
    {
        "name": "Vastu Shanti Pooja",
        "description": "Vastu Shanti Pooja is performed to balance the energies of a building or plot according to Vastu Shastra. It neutralizes negative influences, pleases Vastu Purush, and ensures harmony, health, and prosperity. Recommended before construction or when facing Vastu-related issues.",
        "duration_minutes": 150,
        "base_price": 5000,
        "category": "VASTU",
        "requires_samagri": True,
    },
    {
        "name": "Wedding Sankalp & Ganesh Pooja",
        "description": "The wedding Sankalp and Ganesh Pooja mark the formal beginning of wedding ceremonies. The family takes a sacred vow (Sankalp) for the wedding, followed by Ganesh puja to remove obstacles. This sets an auspicious tone for the rest of the wedding rituals.",
        "duration_minutes": 90,
        "base_price": 4000,
        "category": "WEDDING",
        "requires_samagri": True,
    },
    {
        "name": "Rudra Abhishekam",
        "description": "Rudra Abhishekam is a powerful Vedic ritual dedicated to Lord Shiva in his fierce form (Rudra). It involves bathing the Shiva Lingam with milk, honey, water, and other sacred offerings while chanting Rudram. It bestows health, peace, and liberation from past karmas.",
        "duration_minutes": 120,
        "base_price": 4500,
        "category": "GENERAL",
        "requires_samagri": True,
    },
    {
        "name": "Navgraha Shanti Pooja",
        "description": "Navgraha Shanti Pooja is performed to pacify the nine planets (Navgrahas) and reduce their malefic effects in one's horoscope. It includes offerings to Surya, Chandra, Mangal, Budh, Guru, Shukra, Shani, Rahu, and Ketu. Recommended during difficult planetary periods (Dasha) or for overall peace.",
        "duration_minutes": 90,
        "base_price": 3500,
        "category": "GENERAL",
        "requires_samagri": True,
    },
    {
        "name": "Ashlesha Bali Pooja",
        "description": "Ashlesha Bali Pooja is performed to appease the Naga Devatas (serpent deities). The ritual involves a special rangoli with the serpent motif, offerings of flowers, coconuts, and grains. It is done to remove Naga dosha and seek blessings for prosperity and protection.",
        "duration_minutes": 90,
        "base_price": 2000,
        "category": "GENERAL",
        "requires_samagri": True,
    },
    {
        "name": "Krishna Archana",
        "description": "Krishna Archana is a form of worship dedicated to Lord Krishna. It involves offering flowers, tulsi, and chanting the Lord's names. Performed for devotion, peace, and spiritual upliftment. Ideal for Krishna Janmashtami or daily devotion.",
        "duration_minutes": 60,
        "base_price": 1500,
        "category": "GENERAL",
        "requires_samagri": True,
    },
    {
        "name": "Office Pooja",
        "description": "Office Pooja is performed to invoke blessings for a new office, business, or workplace. It purifies the space, removes obstacles, and ensures success and harmony. Often includes Ganesh puja, Navagraha shanti, and Vastu elements.",
        "duration_minutes": 120,
        "base_price": 4000,
        "category": "GENERAL",
        "requires_samagri": True,
    },
    {
        "name": "Satyanarayana Sametha Ashtalakshmi Pooja",
        "description": "Satyanarayana Sametha Ashtalakshmi Pooja is an elaborate worship of Lord Satyanarayana (Vishnu) along with the eight forms of Goddess Lakshmi (Ashtalakshmi). It brings wealth, prosperity, and fulfillment of wishes. Performed for major milestones and thanksgiving.",
        "duration_minutes": 120,
        "base_price": 3500,
        "category": "GENERAL",
        "requires_samagri": True,
    },
]


class Command(BaseCommand):
    help = "Seed 10 poojas with descriptions and details"

    def handle(self, *args, **options):
        for item in POOJA_DATA:
            pooja, created = Pooja.objects.update_or_create(
                name=item["name"],
                defaults={
                    "description": item["description"],
                    "duration_minutes": item["duration_minutes"],
                    "base_price": item["base_price"],
                    "category": item["category"],
                    "requires_samagri": item["requires_samagri"],
                    "is_active": True,
                },
            )
            self.stdout.write(self.style.SUCCESS(f"{'Created' if created else 'Updated'}: {pooja.name}"))
        # Remove any old Unsplash/external image URLs from poojas
        cleared = Pooja.objects.filter(image__icontains='unsplash').update(image=None)
        if cleared:
            self.stdout.write(self.style.WARNING(f"Cleared {cleared} pooja(s) with unsplash/external image."))
        # Assign custom pooja images from media/poojas if present (by image title)
        custom_images = [
            ('Griha Pravesh Pooja', 'griha-pravesh-pooja.png'),
            ('Satyanarayan Pooja', 'satyanarayan-pooja.png'),
            ('Navgraha Shanti Pooja', 'navgraha-mandala.png'),
            ('Ashlesha Bali Pooja', 'ashlesha-bali-pooja.png'),
            ('Krishna Archana', 'krishna-archana.png'),
            ('Office Pooja', 'office-pooja.png'),
            ('Satyanarayana Sametha Ashtalakshmi Pooja', 'satyanarayana-ashtalakshmi.png'),
        ]
        for pooja_name, filename in custom_images:
            image_path = settings.BASE_DIR / 'media' / 'poojas' / filename
            pooja = Pooja.objects.filter(name=pooja_name).first()
            if pooja and image_path.exists():
                with open(image_path, 'rb') as f:
                    pooja.image.save(filename, File(f), save=True)
                self.stdout.write(self.style.SUCCESS(f"{pooja_name} image set."))
        self.stdout.write(self.style.SUCCESS("Pooja seed completed."))
