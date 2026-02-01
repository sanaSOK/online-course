
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)

// register router
app.use(router)

// enable Vue devtools in development
if (import.meta.env.DEV) {
	app.config.devtools = true
}

// global error handler
app.config.errorHandler = (err, vm, info) => {
	// keep this simple; devs can extend to log to external service
	// eslint-disable-next-line no-console
	console.error('[Vue Error]', err, info)
}

// provide a small global helper (currency formatter) for templates/components
app.provide('formatCurrency', (value) => {
	try {
		return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(value)
	} catch (e) {
		return String(value)
	}
})

app.mount('#app')
