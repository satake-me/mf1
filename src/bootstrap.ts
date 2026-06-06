import { bootstrapApplication } from '@angular/platform-browser';

import { appConfig } from './app/app.config';
import { Mf1Component } from './app/app';

bootstrapApplication(Mf1Component, appConfig).catch((err) => console.error(err));
