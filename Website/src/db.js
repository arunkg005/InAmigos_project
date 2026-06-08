const DB_KEY = 'inamigos_db';

const initialData = {
  campaigns: [
    {
      id: 'seva',
      title: 'Project SEVA',
      subtitle: 'Food & Clothing Distribution Drive',
      description: 'Project SEVA is dedicated to eliminating hunger and providing clothing to marginalized communities. We conduct weekly food distribution drives in slums and night shelters, ensuring that no one goes to bed hungry. To date, we have served over 50,000 hot meals and distributed warm clothes to thousands in need.',
      category: 'Food Security',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop',
      target: 500000,
      raised: 382000,
      metricLabel: 'Meals Served',
      metricValue: '52,430+',
      status: 'Active',
      featured: true,
    },
    {
      id: 'bachpanshala',
      title: 'Project BACHPANSHALA',
      subtitle: 'Digital Literacy & Primary Education',
      description: 'BACHPANSHALA bridges the educational gap by establishing digital learning hubs for underprivileged children. We provide computer literacy courses, basic school tuition, and life skills mentoring, empowering children with the skills needed in the modern digital economy.',
      category: 'Education',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop',
      target: 750000,
      raised: 512500,
      metricLabel: 'Children Educated',
      metricValue: '1,200+',
      status: 'Active',
      featured: true,
    },
    {
      id: 'jeev',
      title: 'Project JEEV',
      subtitle: 'Stray Animal Welfare & Medical Care',
      description: 'Project JEEV is our dedicated animal rescue program. We feed over 50+ stray animals daily, provide critical medical treatment for injured strays, conduct vaccination and sterilization drives, and facilitate adoption programs to give homeless animals a loving family.',
      category: 'Animal Welfare',
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop',
      target: 300000,
      raised: 184500,
      metricLabel: 'Animals Healed & Fed',
      metricValue: '3,450+',
      status: 'Active',
      featured: true,
    },
    {
      id: 'udaan',
      title: 'Project UDAAN',
      subtitle: 'Women Empowerment & Skill Development',
      description: 'UDAAN empowers women from low-income households by providing vocational training in tailoring, handicrafts, beauty culture, and basic entrepreneurship. We also host menstrual hygiene awareness campaigns and distribute sanitary kits in rural areas.',
      category: 'Women Empowerment',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
      target: 450000,
      raised: 410000,
      metricLabel: 'Women Employed',
      metricValue: '450+',
      status: 'Active',
      featured: false,
    },
    {
      id: 'prakriti',
      title: 'Project PRAKRITI',
      subtitle: 'Environmental Protection & Afforestation',
      description: 'Project PRAKRITI leads our ecological restoration efforts. We conduct mass tree plantation drives, lake cleanup campaigns, and waste management workshops in educational institutions. Over 20,000 saplings have been planted and nurtured to date.',
      category: 'Environment',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop',
      target: 250000,
      raised: 250000,
      metricLabel: 'Trees Planted',
      metricValue: '21,300+',
      status: 'Completed',
      featured: false,
    },
    {
      id: 'vikas',
      title: 'Project VIKAS',
      subtitle: 'Youth Skill Development & Internship Program',
      description: 'Project VIKAS nurtures future leaders by offering structured internship opportunities, professional training workshops, and corporate mentor sessions. We have trained over 30,000+ interns across India in domains like technology, operations, and social marketing.',
      category: 'Skill Development',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
      target: 200000,
      raised: 120000,
      metricLabel: 'Interns Trained',
      metricValue: '30,000+',
      status: 'Active',
      featured: false,
    }
  ],
  donations: [
    {
      id: 'don_1',
      donorName: 'Aditya Sharma',
      donorEmail: 'aditya@example.com',
      panNumber: 'ABCDE1234F',
      amount: 15000,
      campaignId: 'bachpanshala',
      campaignTitle: 'Project BACHPANSHALA',
      date: '2026-05-15',
      paymentMethod: 'UPI',
      status: 'Completed',
      type: 'Individual',
    },
    {
      id: 'don_2',
      donorName: 'Neha Patel',
      donorEmail: 'neha.patel@gmail.com',
      panNumber: 'FGHIJ5678K',
      amount: 5000,
      campaignId: 'seva',
      campaignTitle: 'Project SEVA',
      date: '2026-05-20',
      paymentMethod: 'Card',
      status: 'Completed',
      type: 'Individual',
    },
    {
      id: 'don_3',
      donorName: 'TechVeda Solutions (CSR)',
      donorEmail: 'csr@techveda.com',
      panNumber: 'KLMNO9012P',
      amount: 250000,
      campaignId: 'prakriti',
      campaignTitle: 'Project PRAKRITI',
      date: '2026-05-24',
      paymentMethod: 'Bank Transfer',
      status: 'Completed',
      type: 'Corporate (CSR)',
    },
    {
      id: 'don_4',
      donorName: 'Vikram Malhotra',
      donorEmail: 'vikram@malhotra.org',
      panNumber: 'QRSTU3456V',
      amount: 25000,
      campaignId: 'jeev',
      campaignTitle: 'Project JEEV',
      date: '2026-06-01',
      paymentMethod: 'Net Banking',
      status: 'Completed',
      type: 'Individual',
    },
    {
      id: 'don_5',
      donorName: 'Ananya Reddy',
      donorEmail: 'ananya.r@example.com',
      panNumber: 'WXYZA7890B',
      amount: 10000,
      campaignId: 'udaan',
      campaignTitle: 'Project UDAAN',
      date: '2026-06-05',
      paymentMethod: 'UPI',
      status: 'Completed',
      type: 'Individual',
    }
  ],
  volunteers: [
    {
      id: 'vol_1',
      fullName: 'Rahul Sen',
      email: 'rahul.sen@example.com',
      phone: '+91 98765 43210',
      city: 'Kolkata',
      role: 'Content Writer & Social Media',
      experience: 'I have managed social media handles for my college cultural club for two years.',
      motivation: 'I love writing and want to use my storytelling skills to amplify InAmigos\' social campaigns.',
      status: 'Approved',
      appliedDate: '2026-05-18',
    },
    {
      id: 'vol_2',
      fullName: 'Priya Iyer',
      email: 'priya.iyer@example.com',
      phone: '+91 87654 32109',
      city: 'Bangalore',
      role: 'Teaching & Mentoring',
      experience: 'No formal experience, but I teach math and english to my domestic helper\'s children.',
      motivation: 'Project BACHPANSHALA resonates with me deeply. I want to help kids learn basic computer skills.',
      status: 'Pending',
      appliedDate: '2026-06-03',
    },
    {
      id: 'vol_3',
      fullName: 'Suresh Kumar',
      email: 'suresh.k@gmail.com',
      phone: '+91 76543 21098',
      city: 'Delhi',
      role: 'Ground Volunteer (Seva/Prakriti)',
      experience: 'Have participated in 3 tree plantation events in my locality.',
      motivation: 'Want to spend my weekends doing meaningful community service.',
      status: 'Pending',
      appliedDate: '2026-06-07',
    }
  ],
  blogs: [
    {
      id: 'blog_1',
      title: 'How Digital Education is Transforming Lives in Slum Communities',
      summary: 'Under Project Bachpanshala, our new smart classroom initiative has brought computers to over 200 kids this quarter.',
      content: 'Digital literacy is no longer a luxury; it is a fundamental survival skill in the 21st century. Through Project BACHPANSHALA, InAmigos Foundation is setting up community-based digital hubs. This blog discusses the journeys of three children—Aarav, Simran, and Karan—who went from never having touched a computer to building simple slideshows and using educational software. Our program teaches coding basics, basic computing, and online safety, preparing them for an increasingly digital world. We thank our donors for helping us set up this computer lab and hope to reach more slums by the end of the year.',
      author: 'Govind Shukla',
      category: 'Education',
      date: '2026-05-12',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
      tags: ['Digital Literacy', 'Primary Education', 'Impact Story']
    },
    {
      id: 'blog_2',
      title: 'A Safe Haven for Stray Animals: Project Jeev\'s Medical Unit',
      summary: 'With rising accidents on highways, our mobile medical van has treated over 150 dogs and cats in the last month alone.',
      content: 'Stray animals face incredible challenges on Indian roads—severe weather, vehicular accidents, and lack of nourishment. Project JEEV focuses on treating injured strays on site. For critical cases, we transport them to our temporary recovery shelter. Over the last month, our specialized medical crew treated 158 cases, including bone fractures, skin infections, and high fevers. This post highlights our team\'s dedication and details how local citizens can contact our emergency helpline when they spot an animal in distress.',
      author: 'Welfare Team',
      category: 'Animal Welfare',
      date: '2026-05-28',
      image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=800&auto=format&fit=crop',
      tags: ['Rescue', 'Medical Camp', 'Stray Welfare']
    },
    {
      id: 'blog_3',
      title: 'Empowering Women Through Sewing and Design Internships',
      summary: 'Project Udaan is helping 25 women in Bilaspur start their local tailoring micro-businesses this spring.',
      content: 'Financial independence is key to female empowerment. Under Project UDAAN, we completed a 3-month tailoring and fashion design training course for women from disadvantaged neighborhoods. Beyond learning to stitch garments, they received basic financial training covering banking, saving, and pricing their services. Today, 18 of these women are operating micro-enterprises out of their homes. This is the story of their resilience and how community crowdfunding helped provide them with their first sewing machines.',
      author: 'Udaan Coordinator',
      category: 'Women Empowerment',
      date: '2026-06-04',
      image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800&auto=format&fit=crop',
      tags: ['Livelihood', 'Skill Dev', 'Women Leaders']
    }
  ],
  gallery: [
    { id: 'gal_1', url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop', title: 'Food distribution in Bilaspur slums', date: '2026-04-10', category: 'Seva' },
    { id: 'gal_2', url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop', title: 'Kids learning computer basics', date: '2026-04-22', category: 'Bachpanshala' },
    { id: 'gal_3', url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop', title: 'Treatment of injured stray pup', date: '2026-05-01', category: 'Jeev' },
    { id: 'gal_4', url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop', title: 'Tree plantation campaign at High School', date: '2026-05-18', category: 'Prakriti' },
    { id: 'gal_5', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop', title: 'Women showing self-made designer kits', date: '2026-05-30', category: 'Udaan' },
    { id: 'gal_6', url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop', title: 'Internship orientation program', date: '2026-06-02', category: 'Vikas' },
  ],
  messages: [
    {
      id: 'msg_1',
      name: 'Rohan Gupta',
      email: 'rohan@example.com',
      subject: 'CSR Partnership Proposal',
      message: 'Hello, I represent the corporate social responsibility wing of AxisGlobal Tech. We are interested in partnering with InAmigos Foundation for your Project Prakriti plantation drive in Chhattisgarh. Please connect us with your corporate alliances team.',
      date: '2026-06-02',
      read: false,
    },
    {
      id: 'msg_2',
      name: 'Kiran Verma',
      email: 'kiran.v@yahoo.com',
      subject: 'Stray Animal Feeding In Bilaspur',
      message: 'I live near the railway station and notice many stray dogs starving. Can I help by coordinate feeding sessions with Project Jeev volunteers here? I can volunteer 2 hours daily.',
      date: '2026-06-06',
      read: true,
    }
  ]
};

// Database class
class InAmigosDB {
  constructor() {
    if (!localStorage.getItem(DB_KEY)) {
      localStorage.setItem(DB_KEY, JSON.stringify(initialData));
    }
  }

  _get() {
    return JSON.parse(localStorage.getItem(DB_KEY)) || initialData;
  }

  _save(data) {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
  }

  // Campaigns
  getCampaigns() {
    return this._get().campaigns;
  }

  addCampaign(campaign) {
    const data = this._get();
    const newCampaign = {
      ...campaign,
      id: campaign.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      raised: 0,
      metricValue: '0',
      status: 'Active'
    };
    data.campaigns.push(newCampaign);
    this._save(data);
    return newCampaign;
  }

  updateCampaign(campaign) {
    const data = this._get();
    data.campaigns = data.campaigns.map(c => c.id === campaign.id ? { ...c, ...campaign } : c);
    this._save(data);
  }

  deleteCampaign(id) {
    const data = this._get();
    data.campaigns = data.campaigns.filter(c => c.id !== id);
    this._save(data);
  }

  // Donations
  getDonations() {
    return this._get().donations;
  }

  addDonation(donation) {
    const data = this._get();
    const newDonation = {
      ...donation,
      id: 'don_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'Completed'
    };
    data.donations.unshift(newDonation);

    // Update campaign raised amount
    data.campaigns = data.campaigns.map(c => {
      if (c.id === donation.campaignId) {
        const updatedRaised = c.raised + Number(donation.amount);
        return {
          ...c,
          raised: updatedRaised,
          // Dynamically bump the impact metric based on donation
          metricValue: c.metricLabel === 'Meals Served' 
            ? `${(parseInt(c.metricValue.replace(/,/g, '')) + Math.round(donation.amount / 30)).toLocaleString()}+`
            : c.metricLabel === 'Children Educated'
            ? `${(parseInt(c.metricValue.replace(/,/g, '')) + Math.round(donation.amount / 1500)).toLocaleString()}+`
            : c.metricLabel === 'Animals Healed & Fed'
            ? `${(parseInt(c.metricValue.replace(/,/g, '')) + Math.round(donation.amount / 100)).toLocaleString()}+`
            : c.metricLabel === 'Women Employed'
            ? `${(parseInt(c.metricValue.replace(/,/g, '')) + Math.round(donation.amount / 5000)).toLocaleString()}+`
            : c.metricLabel === 'Trees Planted'
            ? `${(parseInt(c.metricValue.replace(/,/g, '')) + Math.round(donation.amount / 50)).toLocaleString()}+`
            : c.metricValue
        };
      }
      return c;
    });

    this._save(data);
    return newDonation;
  }

  // Volunteers
  getVolunteers() {
    return this._get().volunteers;
  }

  addVolunteer(volunteer) {
    const data = this._get();
    const newVolunteer = {
      ...volunteer,
      id: 'vol_' + Date.now(),
      status: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0]
    };
    data.volunteers.unshift(newVolunteer);
    this._save(data);
    return newVolunteer;
  }

  updateVolunteerStatus(id, status) {
    const data = this._get();
    data.volunteers = data.volunteers.map(v => v.id === id ? { ...v, status } : v);
    this._save(data);
  }

  // Blogs
  getBlogs() {
    return this._get().blogs;
  }

  addBlog(blog) {
    const data = this._get();
    const newBlog = {
      ...blog,
      id: 'blog_' + Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    data.blogs.unshift(newBlog);
    this._save(data);
    return newBlog;
  }

  deleteBlog(id) {
    const data = this._get();
    data.blogs = data.blogs.filter(b => b.id !== id);
    this._save(data);
  }

  // Gallery
  getGallery() {
    return this._get().gallery;
  }

  addGalleryItem(item) {
    const data = this._get();
    const newItem = {
      ...item,
      id: 'gal_' + Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    data.gallery.unshift(newItem);
    this._save(data);
    return newItem;
  }

  // Messages / Enquiries
  getMessages() {
    return this._get().messages;
  }

  addMessage(message) {
    const data = this._get();
    const newMessage = {
      ...message,
      id: 'msg_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      read: false
    };
    data.messages.unshift(newMessage);
    this._save(data);
    return newMessage;
  }

  markMessageRead(id) {
    const data = this._get();
    data.messages = data.messages.map(m => m.id === id ? { ...m, read: true } : m);
    this._save(data);
  }

  // Authentication & RBAC Session Management
  loginUser(email, password) {
    const admins = [
      { email: 'admin@inamigos.org', password: 'admin123', name: 'Govind Shukla (CEO)', role: 'Super Admin' },
      { email: 'manager@inamigos.org', password: 'manager123', name: 'Rohit Verma (Manager)', role: 'Campaign Manager' },
      { email: 'coordinator@inamigos.org', password: 'coordinator123', name: 'Sneha Patel (Coordinator)', role: 'Volunteer Coordinator' }
    ];
    const user = admins.find(a => a.email.toLowerCase() === email.toLowerCase() && a.password === password);
    if (user) {
      localStorage.setItem('inamigos_user', JSON.stringify({
        email: user.email,
        name: user.name,
        role: user.role
      }));
      return user;
    }
    return null;
  }

  getCurrentUser() {
    return JSON.parse(localStorage.getItem('inamigos_user')) || null;
  }

  logoutUser() {
    localStorage.removeItem('inamigos_user');
  }
}

export const db = new InAmigosDB();
