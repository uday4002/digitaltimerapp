// Write your code here
import './index.css'
import {Component} from 'react'

class DigitalTimer extends Component {
  state = {isTimeStart: false, timeInMinutes: 25, seconds: 0}

  onIncrement = () => {
    this.setState(prevState => ({
      timeInMinutes:
        prevState.timeInMinutes < 60 ? prevState.timeInMinutes + 1 : 60,
    }))
  }

  onDecrement = () => {
    this.setState(prevState => ({
      timeInMinutes:
        prevState.timeInMinutes > 1 ? prevState.timeInMinutes - 1 : 1,
    }))
  }

  startTime = () => {
    this.timerId = setInterval(this.tick, 1000)
    this.setState({isTimeStart: true})
  }

  pauseTime = () => {
    clearInterval(this.timerId)
    this.setState({isTimeStart: false})
  }

  resetTime = () => {
    clearInterval(this.timerId)
    this.setState({isTimeStart: false, timeInMinutes: 25, seconds: 0})
  }

  tick = () => {
    this.setState(prevState => {
      const {timeInMinutes, seconds} = prevState
      if (seconds === 0 && timeInMinutes === 0) {
        clearInterval(this.timerId)
        return {isTimeStart: false, timeInMinutes: 25, seconds: 0}
      } else if (seconds === 0) {
        return {timeInMinutes: timeInMinutes - 1, seconds: 59}
      } else {
        return {seconds: seconds - 1}
      }
    })
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  render() {
    const {isTimeStart, timeInMinutes, seconds} = this.state
    const formattedMinutes = timeInMinutes.toString().padStart(2, '0')
    const formattedSeconds = seconds.toString().padStart(2, '0')
    return (
      <div className="digital-timer-container">
        <h1 className="digital-timer-heading">Digital Timer</h1>
        <div className="time-setup-container">
          <div className="time-background-image">
            <div className="time-container">
              <h1 className="time">{`${formattedMinutes}:${formattedSeconds}`}</h1>
              {isTimeStart ? (
                <p className="time-status">Running</p>
              ) : (
                <p className="time-status">Paused</p>
              )}
            </div>
          </div>
          <div className="time-gestures-container">
            <div className="start-reset-container">
              {isTimeStart ? (
                <div className="start-container">
                  <button
                    className="icons-button time-status"
                    onClick={this.pauseTime}
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/pause-icon-img.png"
                      alt="pause icon"
                      className="icon"
                    />
                    Pause
                  </button>
                </div>
              ) : (
                <div className="start-container">
                  <button
                    className="icons-button time-status"
                    onClick={this.startTime}
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/play-icon-img.png"
                      alt="play icon"
                      className="icon"
                    />{' '}
                    Start
                  </button>
                </div>
              )}
              <div className="pause-container">
                <button
                  className="icons-button time-status"
                  onClick={this.resetTime}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                    alt="reset icon"
                    className="icon"
                  />
                  Reset
                </button>
              </div>
            </div>
            <p className="set-timer-limit">Set Timer Limit</p>
            <div className="buttons-container">
              <button
                type="button"
                className="time-button"
                onClick={this.onDecrement}
                disabled={isTimeStart}
              >
                -
              </button>
              <p className="time-count">{timeInMinutes}</p>
              <button
                type="button"
                className="time-button"
                onClick={this.onIncrement}
                disabled={isTimeStart}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default DigitalTimer
