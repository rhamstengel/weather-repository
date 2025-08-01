import { getTempEmoji, setBackground } from './dom.js';

describe('getTempEmoji', () => {
    it('returns 🧊 for freezing temps', () => {
        expect(getTempEmoji(-5)).toBe('🧊');
        expect(getTempEmoji(0)).toBe('🧊');
    });
    it('returns 🥶 for cold temps', () => {
        expect(getTempEmoji(5)).toBe('🥶');
        expect(getTempEmoji(10)).toBe('🥶');
    });
    it('returns 😊 for mild temps', () => {
        expect(getTempEmoji(15)).toBe('😊');
        expect(getTempEmoji(20)).toBe('😊');
    });
    it('returns 😎 for warm temps', () => {
        expect(getTempEmoji(25)).toBe('😎');
        expect(getTempEmoji(28)).toBe('😎');
    });
    it('returns 🥵 for hot temps', () => {
        expect(getTempEmoji(30)).toBe('🥵');
        expect(getTempEmoji(35)).toBe('🥵');
    });
    it('returns 🔥 for very hot temps', () => {
        expect(getTempEmoji(40)).toBe('🔥');
    });
});

describe('setBackground', () => {
    let body;
    beforeEach(() => {
        body = document.createElement('body');
        document.body = body;
    });
    afterEach(() => {
        document.body = document.createElement('body');
    });
    it('sets blue gradient for clear/sunny', () => {
        setBackground('clear');
        expect(document.body.style.background).toContain('#4fc3f7');
        setBackground('sunny');
        expect(document.body.style.background).toContain('#4fc3f7');
    });
    it('sets gray gradient for cloudy', () => {
        setBackground('clouds');
        expect(document.body.style.background).toContain('#b0bec5');
        setBackground('cloudy');
        expect(document.body.style.background).toContain('#b0bec5');
    });
    it('sets dark blue gradient for stormy', () => {
        setBackground('rain');
        expect(document.body.style.background).toContain('#283e51');
        setBackground('storm');
        expect(document.body.style.background).toContain('#283e51');
        setBackground('thunderstorm');
        expect(document.body.style.background).toContain('#283e51');
    });
    it('sets light blue gradient for snow', () => {
        setBackground('snow');
        expect(document.body.style.background).toContain('#e0eafc');
    });
    it('sets orange gradient for sunset', () => {
        setBackground('sunset');
        expect(document.body.style.background).toContain('#ffb347');
    });
    it('sets default gradient for unknown', () => {
        setBackground('unknown');
        expect(document.body.style.background).toContain('#ece9e6');
    });
});
