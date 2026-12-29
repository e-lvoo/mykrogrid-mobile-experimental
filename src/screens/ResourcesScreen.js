import React, { useMemo, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenFrame from '../components/ScreenFrame';

const articles = [
  { title: 'Understanding the Front Panel', category: 'System Overview', icon: 'power', summary: 'Learn the functions of the inverter display, buttons, and indicator lights.', sections: [
    ['Touch Display / LCD Screen', ['Displays real-time power flow', 'Shows battery state of charge (SOC)', 'Indicates solar generation', 'Displays load consumption', 'Shows grid availability']],
    ['Navigation Buttons', ['Up', 'Down', 'Enter', 'Back']],
    ['Indicator Lights', ['Green: Normal operation', 'Yellow: Warning or grid bypass', 'Red: System fault']],
  ] },
  { title: 'How to View System Status', category: 'Monitoring', icon: 'chart', summary: 'View real-time solar production, battery status, and energy flow.', sections: [
    ['Displayed Information', ['PV power generation', 'Battery state of charge (SOC)', 'Load consumption', 'Grid input status', 'Current operating mode']],
    ['Navigation Steps', ['Press ENTER to open the menu', 'Use UP/DOWN to navigate', 'Press ENTER to select']],
  ] },
  { title: 'Changing the Operating Mode', category: 'Configuration', icon: 'battery', summary: 'Understand and manage inverter operating modes for optimal performance.', intro: 'Operating modes are typically locked. Change only if instructed by MykroGrid.', sections: [
    ['Available Modes', ['Self-Use: Solar → Battery → Grid', 'Backup Mode: Prioritizes battery backup', 'Grid First: Uses grid before solar']],
    ['Steps', ['ENTER → Settings → Work Mode', 'Select desired mode', 'Press ENTER to confirm']],
  ] },
  { title: 'How to Turn the Inverter ON', category: 'Operation', icon: 'power', summary: 'Correct startup sequence to safely power on the inverter.', steps: ['Turn ON the battery breaker', 'Turn ON the PV/DC breakers', 'Turn ON the AC output breaker', 'Press the inverter ON button or enable via screen'] },
  { title: 'How to Turn the Inverter OFF', category: 'Operation', icon: 'power', summary: 'Safe shutdown procedure for maintenance or emergency situations.', steps: ['Turn OFF the AC output breaker', 'Turn OFF the PV/DC breakers', 'Turn OFF the battery breaker', 'Wait 10–15 seconds for complete shutdown'] },
  { title: 'Resetting the Inverter', category: 'Troubleshooting', icon: 'battery', summary: 'Restart the inverter safely when warnings or minor issues occur.', steps: ['Hold ENTER for 3 seconds', 'Navigate to Advanced → Restart', 'Confirm restart'], sections: [['Important Notes', ['Only reset for warnings or yellow indicator lights', 'Do NOT reset if red fault indicator is active']]] },
  { title: 'What NOT To Do', category: 'Safety', icon: 'shield', summary: 'Important actions to avoid to prevent damage or warranty issues.', sections: [['Safety', ['Do not toggle breakers rapidly', 'Do not modify battery settings', 'Do not change system time or communication settings', 'Do not open the inverter casing']]] },
  { title: 'Emergency Contacts', category: 'Support', icon: 'phone', summary: 'Know when and how to reach MykroGrid support for critical issues.', sections: [['Support', ['Contact MykroGrid Support immediately']]] },
];
const guideCategories = ['All', 'Solar System', 'Battery', 'Inverter', 'Troubleshooting'];

function SupportCard({ icon, tint, title, text, value, valueColor = '#0B1F3A' }) {
  return <View style={{ backgroundColor: 'white', marginTop: 14, borderRadius: 4, borderWidth: 1, borderColor: '#e6e8eb', padding: 24, minHeight: 150, flexDirection: 'row', gap: 16, alignItems: 'flex-start', elevation: 1 }}>
    <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: tint, alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={23} color={valueColor} /></View>
    <View style={{ flex: 1 }}><Text style={{ color: '#1d2533', fontSize: 15, fontWeight: '700', marginTop: 3 }}>{title}</Text><Text style={{ color: '#555d68', fontSize: 12, lineHeight: 17, marginTop: 6 }}>{text}</Text><Text style={{ color: valueColor, fontSize: 14, fontWeight: '600', marginTop: 9 }}>{value}</Text></View>
  </View>;
}

function GuideCard({ article, expanded, onPress }) {
  return <View style={{ backgroundColor: 'white', borderWidth: 1, borderColor: '#e6e8eb', borderRadius: 16, padding: 23, marginTop: 14, elevation: 1 }}>
    <TouchableOpacity onPress={onPress} style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <View style={{ width: 48, height: 48, borderRadius: 9, backgroundColor: '#eef5fc', alignItems: 'center', justifyContent: 'center' }}><Icon name={article.icon} size={22} color="#0B1F3A" /></View>
      <Icon name="chevron" size={20} color="#9aa0a9" />
    </TouchableOpacity>
    <TouchableOpacity onPress={onPress}><Text style={{ color: '#202633', fontSize: 15, fontWeight: '700', marginTop: 16 }}>{article.title}</Text><Text style={{ color: '#7a818b', fontSize: 11, marginTop: 8 }}>{article.category}</Text><Text style={{ color: '#4d5662', fontSize: 13, lineHeight: 19, marginTop: 8 }}>{article.summary}</Text></TouchableOpacity>
    {expanded ? <View style={{ marginTop: 15, borderTopWidth: 1, borderColor: '#edf0f3', paddingTop: 13 }}>
      {article.intro ? <Text style={{ color: '#4d5662', fontSize: 12, lineHeight: 18, marginBottom: 12 }}>{article.intro}</Text> : null}
      {article.sections?.map(([heading, rows]) => <View key={heading} style={{ marginBottom: 13 }}><Text style={{ color: '#273244', fontSize: 13, fontWeight: '700', marginBottom: 5 }}>{heading}</Text>{rows.map(row => <Text key={row} style={{ color: '#58616d', fontSize: 12, lineHeight: 20 }}>• {row}</Text>)}</View>)}
      {article.steps ? article.steps.map((step, i) => <Text key={step} style={{ color: '#58616d', fontSize: 12, lineHeight: 21 }}>{i + 1}. {step}</Text>) : null}
    </View> : null}
  </View>;
}

export default function ResourcesScreen({ navigation }) {
  const [tab, setTab] = useState('Customer Support');
  const [expanded, setExpanded] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const shownArticles = useMemo(() => articles.filter(a => `${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(search.toLowerCase()) && (category === 'All' || a.category === category || (category === 'Inverter' && /inverter/i.test(a.title)) || (category === 'Solar System' && /solar|system|power/i.test(`${a.title} ${a.summary}`)) || (category === 'Battery' && /battery/i.test(`${a.title} ${a.summary}`)) || (category === 'Troubleshooting' && /reset|troubleshoot|emergency/i.test(`${a.title} ${a.category}`)))), [search, category]);
  return <ScreenFrame navigation={navigation} title="Resources">
    <View style={{ paddingHorizontal: 16, paddingTop: 26 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}><View style={{ flex: 1 }}><Text style={{ color: '#151b27', fontSize: 23, fontWeight: '700' }}>Resource Center</Text><Text style={{ color: '#4c5561', fontSize: 14, lineHeight: 20, marginTop: 7 }}>Strategic facility assessment and investment recommendations based on historical performance data.</Text></View><Text style={{ width: 58, color: '#757c86', fontSize: 11, lineHeight: 16, textAlign: 'right' }}>Last updated{ '\n' }<Text style={{ color: '#303744', fontSize: 13, fontWeight: '600' }}>December 22, 2026</Text></Text></View>
      <View style={{ flexDirection: 'row', marginTop: 18, borderBottomWidth: 1, borderColor: '#dedfe3' }}>
        {['Customer Support', 'System Guides', 'Warranty Information'].map((label, index) => <TouchableOpacity key={label} onPress={() => setTab(label)} style={{ flex: 1, minHeight: 64, alignItems: 'center', justifyContent: 'center', borderBottomWidth: tab === label ? 2 : 0, borderColor: '#0B1F3A', paddingHorizontal: 2 }}><View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}><Icon name={index === 0 ? 'phone' : index === 1 ? 'resources' : 'shield'} size={14} color={tab === label ? '#0B1F3A' : '#717986'} /><Text style={{ color: tab === label ? '#0B1F3A' : '#68707b', fontWeight: tab === label ? '600' : '500', textAlign: 'center', fontSize: 12, lineHeight: 17 }}>{label}</Text></View></TouchableOpacity>)}
      </View>
    </View>

    {tab === 'Customer Support' ? <View style={{ paddingHorizontal: 16, paddingTop: 58, paddingBottom: 10 }}>
      <Text style={{ color: '#192130', fontSize: 18, fontWeight: '700' }}>Customer Support</Text><Text style={{ color: '#4e5661', fontSize: 13, lineHeight: 20, marginTop: 5 }}>We're here to help. Get in touch with our support team.</Text>
      <SupportCard icon="phone" tint="#e7f0ff" title="Phone Support" text="Available Monday - Friday, 8am - 6pm WAT" value="+234 801 234 5678" />
      <SupportCard icon="mail" tint="#f3eaff" title="Email Support" text="We typically respond within 12 hours" value="support@mykrogrid.com" valueColor="#0B1F3A" />
      <SupportCard icon="resources" tint="#e8f9ec" title="Average Response Time" text="Our team is committed to quick responses" value="~12 hours" valueColor="#4a9e60" />
      <View style={{ backgroundColor: 'white', borderWidth: 1, borderColor: '#e6e8eb', borderRadius: 16, padding: 24, marginTop: 24, marginBottom: 10 }}>
        <Text style={{ color: '#202633', fontSize: 18, fontWeight: '700', marginBottom: 22 }}>Send us a message</Text>
        {(['name', 'email', 'subject', 'message']).map((field, i) => { const labels = ['Full Name *', 'Email Address *', 'Subject *', 'Message *']; const placeholders = ['Enter your name', 'your.email@example.com', 'How can we help you?', 'Please describe your issue or question in detail...']; return <View key={field} style={{ marginBottom: 16 }}><Text style={{ color: '#1f2630', fontSize: 13, marginBottom: 5 }}>{labels[i]}</Text><TextInput value={form[field]} onChangeText={value => setForm(prev => ({ ...prev, [field]: value }))} placeholder={placeholders[i]} placeholderTextColor="#858b95" multiline={field === 'message'} textAlignVertical={field === 'message' ? 'top' : 'center'} style={{ minHeight: field === 'message' ? 68 : 38, maxHeight: 120, borderWidth: 1, borderColor: '#dfe1e4', borderRadius: 9, paddingHorizontal: 12, paddingVertical: field === 'message' ? 10 : 0, color: '#242b35', fontSize: 14 }} /></View>; })}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}><Text style={{ color: '#727984', fontSize: 11 }}>{sent ? 'Message ready to send.' : '* Required fields'}</Text><TouchableOpacity onPress={() => setSent(true)} style={{ borderRadius: 9, height: 38, paddingHorizontal: 14, backgroundColor: '#0B1F3A', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 7 }}><Icon name="send" size={15} color="#fff" /><Text style={{ color: 'white', fontSize: 13, fontWeight: '600' }}>Send Message</Text></TouchableOpacity></View>
      </View>
    </View> : null}

    {tab === 'System Guides' ? <View style={{ paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12 }}>
      <View style={{ height: 38, borderWidth: 1, borderColor: '#dedfe3', borderRadius: 9, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 7 }}><Icon name="search" size={17} color="#7b838e" /><TextInput value={search} onChangeText={setSearch} placeholder="Search for articles, guides, or topics..." placeholderTextColor="#727984" style={{ flex: 1, fontSize: 13, color: '#222' }} /></View>
      <TouchableOpacity onPress={() => setCategoryOpen(!categoryOpen)} style={{ height: 38, borderWidth: 1, borderColor: '#dfe1e5', backgroundColor: 'white', borderRadius: 8, marginTop: 16, paddingHorizontal: 12, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }}><Text style={{ color: '#424953', fontSize: 13 }}>{category}</Text><Icon name="chevron" size={17} color="#555d67" /></TouchableOpacity>
      {categoryOpen ? <View style={{ backgroundColor: 'white', borderWidth: 1, borderColor: '#e2e4e7', borderRadius: 8, paddingVertical: 4 }}>{guideCategories.map(c => <TouchableOpacity key={c} onPress={() => { setCategory(c); setCategoryOpen(false); }} style={{ paddingHorizontal: 14, paddingVertical: 9 }}><Text style={{ color: c === category ? '#0B1F3A' : '#353c46', fontSize: 13 }}>{c}</Text></TouchableOpacity>)}</View> : null}
      {shownArticles.map(article => <GuideCard key={article.title} article={article} expanded={expanded === article.title} onPress={() => setExpanded(expanded === article.title ? '' : article.title)} />)}
      {!shownArticles.length ? <Text style={{ color: '#747b85', padding: 20 }}>No guides found.</Text> : null}
    </View> : null}

    {tab === 'Warranty Information' ? <View style={{ minHeight: 430, alignItems: 'center', justifyContent: 'center' }}><View style={{ width: 28, height: 28, borderRadius: 15, borderWidth: 3, borderColor: '#d8e2fa', borderTopColor: '#0B1F3A', marginBottom: 20 }} /><Text style={{ color: '#747b85', fontSize: 13 }}>Syncing API warranty data...</Text></View> : null}
  </ScreenFrame>;
}
