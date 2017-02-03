class SpecialistAdvisorsCtrl {
  constructor(SpecialistAdvisors, NgTableParams, $exceptionHandler){
    'ngInject';
    
    this.error = undefined;
    this.message = undefined;
    this.data = undefined;
    this.spin = true;

    SpecialistAdvisors.getAllAdvisors()
      .then((response) => {
        this.data = response.data;
        this.spin = false;
        if (! this.data){
          if(response.status !== 204){
            $exceptionHandler('Unknown error. No status returned');
          } else {
            this.message = 'No advisors found';
          }
        } else {
          const data = this.data;
          for (var i = 0; i < data.length; i++) {
            var advisorText = '';
            for (var j = 0; j < data[i].advisors.length; j++) {
              advisorText += data[i].advisors[j].name;
              advisorText += ' ';
              advisorText += data[i].advisors[j].address;
              advisorText += ' ';
            }
            data[i].advisorText = advisorText;
            
          }
          
          this.tableParams = new NgTableParams({count: 25}, {dataset: data});
        }
      })
      .catch((error) => {
        this.spin = false;
        this.error = error.statusText;
        $exceptionHandler(error);
      });
  }


}

export default SpecialistAdvisorsCtrl;