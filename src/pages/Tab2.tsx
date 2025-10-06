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
  IonButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonAvatar,
  IonList,
  IonBadge,
} from '@ionic/react';
import { personCircleOutline, logOutOutline, refreshOutline } from 'ionicons/icons';
import { useState, useEffect } from 'react';
import { Preferences } from '@capacitor/preferences';
import { useHistory } from 'react-router-dom';
import './Tab2.css';

interface UserData {
  name: string;
  email: string;
  joinedDate: string;
}

const Tab2: React.FC = () => {
  const history = useHistory();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    setLoading(true);
    try {
      const { value } = await Preferences.get({ key: 'userData' });
      if (value) {
        setUserData(JSON.parse(value));
      }
    } catch (err) {
      console.error('Error loading user data:', err);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await Preferences.remove({ key: 'userData' });
    setUserData(null);
    history.push('/tab1');
  };

  if (loading) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar color="primary">
            <IonTitle>Profile</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>
        </IonContent>
      </IonPage>
    );
  }

  if (!userData) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar color="primary">
            <IonTitle>Profile</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <IonIcon
              icon={personCircleOutline}
              style={{ fontSize: '80px', color: '#ccc' }}
            />
            <h2>No Profile Found</h2>
            <p>Please sign up to create your profile</p>
            <IonButton onClick={() => history.push('/tab1')}>
              Go to Sign Up
            </IonButton>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Profile</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
          {/* Profile Header */}
          <IonCard>
            <IonCardContent style={{ textAlign: 'center', padding: '30px' }}>
              <IonAvatar style={{ width: '100px', height: '100px', margin: '0 auto' }}>
                <IonIcon
                  icon={personCircleOutline}
                  style={{ fontSize: '100px', color: '#3880ff' }}
                />
              </IonAvatar>
              <h2 style={{ marginTop: '15px', marginBottom: '5px' }}>
                {userData.name}
              </h2>
              <p style={{ color: '#666', fontSize: '14px' }}>{userData.email}</p>
              <IonBadge color="success" style={{ marginTop: '10px' }}>
                Active Member
              </IonBadge>
            </IonCardContent>
          </IonCard>

          {/* Profile Information Table */}
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>Account Information</IonCardTitle>
            </IonCardHeader>
            <IonCardContent style={{ padding: 0 }}>
              <IonList>
                <IonItem>
                  <IonLabel>
                    <h3>Full Name</h3>
                    <p>{userData.name}</p>
                  </IonLabel>
                </IonItem>

                <IonItem>
                  <IonLabel>
                    <h3>Email Address</h3>
                    <p>{userData.email}</p>
                  </IonLabel>
                </IonItem>

                <IonItem>
                  <IonLabel>
                    <h3>Member Since</h3>
                    <p>{userData.joinedDate}</p>
                  </IonLabel>
                </IonItem>

                <IonItem>
                  <IonLabel>
                    <h3>Account Status</h3>
                    <p>Active</p>
                  </IonLabel>
                </IonItem>

                <IonItem>
                  <IonLabel>
                    <h3>Account Type</h3>
                    <p>Free Plan</p>
                  </IonLabel>
                </IonItem>
              </IonList>
            </IonCardContent>
          </IonCard>

          {/* Action Buttons */}
          <IonCard>
            <IonCardContent>
              <IonButton expand="block" color="medium" onClick={loadUserData}>
                <IonIcon slot="start" icon={refreshOutline} />
                Refresh Profile
              </IonButton>

              <IonButton
                expand="block"
                color="danger"
                onClick={handleLogout}
                style={{ marginTop: '10px' }}
              >
                <IonIcon slot="start" icon={logOutOutline} />
                Logout
              </IonButton>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;