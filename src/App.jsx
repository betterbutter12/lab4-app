import './App.css'

function App() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f8fafc', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{ 
        color: '#2563eb', 
        fontSize: '2.5rem', 
        marginBottom: '1.5rem',
        fontWeight: '800'
      }}>
        Allen Lin's Personal Website
      </h1>

      <div style={{ 
        backgroundColor: '#ffffff', 
        maxWidth: '700px', 
        padding: '40px', 
        borderRadius: '16px', 
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e2e8f0'
      }}>
        <h2 style={{ 
          color: '#1e293b', 
          marginTop: '0', 
          borderBottom: '2px solid #3b82f6', 
          display: 'inline-block',
          paddingBottom: '4px',
          marginBottom: '20px'
        }}>
          About Me
        </h2>
        
        <p style={{ fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
          Hi, my name is <strong>林昌泓</strong>, and my student ID is <strong>R14921A17</strong>. 
          I graduated from the Department of Computer Science and Information Engineering at 
          National Taiwan University. Currently, I am a first-year Master's student in the 
          Information Security program within the Department of Electrical Engineering.
        </p>

        <p style={{ fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
          In my spare time, cycling is one of my favorite hobbies and 
          I love exploring different routes on my bike. Regarding my language skills, 
          I have passed the JLPT N2 exam to enhance my Japanese proficiency.
        </p>

        <p style={{ fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
          My goal for this course is to learn how to apply network security theories to real-world practices.
        </p>
        <div style={{ marginBottom: '2rem', padding: '15px', backgroundColor: '#eff6ff', borderRadius: '10px' }}>
          <span style={{ fontWeight: '600' }}>More about me: </span>
          <a 
            href="https://reurl.cc/kpq8j9" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 'bold', borderBottom: '1px solid #2563eb' }}
          >
            https://reurl.cc/kpq8j9
          </a>
        </div>
      </div>
    </div>
  )
}

export default App