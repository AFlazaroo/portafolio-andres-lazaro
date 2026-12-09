import { Component } from '@angular/core';
import { Header } from '../../../../shared/components/header/header';
import { Hero } from '../../../../shared/components/hero/hero';
import { Experience } from '../../../../shared/components/experience/experience';
import { Projects } from '../../../../shared/components/projects/projects';
import { Skills } from '../../../../shared/components/skills/skills';
import { Contact } from '../../../../shared/components/contact/contact';

@Component({
  selector: 'app-home-page',
  imports: [Header, Hero, Experience, Projects, Skills, Contact],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {}
