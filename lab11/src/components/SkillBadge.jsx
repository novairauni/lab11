function SkillBadge({ skill, color = '#eaf1fa' }) {
  return (
    <span style={{ backgroundColor: color, color: '#36516f', display: 'inline-flex', alignItems: 'center', padding: '5px 9px', borderRadius: '7px', fontSize: '11px', fontWeight: 650 }}>
      {skill}
    </span>
  );
}

export default SkillBadge;