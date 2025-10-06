import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonIcon,
  IonText,
} from '@ionic/react';
import { personOutline, mailOutline, lockClosedOutline } from 'ionicons/icons';
import { useState } from 'react';
import { Preferences } from '@capacitor/preferences';
import { useHistory } from 'react-router-dom';
import './Tab1.css';

const Tab1: React.FC = () => {
  const history = useHistory();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    setError('');
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Please enter your name');
      return false;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please enter a valid email');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    return true;
  };

  const handleSignUp = async () => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      // Save user data using Capacitor Preferences
      const userData = {
        name: formData.name,
        email: formData.email,
        joinedDate: new Date().toLocaleDateString(),
      };

      await Preferences.set({
        key: 'userData',
        value: JSON.stringify(userData),
      });

      // Simulate API call delay
      setTimeout(() => {
        setLoading(false);
        // Navigate to profile page (Tab2)
        history.push('/tab2');
      }, 1000);
    } catch (err) {
      setError('Failed to save data. Please try again.');
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Sign Up</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>Create Your Account</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonItem>
                <IonIcon icon={personOutline} slot="start" />
                <IonLabel position="floating">Full Name</IonLabel>
                <IonInput
                  type="text"
                  value={formData.name}
                  onIonInput={(e) => handleInputChange('name', e.detail.value!)}
                  placeholder="John Doe"
                />
              </IonItem>

              <IonItem>
                <IonIcon icon={mailOutline} slot="start" />
                <IonLabel position="floating">Email</IonLabel>
                <IonInput
                  type="email"
                  value={formData.email}
                  onIonInput={(e) => handleInputChange('email', e.detail.value!)}
                  placeholder="john@example.com"
                />
              </IonItem>

              <IonItem>
                <IonIcon icon={lockClosedOutline} slot="start" />
                <IonLabel position="floating">Password</IonLabel>
                <IonInput
                  type="password"
                  value={formData.password}
                  onIonInput={(e) => handleInputChange('password', e.detail.value!)}
                  placeholder="Min 6 characters"
                />
              </IonItem>

              <IonItem>
                <IonIcon icon={lockClosedOutline} slot="start" />
                <IonLabel position="floating">Confirm Password</IonLabel>
                <IonInput
                  type="password"
                  value={formData.confirmPassword}
                  onIonInput={(e) => handleInputChange('confirmPassword', e.detail.value!)}
                  placeholder="Re-enter password"
                />
              </IonItem>

              {error && (
                <IonText color="danger">
                  <p style={{ fontSize: '14px', marginTop: '10px' }}>{error}</p>
                </IonText>
              )}

              <IonButton
                expand="block"
                onClick={handleSignUp}
                disabled={loading}
                style={{ marginTop: '20px' }}
              >
                {loading ? 'Creating Account...' : 'Sign Up'}
              </IonButton>

              <IonText color="medium">
                <p style={{ textAlign: 'center', fontSize: '12px', marginTop: '15px' }}>
                  By signing up, you agree to our Terms & Conditions
                </p>
              </IonText>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;