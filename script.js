
        const carData = {
            1: { 
                name: "Bumblebee Camaro", movie: "Transformers", price: "$85,000", img: "https://thumbs.dreamstime.com/b/muscle-car-bumblebee-chevrolet-camaro-transformers-yellow-woods-sports-racing-wheels-race-yellow-chrome-wheels-65800018.jpg", 
                desc: "A sentient Autobot scout that disguises itself as a high-performance yellow Camaro. This model features the signature black racing stripes and modified body kit seen in the film series.",
                fact: "The car used in the 2007 film was a one-off custom concept built by GM years before the Camaro went into production.",
                specs: {Year: "2007", Engine: "6.2L V8 LS3", HP: "426 hp", Trans: "6-Speed Auto", TopSpeed: "155 mph", Weight: "1,700 kg"},
                equip: ["Voice-radio communication", "Autobot sensor suite", "Custom body-work", "LED scanning eyes", "High-performance suspension"]
            },
            2: { 
                name: "Dodge Charger R/T", movie: "Fast & Furious", price: "$180,000", img: "https://i.pinimg.com/originals/70/fc/d9/70fcd93e223bd491a4823661866dce8c.jpg", 
                desc: "Dominic Toretto's personal pride. A 900hp monster known for its massive BDS blower supercharger and its ability to pull a wheelie on the drag strip.",
                fact: "The famous wheelstand was achieved using hydraulic stunt bars underneath the car, not just the engine's torque.",
                specs: {Year: "1970", Engine: "Supercharged Hemi", HP: "900 hp", Trans: "Manual", TopSpeed: "180+ mph", Weight: "1,760 kg"},
                equip: ["BDS Blower Supercharger", "Full Roll Cage", "Nitrous Oxide System", "Stunt reinforced chassis", "Parachute mount"]
            },
            3: { 
                name: "Ecto-1 Cadillac", movie: "Ghostbusters", price: "$150,000", img: "https://preview.redd.it/f3lmw89fcby51.jpg?width=1920&format=pjpg&auto=webp&s=3c4dac803c64ca025431820ccf0f00f17e65fd14", 
                desc: "A 1959 Cadillac Miller-Meteor ambulance heavily modified to carry proton packs and ghost traps through the streets of New York City.",
                fact: "The original script had the Ecto-1 painted black, but it was changed to white so it would be visible during night scenes.",
                specs: {Year: "1959", Engine: "6.3L V8", HP: "325 hp", Trans: "Automatic", TopSpeed: "115 mph", Weight: "3,000 kg"},
                equip: ["Roof-mounted radar dish", "Proton pack storage", "Distinctive 'Wail' Siren", "Ghost trap deployment", "Sliding gear rack"]
            },
            4: { 
                name: "Eleanor Mustang", movie: "Gone in 60 Seconds", price: "$1,000,000", img: "https://acnews.blob.core.windows.net/imgnews/paragraph/NPAZ_46c396556af14978a77e637e24d79767.webp", 
                desc: "The 'Unicorn'. A 1967 Shelby GT500 custom-designed for the film. Finished in Pepper Grey with black racing stripes and the 'Go Baby Go' button.",
                fact: "Eleven Eleanor Mustangs were built for the movie, but only three were functional cars.",
                specs: {Year: "1967", Engine: "Ford 351 V8", HP: "400 hp", Trans: "4-Speed Manual", TopSpeed: "170 mph", Weight: "1,400 kg"},
                equip: ["Nitrous Oxide (Go Baby Go)", "Custom side exhausts", "Piaa fog lights", "Shelby racing wheels", "Quick-fill fuel cap"]
            },
            5: { 
                name: "Herbie VW Beetle", movie: "The Love Bug", price: "$126,000", img: "https://skoda-motorsport.s3.amazonaws.com/com/2018/06/B003SI3VDY_HerbieFullyLoaded_UXDY1._V144462404_RI_SX940_.jpg", 
                desc: "A 1963 Volkswagen Beetle with a soul. Known for its racing number 53 and its ability to outrun professional race cars.",
                fact: "Herbie was the only car to ever have its own dressing room at Disney Studios during filming.",
                specs: {Year: "1963", Engine: "1.2L Flat-4", HP: "40 hp", Trans: "Manual", TopSpeed: "100+ mph", Weight: "800 kg"},
                equip: ["Racing Stripes (Red/White/Blue)", "Signature #53 decals", "Self-driving capability", "Sentient AI", "Oil squirting defense"]
            },
            6: { 
                name: "V8 Interceptor", movie: "Mad Max", price: "$250,000", img: "https://cdn.motor1.com/images/mgl/A8QkW/s1/ford-falcon-v8-interceptor-mad-max.jpg", 
                desc: "The Pursuit Special. A modified Ford Falcon XB GT used by Max Rockatansky to patrol the post-apocalyptic wasteland.",
                fact: "The massive supercharger blower was actually a non-functional prop driven by an electric motor.",
                specs: {Year: "1973", Engine: "5.8L V8", HP: "600 hp", Trans: "4-Speed Manual", TopSpeed: "160 mph", Weight: "1,600 kg"},
                equip: ["Weiand Supercharger", "Explosive anti-theft", "Hidden fuel tanks", "Side-pipe exhaust", "Wasteland survival kit"]
            },
            7: { 
                name: "K.I.T.T. Pontiac", movie: "Knight Rider", price: "$120,000", img: "https://i.pinimg.com/736x/a0/d7/75/a0d7759f465a5780cbde292220bbffc5.jpg", 
                desc: "The Knight Industries Two Thousand. A highly advanced artificial intelligence housed in a sleek Pontiac Trans Am.",
                fact: "The red scanner light on the front was inspired by the Cylons from Battlestar Galactica.",
                specs: {Year: "1982", Engine: "Turbine Engine", HP: "Secret", Trans: "Auto-pilot", TopSpeed: "300 mph", Weight: "Molecular Shell"},
                equip: ["Molecular Bonded Shell", "Turbo Boost", "Silent Mode", "Scanning Front Light", "AI Voice interface"]
            },
            8: { 
                name: "Aston Martin DB5", movie: "James Bond 007", price: "$6,400,000", img: "https://www.shutterstock.com/image-photo/london-uk-february-2-2025-600nw-2607625763.jpg", 
                desc: "The most famous car in the world. Equipped by Q-Branch with every gadget a secret agent needs to survive.",
                fact: "The gadgets were so heavy during filming that the car became extremely difficult to steer.",
                specs: {Year: "1964", Engine: "4.0L I6", HP: "282 hp", Trans: "Manual", TopSpeed: "145 mph", Weight: "1,502 kg"},
                equip: ["Ejector Seat", "Machine Guns", "Oil Slick dispenser", "Bulletproof screen", "Revolving license plates"]
            },
            9: { 
                name: "The Tumbler", movie: "The Dark Knight", price: "$3,000,000", img: "https://www.hollywoodreporter.com/wp-content/uploads/2014/02/ap080721013284.jpg?w=1440&h=810&crop=1", 
                desc: "A military bridging vehicle repurposed by Bruce Wayne. It features massive tires, jumping capability, and a stealth 'black' finish.",
                fact: "The car was built from scratch and actually drives; it hit speeds over 100mph during stunts.",
                specs: {Year: "2008", Engine: "5.7L V8", HP: "500 hp", Trans: "Automatic", TopSpeed: "160 mph", Weight: "2,500 kg"},
                equip: ["Stealth Mode", "Jet Turbine jump", "Front wheels Batpod", "Armor plating", "Missile launchers"]
            },
            10: { 
                name: "Lotus Esprit Sub", movie: "James Bond 007", price: "$900,000", img: "https://www.classiccarphotographer.co.uk/wp-content/uploads/sites/3/2020/12/Lotus-Submarine-A1-print-size-for-canvasweb.jpg", 
                desc: "A sports car that transforms into a fully functional submarine. Known for its dramatic entrance into the ocean.",
                fact: "Elon Musk bought the actual submarine car used in the movie at an auction.",
                specs: {Year: "1976", Engine: "2.0L I4", HP: "160 hp", Trans: "Manual", TopSpeed: "138 mph", Weight: "1,000 kg"},
                equip: ["Submarine mode", "Surface-to-air missiles", "Underwater mines", "Harpoons", "Ink screen defense"]
            },
            11: { 
                name: "Mustang GT 390", movie: "Bullitt", price: "$3,700,000", img: "https://image.invaluable.com/housePhotos/artcurial/35/649535/H1118-L196488582.jpg", 
                desc: "The definition of cool. Steve McQueen's Highland Green Mustang that redefined car chases forever.",
                fact: "During the famous chase, the Mustang hit speeds of 110mph through the streets of San Francisco.",
                specs: {Year: "1968", Engine: "6.4L V8", HP: "325 hp", Trans: "Manual", TopSpeed: "130 mph", Weight: "1,550 kg"},
                equip: ["Highland Green paint", "Modified suspension", "Removed badges (Stealth)", "Magnesium wheels", "Upgraded cooling"]
            },
            12: { 
                name: "DeLorean DMC-12", movie: "Back to the Future", price: "$55,000", img: "https://cdn.dealeraccelerate.com/rkm/1/8501/582189/1920x1440/1981-delorean-dmc-12", 
                desc: "The stainless steel legend. Once you hit 88 MPH and supply 1.21 Gigawatts of power, you're traveling in time.",
                fact: "In the original script, the time machine was a refrigerator, not a car.",
                specs: {Year: "1981", Engine: "2.8L V6", HP: "130 hp", Trans: "Manual", TopSpeed: "88 mph (Time Jump)", Weight: "1,230 kg"},
                equip: ["Flux Capacitor", "Plutonium chamber", "Gull-wing doors", "Time circuits", "Stainless steel body"]
            }
        };

        function openDetail(id) {
            const car = carData[id];
            document.getElementById('d-img').src = car.img;
            document.getElementById('d-name').innerText = car.name;
            document.getElementById('d-movie').innerText = "🎬 " + car.movie;
            document.getElementById('d-price').innerText = car.price;
            document.getElementById('d-desc').innerText = car.desc;
            document.getElementById('d-fact').innerText = car.fact;

            // Tech Specs
            const specsDiv = document.getElementById('d-specs');
            specsDiv.innerHTML = "";
            for (const [key, value] of Object.entries(car.specs)) {
                specsDiv.innerHTML += `<div class="spec-box"><small>${key}</small><b>${value}</b></div>`;
            }

            // Equipment List
            const equipUl = document.getElementById('d-equip');
            equipUl.innerHTML = "";
            car.equip.forEach(item => {
                equipUl.innerHTML += `<li>${item}</li>`;
            });

            document.getElementById('home-view').classList.add('hidden');
            document.getElementById('detail-view').classList.remove('hidden');
            window.scrollTo(0,0);
        }

        function goHome() {
            document.getElementById('detail-view').classList.add('hidden');
            document.getElementById('home-view').classList.remove('hidden');
        }

        const searchInput = document.getElementById('search-input');
        const cards = document.querySelectorAll('.card');

        searchInput.addEventListener('input', () => {
            const filter = searchInput.value.toLowerCase();
            cards.forEach(card => {
                const text = card.getAttribute('data-search').toLowerCase();
                if (text.includes(filter)) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }
            });
        });
    