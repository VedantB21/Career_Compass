const { exec } = require('child_process');
const os = require('os');

const port = 5001;

function killPort(port) {
    const platform = os.platform();
    
    if (platform === 'win32') {
        // Windows
        exec(`netstat -ano | findstr :${port}`, (error, stdout, stderr) => {
            if (error) {
                console.log(`No process found on port ${port}`);
                return;
            }
            
            const lines = stdout.trim().split('\n');
            lines.forEach(line => {
                const parts = line.trim().split(/\s+/);
                const pid = parts[parts.length - 1];
                if (pid && pid !== '0') {
                    console.log(`Killing process with PID: ${pid}`);
                    exec(`taskkill /PID ${pid} /F`, (killError) => {
                        if (killError) {
                            console.log(`Error killing process: ${killError}`);
                        } else {
                            console.log(`Successfully killed process ${pid}`);
                        }
                    });
                }
            });
        });
    } else {
        // Linux/Mac
        exec(`lsof -ti:${port}`, (error, stdout, stderr) => {
            if (error) {
                console.log(`No process found on port ${port}`);
                return;
            }
            
            const pids = stdout.trim().split('\n');
            pids.forEach(pid => {
                if (pid) {
                    console.log(`Killing process with PID: ${pid}`);
                    exec(`kill -9 ${pid}`, (killError) => {
                        if (killError) {
                            console.log(`Error killing process: ${killError}`);
                        } else {
                            console.log(`Successfully killed process ${pid}`);
                        }
                    });
                }
            });
        });
    }
}

killPort(port);

// Wait a moment then start the server
setTimeout(() => {
    console.log('Starting server...');
    require('./server.js');
}, 2000);