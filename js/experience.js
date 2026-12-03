function experienceController($scope) {
  $scope.ClickNavbarLink(2);
  $scope.educations = [{
      institute:"City, University of London",
      date:"2019-2020",
      details:"Masters in Computer Games Technology"
    },
    {
      institute:"NUST",
      date:"2014-2018",
      details:"Bachelors in Software Engineering"
    }];

    $scope.experiences = [
      
    {
      type: "Study",
      organisation:"University of New Brunswick, Canada",
      date:"September 2025 - Present",
      role:"Masters in Computer Science",
      description:"Responsible for developing and maintaining game engines and tools."
    },
    {
      type: "Work",
      organisation:"August Interactive",
      date:"January 2025 - August 2025",
      role:"Consultant Game Engineer II",
      description:"Responsible for developing and maintaining game engines and tools."
    },
    {
      type: "Work",
      organisation:"Metronomik",
      date:"June 2024 - December 2024",
      role:"Lead Developer",
      description:"Responsible for developing and maintaining educational games and applications."
    },
    {
      type: "Work",
      organisation:"Adojo",
      date:"June 2024 - August 2024",
      role:"UI Engineer",
      description:"Responsible for developing and maintaining game engines and tools."
    },
    {
      type: "Work",
      organisation:"Filament Games",
      date:"March 2023 - November 2023",
      role:"Consultant Game Engineer II",
      description:"Responsible for developing and maintaining game engines and tools."
    },
    {
      type: "Work",
      organisation:"Purramid Learning",
      date:"December 2020 - January 2024",
      role:"Lead Developer",
      description:"Responsible for developing and maintaining educational games and applications."
    },
   {
      type: "Study",
      organisation:"City University of London, UK",
      date:"September 2019 - December 2020",
      role:"Masters in Computer Games Technology",
      description:"Responsible for developing and maintaining game engines and tools."
    },
   {
      type: "Work",
      organisation:"Knockout Games",
      date:"September 2018 - September 2019",
      role:"Game Programmer",
      description:"Responsible for developing and maintaining game engines and tools."
    },    
   {
      type: "Study",
      organisation:"National University of Sciences and Technology, Pakistan",
      date:"September 2014 - December 2018",
      role:"Bachelors in Software Engineering",
      description:"Responsible for developing and maintaining game engines and tools."
    },
  ];

    $scope.$on('$viewContentLoaded', function(){
      $('.se-pre-con').addClass("hidden");
      adjustTimelineView();
      $(window).on('resize', function(){
        adjustTimelineView();
      });
    });
}

function adjustTimelineView(){
  if($(window).width() < 576){
    
    $('.experience-ul-container').css('padding-left', '0px');
    $('.experience-ul-container').css('padding-right', '0px');
    return;
  }
    var leftDistance = $('.experience-col').offset().left;    
    $('.experience-ul-container').css('padding-left', (leftDistance+20) + 'px');
    $('.experience-ul-container').css('padding-right', (leftDistance+20) + 'px');
}
function viewExperienceDetails(){
  console.log('view');
}