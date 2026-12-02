### My project, currently affectionately called...

# The Gear Game

### This name is a placeholder and will definitely change

One day, it will be a roguelike deckbuilder with gears used as a playmat.
Currently, it's just a fancy gear
simulator with a LOT of foundational code.

## Project 1

My project starts as something I know I cannot achieve. An idea I’ve had for quite a while. A 
deckbuilder roguelike, based on a unique system of card play, contrasting against instant effects like the 
Slay the Spire series, or standard creature combat like magic the gathering. Instead, the cards are used on 
prongs of a gear, activated when they hit the uppermost slot, while the gear rotates at the end of the turn. 
It is quite literally, an engine builder. Now my end result, likely, won’t be entirely different from my goal, 
but rather, a step of progression. 

I got started ahead of time, by a couple days. I made multiple decisions that may include what 
would be considered overengineering, such as making gear generation work ad infinitum when I only 
need a maximum of 5. However, I made the decision to perform such pre-emptive design in order to test 
my skills. It may come in handy later, it may not, but either way, it is an exercise of my ability.

After some time working on the project, however, I decided to port the project over to github and 
VScode. The challenging thing here was not the coding, but rather, the software. No matter how complex 
something is, in my personal experience, something I’ve done 0 times before is always harder than 
something else I’ve done 1 time before, with very little exception. Porting it over to github took a rather 
long time and a great deal of confusion.

After this, though, the next step was to apply the card slots. Each gear comes with 8 slots where 
cards can be placed, cards that interact upon entry to the uppermost slot. I found it challenging to 
construct it in such a way that the slots would be subject to the rotations of the gears they are attached to 
while not rotating in of themselves. I asked for help, and took their suggestions in stride, but ultimately
made a concluding work that was somewhere between their own ideas and what I encountered along the way.
My solution, each gear object includes a variable that holds a list of 8 "slot" objects. Each slot object defines
its position on the gear through its position in the list combined with the x and y of the gear, and the rotation
of the gear itself. The slots' own "pos" variables are currently unused, this variable will be used to measure
which of the gear's 8 prongs it's on in a more visual sense, disregarding the gear's angle and instead considering
the actual functional position, for purposes of card interactions with the slots. Essentially, the
information of the slot's position is defined first, and then created in its own, unrotated coordinate grid.

Though it’s not hugely relevant, I thought it worth mentioning how I was caught quite off guard 
by the fact that VScode has the ability to autofill lines it thinks I am going to type… and most 
importantly, it seems to be really, really good at it. I’d be thinking about how exactly to write a line, and 
then I’d type the first character, and it would fill in a complete and rather complex line in for me, I’d 
check it, and be shocked that they clearly understood exactly what it was I was doing, down to the 
intentions of the positions of the slots upon the gears. For example, it autofilled my lines I wrote calculating
where each slot's position should be, *almost* correctly, though I had to change a constant and add the gear's
ambient movement. Because most of the project was performed in js p5 before being ported over, this was actually
the only thing in which the AI got involved, but I thought it important to be clear and upfront.

Honestly, I found it a little concerning. But thankfully I am not reliant on it, as I knew what I
would type when I started the lines. I especially remember you saying you picked this coder option
because it has "the least AI" of them, which is... an especially concerning statement, in my eyes.

Regardless, the code for the slots was implemented, and, paired with a variety of other neat 
details like border fitting and ambient movement, it’s looking good. It’s slow going because of how much 
I’m setting myself up to avoid future issues, and perhaps overengineering, but progress is progress.

The time limit for this assignment itself is upcoming, though. I continue to work on this project 
separately, however, and I hope you won’t mind if a future rendition of the project shows in future 
assignments. There are many places this will go. For now, it is simple. A gear creator with empty slots, 
and a lot of invisible code preparing those slots to be interacted with in important ways.

In many ways, the project, so far, is exactly what I set out to make, it’s just not done yet. Perhaps 
that is weird, but I am one who works from inspiration, and it’s much less common that I stumble upon 
my ideas, and rather, I usually am struck with mental inspiration first, a sort of vision to tackle. And I tend 
to let very little get in the way of that vision, once that vision is there. Unfortunately, I have a lot of these 
visions. And therefore, a lot of projects. So my work is slow going. But I’d like to believe I have 
something special to offer. Even if it’s not quite polished and complete… yet.

## Project 2

### Zoy:

Being a group project, pulling together a group at first was rather challenging.
For a meaningful period of time, I believed I had not successfully found a group.
Jack (hesitantly, if he doesn't mind me saying it,) joined my group. Later, I found
Kelly and Kai who also had not found a group. I made the pitch, and they were...
intimidated. I don't blame them. Code looks very intimidating when you aren't the one
who made it. I explained to them that I made it piece by piece, and that it is less scary
when you can see it as a collection of pieces.

Possibly most important though, I went through the code and attached notes explaining
exactly what every aspect of it was responsible for doing. You can see those notes within
the code itself. I then created a list of "to-do's". I told the group that you need only
do one task, (though I did not forbid them from doing more if they really wanted). I said
that we can each attach our name to any task as we embark on it, so that there are not any
mistakes with having multiple of us tackling the same thing in our own ways to make conflicts.

There were a variety of troubles and errors encountered by my groupmates in their efforts to
push, pull, and commit, and generally stay in sync with the cloud. I gathered all the
information I could and helped get them through these issues, but generally, it’s
challenging to resolve errors when you aren’t the one at the screen. One of these errors was
merely a visual error. There were also errors with distinction between forks and mains I
assisted Kelly through, as well as between local and cloud which I assisted Jack through.

My primary addition within this assignment, on the front end, was the gear interface. These are
three numbers paired to stats within the gear. These express how much power the gear holds, how
much is consumed at the moment, and how many rotations per turn it will take. These variables
are capable of change which will show on the interface, even if they do not yet interact with
the other mechanics.
	
More important, however, are my efforts in direction. I laid out a variety of tasks others could
perform, and assisted in a variety of technical difficulties, as well as bug-fixing within the
code itself. Both Kelly and Jack had issues with committing edits to the repository which I
helped resolve, and Kelly’s code had some errors: two build-time errors and some run-time
errors. These were minor things that she couldn’t have been blamed for, of course. She, like
all my teammates, were lovely.

Though the various pieces of our project don’t interconnect yet, as of the end of project two,
they are ready to. We have made major progress in all facets.

### Kelly:

Due to a situation, I was unable to attend class last Monday when everyone made their groups.
On Wednesday I partnered with Kai because he had also missed Monday so he didn’t have a group.
We originally were thinking of doing some sort of snake game like snake.io but then Zoy and
Jack approached us to see if we would like to join their group. I was pretty intimidated at
first because I do not have a whole lot of confidence in my coding and I did not want to be
the person that would drag the team down. Especially when it is someone’s passion project.
However, Zoy explained that like the previous assignment they had made their own TODOs and that
their code had plenty of notes to understand their code. Kai and I ended up agreeing to join Zoy
and Jack’s group. Unfortunately, I did have to work closing shifts on Thursday and Friday at
one of my jobs and 8 hour shifts on Saturday and Sunday at my second job so I was not really
able to work on the project until Monday. Then we ran into a very small issue. I made my own
fork of Zoy’s repository and when I tried to push a small commit just to make sure it worked,
it did in fact not work. So after Lucky helped, we figured out we needed to be added as
collaborators. I claimed the TODO for the player box , health bar and the status box. That
meant that all my work was within the playercornerUI.js file. I read all of Zoy’s notes on what
they wanted before I got to work. I broke down each part: Player box, health box and status box.
I also added a spot to be able to add a player image/icon which I did leave null.  I used fixed
sizes for the boxes and health bar initially. I had the health start at 100 since that is how
it works in most games and capped the health at 100. For the statuses I used an array to hold
the different status effects. The health bar changes based on the percentage of the health of
the player.  I did all my code Monday night and committed it so Zoy could look at it and let
me know if there was anything they didn’t like. They did end up fixing the fixed sizes I had so
that it could better scale to the canvas size. They were also kind enough to debug my code which
were just small mistakes I made like spelling and capitalization. I hope my code lived up to
what they wanted! I think it's important that it looks how they wanted it to look considering it's
their project! I'm still new to Github and VS code and just coding in general so it was a
challenge to make sure I did things right and not mess anything up.

### Kai:

After being recruited to Zoy’s group, they graciously added many notes breaking down their code
with “to do” steps within it. After looking at their code for a while to understand what's going
on I took on the project of making the card selection visible on screen. I designed my own sound
by scraping a brass lamp with a coin and adding a low pass to it to make it sound more “spacey”.
After creating a function that loads the sound into the code, I started working on the card
select animation. After adding a for loop that checks the boundaries to make sure I'm within
the card boundaries you are able to mouseclick to move the card upwards while the sound that I
designed earlier plays. I enjoyed working with this group as Zoy breaking down the code made it
very easy to understand what was going on. To make things easier for them to implement in the
game, I made sure to add notes to my code so that they can understand what's going on with my
code with tips on where they should move them too. Luckily I didn't have the same commit issues
as my other group members as I didn't create a fork so after verifying locally that my code
functions and can be implemented I made a commit to the server file.

### Jack:

When Zoy first approached me about expanding their last project, I was hesitant because the code
looked intimidating at first glance. There were a bunch of tiny moving parts and nuances I
couldn’t fully understand at first, but I was willing to give it a shot. It also made me feel
better that Kai and Kelly joined our group with similar feelings of being overwhelmed by Zoy's
code. Zoy broke it down into little to-dos, and I picked drawing the cards and putting them into
the slots. This made it a lot easier since I only had to tackle one task and pretty much only had
to draw the cards and make them able to be picked up and moved into the slot. I drew the three
cards at the bottom of the screen, then I made it so that if you pressed the “g” key, it would
grab the card and then follow your mouse without it being pressed. Then, to place it in the slot,
you just press “p” anywhere relatively close to the slot, and it automatically drops in the slot.
I also ran into similar problems as Kelly with committing my code, but Zoy helped me figure it
out. 


## Project 3

### Zoy:
I at first had intended on doing the last project solo. I figured after the previous project,
and considering the previous group had gone their separate ways, it was reasonable to assume
nobody else would be bold or brave enough to take on this code. I was delighted to find that
Ethan came to me. I of course, readily took him on, and guided him through the code. I decided
that our goal would be to make for a functional combat system by the project's end time. We...
didn't quite do it in time. But we got damn close.

I was amazed to find how helpful Ethan was. I expected him to really need my help and guidance
through every last part of it, as this code is not only extraordinarily complex, but also, I was
the one creating it, with some groupmates, sure, but I was the only one to see this from its
origin, and see the vision of what it should be. And understanding someone else's code is really,
really tough.

I performed a lot of tasks myself, of course. I created the profile system, and worked out how to
use a json to automate a script to load every image for an animation without a colossal amount of
individual lines of code. I created a bettertext system to work for various fonts. I then
discovered that the project was struggling even on my home PC in terms of framerate, so I knew it
needed optimization. I've never done code optimization before, so it was rather new for me, but
I managed to optimize the bettertext code through an elaborate cache system (that I hope works
as I had intended it to...) only to discover that was not the problem. As it turned out, the
problem was the background gradient system. And so I worked to make it into a singular gradient
rectangle instead of many. And it worked! It worked SO well, I realized I hadn't seen the game
running at full speed since the very first time I introduced the background code, which was... at
the very beginning.

I learned that every animation in the game was, as it turned out, blisteringly fast. So I worked
to fix it. And while I was at it, I set it to work in deltatime. In order to make it work, I had
to completely redesign the gear rotation system, as it was formerly based on collective small
movements over a number of frames, but now, it works based on its position, so it moves
exponentially regardless of frame speed. Now, regardless of framerate, ALL animations in the
game will run at the same speed. To show it off, we have a temporary develeoper shortcut to drop
framerate, and a display for the framerate.

I also worked on the magnify function, the card functionality and display, and the way you can't
play cards if the requirements aren't right (energy costs, slot requirements, must be your turn).

I gave Ethan a rather small task at first, as I expected him to struggle, but I was shocked by
how above and beyond he went. He made the end turn button, made it fully functional, made the turn
measured, made the gears work one by one at the end of each turn, and made the enemy's interface.

What we didn't manage to do in time, was create a deck of cards you draw from, create the
abilities for the cards, and create enemy behavior patterns. I believe I know exactly HOW I would
do each of those things, but the truth is coding takes time and we just didn't have enough of it.
I will continue to work on this project, presumably without the assistance of any past groupmates,
unless they really do feel passionate about the project, but I wouldn't expect them to.

This game still has a long, long, long way to go.

### Ethan:
I asked to join Zoy because I thought his game sounded really interesting and I wanted to see where It was going.
It looked super complicated and intimitading at first and I was scared I was going to mess everything up. Especially since
I wasnt great at using GitHub last group project. But Zoy explained most of it to me and how the game worked in detail which made 
me feel more comfortable writing and editing the code. It was easy to get started since we had a to-do list set out for us.
We were aiming to make the game realtively playable by the deadline, we didnt hit that goat but we got pretty close. Zoy worked
on the game a ton over break, and I was busy for almost the entire break so he got a lot done on getting cards and all the different
player images and fonts. I felt like I was being a bad partner for not working on it over break so I decided to lock in when I got back.
The first thing I added to the game was an end turn button which was pretty simple since I could use the already written code for the other UI
and change it to work for the button. Once I had the button UI done I worked on its functionality. I made It so It would turn grey when clicked
and couldnt be clicked again until it was your turn again. I did that by adding a turn system into the game so it starts as the players turn
until the button is clicked then goes to a gear turn where the gears rotate based on their rotation power. After the gear turn they gain power
and that stacks to 100 and once it goes over 100 a new gear is created with a cap at 4 gears. This was scary to code becasue I was editing already existing code so I was nervous I was going to break everything, but It all worked out after a bunch of attempts. I then worked on the enemy UI which was essentialy taking the player UI and rearranging all of it and moving it to the top right corner of the screen. This took a while since there is a ton of math and variables in the playerUI code that I had to figure out and edit. After I got it looking good, I made the status bar grow down and the health bar grow to the right. Overall it was fun to work on and I had no problems with gitHub this time.