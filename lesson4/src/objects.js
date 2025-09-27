console.log('\n============================= Objects ============================:');
const groupByInfo = { dancer: 'dancer', competition: 'competition', persistence: 'persistence' };
const competitionType = { Mundial: 'Mundial', Metropolitano: 'Metropolitano' };

const famousTangoDancers = {
    dancers: [
        {
            name: 'Noelia Hurtado',
            competitions: [{ year: 2006, type: 'Metropolitano' }],
            video: 'https://www.youtube.com/watch?v=oWSugQxwpEA'
        },
        {
            name: 'Diego Ortega',
            competitions: [
                { year: 2025, type: 'Mundial' },
                { year: 2024, type: 'Mundial' },
                { year: 2012, type: 'Mundial' },
                { year: 2010, type: 'Mundial' }
            ],
            video: 'https://www.youtube.com/watch?v=AqPMJ7NR3xk'
        },
        {
            name: 'Sebastián Achával',
            competitions: [{ year: 2005, type: 'Mundial' }],
            video: 'https://www.youtube.com/watch?v=XWLWeUrgJ-4'
        },
        {
            name: 'María Inés Bogado',
            competitions: [
                { year: 2010, type: 'Mundial' },
                { year: 2010, type: 'Metropolitano' }
            ],
            video: 'https://www.youtube.com/watch?v=PGDExCqp_Zc'
        }
    ],
    showInfo(info) {
        switch (info) {
            case groupByInfo.dancer:
                showDancers(this.dancers);
                break;
            case groupByInfo.competition:
                Object.values(competitionType).forEach((type) => {
                    showDancersByCompetition(this.dancers, type);
                });
                break;
            case groupByInfo.persistence:
                showDancersDedication(this.dancers);
                break;
            default: {
                showDancers(this.dancers);
            }
        }
    }
};

function groupCompetitions(competitions) {
    const competitionsStr = competitions.reduce((acc, { type, year }) => {
        acc[type] = acc[type] ? [...acc[type], year] : [year];
        return acc;
    }, {});
    return `${Object.entries(competitionsStr)
        .map(([type, years]) => `${type} (${years.join(', ')})`)
        .join(', ')}`;
}

function showDancers(dancers) {
    console.log('Famous Tango Dancers:');
    console.log('------------------------------------------------------------------------------');
    dancers.forEach((dancer) => {
        console.log(`Name: ${dancer.name}`);
        console.log(`Competitions: ${groupCompetitions(dancer.competitions)}`);
        console.log(`Video: ${dancer.video}`);
        console.log('---------------------------');
    });
}

function showDancersByCompetition(dancers, competitionType) {
    console.log(`Famous Tango Dancers who participated in ${competitionType} competition:`);
    console.log('------------------------------------------------------------------------------');

    dancers.forEach((dancer) => {
        const contests = dancer.competitions.filter((competition) => competition.type === competitionType);

        if (contests.length > 0) {
            console.log(`Dancer: ${dancer.name}`);
            console.log(`Year: ${contests.map((comp) => comp.year).join(', ')}`);
            console.log(`Video: ${dancer.video}`);
            console.log('---------------------------');
        }
    });
}
function showDancersDedication(dancers) {
    const grouped = Object.groupBy(dancers, ({ competitions }) => (competitions.length > 1 ? 'persistent' : 'one-short'));
    console.log('Famous Tango Dancers grouped by dedication level:');
    console.log('--------------------------------------------------------------');
    Object.entries(grouped).forEach(([persistenceLevel, dancers]) => {
        console.log(`\n${persistenceLevel.toUpperCase()} winners:`);
        dancers.forEach((dancer) => {
            console.log(`- ${dancer.name}`);
        });
    });
}

famousTangoDancers.showInfo(groupByInfo.dancer);
famousTangoDancers.showInfo(groupByInfo.competition);
famousTangoDancers.showInfo(groupByInfo.persistence);
