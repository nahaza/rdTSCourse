console.log('\n============================= Getters-Setters ============================:');
const famousTangoDancers = {
    _name: 'Diego Ortega',
    _competitions: [
        { year: 2025, type: 'Mundial' },
        { year: 2024, type: 'Mundial' },
        { year: 2012, type: 'Mundial' },
        { year: 2010, type: 'Mundial' }
    ],
    _video: 'https://www.youtube.com/watch?v=AqPMJ7NR3xk',

    get name() {
        return this._name.toLocaleUpperCase();
    },

    set name(value) {
        this._name = value;
    },

    get competitions() {
        return groupCompetitions(this._competitions);
    },

    set competitions(value) {
        if (!Array.isArray(value)) {
            console.log(`Only arrays are allowed for setting ${this.name}'s competitions`);
            return;
        }
        this._competitions = value;
    },

    get video() {
        return `Watch on YouTube: ${this._video}`;
    },

    set video(value) {
        this._video = value;
    },

    addCompetition(competition) {
        this._competitions.push(competition);
    },

    getDancerInfo() {
        return `${this.name} (${this.competitions})`;
    }
};

famousTangoDancers.addCompetition({ year: 2018, type: 'Metropolitano' });

console.log(`Dancer: ${famousTangoDancers.name}`);
console.log(`Competitions: ${famousTangoDancers.competitions}`);
console.log(`Video: ${famousTangoDancers.video}`);
console.log(`Dancer info: ${famousTangoDancers.getDancerInfo()}`);

console.log('\nUpdates:');
famousTangoDancers.name = 'Noelia Hurtado';
famousTangoDancers.competitions = { year: 2006, type: 'Metropolitano' };
famousTangoDancers.competitions = [{ year: 2006, type: 'Metropolitano' }];
famousTangoDancers.video = 'https://www.youtube.com/watch?v=oWSugQxwpEA';

console.log('\nAfter full update:');
console.log(`Dancer: ${famousTangoDancers.name}`);
console.log(`Competitions: ${famousTangoDancers.competitions}`);
console.log(`Video: ${famousTangoDancers.video}`);
console.log(`Dancer info: ${famousTangoDancers.getDancerInfo()}`);

function groupCompetitions(competitions) {
    const competitionsStr = competitions.reduce((acc, { type, year }) => {
        acc[type] = acc[type] ? [...acc[type], year] : [year];
        return acc;
    }, {});
    return `${Object.entries(competitionsStr)
        .map(([type, years]) => `${type} (${years.join(', ')})`)
        .join(', ')}`;
}
