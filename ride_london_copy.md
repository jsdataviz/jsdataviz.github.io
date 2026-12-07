# RideLondon Wrap-up

With RideLondon being officially cancelled, let's dig into the data to see what happened and how we got here.

---

## Introduction

In case you're not in the know, RideLondon was a cycling festival created after the 2012 London Olympics games. First held in 2013, it was an annual event in London that took place over the UKs late May bank holiday weekend. During the event, roads were closed from central London to Essex for exclusive use of the RideLondon event.

The weekend opened with the [RideLondon Classique](https://en.wikipedia.org/wiki/RideLondon_Classique), a three day women's road race that was part of the Union Cycliste Internationale (UCI) Women's World Tour as well as a series of challenge rides (or sportives) and a casual 'free-ride' around the closed roads in the centre of London for all abilities on the Sunday.

The most popular of the challenge rides was the 100 mile route, in which [500,000 people had ridden and raised over £85m for charity since 2013](https://www.whatdotheyknow.com/request/correspondence_with_london_marat/response/3375500/attach/html/4/FOI%204366%202526%20Redacted.pdf.html).

In September 2024, it was announced that RideLondon [would not be returning in 2025](https://www.ridelondon.co.uk/news-and-media/latest-news/2025-event-update). With London Marathon Events saying that they were taking the time to perform a "full strategic review" of the event. In February of 2026, RideLondon was placed on ["indefinite pause" by London Marathon Events](https://www.londonmarathonevents.co.uk/ridelondon).

So what happened to our beloved cycling festival? The answer unfortunately comes down to declining participation numbers, sponsorship issues, and route planning disputes between Transport for London (TfL) and London Marathon Events. This analysis will explore how the event was performing, how well it was run, and why the event was eventually cancelled indefinitely.

### [Rider callout box] See yourself in the data

If you rode in the 2024 RideLondon 100 mile event enter your rider number below to have it highlighted throughout the analysis. If you don't know your rider number, you can find it by entering your name [here](https://results.ridelondon.co.uk/2024/).

---

# How was RideLondon performing?

The first indication of trouble for RideLondon was that fewer riders participated in the 2024 edition of RideLondon than the previous two years.

In fact, only a total of 21,103 people rode in the RideLondon events in 2024, a 7% drop from the 22,596 riders in 2023.

However, this is the number of riders who completed the ride, rather than the number of registrations. Conditions were poor the morning of the 2024 with scattered rain which may have led to fewer riders participating, but the event did not sell out as in previous years.

### Fewer people rode the 100, but the shorter rides were growing in popularity

The source of these declining numbers was the most popular event, the 100 mile loop out to Essex and back. The total number of entrants that departed dropped by 11%, more than 2,000 fewer entrants in 2024 than in 2023.

Despite this, the shorter events aimed at beginners had considerably more riders than previous years. With the 60 mile ride having an increase of 11% between 2024 & 2023, and the 30 mile ride more than doubling to 832 riders in 2024. Up from 395 in 2023.

### However, fewer women rode than ever before, including beginners.

With the RideLondon Classique previously being part of the UCI Women's World Tour, it's disappointing that fewer women took part in the RideLondon challenge rides than ever before. Only 4,091 female riders took part in RideLondon, a decrease of 709 riders from 2023.

This declining trend of female participation even occurred when the event grew in total attendance in 2023. Meaning the ratio of female to male riders was also declining year on year.

The ratio of female to male riders dropped in every category, from 2022 to 2024. Dropping 5% in the most popular distance, the 100 miler.

It's also worth noting the decline in the most beginner friendly distance, 30 miles, in which more women used to ride than men. The beginners ride's overall popularity doubled in 2024 but this was not felt equally between male and female riders, with the ratio of women to men seeing a 8% drop from 2023 to 2024.

### This low level of female participation is an outlier among London Marathon Events' mass participation events

This gender gap is particularly marked when compared to other mass participation events that the London Marathon Events group organises yearly.

When compared to the other two events in the London Classic series, the London Marathon and the Swim Serpentine, we can see that RideLondon had the lowest share of female participants of any event. Falling a massive 26% behind the participation rate of the London Marathon.

It was the only event where this gender gap between participants was increasing. The London Marathon's female to male ratio of participation has been steadily rising since 2022, from 41% in 2022 to 44% in 2026.

The Swim Serpentine has performed even better, from 2022 to 2025 (the 2026 edition has not yet happened at time of writing) female participation in the event has risen from 42% to 48%.

It's clear that London's premier cycling event was failing to attract and retain female riders as time went on.

---

# How well was the event run?

With over 17,000 riders sharing the 100 miles of road, allowing the event to flow with minimal traffic and providing a safe riding experience is no easy task.

In a perfectly managed ride the fastest riders would begin first so that the flow of traffic was as smooth as possible. This also means that riders have to perform as few passes of other, slower riders as possible. Reducing these interactions between riders is the safest way to operate the event.

To account for this, when entering into the RideLondon events, riders are asked to give an estimated time they expect to complete the event. The organisers then place riders into gated starting times to manage the flow of riders throughout the day.

We can see the impact of this management by comparing the time of day each rider began the ride, to their total ride time (including any official stops).

*Caption: The graph above shows each rider plotted by the time of day they started vs the number of hours they took to finish the ride (including rest breaks). Quicker riders generally left earlier.*

Generally, riders who began riding earlier in the day did complete the ride quicker. However the high amount of variance in the correlation shows there was definitely room for improvement.

Let's review how well the "quickest rider first" system was implemented.

For this system to work, these statements need to be true:

- **Riders are realistic about their estimated finishing time.** If riders choose times that are too ambitious, they will be placed in earlier waves and then passed by faster riders.
- **Riders actually begin at their designated starting time.** If riders choose to leave at a different time than their allotted wave, they will potentially be passing slower riders, or being passed by faster ones.

To evaluate these two points, we'll need to know what starting waves riders were assigned to and when they departed. Since this information is not publicly available, we'll have to try and infer it from the data itself.

## Can we tell which wave each rider was assigned to?

Since rider wave information is not available, how can we tell if riders picked the correct time for their wave, or started in their assigned wave?

Often we can infer information contained in the data by looking at the way the IDs are structured. This was famously used in WW2, when the allies estimated the number of German Panther tanks being produced per month by analysing the serial numbers of captured or destroyed tanks in the field (known as the [German tank problem](https://en.wikipedia.org/wiki/German_tank_problem)).

In our case, we can plot each riders' designated rider number against the time they began the ride.

*Caption: The graph above shows each rider plotted by the time of day they started vs their designated rider number. Clear groupings can be seen meaning that rider numbers are based on their assigned start time.*

We can see that rider numbers were assigned into blocks of departing times. Meaning that riders who picked a certain time range were given a rider number that fell within an appropriate wave with a departing time that would cause them to start after faster riders and before slower ones.

We can see that the 100 mile ride was split into five starting waves with the following starting times:

1) **6:00am** - Rider no. between 101,000 and 103,500
2) **6:05am** - Rider no. numbers between 103,700 and 110,000
3) **6:45am** - Rider no. numbers between 110,000 and 116,000
4) **7:35am** - Rider no. numbers between 116,000 and 122,500
5) **8:15am** - Rider no. numbers between 123,000 and 129,000

*Caption: The graph above shows each rider plotted by the time of day they started vs their designated rider number. Each riders' assigned wave is shown by colour.*

There was also a VIP package sold which allowed entry at any point in the day, looking at the ID structure there is a unique group of riders with IDs between 100,000 and 101,000 who start throughout the day who aren't clustered into any departure time and leave freely throughout the day. In this analysis I am assuming these are the VIP riders, and they will not be assigned a start wave.

We can also group all the riders who didn't start in the correct wave as early or late starters. Let's say as a general rule, if a rider started before their assigned wave start they were an early starter and if they began the ride after the subsequent wave start then they are a late starter.

Since between wave 1 & 2 there is only ~5 minutes, we'll only classify riders who started during wave 3's time window as a later starter, as getting all riders on the road in 5 minutes is quite a task.

See our early and late starters below:

*Caption: The graph above shows each rider plotted by the time of day they started vs their designated rider number. Riders who started before their assigned wave's start time are marked as early starters, riders who started after the next wave's start time are marked as late starters.*

Now we have this information, we can compare various rider stats to see how well riders predicted their own finishing times and how many departed in their assigned wave.

## Did riders choose the right finishing times?

Now we know where people allotted themselves, let's evaluate if people chose the appropriate finishing time for their ability. To do this, let's break down the distribution of total ride times for each wave.

*Caption: The graph above shows the distribution of total ride times (including rest breaks) for all riders in each **assigned wave**. Solid lines mark the median ride time of the wave. If you inputted a rider number earlier, their result is marked with a red line. The table displays detailed information, including distribution thresholds.*

We can see that riders did generally well at picking appropriate finishing times for themselves, as the median/mean ride time increased for each subsequent wave.

Interestingly, the deviation of the waves also decreases for each wave, especially from wave 1 to wave 2. Indicating that perhaps riders who entered a particular short time were more likely to over estimate their abilities.

## Did riders begin in their assigned waves?

We previously labelled the riders who started the ride earlier or later than their allotted time slots. Let's look into how large this group was and which waves they were likely to end up in.

If our rough estimation based on assigned waves is true, that means that 12% of riders (2,224) began the ride earlier than specified and 17% (2,992) began later than instructed. Meaning almost a third of riders did not begin in their original starting wave.

When we look at which wave each rider left in vs the wave they were assigned to, we can see riders in wave 2 and wave 5 had the highest proportion of riders who did not start in their allocated wave.

*Caption: Each cell's number is how many riders assigned to a wave (rows) actually started in a given wave (columns). The diagonal (started on time) is solid RideLondon blue. Off the diagonal, colour is that cell's share of its row - red for early starters, blue for late.*

The overall effect being a large net migration of riders from waves 2 & 5 into waves 3 & 4.

*Caption: Arrows show the net migration of riders from the riders' **assigned** wave to their **actual** wave. Grey blocks show the proportion of riders who started in their correct wave.*

By plotting the number of riders per assigned wave we can see that the event organisers originally intended to allow a smaller group of faster riders to leave first, followed by even groups of riders of ~4000 people per wave.

However, due to the rider behavior seen above, wave 3 and wave 4 had a much higher number of riders, with over 55% of the total riders leaving in two waves.

Wave 4 was especially concentrated, with an extra 1,446 riders leaving in the wave than planned (37% more than intended).

## How did this affect the flow of the ride?

Due to people not starting in their designated waves, a large portion of the total riders began in wave 3 and 4 rather than evenly distributed across the morning. But how did that affect the *flow* of the ride?

To analyse this, I've simulated the ride by splitting the 100 mile course into 5 mile segments and the rest stops. Using the rider's average time that is calculated at each time gate, we can measure the estimated position of each rider on the route at 15 minute increments across the whole of the ride day.

We can then group our riders by which 5 mile segment they were in and across the entire day to see where and when there were large concentrations of riders during the event.

See below how the simulation looks across the whole day.

Let's break down the event over the day, looking how the density of riders changed at key points.

### 7am - The early waves depart

At 7am, the first two waves are flowing freely after departing at around 6am. The road is especially low on congestion, as a third of riders (1,386 of 4,058) assigned to wave 2 will not depart until later in the day.

Considering that to enter these waves you would have to get up at the crack of dawn to be at Buckingham Palace before 6am in rainy conditions, not many riders from later waves have started early in these waves, meaning there is a low number of riders on the road early.

Wave 3 is in the process of departing, containing 900 early starters from wave 4 & 5 and 512 late starters from wave 1 & 2, and so the departing wave is around 10% larger than intended.

### 8am - The super wave

At 8am, riders have been departing from wave 4 for about half an hour. Wave 4 has the highest number of departing riders by far, as it has the ratio of riders who started in their assigned wave, as well being the most popular wave for riders who started early or late.

This leads to a huge peak of riders on the first five miles of the course. There are 3,200 riders, which make up 18% of the total riders undertaking RideLondon 100, compressed into this five mile stretch at 8am.

### 9am - Two waves merge

By 9am, wave 5 has fully departed and the vast majority of riders are now on the road. At this point the early leavers in wave 3 & 4, who we observed generally ride at a slower pace are starting to fall back in positions. This is contrasted by late starting riders in waves 1 & 2, who ride quicker and are therefore making up positions.

This leads to a larger concentration of riders in the early portion of the course before the first rest stop as these two groups collide. One slower than average group being passed en masse and one faster group passing large numbers of riders.

### 9:30am - Rest stop reset

At 9:30am, we can still see a large number of riders concentrated between miles 10 and 20 of the route. However, by 10am we can see that this has smoothed considerably, and the rider distribution seems to be fairly even across the whole route. So what happened?

The first rest stop of the ride was 25 miles into the course. More experienced riders who were in earlier waves stopped much less frequently than slower riders assigned to later waves.

This had a correcting effect on the flow of the ride, where late departing fast riders passed slower riders safely while they were stopped at the first rest stop.

### 12pm - The Lunchpocalypse

The final point of major congestion in the day comes at lunch time, at which point there are over 2,600 people in the mile 53 rest zone. As someone who was there during this time, it certainly felt like it.

### 1pm - Steady flow

However, one good effect of the large number of people taking a break at mile 53 is that it provides another good opportunity for those fast late starters to pass and overtake our slower riders. On the day of the ride, it acted as another unofficial reset point for the order of riders.

So riders not beginning in their allotted waves led to some over-crowding in the morning of the ride, but this did clear up throughout the day and was aided by the first two rest stops.

## Did congestion make the ride more dangerous?

Due to a large number of riders entering early or late into waves 3 and 4, there was significantly more congestion than planned in the first 25 miles of the route. Did this make the event overall a more dangerous ride than if people had departed on time?

The most frequent point of risk for riders during the event is when two riders pass each other. During each pass both riders must interact with each other at speed, around a large number of other riders at speed. Any collision between riders at speed can also lead to a chain reaction of crashes, so reducing the number of rider passes is a must.

To measure the amount of passing during the event we can monitor the position that each rider hits the time gates set out across the course. See below a very cool looking chart showing each rider's relative position change at each time gate.

*Caption: The graph above shows each rider's position at each timing checkpoint, with a line drawn between their starting and finishing position for each time gate. Shaded bands mark the three official rest stops. If you inputted a rider number earlier, it is shown in red.*

However the net position change of the rider doesn't truly capture the number of pass events a rider experiences. A rider could overtake 1000 slower riders and be passed by 1000 faster riders and still hold the same position.

To calculate the total number of pass events, each rider's new position at each time gate is compared to every other rider's position at the previous time gate. Since we only have the four time gates available to us, our measurement is the **minimum total pass events on the day**.

## How did wave departure behavior affect passing effects?

Across the whole event, riders passed at **least 35 million times** on the road. Each rider experienced a minimum of **1,997 pass events on average**. As we discussed in the previous section, due to wave 3 & 4 having a large number of late/early starters from other waves the route was particularly congested until most riders had passed through both rest stops. This was reflected by there being considerably more pass events in the first 50 miles of course.

If we look at each rider's net passes (i.e. did they pass or get passed by more riders), we can also see that riders who left in earlier waves were far more likely to be passed by significantly more riders than they overtook, on average they were passed by over 2500 riders. An opposite trend is true when looking at quicker riders who left late, on average riders who left 3 or 4 waves late passed over 2000 riders during the event.

*Caption: The graph above shows the distribution of total net passes made by each rider by how many waves they left early or late. Solid lines mark the median net passes of the group. If you inputted a rider number earlier, their result is marked with a red line. The table displays detailed information, including distribution thresholds.*

Here we can also see the extremes of riders leaving extremely early or late, where in some cases riders are part of over 10,000 pass events over the course of the day. Let's look at two outliers:

**Rider 102302**
This rider was assigned in Wave 1, which would have been well suited to their ability as they finished in an impressive 4 hours and 52 minutes This puts them not only in the fastest 20% of riders in wave 1 but in the fastest 3% of total riders in the event.

However, this rider departed two and half hours later than their allotted start at 8:30am in wave 5. Over the course of the day they **passed over 8,490 riders**, just under half of the total riders who undertook the event. With an average speed of 21mph (34km/h) for the full event, this rider also passed other riders with over 6mph (9.7km/h) difference in speed.

**Rider 128118**
Inversely, this rider was assigned to wave 5, this was the correct wave choice for this rider as they finished the ride in 10 hours and 17 minutes, putting them in the slowest 2% of riders for the whole event. However they left at 6:30am with wave 2 and were **passed by 14,404 riders** throughout the day.

This was made worse due to the fact that this rider did not stop at rest points, meaning that faster riders who previously overtook this rider but also took breaks at the rest stops would have overtaken the rider again after the rest stop. At the beginning of the event, this rider had an average pace of ~10mph, a full 8mph slower than the average speed of wave 2.

*Caption: The graph above shows each rider's position at each timing checkpoint, with a line drawn between their starting and finishing position for each time gate. Shaded bands mark the three official rest stops. Our late and early riders are marked in teal and amber respectively.*

These examples show how extreme wave jumping can lead to situations where riders are having to make, or having to deal with, high numbers of pass events in which there is a high difference in speeds between the two riders.

## Final thoughts

Overall, RideLondon 2024 was well run, over 3,000 stewards and 100 vehicles provided 100 miles of safely closed road from London to Essex throughout the day, which on its own requires a huge level of planning.

London Marathon Events also planned departure waves that were intended to allow faster riders to depart earlier to keep the ride flowing freely. Most riders complied with these waves and assigned themselves to appropriate waves which reduced the number of rider pass events.

However, as around 29% of riders did not start in their assigned waves, the first 25 miles of the route faced heavy congestion during wave 3 and wave 4's departure. This congestion eased over the day when faster riders overtook the slower riders that stopped at the first two rest stops.

This early period of congestion did make the early sections of the course more dangerous by introducing more passing events, especially in extreme cases where riders started over 2 waves early or late. In these cases, large numbers of riders who left in the correct wave had to make high speed passes past very slow riders, or were passed by late leaving high speed riders.

So how could this be improved? With over 17,000 riders to manage at the start line, it would be very difficult to enforce a *mandatory* start time for each rider without causing huge delays at the start as every rider is checked to ensure they're in the correct wave but I would recommend the following to increase rider safety and ride management:

- Introduce a cutoff start/end time for riders in the first and last waves to reduce the occurrence of extreme levels of pass events.
- Clearly explain that by entering in a different wave that you will disrupt other riders.
- Provide clear guidance to riders on how to ride in large group settings, especially on where to position yourself and how to overtake other riders.

---

# Why was RideLondon Cancelled?

## The 2025 hiatus

When planning the 2025 edition of RideLondon, two major roadblocks presented themselves to the organisational team at London Marathon Events.

The first was that TfL was demanding a major re-routing of the event to keep the newly opened Silvertown Tunnel open for the full duration of the event day. At the same time the women's professional race, the London-Surrey Classic, was also dropped during this period when the UCI moved the dates of the race to the same day as Trooping the Colour.

According to [an FAQ sent to major stakeholders](https://www.whatdotheyknow.com/request/correspondence_with_london_marat/response/3375500/attach/html/4/FOI%204366%202526%20Redacted.pdf.html) (such as the Essex County Council), this meant that no revenue to fund the organisation of the public challenge rides could be obtained from sponsorships or broadcasting rights for the UCI events.

With overall rider numbers consistently declining year on year and major routing and funding issues, the decision was made to place the 2025 event on hiatus and attempt to solve issues in the intervening year.

This decision was made in good faith, and London Marathon Events did implement a roadmap for tackling these issues. Between September 2024 and April 2025 multiple sessions were conducted between London Marathon Events, TfL, and other stakeholders to attempt to resolve the routing and funding issues. The next two sections will investigate these problems in more detail.

## Why was it so hard to reroute RideLondon?

To fully understand why rerouting the event was so challenging it's important to understand why the existing route worked so well and why closing the Silvertown Tunnel became such a key issue.

The central London portion of the 2024 RideLondon route had riders congregate at Buckingham Palace before heading down The Mall and starting along the Thames Embankment. This route then avoided the docklands by using the Limehouse Link Tunnel, before cutting North via the A12 and heading out to Essex. The ride returned via the same route, ending with a sprint finish across Tower Bridge.

By following this route, cyclists could ride through central London via riverside embankment route from West to East. This kept disruption on traffic flow across London to a minimum as traffic could still cross the River Thames via the multiple tunnels and bridges that pass below and above the embankment. Traffic could also move from East London and Essex into central London via A13, and the roads passing under the A12.

This route provided an easy, high volume route in and out London with minimal disruption to the standard weekend traffic that crosses the River Thames each day.

*Caption: Bridges and tunnels that could remain open using the 2022-2024 embankment route are marked in green, those that would have to be closed are marked in red.*

## The Silvertown Tunnel issue

In April 2025, the Silvertown Tunnel opened linking the Royal Docks and Canary Wharf with North Greenwich. The tunnel was intended to reduce pressure on the heavily congested Dartford crossing and Blackwall Tunnel.

If the previous Embankment route was to be used, the Silvertown Tunnel would have to close between 4am and 7pm on the day of the event. [Internal TfL correspondence](https://www.whatdotheyknow.com/request/ride_london_2025/response/2786534/attach/html/3/FOI%201919%20Redacted%20V2.pdf.html) records a colleague relaying Will Norman's - London's cycling and walking commissioner at the time of planning - verdict on this as an "absolute no".

This left London Marathon Events with a monumental re-planning effort, having to find a way to keep the Silvertown Tunnel open and essentially ditching the tried and tested route following the Embankment without causing large scale disruption to central London.

Multiple new routes were proposed by London Marathon Events during the hiatus period, however each came with significant difficulties and challenges compared to the existing course.

*Caption: The map above shows the portion of the route that would cause the closure of the Silvertown Tunnel (marked in red).*

## The proposed 2025 routes

### Avoid East London Entirely

By turning the route Northbound at Tower Bridge the docklands can be avoided entirely, meaning that the Silvertown Tunnel could operate without disruption.

The route would continue up the A10 via Dalston and out to Essex. Returning via the A104, cutting through Victoria Park onto the A11 and maintaining the finish on Tower Bridge.

This however, would cause a huge amount of disruption to central London. The route contains no major bridges or overpasses meaning the traffic control would have to be conducted throughout the day.

The inbound and outbound road closures would also overlap 8am to 11am, essentially creating a 'landlocked' zone where traffic would be unable to leave or enter easily for a period of the day.

*Caption: "Landlocked" area shaded in red.*

### Avoid Central London Entirely

By starting the event at the Queen Elizabeth Olympic Park and heading East, this proposed route requires no major river crossing to be closed for the full duration of the day.

The returning route would cut Westerly across North London before heading South through Camden Town, switching to a new ending location of The Mall.

This route would create significant disruption in Camden Town, one of London's busiest areas. It was also noted that for an event touted as RideLondon, riders would see very few London landmarks during their ride.

### Only close the Silvertown Tunnel for the morning

By keeping the start of the ride on the Embankment, the route can maintain its original low-disruption outward leg which involves a high number of London landmarks.

This would, however, mean the Silvertown Tunnel would be closed until at least 11am, and still cause a large amount of disruption in Camden Town, as the return leg would go through this area to allow the tunnel to reopen.

### Avoid the Silvertown Tunnel specifically

By starting the route in South East London, progressing up the Thames, and beginning on the Southbank, before turning North after Blackfriars Bridge onto the A11 and heading North East out of London on A104.

The riders would again return by cutting West across North London, then head South through Camden Town and end at The Mall.

This route attempts to give riders more visibility of London landmarks in the morning, while keeping the Silvertown Tunnel open throughout the day.

However, in attempting to solve each issue it also inherits all of the issues from the other routes. A departing route via East London leaves no way for traffic to flow into central London from West to East, and introduces major disruption in Camden.

## Finding Funding

According to [internal TfL documents](https://www.whatdotheyknow.com/request/correspondence_with_london_marat/response/3375500/attach/html/4/FOI%204366%202526%20Redacted.pdf.html), the cost of stewarding the challenge events was only growing, against declining rider numbers in the paid events and low interest from sponsors in what was described as a "challenging macro sponsorship environment".

These facts combined with the lost revenue of the UCI Women's World Tour meant that the RideLondon event would need to source a significant amount of additional funding for a 2026 edition to be feasible. Specific information about how much funding was needed was redacted in the released document but confirm that London Marathon Events would not be able to provide the level of subsidy needed to run the event in its existing form.

On top of this, when the event was founded after the London Olympic Games in 2012, a commitment was made that RideLondon would not be held at any cost to the Greater London Authority, TfL, or the taxpayer. This meant that the event would have to court major sponsorship funding and significantly grow the number of paid entrants to acquire the relevant funding needed to keep the event viable.

[TfL's "Strategic Problem Solving" team](https://www.whatdotheyknow.com/request/correspondence_with_london_marat/response/3375500/attach/html/4/FOI%204366%202526%20Redacted.pdf.html) were engaged when the hiatus was announced in September 2024, and a number of workshops were run to attempt to find a sustainable financial model for RideLondon's financial issues.

The workshops considered solutions such as the event becoming more of a "carnival style celebration" (based on the existing [London Cycling Festival](https://lcc.org.uk/london-cycling-festival/) run by the London Cycling Campaign) driven mostly by sponsorships, making use of the already closed roads for the challenge rides.

Plans were brainstormed for decentralised paid events, such as local hill climbs or time trials in the Queen Elizabeth Olympic Park or other closed road locations. Even expanded plans for more distances in the challenge rides and a larger array of merchandise were looked into.

## The indefinite pause

In the end, RideLondon was facing pressure from all directions. The need for more funding from direct sponsorships would require the event to be extensively altered to accommodate more sponsor friendly situations such as "festival" style set-ups with tents brands could hire. Against falling rider participation numbers this was probably a hard sell.

The event was also becoming the target of the usual anti-cycling London crowd, Tony Blackburn even suggested that RideLondon should be replaced by an ["event for car owners"](https://road.cc/content/news/tony-blackburn-calls-car-event-replace-ridelondon-301527)

This was compounded by having to re-route the London portion of the ride to avoid closing the Silvertown Tunnel. Unmentioned in the released internal documents is the impact any distance lost in London would have on the Essex portion of the route which already led to friction and [local](https://www.change.org/p/stop-the-ride-london-essex-cycling-event-from-disrupting-ongar) [petitions](https://www.change.org/p/stop-further-ride-london-essex-cycle-race-in-essex) from local residents.

The new options for both routing and fundraising were brought to RideLondon stakeholders on [April 30th 2025](https://www.whatdotheyknow.com/request/correspondence_with_london_marat/response/3375500/attach/html/4/FOI%204366%202526%20Redacted.pdf.html). No information is available on the decision making process in this meeting but from the internal timeline the decision to officially cancel RideLondon was made on July 21st 2025.

[Communications plans for the cancellation](https://www.whatdotheyknow.com/request/correspondence_with_london_marat/response/3375500/attach/html/4/FOI%204366%202526%20Redacted.pdf.html) were drafted at the end of January and on February 10th 2026 the news was announced that RideLondon was no more.

---

# Conclusion

RideLondon in the end was the victim of rising organisational costs, a challenging sponsorship market, and a major planning dispute with TfL. With falling ridership numbers, especially with female riders, London Marathon Events and TfL were unable to come to a solution that would have made the event financially and logistically viable.

This isn't to say the event was poorly organised, roads were properly stewarded and steps were taken by the event to reduce congestion by releasing faster riders earlier in the day.

However, almost a third of participants didn't start in their allotted time which led to significant rider concentration during the beginning of the day. But most of this balanced out at the rest stops along the route.

RideLondon's inability to find a maintainable financial model providing closed road cycling events isn't an outlier. In 2023 the Tour of Cambridgeshire, part of the UCI Gran Fondo World Series, announced it would not return. Vélo Birmingham & Midlands ceased after being cancelled during the COVID-19 pandemic, without refunds being issued to participants due to "unrecoverable costs".

In fact, the cancellation of RideLondon leaves England without a single closed road mass participation cycling event. English riders will now need to travel to Scotland for the Etape Caledonia or Loch Ness to take part in a cycling event without sharing the road with cars.
