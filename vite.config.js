import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 8173,
    allowedHosts: [
      'localhost',
      'ec2-3-85-167-193.compute-1.amazonaws.com',
      'ec2-34-229-10-84.compute-1.amazonaws.com',
      'ec2-98-94-15-239.compute-1.amazonaws.com',
      '3.85.167.193',
      '34.229.10.84',
      '98.94.15.239',
      '.amazonaws.com'  // Allow all amazonaws.com subdomains
    ]
  }
})
// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// export default defineConfig({
//   plugins: [react()],
//   server: {
//     host: '0.0.0.0',
//     port: 8173,
//     allowedHosts: 'all'  // Allow all hosts
//   }
// })
// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vitejs.dev/config/
// export default defineConfig({
// //  base: '/bella',
//   plugins: [react()],
//   preview : {
//     port: 8173
//   },
//   server: {
//     port: 8173
//   }
// })
