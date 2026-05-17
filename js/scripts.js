const aboutMeFunc = async () => {
    const aboutMeContainer = document.getElementById('aboutMe');
    try{
        const response = await fetch('./data/aboutMeData.json');
        if (!response.ok) {
            throw new Error(`Theres An Error Fetching The Data!! Status: ${response.status} status text: ${response.statusText}`);
        }
        const data = await response.json();
        const fragment = document.createDocumentFragment();
        const bioP = document.createElement('p');
        bioP.textContent = data['about me'] ?? data.aboutMe ?? "No AboutMe Found!!";

        const headshotDiv = document.createElement('div');
        headshotDiv.classList.add('headshotContainer');
        const headshotImg = document.createElement('img');
        let headshotPath = data.headshot ?? './images/spotlight_placeholder_bg.webp';
        headshotImg.src = headshotPath.replace('../', './');
        headshotImg.alt = "Personal Headshot";
        headshotDiv.append(headshotImg);
        fragment.append(bioP, headshotDiv);
        aboutMeContainer.append(fragment);
    }
        catch (error) {
        console.error("Theres An Error Loading the AboutMe!!", error);
        const errorMsg = document.createElement('p');
        errorMsg.textContent ="Theres An Error Loading the AboutMe!!"
        errorMsg.style.color = "red";
        aboutMeContainer.append(errorMsg);

    }

};

const projectsFunc = async () => {
    const projectList = document.getElementById('projectList');
    const spotlight = document.getElementById('projectSpotlight');
    const spotlightTitles = document.getElementById('spotlightTitles');
    try {
        const response = await fetch('./data/projectsData.json');
        if (!response.ok) {
            throw new Error(`Theres An Error Fetching The Data!! Status: ${response.status}, status text: ${response.statusText}`);
        }
        const projects = await response.json();
        const fragment = document.createDocumentFragment();
        projects.forEach(project => {
            const card = document.createElement('div');
            card.classList.add('projectCard');
            card.id = project.project_id;
            let bgExist = project.card_image ?? './images/card_placeholder_bg.webp';
            bgExist = bgExist.replace('../', './');
            card.style.backgroundImage = `url('${bgExist}')`;
            const title = document.createElement('h4');
            title.textContent = project.project_name ?? 'Project Has No Title';
            const shortDesc = document.createElement('p');
            shortDesc.textContent = project.short_description ?? 'Theres No Short Description Available.';
            card.append(title, shortDesc);
            fragment.append(card);
        });
        projectList.append(fragment);
        const updateSpotlight = (project) => {
            let spotlightBg = project.spotlight_image ?? './images/spotlight_placeholder_bg.webp';
            spotlightBg = spotlightBg.replace('../', './');
            spotlight.style.backgroundImage = `url('${spotlightBg}')`;
            spotlightTitles.innerHTML = '';
            const title = document.createElement('h3');
            title.textContent = project.project_name ?? 'Project Has No Title';
            const longDesc = document.createElement('p');
            longDesc.textContent = project.long_description ?? 'No long description available.';
            const link = document.createElement('a');
            link.href = project.url ?? '#';
            link.textContent = 'Click here to see more...';
            spotlightTitles.append(title, longDesc, link);


        };
        if (projects.length > 0) {
            updateSpotlight(projects[0]);
        }

        projectList.addEventListener('click', (event) => {
            const clickedCard = event.target.closest('.projectCard');
            if (clickedCard){
                const selectedProject = projects.find(p => p.project_id === clickedCard.id);
                if (selectedProject){
                    updateSpotlight(selectedProject);
            }
        }

    });

    const leftArrow = document.querySelector('.arrow-left');
    const rightArrow = document.querySelector('.arrow-right');
    const isDesktop = window.matchMedia('(min-width: 768px)');
    const scrollAmount = 300;


    leftArrow?.addEventListener('click', () => {
            if (isDesktop.matches){
                projectList.scrollBy({ top: -scrollAmount, behavior: 'smooth' });
            } else
                projectList.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            
        });

        rightArrow?.addEventListener('click', () => {
            if (isDesktop.matches){
                projectList.scrollBy({ top: scrollAmount, behavior: 'smooth' });
            } else
                projectList.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });


    }

    catch (error) {
        console.error("Theres An Error Loading The Projects:", error);
    }
};


const FormValidation = () => {
    const form = document.getElementById('formSection');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');
    const charsLeft = document.getElementById('charactersLeft');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    const illegalCharacters  = /[^a-zA-Z0-9@._-]/;
    const validEmailAddress = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    emailInput.addEventListener('input', () => {
        if (validEmailAddress.test(emailInput.value)) {
            emailError.textContent = '';
        } else {
            emailError.textContent = 'Please enter a valid email address.';
        }
    });

    messageInput.addEventListener('input', () => {
        const currentLength = messageInput.value.length;
        charsLeft.textContent = `${currentLength}/300`;
        if (currentLength > 300)
            charsLeft.style.color = 'red';
        else
            messageError.textContent = '';
    
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        let valid = true;
        const emailVal = emailInput.value.trim();
        const messageVal = messageInput.value.trim();

        if (!emailVal) {
            emailError.textContent = 'Email cannot be empty.';
            emailError.style.color = 'red';
            valid = false;
        } else if (!validEmailAddress.test(emailVal)) {
            emailError.textContent = 'Not a valid email address.';
            emailError.style.color = 'red';
            valid = false;
        } else if (illegalCharacters.test(emailVal)) {
            emailError.textContent = 'Illegal characters in email.';
            emailError.style.color = 'red';
            valid = false;
        }

        if (!messageVal) {
            messageError.textContent = 'Empty message is not allowed.';
            messageError.style.color = 'red';
            valid = false;
        } else if (messageVal.length > 300) {
            messageError.textContent = 'Your message is too long it should be less than 300 characters.';
            messageError.style.color = 'red';
            valid = false;
        } else if (illegalCharacters.test(messageVal)) {
            messageError.textContent = 'Illegal characters in your message.';
            messageError.style.color = 'red';
            valid = false;
        }

            if (valid) {
                alert('Form submitted successfully!');
                form.reset();
                charsLeft.textContent = '0/300';
            }

});
};


aboutMeFunc();
projectsFunc();
FormValidation();