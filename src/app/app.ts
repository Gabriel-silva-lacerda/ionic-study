import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { IonicModule, AnimationController, IonHeader } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';
import { Device } from '@capacitor/device';

interface Project {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

interface Photo {
  id: number;
  dataUrl: string;
  timestamp: Date;
}

@Component({
  selector: 'app-root',
  imports: [ CommonModule, IonicModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  photos = signal<Photo[]>([]);
  location = signal<{latitude: number, longitude: number} | null>(null);
  deviceInfo = signal({
    model: 'Carregando...',
    platform: 'Web'
  });

  projects = signal<Project[]>([
    {
      id: 1,
      title: 'E-commerce Mobile',
      description: 'App completo de vendas online com Ionic',
      icon: 'cart-outline',
      color: 'primary'
    },
    {
      id: 2,
      title: 'Dashboard Analytics',
      description: 'Sistema de análise de dados em tempo real',
      icon: 'bar-chart-outline',
      color: 'secondary'
    },
    {
      id: 3,
      title: 'Chat App',
      description: 'Aplicativo de mensagens instantâneas',
      icon: 'chatbubbles-outline',
      color: 'tertiary'
    },
    {
      id: 4,
      title: 'Fitness Tracker',
      description: 'Monitoramento de atividades físicas',
      icon: 'fitness-outline',
      color: 'success'
    }
  ]);

  skills = signal([
    { name: 'Angular', level: 95, color: 'danger' },
    { name: 'Ionic', level: 90, color: 'primary' },
    { name: 'TypeScript', level: 92, color: 'secondary' },
    { name: 'RxJS', level: 85, color: 'tertiary' },
    { name: 'Capacitor', level: 88, color: 'success' }
  ]);

  constructor(private animationCtrl: AnimationController) {
    this.loadDeviceInfo();
  }

  async takePhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: true,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      if (image.dataUrl) {
        const newPhoto: Photo = {
          id: Date.now(),
          dataUrl: image.dataUrl,
          timestamp: new Date()
        };
        this.photos.update(photos => [...photos, newPhoto]);
        this.showToast('Foto capturada com sucesso!');
      }
    } catch (error) {
      console.error('Erro ao capturar foto:', error);
      this.showToast('Não foi possível capturar a foto');
    }
  }

  async getLocation() {
    try {
      const position = await Geolocation.getCurrentPosition();
      this.location.set({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      });
      this.showToast('Localização obtida!');
    } catch (error) {
      console.error('Erro ao obter localização:', error);
      this.showToast('Não foi possível obter a localização');
    }
  }

  async loadDeviceInfo() {
    try {
      const info = await Device.getInfo();
      this.deviceInfo.set({
        model: info.model,
        platform: info.platform
      });
    } catch (error) {
      console.error('Erro ao obter info do device:', error);
    }
  }

  refreshDeviceInfo() {
    this.loadDeviceInfo();
    this.showToast('Informações atualizadas!');
  }

  viewPhoto(photo: Photo) {
    this.showToast(`Foto capturada em ${photo.timestamp.toLocaleString()}`);
  }

  deletePhoto(id: number, event: Event) {
    event.stopPropagation();
    this.photos.update((photos: any) => photos.filter((p: any)=> p.id !== id));
    this.showToast('Foto removida');
  }

  showProjectDetails(project: Project) {
    this.showToast(`${project.title} - Projeto em desenvolvimento`);
  }

  private showToast(message: string) {
    // Simulação de toast - em produção usar ToastController do Ionic
    console.log('Toast:', message);
  }
}
