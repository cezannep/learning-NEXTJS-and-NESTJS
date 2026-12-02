function StopWatch (){

    let startTime,endTime,running,duration = 0;

    this.start = function(){
        if(running) throw new Error("the stop watch is already running");
        running = true;
        startTime = new Date();
    }

    this.stop = function(){
        if(!running) throw new Error("The stopwatch is already stopped");
        running = false;
        endTime = new Date();
        const seconds = (endTime.getTime()-startTime.getTime()) / 1000;
        duration += seconds;
    }

    this.reset = function(){
        startTime = 0;
        endTime = 0;
        running = false;
        duration = 0;
    }

    Object.defineProperty(this,"duration",{
        get: function(){return duration;}
    })
}

const sw = new StopWatch();
sw.start()

setTimeout(()=>{
    sw.stop();
    console.log(sw.duration)
},3000)

sw.start()


